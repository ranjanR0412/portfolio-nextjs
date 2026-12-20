"use client";

import image from "../pictures/R-CRAFT.png";
import Image from "next/image";

import CodeIcon from "@mui/icons-material/Code";
import PlayArrowOutlinedIcon from "@mui/icons-material/PlayArrowOutlined";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import {
  PageWrapper,
  PageContainer,
  ContentContainer,
  TextContainer,
  SubHeading,
  MainHeading,
  GradientHeading,
  Description,
  ActionButton,
  ImageContainer,
  ImagePlaceholder,

  // SERVICES SECTION
  ServicesWrapper,
  ServicesContainer,
  SectionSubHeading,
  SectionHeading,
  SectionDescription,
  ServicesGrid,
  ServiceCard,
  ServiceIcon,
  ServiceTitle,
  ServiceDescription,

  // SELECTED WORK SECTION
  WorkWrapper,
  WorkContainer,
  WorkGrid,
  WorkCard,
  WorkCategory,
  WorkTitle,
  WorkDescription,
  AboutWrapper,
  AboutContainer,
  AboutContent,
  AboutTitle,
  AboutDescription,
  ContactCard,
  ContactTitle,
  ContactDescription,
  ContactDetails,
  ContactButton,
  FooterWrapper,
  FooterContainer,
  FooterText,
} from "./portfoliostyle";

export default function Portfolio() {
  return (
    <>
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <PageWrapper>
        <PageContainer>

          {/* LEFT CONTENT */}
          <ContentContainer>
            <TextContainer>

              <SubHeading>
                YOUR CREATIVE DIGITAL PARTNER
              </SubHeading>

              <MainHeading>
                Create.
                <br />
                Transform.
                <br />

                <GradientHeading>
                  Elevate.
                </GradientHeading>
              </MainHeading>

              <Description>
                Modern digital solutions for businesses and
                creators — from polished websites to
                scroll-stopping videos and memorable graphics.
              </Description>

              <ActionButton href="#contact">
                Let's work together →
              </ActionButton>

            </TextContainer>
          </ContentContainer>

          {/* RIGHT CONTENT */}
          <ImageContainer>
            <ImagePlaceholder>
              <Image
                src={image}
                alt="R-Craft Digital Logo"
              />
            </ImagePlaceholder>
          </ImageContainer>

        </PageContainer>
      </PageWrapper>


      {/* =====================================
          WHAT WE DO SECTION
      ===================================== */}

      <ServicesWrapper id="services">
        <ServicesContainer>

          <SectionSubHeading>
            WHAT WE DO
          </SectionSubHeading>

          <SectionHeading>
            Creative services. Clear impact.
          </SectionHeading>

          <SectionDescription>
            Flexible digital support for small businesses,
            startups and content creators.
          </SectionDescription>

          {/* SERVICES CARDS */}
          <ServicesGrid>

            {/* WEBSITE DEVELOPMENT */}
            <ServiceCard>
              <ServiceIcon>
                <CodeIcon />
              </ServiceIcon>

              <ServiceTitle>
                Website Design & Development
              </ServiceTitle>

              <ServiceDescription>
                Responsive business websites, landing pages
                and personal portfolios designed to build trust.
              </ServiceDescription>
            </ServiceCard>

            {/* VIDEO EDITING */}
            <ServiceCard>
              <ServiceIcon>
                <PlayArrowOutlinedIcon />
              </ServiceIcon>

              <ServiceTitle>
                Video Editing
              </ServiceTitle>

              <ServiceDescription>
                Reels, Shorts and promotional videos with
                clean cuts, captions and engaging pacing.
              </ServiceDescription>
            </ServiceCard>

            {/* GRAPHIC DESIGN */}
            <ServiceCard>
              <ServiceIcon>
                <AutoAwesomeIcon />
              </ServiceIcon>

              <ServiceTitle>
                Graphic Design
              </ServiceTitle>

              <ServiceDescription>
                Social posts, promotional posters, banners
                and campaign creatives with a consistent look.
              </ServiceDescription>
            </ServiceCard>

          </ServicesGrid>

        </ServicesContainer>
      </ServicesWrapper>


      {/* =====================================
          SELECTED WORK SECTION
      ===================================== */}

      <WorkWrapper id="portfolio">
        <WorkContainer>

          <SectionSubHeading>
            SELECTED WORK
          </SectionSubHeading>

          <SectionHeading>
            Ideas brought to life.
          </SectionHeading>

          <SectionDescription>
            Add your best samples here. Clearly label self-initiated
            examples as concept projects.
          </SectionDescription>

          <WorkGrid>

            {/* PROJECT 1 */}
            <WorkCard>
              <WorkCategory>
                01 / WEB
              </WorkCategory>

              <WorkTitle>
                Restaurant Website
              </WorkTitle>

              <WorkDescription>
                Concept project · Responsive design
              </WorkDescription>
            </WorkCard>

            {/* PROJECT 2 */}
            <WorkCard>
              <WorkCategory>
                02 / VIDEO
              </WorkCategory>

              <WorkTitle>
                Product Promo Reel
              </WorkTitle>

              <WorkDescription>
                Concept project · Short-form edit
              </WorkDescription>
            </WorkCard>

            {/* PROJECT 3 */}
            <WorkCard>
              <WorkCategory>
                03 / DESIGN
              </WorkCategory>

              <WorkTitle>
                Social Campaign
              </WorkTitle>

              <WorkDescription>
                Concept project · Brand creatives
              </WorkDescription>
            </WorkCard>

          </WorkGrid>

        </WorkContainer>
      </WorkWrapper>

      {/* =====================================
          ABOUT & CONTACT SECTION
      ===================================== */}

      <AboutWrapper id="about">
        <AboutContainer>

          {/* LEFT: ABOUT R-CRAFT */}
          <AboutContent>

            <SectionSubHeading>
              ABOUT R-CRAFT
            </SectionSubHeading>

            <AboutTitle>
              Thoughtful creativity, made practical.
            </AboutTitle>

            <AboutDescription>
              R-Craft Digital helps brands show up confidently
              online through useful websites, engaging video
              and consistent visual design. We keep communication
              clear, timelines realistic and deliverables
              focused on your goals.
            </AboutDescription>

          </AboutContent>

          {/* RIGHT: CONTACT CARD */}
          <ContactCard id="contact">

            <SectionSubHeading>
              START A PROJECT
            </SectionSubHeading>

            <ContactTitle>
              Let&apos;s build something great.
            </ContactTitle>

            <ContactDescription>
              Tell us what you&apos;re planning. Add your real
              contact details below before publishing this site.
            </ContactDescription>

            <ContactDetails>

              <p>
                <strong>Email:</strong> rcraftdigital04@gmail.com
              </p>

              <p>
                <strong>WhatsApp:</strong> 7992461393
              </p>

              <p>
                <strong>Instagram:</strong> @YOUR-INSTAGRAM-HANDLE
              </p>

            </ContactDetails>

            <ContactButton href="mailto:rcraftdigital04@gmail.com">
              Email R-Craft →
            </ContactButton>

          </ContactCard>

        </AboutContainer>
      </AboutWrapper>


      {/* =====================================
          FOOTER SECTION
      ===================================== */}

      <FooterWrapper>
        <FooterContainer>

          <FooterText>
            © 2026 R-Craft Digital. Create. Transform. Elevate.
          </FooterText>

        </FooterContainer>
      </FooterWrapper>


    </>
  );
}