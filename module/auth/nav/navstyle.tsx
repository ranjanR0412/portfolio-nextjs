"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";

import { styled } from "@mui/material/styles";


/* =====================================
   NAVBAR
===================================== */

export const NavbarWrapper = styled("nav")(({ theme }) => ({
  width: "100%",
  height: "99px",

  position: "sticky",
  top: 0,
  zIndex: 1200,

  backgroundColor: "var(--surface-nav)",
  borderBottom: "1px solid var(--text-primary)",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  padding: "0 80px",
  boxSizing: "border-box",

  [theme.breakpoints.down("lg")]: {
    padding: "0 40px",
  },

  [theme.breakpoints.down("md")]: {
    height: "80px",
    padding: "0 24px",
    flexWrap: "nowrap",
    gap: "0",
  },

  [theme.breakpoints.down("sm")]: {
    height: "70px",
    padding: "0 16px",
  },
}));


/* =====================================
   LOGO CONTAINER
===================================== */

export const LogoContainer = styled(Box)(({ theme }) => ({
  width: "119px",
  flexShrink: 0,

  display: "flex",
  alignItems: "center",

  "& img": {
    maxWidth: "100%",
    height: "auto",
  },

  [theme.breakpoints.down("md")]: {
    width: "105px",
  },

  [theme.breakpoints.down("sm")]: {
    width: "90px",
  },
}));


/* =====================================
   DESKTOP NAVIGATION LINKS
===================================== */

export const NavLinks = styled("ul")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  gap: "49px",
  flex: 1,

  margin: 0,
  padding: 0,
  listStyle: "none",

  minWidth: 0,

  [theme.breakpoints.down("lg")]: {
    gap: "25px",
  },

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));


/* =====================================
   INDIVIDUAL NAVIGATION LINK
===================================== */

export const NavLink = styled(Link)(({ theme }) => ({
  fontSize: "22px",

  color: "var(--nav-text)",
  textDecoration: "none",

  whiteSpace: "nowrap",

  transition: "color 0.3s ease",

  "&:hover": {
    color: "var(--nav-hover)",
    textDecoration: "none",
  },

  [theme.breakpoints.down("lg")]: {
    fontSize: "18px",
  },
}));


/* =====================================
   GET QUOTE BUTTON
===================================== */

export const QuoteButton = styled(Button)(({ theme }) => ({
  width: "144px",
  height: "59px",

  flexShrink: 0,

  background: "var(--gradient-primary)",
  color: "#ffffff",

  borderRadius: "64px",

  fontSize: "19px",
  fontWeight: 600,
  textTransform: "none",

  whiteSpace: "nowrap",

  boxShadow: "none",

  transition:
    "transform 0.3s ease, box-shadow 0.3s ease",

  "&:hover": {
    background: "var(--gradient-primary)",
    transform: "translateY(-2px)",
    boxShadow:
      "0 8px 20px rgba(124, 58, 237, 0.3)",
  },

  [theme.breakpoints.down("lg")]: {
    width: "155px",
    height: "58px",
    fontSize: "17px",
  },

  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));


/* =====================================
   MOBILE HAMBURGER BUTTON
===================================== */

export const MobileMenuButton = styled(Box)(({ theme }) => ({
  display: "none",

  alignItems: "center",
  justifyContent: "center",

  [theme.breakpoints.down("md")]: {
    display: "flex",
  },
}));


/* =====================================
   MOBILE MENU CONTAINER
===================================== */

export const MobileMenuContainer = styled(Box)(() => ({
  width: "100%",
  height: "100%",

  padding: "20px",

  boxSizing: "border-box",

  display: "flex",
  flexDirection: "column",

  backgroundColor: "var(--surface-nav)",
}));


/* =====================================
   MOBILE MENU HEADER
===================================== */

export const MobileMenuHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",

  marginBottom: "30px",
}));


/* =====================================
   MOBILE NAVIGATION LINKS
===================================== */

export const MobileNavLinks = styled("ul")(() => ({
  display: "flex",
  flexDirection: "column",

  gap: "10px",

  margin: 0,
  padding: 0,

  listStyle: "none",
}));


/* =====================================
   MOBILE INDIVIDUAL LINKS
===================================== */

export const MobileNavLink = styled(Link)(() => ({
  display: "block",

  padding: "14px 16px",

  fontSize: "17px",
  fontWeight: 500,

  color: "var(--nav-text)",
  textDecoration: "none",

  borderRadius: "8px",

  transition:
    "background-color 0.3s ease, color 0.3s ease",

  "&:hover": {
    color: "var(--nav-hover)",
    backgroundColor: "rgba(124, 58, 237, 0.08)",
    textDecoration: "none",
  },
}));

/* =====================================
   MOBILE GET QUOTE CONTAINER
===================================== */

export const MobileQuoteContainer = styled(Box)(() => ({
  marginTop: "30px",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "100%",

  "& button": {
    display: "flex",
    width: "100%",
    height: "50px",
    fontSize: "15px",
  },
}));
