export default {
  root: {
    backgroundColor: "rgba(30, 41, 59, 0.65)",
    border: "1px solid rgba(148, 163, 184, 0.18)",
    borderRadius: "12px",
    padding: "0.65rem",
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    boxShadow: "0 8px 32px rgba(15, 23, 42, 0.4)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 16px 40px rgba(15, 23, 42, 0.55)",
      borderColor: "rgba(129, 140, 248, 0.35)"
    },
    "&:hover svg": {
      opacity: 1
    }
  },
  colors: {
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    height: "150px",
    width: "100%",
    borderRadius: "8px",
    overflow: "hidden"
  },
  title: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    margin: "0",
    color: "#e2e8f0",
    paddingTop: "0.6rem",
    fontSize: "0.95rem",
    fontWeight: 600,
    position: "relative",
    letterSpacing: "-0.01em"
  },
  emoji: {
    marginLeft: "0.5rem",
    fontSize: "1.5rem"
  },
  miniColor: {
    height: "25%",
    width: "20%",
    display: "inline-block",
    margin: "0 auto",
    position: "relative",
    marginBottom: "-3.5px"
  },
  deleteIcon: {
    color: "white",
    backgroundColor: "rgba(251, 113, 133, 0.95)",
    width: "20px",
    height: "20px",
    position: "absolute",
    right: "0px",
    top: "0px",
    padding: "10px",
    zIndex: 10,
    opacity: 0,
    transition: "opacity 0.2s ease"
  }
};
