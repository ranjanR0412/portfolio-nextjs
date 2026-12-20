"use client";

import { useState } from "react";
import QuoteDialog from "../quote/QuoteDialog";

import Image from "next/image";
import image from "../pictures/logo.png";

import {
  NavbarWrapper,
  LogoContainer,
  NavLinks,
  NavLink,
  QuoteButton,
} from "./navstyle";

export default function Navbar() {
  const [quoteOpen, setQuoteOpen] = useState(false);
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

      {/* NAVIGATION LINKS */}
      <NavLinks>

        <li>
          <NavLink href="#services">Services</NavLink>
        </li>

        <li>
          <NavLink href="#portfolio">Portfolio</NavLink>
        </li>

        <li>
          <NavLink href="#about">About</NavLink>
        </li>

        <li>
          <NavLink href="#contact">Contact</NavLink>
        </li>

      </NavLinks>

      {/* GET QUOTE BUTTON */}
      <QuoteButton
        onClick={() => setQuoteOpen(true)}
      >
      Get Quote
      </QuoteButton>

    </NavbarWrapper>
    <QuoteDialog
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
    />
    </>

  );
}
