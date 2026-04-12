import { createMuiTheme } from "@material-ui/core/styles";

const theme = createMuiTheme({
  palette: {
    type: "dark",
    primary: {
      main: "#818cf8",
      light: "#a5b4fc",
      dark: "#6366f1"
    },
    secondary: {
      main: "#2dd4bf",
      light: "#5eead4",
      dark: "#14b8a6"
    },
    error: {
      main: "#fb7185"
    },
    background: {
      default: "#0f172a",
      paper: "#1e293b"
    },
    text: {
      primary: "#f1f5f9",
      secondary: "#94a3b8"
    }
  },
  typography: {
    useNextVariants: true,
    fontFamily: '"Plus Jakarta Sans", "Roboto", "Helvetica Neue", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.02em"
    },
    h6: {
      fontWeight: 600
    }
  },
  shape: {
    borderRadius: 10
  },
  overrides: {
    MuiAppBar: {
      colorDefault: {
        backgroundColor: "#1e293b",
        color: "#f8fafc",
        boxShadow: "0 1px 0 rgba(148, 163, 184, 0.12)"
      }
    },
    MuiDrawer: {
      paper: {
        backgroundColor: "#1e293b",
        borderRight: "1px solid rgba(148, 163, 184, 0.12)"
      }
    },
    MuiButton: {
      root: {
        textTransform: "none",
        fontWeight: 600,
        borderRadius: 8,
        letterSpacing: "0.01em"
      },
      containedPrimary: {
        boxShadow: "0 2px 8px rgba(99, 102, 241, 0.35)"
      },
      containedSecondary: {
        boxShadow: "none",
        backgroundColor: "rgba(251, 113, 133, 0.9)"
      }
    },
    MuiDivider: {
      root: {
        backgroundColor: "rgba(148, 163, 184, 0.15)"
      }
    }
  }
});

export default theme;
