import sizes from "./sizes";
export default {
  Palette: {
    height: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  colors: {
    height: "90%"
  },
  goBack: {
    width: "20%",
    height: "50%",
    margin: "0 auto",
    display: "inline-block",
    position: "relative",
    cursor: "pointer",
    marginBottom: "-3.5px",
    opacity: 1,
    backgroundColor: "#0f172a",
    "& a": {
      color: "#f1f5f9",
      width: "120px",
      height: "34px",
      position: "absolute",
      display: "inline-block",
      top: "50%",
      left: "50%",
      marginLeft: "-60px",
      marginTop: "-17px",
      textAlign: "center",
      outline: "none",
      background: "rgba(129, 140, 248, 0.25)",
      fontSize: "0.8rem",
      fontWeight: 600,
      lineHeight: "34px",
      textTransform: "uppercase",
      border: "1px solid rgba(129, 140, 248, 0.45)",
      borderRadius: 8,
      textDecoration: "none",
      letterSpacing: "0.06em",
      transition: "background 0.2s ease, transform 0.15s ease",
      "&:hover": {
        background: "rgba(129, 140, 248, 0.4)"
      }
    },
    [sizes.down("lg")]: {
      width: "25%",
      height: "33.3333%"
    },
    [sizes.down("md")]: {
      width: "50%",
      height: "20%"
    },
    [sizes.down("xs")]: {
      width: "100%",
      height: "10%"
    }
  }
};
