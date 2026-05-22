import React, { useState, useRef, useCallback, lazy, Suspense } from "react";
import {
  Box,
  Typography,
  Button,
  Slider,
  Stack,
  Paper,
  CircularProgress,
  Alert,
  Chip,
  Divider,
  Tooltip,
  IconButton,
  LinearProgress,
  Grid,
} from "@mui/material";
import {
  CloudUpload,
  AutoFixHigh,
  RestartAlt,
  Tune,
  LayersTwoTone,
  ThreeSixty,
  BlurOn,
  LightMode,
  CompareArrows,
  Star,
  StarBorder,
  DeleteOutline,
  CheckCircle,
  RadioButtonUnchecked,
} from "@mui/icons-material";
import { useDepthEstimation } from "../components/DepthEditor/useDepthEstimation";
import {
  fuseDepthCanvases,
  applyInferno,
} from "../components/DepthEditor/depthFusion";

const DepthViewer3D = lazy(
  () => import("../components/DepthEditor/DepthViewer3D"),
);

const MAX_IMAGES = 8;
const DEFAULT_CONTROLS = {
  displacement: 0.5,
  rotationStrength: 0.5,
  lightIntensity: 0.8,
};

/* ── Reusable card ── */
const Card = ({ children, sx = {} }) => (
  <Paper
    elevation={0}
    sx={{
      bgcolor: "#fff",
      borderRadius: 3,
      border: "1px solid #e2e8f0",
      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.07)",
      p: { xs: 2, md: 3 },
      ...sx,
    }}
  >
    {children}
  </Paper>
);

/* ── Slider row ── */
const CtrlSlider = ({
  label,
  icon,
  value,
  min = 0,
  max = 1,
  step = 0.05,
  onChange,
}) => (
  <Box>
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      mb={0.5}
    >
      <Stack direction="row" alignItems="center" spacing={0.75}>
        <Box sx={{ color: "#28599c", display: "flex" }}>{icon}</Box>
        <Typography
          variant="caption"
          fontWeight={700}
          color="#64748b"
          letterSpacing={0.4}
        >
          {label.toUpperCase()}
        </Typography>
      </Stack>
      <Typography
        variant="caption"
        fontWeight={700}
        fontFamily="monospace"
        color="#0f172a"
      >
        {value.toFixed(2)}
      </Typography>
    </Stack>
    <Slider
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(_, v) => onChange(v)}
      valueLabelDisplay="auto"
      sx={{
        color: "#28599c",
        height: 5,
        "& .MuiSlider-thumb": { width: 14, height: 14 },
        "& .MuiSlider-rail": { bgcolor: "#e2e8f0" },
      }}
    />
  </Box>
);

/* ── Image thumbnail card ── */
const ImageThumb = ({ item, isPrimary, onSetPrimary, onRemove }) => (
  <Box
    sx={{
      position: "relative",
      borderRadius: 2,
      overflow: "hidden",
      border: isPrimary ? "2px solid #28599c" : "2px solid #e2e8f0",
      transition: "border-color 0.2s",
    }}
  >
    <img
      src={item.url}
      alt={item.file.name}
      style={{
        width: "100%",
        height: 90,
        objectFit: "cover",
        display: "block",
      }}
    />

    {/* Status overlay */}
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor:
          item.status === "processing" ? "rgba(0,0,0,0.45)" : "transparent",
      }}
    >
      {item.status === "processing" && (
        <CircularProgress size={22} sx={{ color: "#fff" }} />
      )}
      {item.status === "done" && (
        <Box sx={{ position: "absolute", top: 4, right: 4 }}>
          <CheckCircle
            sx={{
              color: "#22c55e",
              fontSize: 18,
              filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.4))",
            }}
          />
        </Box>
      )}
    </Box>

    {/* Controls bar */}
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      sx={{
        px: 0.75,
        py: 0.5,
        bgcolor: "rgba(15,23,42,0.72)",
        backdropFilter: "blur(6px)",
      }}
    >
      <Tooltip title={isPrimary ? "Primary image" : "Use as primary texture"}>
        <IconButton
          size="small"
          onClick={() => onSetPrimary(item.id)}
          sx={{
            p: 0.25,
            color: isPrimary ? "#fbbf24" : "rgba(255,255,255,0.5)",
          }}
        >
          {isPrimary ? (
            <Star sx={{ fontSize: 16 }} />
          ) : (
            <StarBorder sx={{ fontSize: 16 }} />
          )}
        </IconButton>
      </Tooltip>
      <Typography
        variant="caption"
        color="rgba(255,255,255,0.75)"
        noWrap
        sx={{ maxWidth: 70, fontSize: "0.6rem" }}
      >
        {item.file.name}
      </Typography>
      <IconButton
        size="small"
        onClick={() => onRemove(item.id)}
        sx={{
          p: 0.25,
          color: "rgba(255,255,255,0.5)",
          "&:hover": { color: "#f87171" },
        }}
      >
        <DeleteOutline sx={{ fontSize: 16 }} />
      </IconButton>
    </Stack>
  </Box>
);

/* ══════════════════════════════════════════
   Main Page
══════════════════════════════════════════ */
const DepthEditorPage = () => {
  const [images, setImages] = useState([]); // { id, file, url, imageEl, status, depthCanvas }
  const [primaryId, setPrimaryId] = useState(null);
  const [fusedDepth, setFusedDepth] = useState(null);
  const [fusedColor, setFusedColor] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0, msg: "" });
  const [controls, setControls] = useState(DEFAULT_CONTROLS);
  const [show3D, setShow3D] = useState(false);
  const [error, setError] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef(null);
  const { estimateDepth } = useDepthEstimation();

  const setCtrl = useCallback(
    (k) => (v) => setControls((p) => ({ ...p, [k]: v })),
    [],
  );

  /* ── Load image files ── */
  const loadFiles = useCallback(
    (files) => {
      const valid = Array.from(files).filter(
        (f) =>
          /\.(jpe?g|png|webp|bmp)$/i.test(f.name) && f.size < 20 * 1024 * 1024,
      );
      const remaining = MAX_IMAGES - images.length;
      const toAdd = valid.slice(0, remaining);

      const newEntries = toAdd.map((file) => ({
        id: `${Date.now()}-${Math.random()}`,
        file,
        url: URL.createObjectURL(file),
        imageEl: null,
        status: "pending",
        depthCanvas: null,
      }));

      // Pre-load HTMLImageElements
      newEntries.forEach((entry) => {
        const img = new Image();
        img.onload = () =>
          setImages((prev) =>
            prev.map((e) => (e.id === entry.id ? { ...e, imageEl: img } : e)),
          );
        img.src = entry.url;
      });

      setImages((prev) => {
        const next = [...prev, ...newEntries];
        if (!primaryId && next.length > 0) setPrimaryId(next[0].id);
        return next;
      });
      setShow3D(false);
      setError("");
    },
    [images.length, primaryId],
  );

  /* ── Remove one image ── */
  const removeImage = useCallback(
    (id) => {
      setImages((prev) => {
        const next = prev.filter((e) => e.id !== id);
        if (primaryId === id && next.length > 0) setPrimaryId(next[0].id);
        if (next.length === 0) setPrimaryId(null);
        return next;
      });
      setShow3D(false);
    },
    [primaryId],
  );

  /* ── Generate: run depth on each image, then fuse ── */
  const handleGenerate = async () => {
    const ready = images.filter((e) => e.imageEl);
    if (!ready.length) return;

    setIsGenerating(true);
    setError("");
    setShow3D(false);
    setFusedDepth(null);

    const depthCanvases = [];
    let done = 0;

    for (const entry of ready) {
      setProgress({
        current: done + 1,
        total: ready.length,
        msg: `Processing image ${done + 1} of ${ready.length}…`,
      });
      setImages((prev) =>
        prev.map((e) =>
          e.id === entry.id ? { ...e, status: "processing" } : e,
        ),
      );

      try {
        const { depthCanvas } = await estimateDepth(entry.imageEl, (msg) =>
          setProgress((p) => ({ ...p, msg })),
        );
        depthCanvases.push(depthCanvas);
        setImages((prev) =>
          prev.map((e) =>
            e.id === entry.id ? { ...e, status: "done", depthCanvas } : e,
          ),
        );
      } catch (err) {
        setImages((prev) =>
          prev.map((e) => (e.id === entry.id ? { ...e, status: "error" } : e)),
        );
        console.error(err);
      }
      done++;
    }

    if (depthCanvases.length === 0) {
      setError("All images failed depth estimation.");
      setIsGenerating(false);
      return;
    }

    setProgress({
      current: done,
      total: ready.length,
      msg: "Fusing depth maps…",
    });
    const fused = fuseDepthCanvases(depthCanvases);
    const colored = applyInferno(fused);
    setFusedDepth(fused);
    setFusedColor(colored);
    setShow3D(true);
    setIsGenerating(false);
    setProgress({ current: 0, total: 0, msg: "" });
  };

  /* ── Reset ── */
  const handleReset = () => {
    images.forEach((e) => URL.revokeObjectURL(e.url));
    setImages([]);
    setPrimaryId(null);
    setFusedDepth(null);
    setFusedColor(null);
    setShow3D(false);
    setError("");
    setControls(DEFAULT_CONTROLS);
  };

  const primaryImage = images.find((e) => e.id === primaryId);
  const doneCount = images.filter((e) => e.status === "done").length;
  const pct =
    progress.total > 0
      ? Math.round((progress.current / progress.total) * 100)
      : 0;

  /* ── Render ── */
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "#f1f5f9",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: { xs: 2, md: 6 },
          py: 3,
          bgcolor: "#fff",
          borderBottom: "1px solid #e2e8f0",
          boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          flexWrap="wrap"
          gap={2}
        >
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5} mb={0.5}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: 2,
                  bgcolor: "#28599c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LayersTwoTone sx={{ color: "#fff", fontSize: 20 }} />
              </Box>
              <Typography variant="h5" fontWeight={700} color="#0f172a">
                AI Image to 3D Depth Editor
              </Typography>
            </Stack>
            <Typography variant="body2" color="#64748b">
              Upload multiple images — depth maps are estimated on each and
              fused into a richer 3D surface.
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label="Multi-Image Fusion"
              size="small"
              sx={{
                bgcolor: "#eff6ff",
                color: "#28599c",
                fontWeight: 700,
                border: "1px solid #bfdbfe",
              }}
            />
            <Chip
              label="Client-side WASM"
              size="small"
              sx={{
                bgcolor: "#f0fdf4",
                color: "#166534",
                fontWeight: 700,
                border: "1px solid #bbf7d0",
              }}
            />
            {images.length > 0 && (
              <Tooltip title="Reset everything">
                <IconButton
                  size="small"
                  onClick={handleReset}
                  sx={{ color: "#ef4444" }}
                >
                  <RestartAlt />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Stack>
      </Box>

      {/* Body */}
      <Box sx={{ flexGrow: 1, px: { xs: 2, md: 6 }, py: 4 }}>
        <Grid container spacing={3}>
          {/* LEFT */}
          <Grid item xs={12} lg={5}>
            <Stack spacing={3}>
              {/* Upload */}
              <Card>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Typography
                    variant="subtitle1"
                    fontWeight={700}
                    color="#1e293b"
                  >
                    Images ({images.length}/{MAX_IMAGES})
                  </Typography>
                  {images.length > 0 && images.length < MAX_IMAGES && (
                    <Button
                      size="small"
                      startIcon={<CloudUpload sx={{ fontSize: 16 }} />}
                      onClick={() => fileInputRef.current.click()}
                      sx={{
                        textTransform: "none",
                        borderRadius: 20,
                        color: "#28599c",
                        border: "1px solid #bfdbfe",
                        fontSize: "0.75rem",
                      }}
                    >
                      Add more
                    </Button>
                  )}
                </Stack>

                {images.length === 0 ? (
                  /* Drop zone */
                  <Box
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragOver(false);
                      loadFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current.click()}
                    sx={{
                      border: isDragOver
                        ? "2px dashed #28599c"
                        : "2px dashed #cbd5e1",
                      borderRadius: 3,
                      bgcolor: isDragOver ? "#eff6ff" : "#f8fafc",
                      p: 5,
                      textAlign: "center",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      "&:hover": { bgcolor: "#f1f5f9", borderColor: "#94a3b8" },
                    }}
                  >
                    <CloudUpload
                      sx={{
                        fontSize: 52,
                        color: isDragOver ? "#28599c" : "#94a3b8",
                        mb: 1.5,
                      }}
                    />
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color={isDragOver ? "#28599c" : "text.secondary"}
                      gutterBottom
                    >
                      {isDragOver
                        ? "Release to upload"
                        : "Drag & drop images here"}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Upload 2–{MAX_IMAGES} images of the same scene for best
                      results
                    </Typography>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        textTransform: "none",
                        borderRadius: 25,
                        px: 4,
                        bgcolor: "#28599c",
                        "&:hover": { bgcolor: "#1e3a8a" },
                      }}
                    >
                      Choose Images
                    </Button>
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="center"
                      mt={2}
                      flexWrap="wrap"
                      gap={0.5}
                    >
                      {["JPG", "PNG", "WebP", "BMP"].map((f) => (
                        <Chip
                          key={f}
                          label={f}
                          size="small"
                          sx={{
                            bgcolor: "#e2e8f0",
                            color: "#64748b",
                            fontWeight: 600,
                            fontSize: "0.7rem",
                          }}
                        />
                      ))}
                    </Stack>
                  </Box>
                ) : (
                  /* Image grid */
                  <Box>
                    <Grid container spacing={1.5}>
                      {images.map((item) => (
                        <Grid item xs={6} sm={4} key={item.id}>
                          <ImageThumb
                            item={item}
                            isPrimary={item.id === primaryId}
                            onSetPrimary={setPrimaryId}
                            onRemove={removeImage}
                          />
                        </Grid>
                      ))}
                      {images.length < MAX_IMAGES && (
                        <Grid item xs={6} sm={4}>
                          <Box
                            onClick={() => fileInputRef.current.click()}
                            sx={{
                              height: 90 + 28,
                              border: "2px dashed #cbd5e1",
                              borderRadius: 2,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              bgcolor: "#f8fafc",
                              "&:hover": {
                                borderColor: "#28599c",
                                bgcolor: "#eff6ff",
                              },
                              transition: "all 0.2s",
                            }}
                          >
                            <Stack alignItems="center" spacing={0.5}>
                              <CloudUpload
                                sx={{ color: "#94a3b8", fontSize: 24 }}
                              />
                              <Typography variant="caption" color="#64748b">
                                Add more
                              </Typography>
                            </Stack>
                          </Box>
                        </Grid>
                      )}
                    </Grid>

                    {primaryImage && (
                      <Alert
                        severity="info"
                        icon={<Star sx={{ fontSize: 16 }} />}
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                          bgcolor: "#eff6ff",
                          color: "#1e3a8a",
                          border: "1px solid #bfdbfe",
                          py: 0.5,
                          fontSize: "0.78rem",
                        }}
                      >
                        <strong>{primaryImage.file.name}</strong> used as the 3D
                        surface texture. Tap ★ to change.
                      </Alert>
                    )}
                  </Box>
                )}

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  ref={fileInputRef}
                  onChange={(e) =>
                    e.target.files?.length && loadFiles(e.target.files)
                  }
                />
              </Card>

              {/* Generate button */}
              {images.length > 0 && (
                <Card sx={{ p: { xs: 2, md: 2.5 } }}>
                  {isGenerating ? (
                    <Box>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                        mb={1.5}
                      >
                        <CircularProgress size={20} sx={{ color: "#28599c" }} />
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color="#1e293b"
                        >
                          {progress.msg || "Processing…"}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={pct}
                        sx={{
                          height: 7,
                          borderRadius: 4,
                          bgcolor: "#e2e8f0",
                          "& .MuiLinearProgress-bar": {
                            bgcolor: "#28599c",
                            borderRadius: 4,
                          },
                        }}
                      />
                      <Typography
                        variant="caption"
                        color="#64748b"
                        sx={{ mt: 0.75, display: "block" }}
                      >
                        Image {progress.current}/{progress.total} · Generating
                        AI depth maps in browser…
                      </Typography>
                    </Box>
                  ) : (
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      startIcon={<AutoFixHigh />}
                      onClick={handleGenerate}
                      disabled={images.every((e) => !e.imageEl)}
                      sx={{
                        textTransform: "none",
                        borderRadius: 25,
                        py: 1.5,
                        fontSize: "1rem",
                        fontWeight: 700,
                        bgcolor: "#28599c",
                        boxShadow: "0 4px 14px rgba(40,89,156,0.35)",
                        "&:hover": {
                          bgcolor: "#1e3a8a",
                          boxShadow: "0 6px 20px rgba(40,89,156,0.45)",
                        },
                      }}
                    >
                      {show3D
                        ? `Re-generate (${images.length} image${images.length > 1 ? "s" : ""})`
                        : `Generate Fused 3D (${images.length} image${images.length > 1 ? "s" : ""})`}
                    </Button>
                  )}
                  {error && (
                    <Alert severity="error" sx={{ mt: 1.5, borderRadius: 2 }}>
                      {error}
                    </Alert>
                  )}
                </Card>
              )}

              {/* Controls */}
              {show3D && (
                <Card>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1}
                    mb={2.5}
                  >
                    <Tune sx={{ color: "#28599c", fontSize: 20 }} />
                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      color="#1e293b"
                    >
                      3D Controls
                    </Typography>
                  </Stack>
                  <Stack spacing={2.5}>
                    <CtrlSlider
                      label="Displacement"
                      icon={<BlurOn sx={{ fontSize: 17 }} />}
                      value={controls.displacement}
                      onChange={setCtrl("displacement")}
                    />
                    <CtrlSlider
                      label="Rotation Strength"
                      icon={<ThreeSixty sx={{ fontSize: 17 }} />}
                      value={controls.rotationStrength}
                      onChange={setCtrl("rotationStrength")}
                    />
                    <CtrlSlider
                      label="Lighting"
                      icon={<LightMode sx={{ fontSize: 17 }} />}
                      value={controls.lightIntensity}
                      min={0.1}
                      max={2}
                      step={0.05}
                      onChange={setCtrl("lightIntensity")}
                    />
                    <Divider />
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<RestartAlt />}
                      onClick={() => setControls(DEFAULT_CONTROLS)}
                      sx={{
                        textTransform: "none",
                        borderRadius: 20,
                        color: "#64748b",
                        borderColor: "#e2e8f0",
                      }}
                    >
                      Reset Controls
                    </Button>
                  </Stack>
                </Card>
              )}
            </Stack>
          </Grid>

          {/* RIGHT */}
          <Grid item xs={12} lg={7}>
            <Stack spacing={3}>
              {/* 3D Viewer */}
              <Card sx={{ p: 0, overflow: "hidden" }}>
                <Box
                  sx={{
                    height: { xs: 340, md: 480 },
                    bgcolor: "#0f172a",
                    borderRadius: 3,
                    overflow: "hidden",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {!show3D ? (
                    <Box textAlign="center" sx={{ px: 3 }}>
                      <LayersTwoTone
                        sx={{
                          fontSize: 72,
                          color: "rgba(255,255,255,0.07)",
                          mb: 2,
                        }}
                      />
                      <Typography
                        variant="h6"
                        color="rgba(255,255,255,0.3)"
                        fontWeight={500}
                      >
                        {isGenerating
                          ? "Building fused 3D scene…"
                          : "Upload images and click Generate"}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="rgba(255,255,255,0.18)"
                        mt={1}
                      >
                        {images.length > 1
                          ? `${images.length} images will be fused for a richer depth surface`
                          : "Add multiple images of the same scene for better results"}
                      </Typography>
                      {isGenerating && (
                        <CircularProgress
                          size={32}
                          sx={{ mt: 3, color: "#4f7fc0" }}
                        />
                      )}
                    </Box>
                  ) : (
                    <Suspense
                      fallback={<CircularProgress sx={{ color: "#4f7fc0" }} />}
                    >
                      <DepthViewer3D
                        imageUrl={primaryImage?.url || images[0]?.url}
                        depthCanvas={fusedDepth}
                        controls={controls}
                      />
                    </Suspense>
                  )}

                  {show3D && (
                    <Box
                      sx={{
                        position: "absolute",
                        bottom: 14,
                        left: "50%",
                        transform: "translateX(-50%)",
                        bgcolor: "rgba(15,23,42,0.65)",
                        backdropFilter: "blur(10px)",
                        px: 2,
                        py: 0.6,
                        borderRadius: 10,
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="rgba(255,255,255,0.8)"
                        fontWeight={600}
                      >
                        🖱 Drag to orbit · Scroll to zoom · Move mouse for
                        parallax
                      </Typography>
                    </Box>
                  )}
                </Box>

                {show3D && (
                  <Box sx={{ px: 3, py: 2, borderTop: "1px solid #e2e8f0" }}>
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Typography variant="caption" color="#64748b">
                        Fused from <strong>{doneCount}</strong> depth map
                        {doneCount !== 1 ? "s" : ""} · depth-anything-small-hf ·
                        WASM
                      </Typography>
                      <Chip
                        label="Fused 3D"
                        size="small"
                        sx={{
                          bgcolor: "#f0fdf4",
                          color: "#166534",
                          fontWeight: 700,
                          border: "1px solid #bbf7d0",
                          fontSize: "0.7rem",
                        }}
                      />
                    </Stack>
                  </Box>
                )}
              </Card>

              {/* Before / After */}
              {show3D && fusedColor && (
                <Card>
                  <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                    <CompareArrows sx={{ color: "#28599c", fontSize: 20 }} />
                    <Typography
                      variant="subtitle1"
                      fontWeight={700}
                      color="#1e293b"
                    >
                      Depth Map Preview
                    </Typography>
                    <Chip
                      label={`${doneCount} images fused`}
                      size="small"
                      sx={{
                        bgcolor: "#eff6ff",
                        color: "#28599c",
                        fontWeight: 600,
                        fontSize: "0.7rem",
                      }}
                    />
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Box
                        sx={{
                          position: "relative",
                          borderRadius: 2.5,
                          overflow: "hidden",
                          bgcolor: "#0f172a",
                        }}
                      >
                        {primaryImage && (
                          <img
                            src={primaryImage.url}
                            alt="Primary"
                            style={{
                              width: "100%",
                              maxHeight: 200,
                              objectFit: "contain",
                              display: "block",
                            }}
                          />
                        )}
                        <Box
                          sx={{
                            position: "absolute",
                            top: 10,
                            left: 10,
                            bgcolor: "rgba(15,23,42,0.72)",
                            backdropFilter: "blur(8px)",
                            px: 1.5,
                            py: 0.4,
                            borderRadius: 10,
                          }}
                        >
                          <Typography
                            variant="caption"
                            fontWeight={700}
                            color="#fff"
                          >
                            Primary (texture)
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FusedDepthPreview canvas={fusedColor} />
                    </Grid>
                  </Grid>
                  <Alert
                    severity="info"
                    sx={{
                      mt: 2,
                      borderRadius: 2,
                      bgcolor: "#eff6ff",
                      color: "#1e3a8a",
                      border: "1px solid #bfdbfe",
                      "& .MuiAlert-icon": { color: "#28599c" },
                    }}
                  >
                    The fused depth map combines all {doneCount} images for a
                    more complete 3D surface.
                  </Alert>
                </Card>
              )}
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

/* Renders a depth canvas into a visible <canvas> element */
function FusedDepthPreview({ canvas }) {
  const ref = useRef(null);
  React.useEffect(() => {
    if (!canvas || !ref.current) return;
    ref.current.width = canvas.width;
    ref.current.height = canvas.height;
    ref.current.getContext("2d").drawImage(canvas, 0, 0);
  }, [canvas]);
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: 2.5,
        overflow: "hidden",
        bgcolor: "#0f172a",
      }}
    >
      <canvas
        ref={ref}
        style={{
          width: "100%",
          maxHeight: 200,
          objectFit: "contain",
          display: "block",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: 10,
          left: 10,
          bgcolor: "rgba(40,89,156,0.82)",
          backdropFilter: "blur(8px)",
          px: 1.5,
          py: 0.4,
          borderRadius: 10,
        }}
      >
        <Typography variant="caption" fontWeight={700} color="#fff">
          Fused Depth Map
        </Typography>
      </Box>
    </Box>
  );
}

export default DepthEditorPage;
