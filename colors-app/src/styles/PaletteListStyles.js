import sizes from "./sizes";

export default {
  "@global": {
    ".fade-exit": {
      opacity: 1
    },
    ".fade-exit-active": {
      opacity: 0,
      transition: "opacity 500ms ease-out"
    }
  },
  root: {
    height: "100vh",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    backgroundColor: "#0f172a",
    backgroundImage:
      "radial-gradient(ellipse 120% 80% at 50% -20%, rgba(129, 140, 248, 0.25), transparent 50%), radial-gradient(ellipse 80% 50% at 100% 100%, rgba(45, 212, 191, 0.12), transparent 45%), linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
    overflow: "auto",
    paddingBottom: "3rem"
  },
  heading: {
    fontSize: "2.25rem",
    fontWeight: 700,
    letterSpacing: "-0.03em",
    margin: 0,
    background: "linear-gradient(135deg, #c7d2fe 0%, #5eead4 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text"
  },
  container: {
    width: "50%",
    display: "flex",
    alignItems: "flex-start",
    flexDirection: "column",
    flexWrap: "wrap",
    [sizes.down("xl")]: {
      width: "80%"
    },
    [sizes.down("xs")]: {
      width: "75%"
    }
  },
  nav: {
    display: "flex",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.5rem",
    paddingTop: "1.5rem",
    flexWrap: "wrap",
    gap: "1rem"
  },
  createLink: {
    padding: "10px 20px",
    borderRadius: 10,
    border: "1px solid rgba(129, 140, 248, 0.45)",
    color: "#c7d2fe",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "0.95rem",
    transition: "background 0.2s ease, border-color 0.2s ease, transform 0.15s ease",
    "&:hover": {
      background: "rgba(129, 140, 248, 0.12)",
      borderColor: "#818cf8",
      transform: "translateY(-1px)"
    }
  },
  palettes: {
    boxSizing: "border-box",
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(3, 30%)",
    gridGap: "2.5rem",
    [sizes.down("md")]: {
      gridTemplateColumns: "repeat(2, 50%)"
    },
    [sizes.down("xs")]: {
      gridTemplateColumns: "repeat(1, 100%)",
      gridGap: "1.4rem"
    }
  }
};
