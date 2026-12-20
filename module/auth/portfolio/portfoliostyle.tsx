"use client";

import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

/* =====================================
   PAGE OUTLINE
===================================== */

export const PageWrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  minWidth: 0,
  minHeight: "calc(100vh - 91px)",

  background: "var(--gradient-page)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  overflow: "hidden",
  boxSizing: "border-box",

  [theme.breakpoints.down("md")]: {
    minHeight: "auto",
    padding: "70px 0",
  },
}));

/* =====================================
   MAIN PAGE CONTAINER
===================================== */

export const PageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1400px",
  minWidth: 0,

  padding: "60px 32px",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  gap: "50px",

  boxSizing: "border-box",

  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    alignItems: "flex-start",
    padding: "30px 24px",
    gap: "60px",
  },
}));

/* =====================================
   LEFT CONTENT CONTAINER
===================================== */

export const ContentContainer = styled(Box)(({ theme }) => ({
  flex: 1,

  width: "100%",
  minWidth: 0,
  maxWidth: "700px",

  display: "flex",
  flexDirection: "column",
  justifyContent: "center",

  [theme.breakpoints.down("md")]: {
    maxWidth: "100%",
  },
}));

/* =====================================
   TEXT CONTAINER
===================================== */

export const TextContainer = styled(Box)(() => ({
  width: "100%",

  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
}));

/* =====================================
   SMALL HEADING
===================================== */

export const SubHeading = styled(Typography)(({ theme }) => ({
  fontSize: "14px",
  fontWeight: 700,
  letterSpacing: "3px",

  color: "var(--portfolio-accent-text)",

  marginBottom: "26px",

  [theme.breakpoints.down("sm")]: {
    fontSize: "11px",
    letterSpacing: "2px",
  },
}));

/* =====================================
   MAIN HEADING
===================================== */

export const MainHeading = styled("h1")(({ theme }) => ({
  fontSize: "86px",
  fontWeight: 800,

  lineHeight: 1.04,
  letterSpacing: "-2px",

  color: "var(--portfolio-hero-heading)",

  marginBottom: "28px",

  [theme.breakpoints.down("lg")]: {
    fontSize: "72px",
  },

  [theme.breakpoints.down("md")]: {
    fontSize: "60px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "clamp(36px, 9vw, 48px)",
    letterSpacing: "-1px",
  },
}));

/* =====================================
   GRADIENT HEADING
===================================== */

export const GradientHeading = styled("span")(() => ({
  display: "inline-block",

  background: "var(--gradient-primary)",

  backgroundClip: "text",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

/* =====================================
   DESCRIPTION
===================================== */

export const Description = styled(Typography)(({ theme }) => ({
  fontSize: "20px",
  lineHeight: 1.7,

  color: "var(--portfolio-text-secondary)",

  maxWidth: "680px",
  marginBottom: "26px",

  [theme.breakpoints.down("sm")]: {
    fontSize: "16px",
    lineHeight: 1.6,
  },
}));

/* =====================================
   ACTION BUTTON
===================================== */

export const ActionButton = styled(Button)(() => ({
  background: "var(--gradient-primary)",

  color: "var(--button-text)",

  borderRadius: "50px",
  padding: "13px 26px",

  fontSize: "17px",
  fontWeight: 700,

  textTransform: "none",

  boxShadow: "none",

  transition:
    "transform 0.3s ease, box-shadow 0.3s ease",

  "&:hover": {
    background: "var(--gradient-primary)",

    transform: "translateY(-3px)",

    boxShadow: "var(--shadow-button-hover)",
  },
}));

/* =====================================
   RIGHT IMAGE CONTAINER
===================================== */

export const ImageContainer = styled(Box)(({ theme }) => ({
  flex: 1,

  width: "100%",
  maxWidth: "570px",

  minHeight: "100px",

  borderRadius: "28px",

  background: "var(--portfolio-image-bg)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  boxSizing: "border-box",

  boxShadow: "var(--shadow-image-container)",

  [theme.breakpoints.down("md")]: {
    maxWidth: "100%",
  },
}));

/* =====================================
   IMAGE PLACEHOLDER
===================================== */

export const ImagePlaceholder = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "100px",

  overflow: "hidden",

  background: "var(--portfolio-image-bg)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  boxSizing: "border-box",

  borderRadius: "38px",

  boxShadow: "var(--shadow-image-box)",

  [theme.breakpoints.down("sm")]: {
    padding: "20px",
    borderRadius: "20px",
  },
}));

/* =====================================
   SERVICES SECTION OUTLINE
===================================== */

export const ServicesWrapper = styled(Box)(() => ({
  width: "100%",

  backgroundColor: "var(--portfolio-bg-main)",

  padding: "100px 0",

  boxSizing: "border-box",
}));

/* =====================================
   SERVICES MAIN CONTAINER
===================================== */

export const ServicesContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1350px",

  margin: "0 auto",
  padding: "0 32px",

  boxSizing: "border-box",

  [theme.breakpoints.down("sm")]: {
    padding: "0 20px",
  },
}));

/* =====================================
   SECTION SUBHEADING
===================================== */

export const SectionSubHeading = styled("h3")(() => ({
  fontSize: "54px",
  fontWeight: 900,

  color: "var(--portfolio-accent-text)",

  letterSpacing: "3.5px",

  margin: "0 0 14px 0",
}));

/* =====================================
   SECTION MAIN HEADING
===================================== */

export const SectionHeading = styled("h2")(({ theme }) => ({
  fontSize: "40px",
  fontWeight: 800,

  color: "var(--portfolio-heading)",

  lineHeight: 1.2,

  margin: "0 0 30px 0",

  [theme.breakpoints.down("sm")]: {
    fontSize: "30px",
  },
}));

/* =====================================
   SECTION DESCRIPTION
===================================== */

export const SectionDescription = styled(Typography)(() => ({
  fontSize: "20px",

  color: "var(--portfolio-text-secondary)",

  lineHeight: 1.7,

  marginBottom: "36px",
}));

/* =====================================
   SERVICES GRID
===================================== */

export const ServicesGrid = styled(Box)(({ theme }) => ({
  width: "100%",

  display: "grid",

  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",

  gap: "20px",

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

/* =====================================
   SERVICE CARD
===================================== */

export const ServiceCard = styled(Box)(() => ({
  width: "100%",
  minWidth: 0,

  backgroundColor: "var(--portfolio-card-bg)",

  border: "1px solid var(--portfolio-border)",

  borderRadius: "22px",

  padding: "30px",

  boxSizing: "border-box",

  display: "flex",
  flexDirection: "column",

  transition:
    "transform 0.3s ease, border-color 0.3s ease",

  "&:hover": {
    transform: "translateY(-6px)",

    borderColor: "var(--portfolio-border-hover)",
  },
}));

/* =====================================
   SERVICE ICON
===================================== */

export const ServiceIcon = styled(Box)(() => ({
  color: "var(--portfolio-accent-text)",

  marginBottom: "28px",

  display: "flex",
  alignItems: "center",

  "& .MuiSvgIcon-root": {
    fontSize: "32px",
  },
}));

/* =====================================
   SERVICE TITLE
===================================== */

export const ServiceTitle = styled("h3")(() => ({
  fontSize: "24px",

  fontWeight: 700,

  color: "var(--portfolio-heading)",

  lineHeight: 1.4,

  margin: "0 0 16px 0",
}));

/* =====================================
   SERVICE DESCRIPTION
===================================== */

export const ServiceDescription = styled(Typography)(() => ({
  fontSize: "19px",

  lineHeight: 1.7,

  color: "var(--portfolio-text-secondary)",
}));

/* =====================================
   SELECTED WORK PAGE OUTLINE
===================================== */

export const WorkWrapper = styled(Box)(() => ({
  width: "100%",

  backgroundColor: "var(--portfolio-bg-secondary)",

  padding: "100px 0",

  boxSizing: "border-box",
}));

/* =====================================
   SELECTED WORK CONTAINER
===================================== */

export const WorkContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1350px",

  margin: "0 auto",
  padding: "0 32px",

  boxSizing: "border-box",

  [theme.breakpoints.down("md")]: {
    padding: "0 24px",
  },

  [theme.breakpoints.down("sm")]: {
    padding: "0 20px",
  },
}));

/* =====================================
   SELECTED WORK GRID
===================================== */

export const WorkGrid = styled(Box)(({ theme }) => ({
  width: "100%",

  display: "grid",

  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",

  gap: "18px",

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "1fr",
  },
}));

/* =====================================
   WORK CARD
===================================== */

export const WorkCard = styled(Box)(() => ({
  minWidth: 0,
  minHeight: "170px",

  padding: "22px 20px",

  borderRadius: "18px",

  border: "1px solid var(--portfolio-border-light)",

  background: "var(--gradient-work-card)",

  boxSizing: "border-box",

  display: "flex",
  flexDirection: "column",

  transition:
    "transform 0.3s ease, border-color 0.3s ease",

  "&:hover": {
    transform: "translateY(-5px)",

    borderColor: "var(--portfolio-border-hover)",
  },
}));

/* =====================================
   WORK CATEGORY
===================================== */

export const WorkCategory = styled("span")(() => ({
  fontSize: "24px",
  fontWeight: 600,

  color: "var(--portfolio-accent-text)",

  letterSpacing: "1px",

  marginBottom: "22px",
}));

/* =====================================
   WORK TITLE
===================================== */

export const WorkTitle = styled("h3")(() => ({
  fontSize: "19px",
  fontWeight: 700,

  color: "var(--portfolio-heading)",

  lineHeight: 1.4,

  margin: "0 0 20px 0",
}));

/* =====================================
   WORK DESCRIPTION
===================================== */

export const WorkDescription = styled(Typography)(() => ({
  fontSize: "17px",

  lineHeight: 1.6,

  color: "var(--portfolio-text-primary)",
}));

/* =====================================
   ABOUT SECTION WRAPPER
===================================== */

export const AboutWrapper = styled(Box)(() => ({
  width: "100%",

  backgroundColor: "var(--portfolio-bg-main)",

  padding: "70px 0",

  boxSizing: "border-box",
}));

/* =====================================
   ABOUT MAIN CONTAINER
===================================== */

export const AboutContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: "1140px",

  margin: "0 auto",
  padding: "0 32px",

  display: "grid",

  gridTemplateColumns: "1fr 1fr",

  alignItems: "start",

  gap: "65px",

  boxSizing: "border-box",

  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: "40px",
  },

  [theme.breakpoints.down("sm")]: {
    padding: "0 20px",
  },
}));

/* =====================================
   ABOUT CONTENT
===================================== */

export const AboutContent = styled(Box)(() => ({
  width: "100%",
  minWidth: 0,

  paddingTop: "4px",
}));

/* =====================================
   ABOUT TITLE
===================================== */

export const AboutTitle = styled("h2")(({ theme }) => ({
  fontSize: "30px",
  fontWeight: 800,

  lineHeight: 1.45,

  color: "var(--portfolio-heading)",

  margin: "0 0 20px 0",

  [theme.breakpoints.down("sm")]: {
    fontSize: "28px",
  },
}));

/* =====================================
   ABOUT DESCRIPTION
===================================== */

export const AboutDescription = styled(Typography)(() => ({
  fontSize: "19px",

  lineHeight: 1.7,

  color: "var(--portfolio-text-secondary)",
}));

/* =====================================
   CONTACT CARD
===================================== */

export const ContactCard = styled(Box)(({ theme }) => ({
  width: "100%",
  minWidth: 0,

  padding: "28px 26px",

  borderRadius: "20px",

  border: "1px solid var(--portfolio-border)",

  backgroundColor: "var(--portfolio-card-bg)",

  boxSizing: "border-box",

  [theme.breakpoints.down("sm")]: {
    padding: "24px 20px",
  },
}));

/* =====================================
   CONTACT TITLE
===================================== */

export const ContactTitle = styled("h2")(({ theme }) => ({
  fontSize: "30px",
  fontWeight: 800,

  color: "var(--portfolio-heading)",

  lineHeight: 1.3,

  margin: "0 0 22px 0",

  [theme.breakpoints.down("sm")]: {
    fontSize: "27px",
  },
}));

/* =====================================
   CONTACT DESCRIPTION
===================================== */

export const ContactDescription = styled(Typography)(() => ({
  fontSize: "17px",

  lineHeight: 1.7,

  color: "var(--portfolio-text-secondary)",

  marginBottom: "18px",
}));

/* =====================================
   CONTACT DETAILS
===================================== */

export const ContactDetails = styled(Box)(() => ({
  color: "var(--portfolio-text-secondary)",

  fontSize: "16px",

  lineHeight: 1.6,

  marginBottom: "18px",

  overflowWrap: "anywhere",

  "& p": {
    margin: "0 0 16px 0",
  },

  "& strong": {
    fontWeight: 900,
  },
}));

/* =====================================
   CONTACT BUTTON
===================================== */

export const ContactButton = styled(Button)(() => ({
  background: "var(--gradient-primary)",

  color: "var(--button-text)",

  borderRadius: "50px",

  justifyContent: "center",

  padding: "11px 20px",

  fontSize: "15px",
  fontWeight: 700,

  textTransform: "none",

  boxShadow: "none",

  "&:hover": {
    background: "var(--gradient-primary)",

    transform: "translateY(-2px)",

    boxShadow: "var(--shadow-contact-hover)",
  },
}));

/* =====================================
   FOOTER WRAPPER
===================================== */

export const FooterWrapper = styled(Box)(() => ({
  width: "100%",

  backgroundColor: "var(--portfolio-bg-main)",

  borderTop: "1px solid var(--portfolio-border)",

  padding: "24px 0",

  boxSizing: "border-box",
}));

/* =====================================
   FOOTER CONTAINER
===================================== */

export const FooterContainer = styled(Box)(({ theme }) => ({
  width: "100%",

  maxWidth: "1140px",

  margin: "0 auto",
  padding: "0 32px",

  boxSizing: "border-box",

  [theme.breakpoints.down("sm")]: {
    padding: "0 20px",
  },
}));

/* =====================================
   FOOTER TEXT
===================================== */

export const FooterText = styled(Typography)(() => ({
  fontSize: "14px",

  color: "var(--portfolio-text-secondary)",

  lineHeight: 1.6,
}));