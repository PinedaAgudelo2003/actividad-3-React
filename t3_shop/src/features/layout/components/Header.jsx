import React from "react";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../../context/ShopContext";
import Badge from "@mui/material/Badge";

// MUI
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  InputBase
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HomeIcon from "@mui/icons-material/Home";
import InventoryIcon from "@mui/icons-material/Inventory";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";

export const Header = () => {
  const { carrito, favoritos } = useContext(ShopContext);

  return (
    <AppBar 
      position="fixed" 
      className="ps5-header"
      sx={{
        background: "rgba(10, 10, 10, 0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "2px solid rgba(45, 100, 230, 0.3)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.5)",
        transition: "all 0.3s ease"
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between", py: 1 }}>
        
        {/* Logo PlayStation */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box className="ps5-logo-container" sx={{ display: "flex", alignItems: "center" }}>
            <span className="ps5-header-logo-symbol" style={{ 
              color: "#2d64e6", 
              fontSize: "2rem",
              fontWeight: "bold",
              marginRight: "5px",
              textShadow: "0 0 20px rgba(45, 100, 230, 0.5)"
            }}>
              ◼
            </span>
            <Typography 
              variant="h6" 
              className="ps5-header-logo-text"
              sx={{ 
                fontWeight: 700,
                letterSpacing: "2px",
                background: "linear-gradient(135deg, #fff, #aaa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              PLAYSTATION
            </Typography>
          </Box>
        </Box>

        {/* Links centrales con estilo PS5 */}
        <Box sx={{ display: "flex", gap: 1 }}>
          
          <NavLink to="/" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box className={`ps5-nav-item ${isActive ? 'active' : ''}`} sx={navItemStyle(isActive)}>
                <HomeIcon fontSize="small" sx={{ mr: 0.5 }} />
                <span>INICIO</span>
              </Box>
            )}
          </NavLink>

          <NavLink to="/articles" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box className={`ps5-nav-item ${isActive ? 'active' : ''}`} sx={navItemStyle(isActive)}>
                <InventoryIcon fontSize="small" sx={{ mr: 0.5 }} />
                <span>ARTÍCULOS</span>
              </Box>
            )}
          </NavLink>

          <NavLink to="/offers" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box className={`ps5-nav-item ${isActive ? 'active' : ''}`} sx={navItemStyle(isActive)}>
                <LocalOfferIcon fontSize="small" sx={{ mr: 0.5 }} />
                <span>OFERTAS</span>
              </Box>
            )}
          </NavLink>

          <NavLink to="/hooks" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box className={`ps5-nav-item ${isActive ? 'active' : ''}`} sx={navItemStyle(isActive)}>
                <SportsEsportsIcon fontSize="small" sx={{ mr: 0.5 }} />
                <span>HOOKS</span>
              </Box>
            )}
          </NavLink>

          <NavLink to="/favorites" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Box className={`ps5-nav-item ${isActive ? 'active' : ''}`} sx={navItemStyle(isActive)}>
                <Badge 
                  badgeContent={favoritos.length} 
                  sx={{
                    "& .MuiBadge-badge": {
                      background: "#ff4d4d",
                      color: "white",
                      fontSize: "0.7rem",
                      minWidth: "18px",
                      height: "18px",
                      right: -8,
                      top: -8
                    }
                  }}
                >
                  <FavoriteIcon fontSize="small" sx={{ color: isActive ? '#ff4d4d' : 'white' }} />
                </Badge>
                <span>FAVORITOS</span>
              </Box>
            )}
          </NavLink>

        </Box>

        {/* Barra de búsqueda estilo PS5 */}
        <Box className="ps5-search-container" sx={searchBarStyle}>
          <SearchIcon sx={{ color: "#888", fontSize: "1.2rem" }} />
          <InputBase
            placeholder="Buscar en PlayStation Store"
            sx={{ 
              ml: 1, 
              color: "white", 
              width: "100%",
              fontSize: "0.9rem",
              "&::placeholder": {
                color: "#666",
                opacity: 1
              }
            }}
          />
          <Box className="ps5-search-shortcut" sx={searchShortcutStyle}>
            ⌘K
          </Box>
        </Box>

        {/* Iconos derecha estilo PS5 */}
        <Box sx={{ display: "flex", gap: 1 }}>
          
          <NavLink to="/mybuys" style={{ textDecoration: "none" }}>
            <IconButton className="ps5-icon-btn" sx={iconButtonStyle}>
              <Badge 
                badgeContent={carrito.length} 
                sx={{
                  "& .MuiBadge-badge": {
                    background: "#2d64e6",
                    color: "white",
                    fontSize: "0.7rem",
                    minWidth: "18px",
                    height: "18px"
                  }
                }}
              >
                <ShoppingCartIcon sx={{ color: "white", fontSize: "1.3rem" }} />
              </Badge>
            </IconButton>
          </NavLink>

          <NavLink to="/myaccount" style={{ textDecoration: "none" }}>
            <IconButton className="ps5-icon-btn" sx={iconButtonStyle}>
              <AccountCircleIcon sx={{ color: "white", fontSize: "1.3rem" }} />
            </IconButton>
          </NavLink>

        </Box>

      </Toolbar>

      {/* Barra decorativa inferior */}
      <Box className="ps5-header-glow" sx={{
        position: "absolute",
        bottom: -2,
        left: 0,
        right: 0,
        height: "2px",
        background: "linear-gradient(90deg, transparent, #2d64e6, #8a2be2, #2d64e6, transparent)",
        animation: "ps5-header-glow 3s infinite"
      }} />

      {/* Estilos de animación */}
      <style>
        {`
          @keyframes ps5-header-glow {
            0% { opacity: 0.3; }
            50% { opacity: 1; }
            100% { opacity: 0.3; }
          }
          
          @keyframes ps5-nav-pulse {
            0% { box-shadow: 0 0 0px rgba(45, 100, 230, 0); }
            50% { box-shadow: 0 0 15px rgba(45, 100, 230, 0.5); }
            100% { box-shadow: 0 0 0px rgba(45, 100, 230, 0); }
          }
        `}
      </style>
    </AppBar>
  );
};

// Estilos reutilizables
const navItemStyle = (isActive) => ({
  display: "flex",
  alignItems: "center",
  gap: "4px",
  padding: "8px 16px",
  borderRadius: "30px",
  color: "white",
  fontSize: "0.85rem",
  fontWeight: 600,
  letterSpacing: "1px",
  background: isActive 
    ? "linear-gradient(135deg, rgba(45, 100, 230, 0.2) 0%, rgba(45, 100, 230, 0.4) 100%)"
    : "transparent",
  border: isActive 
    ? "1px solid rgba(45, 100, 230, 0.5)"
    : "1px solid transparent",
  transition: "all 0.3s ease",
  cursor: "pointer",
  position: "relative",
  overflow: "hidden",
  "&:hover": {
    background: "rgba(45, 100, 230, 0.15)",
    borderColor: "rgba(45, 100, 230, 0.3)",
    transform: "translateY(-2px)",
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: "10%",
      width: "80%",
      height: "2px",
      background: "#2d64e6",
      borderRadius: "2px",
      animation: "ps5-nav-pulse 1.5s infinite"
    }
  }
});

const searchBarStyle = {
  display: "flex",
  alignItems: "center",
  backgroundColor: "rgba(30, 30, 30, 0.8)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  borderRadius: "40px",
  padding: "6px 16px",
  width: "280px",
  transition: "all 0.3s ease",
  position: "relative",
  "&:hover": {
    borderColor: "rgba(45, 100, 230, 0.5)",
    backgroundColor: "rgba(40, 40, 40, 0.9)",
    boxShadow: "0 0 20px rgba(45, 100, 230, 0.2)"
  },
  "&:focus-within": {
    borderColor: "#2d64e6",
    boxShadow: "0 0 25px rgba(45, 100, 230, 0.3)"
  }
};

const searchShortcutStyle = {
  backgroundColor: "rgba(255, 255, 255, 0.1)",
  borderRadius: "4px",
  padding: "2px 6px",
  fontSize: "0.7rem",
  color: "#888",
  marginLeft: "4px"
};

const iconButtonStyle = {
  padding: "8px",
  borderRadius: "50%",
  background: "rgba(255, 255, 255, 0.05)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "rgba(45, 100, 230, 0.2)",
    borderColor: "#2d64e6",
    transform: "scale(1.1)",
    boxShadow: "0 0 20px rgba(45, 100, 230, 0.4)"
  }
};

export default Header;