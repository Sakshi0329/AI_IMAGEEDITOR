import {
  AppBar,
  Toolbar,
  Typography,
  Stack,
  Button,
  Avatar,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
} from "@mui/material";
import { useState } from "react";

import PersonIcon from "@mui/icons-material/Person";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
// import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
// import HistoryIcon from "@mui/icons-material/History";
// import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
// import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { useNavigate, useLocation } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";

export default function UserNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const { darkMode, toggleTheme, cardColor, textColor, borderColor } =
    useThemeContext();

  const activeColor = "#c6ff00";

  const getStyle = (path) => ({
    color: location.pathname === path ? activeColor : textColor,
    textTransform: "none",
    fontWeight: 600,
    transition: "0.2s",
    "&:hover": {
      color: activeColor,
    },
  });
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    // TODO: clear token / auth here
    navigate("/login");
  };

  const handleProfile = () => {
    handleMenuClose();
    navigate("/profile");
  };

  const handleSettings = () => {
    handleMenuClose();
    navigate("/settings");
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: cardColor,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        LEFT
        {/* <Stack direction="row" spacing={4} alignItems="center">
          <Typography variant="h5" fontWeight={700} sx={{ color: "#c6ff00" }}>
            <span style={{ color: textColor }}>EKODEX</span> Studio
          </Typography> */}
        {/* <Stack direction="row" spacing={1}> */}
        {/* <Button
              onClick={() => navigate("/dashboard")}
              startIcon={<AutoAwesomeIcon />}
              sx={getStyle("/dashboard")}
            >
              Generate
            </Button> */}
        {/* <Button
              onClick={() => navigate("/create-reel")}
              startIcon={<VideocamOutlinedIcon />}
              sx={getStyle("/create-reel")}
            >
              Create Reel
            </Button>

            <Button
              onClick={() => navigate("/history")}
              startIcon={<HistoryIcon />}
              sx={getStyle("/history")}
            >
              History
            </Button>

            <Button
              onClick={() => navigate("/catalogue")}
              startIcon={<MenuBookOutlinedIcon />}
              sx={getStyle("/catalogue")}
            >
              Catalogue
            </Button> */}
        {/* </Stack> */}
        {/* </Stack> */}
        {/* RIGHT */}
        <Stack direction="row" spacing={2} alignItems="center">
          <Button
            onClick={toggleTheme}
            sx={{
              minWidth: 45,
              width: 45,
              height: 45,
              borderRadius: "50%",
              bgcolor: darkMode ? "#141821" : "#f5f5f5",
              color: textColor,
            }}
          >
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </Button>

          <Box
            sx={{
              px: 2,
              py: 1,
              borderRadius: "50px",
              bgcolor: darkMode ? "#141821" : "#f5f5f5",
              color: textColor,
              fontWeight: 600,
            }}
          >
            10 Credits
          </Box>

          {/* USER MENU */}
          <Avatar
            onClick={handleMenuOpen}
            sx={{
              bgcolor: "#c6ff00",
              color: "#000",
              cursor: "pointer",
            }}
          >
            U
          </Avatar>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleProfile}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              Profile
            </MenuItem>

            <MenuItem onClick={handleSettings}>
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>

            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
