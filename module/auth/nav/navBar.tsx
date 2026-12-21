"use client";

import { useState } from "react";

import QuoteDialog from "../quote/QuoteDialog";

import Image from "next/image";
import image from "../pictures/logo.png";

import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import {
  NavbarWrapper,
  LogoContainer,
  NavLinks,
  NavLink,
  QuoteButton,
  MobileMenuButton,
  MobileMenuContainer,
  MobileMenuHeader,
  MobileNavLinks,
  MobileNavLink,
  MobileQuoteContainer,
} from "./navstyle";

export default function Navbar() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMenuOpen = () => {
    setMobileOpen(true);
  };

  const handleMenuClose = () => {
    setMobileOpen(false);
  };

  const handleQuoteOpen = () => {
    setMobileOpen(false);
    setQuoteOpen(true);
  };

  return (
    <>
      <NavbarWrapper>

        {/* LOGO */}
        <LogoContainer>
          <Image
            src={image}
            alt="R-Craft Logo"
            priority
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </LogoContainer>

        {/* DESKTOP NAVIGATION LINKS */}
        <NavLinks>

          <li>
            <NavLink href="#services">
              Services
            </NavLink>
          </li>

          <li>
            <NavLink href="#portfolio">
              Portfolio
            </NavLink>
          </li>

          <li>
            <NavLink href="#about">
              About
            </NavLink>
          </li>

          <li>
            <NavLink href="#contact">
              Contact
            </NavLink>
          </li>

        </NavLinks>

        {/* DESKTOP GET QUOTE BUTTON */}
        <QuoteButton
          onClick={handleQuoteOpen}
        >
          Get Quote
        </QuoteButton>

        {/* MOBILE HAMBURGER BUTTON */}
        <MobileMenuButton>

          <IconButton
            onClick={handleMenuOpen}
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            sx={{
              color: "var(--nav-text)",
            }}
          >
            <MenuIcon fontSize="large" />
          </IconButton>

        </MobileMenuButton>

      </NavbarWrapper>

      {/* MOBILE NAVIGATION DRAWER */}
      <Drawer
        id="mobile-navigation"
        anchor="right"
        open={mobileOpen}
        onClose={handleMenuClose}
        slotProps={{
          paper: {
            sx: {
              width: "min(300px, 85vw)",
              backgroundColor: "var(--surface-nav)",
            },
          },
        }}
      >

        <MobileMenuContainer>

          {/* CLOSE BUTTON */}
          <MobileMenuHeader>

            <IconButton
              onClick={handleMenuClose}
              aria-label="Close navigation menu"
              sx={{
                color: "var(--nav-text)",
              }}
            >
              <CloseIcon />
            </IconButton>

          </MobileMenuHeader>

          {/* MOBILE NAVIGATION LINKS */}
          <MobileNavLinks>

            <li>
              <MobileNavLink
                href="#services"
                onClick={handleMenuClose}
              >
                Services
              </MobileNavLink>
            </li>

            <li>
              <MobileNavLink
                href="#portfolio"
                onClick={handleMenuClose}
              >
                Portfolio
              </MobileNavLink>
            </li>

            <li>
              <MobileNavLink
                href="#about"
                onClick={handleMenuClose}
              >
                About
              </MobileNavLink>
            </li>

            <li>
              <MobileNavLink
                href="#contact"
                onClick={handleMenuClose}
              >
                Contact
              </MobileNavLink>
            </li>

          </MobileNavLinks>

          {/* MOBILE GET QUOTE BUTTON */}
          <MobileQuoteContainer>

            <QuoteButton
              onClick={handleQuoteOpen}
            >
              Get Quote
            </QuoteButton>

          </MobileQuoteContainer>

        </MobileMenuContainer>

      </Drawer>

      {/* EXISTING QUOTE DIALOG */}
      <QuoteDialog
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
      />

    </>
  );
}