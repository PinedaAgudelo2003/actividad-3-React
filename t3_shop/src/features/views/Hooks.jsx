import React from "react";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";

/* Importamos los ejemplos (se mantienen igual) */
import CounterExample from "../layout/hooks/CounterExample";
import ColorExample from "../layout/hooks/ColorExample";
import ClockExample from "../layout/hooks/ClockExample";
import UserPersistExample from "../layout/hooks/UserPersistExample";
import ToggleExample from "../layout/hooks/ToggleExample";
import InputExample from "../layout/hooks/InputExample";
import WindowWidthExample from "../layout/hooks/WindowWidthExample";
import FetchExample from "../layout/hooks/FetchExample";
import { UseOnlineStatus } from "../layout/hooks/UseOnlineStatus";

export const Hooks = () => {
  return (
    <Box sx={{ 
      p: 4, 
      minHeight: "100vh",
      background: "#ffffff",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Fondo decorativo sutil */}
      <Box sx={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 10% 20%, rgba(45, 100, 230, 0.02) 0%, transparent 30%),
          radial-gradient(circle at 90% 70%, rgba(45, 100, 230, 0.02) 0%, transparent 30%)
        `,
        pointerEvents: "none"
      }} />

      {/* Título con estilo PlayStation sobre blanco */}
      <Box sx={{ textAlign: "center", mb: 6, position: "relative", zIndex: 1 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            letterSpacing: "4px",
            textTransform: "uppercase",
            mb: 2,
            position: "relative",
            display: "inline-block",
            "&::before": {
              content: '"◼"',
              color: "#2d64e6",
              fontSize: "3rem",
              position: "absolute",
              left: -50,
              top: -10,
              textShadow: "0 0 20px rgba(45, 100, 230, 0.3)"
            },
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: -10,
              left: "10%",
              width: "80%",
              height: "4px",
              background: "linear-gradient(90deg, transparent, #2d64e6, #8a2be2, #2d64e6, transparent)",
              borderRadius: "2px"
            }
          }}
        >
          <span style={{ color: "#1a1a1a" }}>PLAYSTATION</span>{" "}
          <span style={{ 
            background: "linear-gradient(135deg, #2d64e6, #8a2be2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            LABS
          </span>
        </Typography>
        
        <Typography
          variant="h6"
          sx={{
            color: "#666",
            fontWeight: 400,
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontSize: "0.9rem"
          }}
        >
          <span style={{ color: "#2d64e6", marginRight: "10px" }}>✦</span>
          EXPLORA EL PODER DE LOS HOOKS EN REACT
          <span style={{ color: "#2d64e6", marginLeft: "10px" }}>✦</span>
        </Typography>
      </Box>

      {/* GRID DE CARDS ESTILO CLARO */}
      <Grid container spacing={3} sx={{ position: "relative", zIndex: 1 }}>
        
        {/* Counter */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>01</Box>
                <Box sx={ps5CardTitle}>useCounter</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <CounterExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Color */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>02</Box>
                <Box sx={ps5CardTitle}>useColor</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <ColorExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Clock */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>03</Box>
                <Box sx={ps5CardTitle}>useClock</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <ClockExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* User Persist */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>04</Box>
                <Box sx={ps5CardTitle}>usePersist</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <UserPersistExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Toggle */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>05</Box>
                <Box sx={ps5CardTitle}>useToggle</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <ToggleExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Input */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>06</Box>
                <Box sx={ps5CardTitle}>useInput</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <InputExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Window width */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>07</Box>
                <Box sx={ps5CardTitle}>useWindowWidth</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <WindowWidthExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* Fetch */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>08</Box>
                <Box sx={ps5CardTitle}>useFetch</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <FetchExample />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

        {/* UseOnlineStatus */}
        <Grid item xs={12} md={6} lg={4}>
          <Card sx={ps5CardStyle}>
            <CardContent>
              <Box sx={ps5CardHeader}>
                <Box sx={ps5CardNumber}>09</Box>
                <Box sx={ps5CardTitle}>useOnlineStatus</Box>
                <Box sx={ps5CardBadge}>HOOK</Box>
              </Box>
              <UseOnlineStatus />
            </CardContent>
            <Box sx={ps5CardGlow} />
          </Card>
        </Grid>

      </Grid>

      {/* Footer decorativo */}
      <Box sx={{
        mt: 6,
        textAlign: "center",
        position: "relative",
        zIndex: 1,
        "&::before": {
          content: '""',
          display: "block",
          width: "100px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #2d64e6, transparent)",
          margin: "20px auto"
        }
      }}>
        <Typography sx={{ color: "#999", fontSize: "0.8rem", letterSpacing: "2px" }}>
          <span style={{ color: "#2d64e6" }}>◼</span> PLAYSTATION 5 • REACT HOOKS LAB <span style={{ color: "#2d64e6" }}>◼</span>
        </Typography>
      </Box>
    </Box>
  );
};

// Estilos para las cards en fondo blanco
const ps5CardStyle = {
  p: 2,
  borderRadius: "20px",
  background: "#ffffff",
  border: "1px solid rgba(45, 100, 230, 0.2)",
  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  position: "relative",
  overflow: "hidden",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    borderColor: "#2d64e6",
    boxShadow: "0 20px 30px -10px rgba(45, 100, 230, 0.2)",
    "& .ps5-card-glow": {
      opacity: 1
    }
  }
};

const ps5CardHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: 2,
  pb: 1,
  borderBottom: "1px solid rgba(45, 100, 230, 0.1)"
};

const ps5CardNumber = {
  color: "#2d64e6",
  fontSize: "1.2rem",
  fontWeight: "bold",
  opacity: 0.7
};

const ps5CardTitle = {
  color: "#1a1a1a",
  fontSize: "1.1rem",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "1px"
};

const ps5CardBadge = {
  background: "rgba(45, 100, 230, 0.1)",
  color: "#2d64e6",
  fontSize: "0.7rem",
  fontWeight: "bold",
  padding: "4px 8px",
  borderRadius: "20px",
  border: "1px solid rgba(45, 100, 230, 0.2)"
};

const ps5CardGlow = {
  position: "absolute",
  top: "-50%",
  left: "-50%",
  width: "200%",
  height: "200%",
  background: "radial-gradient(circle, rgba(45, 100, 230, 0.08) 0%, transparent 70%)",
  opacity: 0,
  transition: "opacity 0.4s",
  pointerEvents: "none",
  className: "ps5-card-glow"
};

export default Hooks;