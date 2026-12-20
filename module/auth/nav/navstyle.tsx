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
  height: "139px",

   /* STICKY NAVBAR */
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
    height: "auto",
    minHeight: "90px",
    padding: "20px 24px",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: "20px",
  },

  [theme.breakpoints.down("sm")]: {
    padding: "16px",
    gap: "16px",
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

  [theme.breakpoints.down("sm")]: {
    width: "90px",
  },
}));

/* =====================================
   NAVIGATION LINKS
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
    order: 3,
    flex: "0 0 100%",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "24px",
  },

  [theme.breakpoints.down("sm")]: {
    gap: "12px 18px",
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

  [theme.breakpoints.down("md")]: {
    fontSize: "16px",
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

/* =====================================
   GET QUOTE BUTTON
===================================== */

export const QuoteButton = styled(Button)(({ theme }) => ({
  width: "174px",
  height: "69px",

  flexShrink: 0,

  background: "var(--gradient-primary)",
  color: "#ffffff",

  borderRadius: "64px",

  fontSize: "19px",
  fontWeight: 600,
  textTransform: "none",

  whiteSpace: "nowrap",

  boxShadow: "none",

  transition: "transform 0.3s ease, box-shadow 0.3s ease",

  "&:hover": {
    background: "var(--gradient-primary)",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(124, 58, 237, 0.3)",
  },

  [theme.breakpoints.down("lg")]: {
    width: "155px",
    height: "58px",
    fontSize: "17px",
  },

  [theme.breakpoints.down("md")]: {
    width: "145px",
    height: "50px",
    fontSize: "15px",
  },

  [theme.breakpoints.down("sm")]: {
    width: "125px",
    height: "44px",
    fontSize: "13px",
  },
}));