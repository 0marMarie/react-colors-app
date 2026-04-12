import chroma from "chroma-js";
import sizes from "./sizes";
export default {
  ColorBox: {
    width: "20%",
    height: props => (props.showingFullPalette ? "25%" : "50%"),
    margin: "0 auto",
    display: "inline-block",
    position: "relative",
    cursor: "pointer",
    marginBottom: "-3.5px",
    "&:hover button": {
      opacity: 1
    },
    [sizes.down("lg")]: {
      width: "25%",
      height: props => (props.showingFullPalette ? "20%" : "33.3333%")
    },
    [sizes.down("md")]: {
      width: "50%",
      height: props => (props.showingFullPalette ? "10%" : "20%")
    },
    [sizes.down("xs")]: {
      width: "100%",
      height: props => (props.showingFullPalette ? "5%" : "10%")
    }
  },
  copyText: {
    color: props =>
      chroma(props.background).luminance() >= 0.7 ? "black" : "white"
  },
  colorName: {
    color: props =>
      chroma(props.background).luminance() <= 0.08 ? "white" : "black"
  },
  seeMore: {
    color: props =>
      chroma(props.background).luminance() >= 0.7 ? "rgba(0,0,0,0.65)" : "white",
    background: "rgba(15, 23, 42, 0.35)",
    position: "absolute",
    border: "none",
    right: "8px",
    bottom: "8px",
    width: "64px",
    height: "32px",
    textAlign: "center",
    lineHeight: "32px",
    textTransform: "uppercase",
    borderRadius: 8,
    fontWeight: 600,
    fontSize: "0.75rem",
    letterSpacing: "0.05em"
  },
  copyButton: {
    color: props =>
      chroma(props.background).luminance() >= 0.7 ? "rgba(0,0,0,0.65)" : "white",
    width: "104px",
    height: "34px",
    position: "absolute",
    display: "inline-block",
    top: "50%",
    left: "50%",
    marginLeft: "-52px",
    marginTop: "-17px",
    textAlign: "center",
    outline: "none",
    background: "rgba(15, 23, 42, 0.4)",
    fontSize: "0.85rem",
    lineHeight: "34px",
    textTransform: "uppercase",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: 8,
    fontWeight: 600,
    letterSpacing: "0.04em",
    textDecoration: "none",
    opacity: 0,
    cursor: "pointer"
  },
  boxContent: {
    position: "absolute",
    width: "100%",
    left: "0px",
    bottom: "0px",
    padding: "12px 14px",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    fontSize: "11px",
    fontWeight: 600
  },
  copyOverlay: {
    opacity: "0",
    zIndex: "0",
    width: "100%",
    height: "100%",
    transition: "transform 0.6s ease-in-out",
    transform: "scale(0.1)"
  },
  showOverlay: {
    opacity: "1",
    transform: "scale(50)",
    zIndex: "10",
    position: "absolute"
  },
  copyMessage: {
    position: "fixed",
    left: "0",
    right: "0",
    top: "0",
    bottom: "0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    fontSize: "4rem",
    transform: "scale(0.1)",
    opacity: "0",
    color: "white",
    "& h1": {
      fontWeight: "600",
      textShadow: "0 2px 24px rgba(0,0,0,0.35)",
      background: "rgba(15, 23, 42, 0.35)",
      width: "100%",
      textAlign: "center",
      marginBottom: "0",
      padding: "1rem",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      [sizes.down("xs")]: {
        fontSize: "6rem"
      }
    },
    "& p": {
      fontSize: "2rem",
      fontWeight: "100"
    }
  },
  showMessage: {
    opacity: "1",
    transform: "scale(1)",
    zIndex: "25",
    transition: "all 0.4s ease-in-out",
    transitionDelay: "0.3s"
  }
};
