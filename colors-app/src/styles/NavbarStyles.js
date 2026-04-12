import sizes from "./sizes";

export default {
  Navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    height: "6vh",
    minHeight: 48,
    paddingLeft: "0.5rem",
    paddingRight: "0.5rem",
    backgroundColor: "#1e293b",
    borderBottom: "1px solid rgba(148, 163, 184, 0.12)",
    boxShadow: "0 4px 24px rgba(15, 23, 42, 0.35)",
    color: "#f1f5f9",
    "& span": {
      color: "inherit"
    }
  },
  logo: {
    marginRight: "15px",
    padding: "0 14px",
    fontSize: "17px",
    fontWeight: 700,
    backgroundColor: "transparent",
    fontFamily: "inherit",
    height: "100%",
    display: "flex",
    alignItems: "center",
    borderRight: "1px solid rgba(148, 163, 184, 0.15)",
    "& a": {
      textDecoration: "none",
      color: "#e2e8f0",
      letterSpacing: "-0.02em"
    },
    [sizes.down("xs")]: {
      display: "none"
    }
  },
  levelBlock: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "8px"
  },
  levelLabel: {
    color: "#94a3b8",
    fontSize: "0.875rem",
    fontWeight: 500
  },
  slider: {
    width: "340px",
    margin: "0 10px",
    display: "inline-block",
    "& .rc-slider-track": {
      backgroundColor: "rgba(129, 140, 248, 0.35)"
    },
    "& .rc-slider-rail": {
      height: "8px",
      backgroundColor: "rgba(148, 163, 184, 0.25)",
      borderRadius: 4
    },
    "& .rc-slider-handle, .rc-slider-handle:active, .rc-slider-handle:focus,.rc-slider-handle:hover": {
      backgroundColor: "#818cf8",
      outline: "none",
      border: "2px solid #c7d2fe",
      boxShadow: "0 2px 8px rgba(99, 102, 241, 0.45)",
      width: "14px",
      height: "14px",
      marginLeft: "-7px",
      marginTop: "-3px"
    },
    [sizes.down("sm")]: {
      width: "150px"
    }
  },
  selectContainer: {
    marginLeft: "auto",
    marginRight: "1rem",
    color: "#e2e8f0",
    "& .MuiInput-root": {
      color: "#e2e8f0"
    },
    "& .MuiInput-underline:before": {
      borderBottomColor: "rgba(148, 163, 184, 0.4)"
    },
    "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
      borderBottomColor: "rgba(129, 140, 248, 0.6)"
    },
    "& .MuiSelect-icon": {
      color: "#94a3b8"
    }
  }
};
