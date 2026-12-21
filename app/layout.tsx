  import type { Metadata } from "next";
  import { Geist, Geist_Mono } from "next/font/google";
  import "./globals.css";
  import Navbar from "@/module/auth/nav/navBar";
  import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";

  const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
  });

  const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
  });

  export const metadata: Metadata = {
    title: "R-Craft Portfolio",

    description:
      "Explore R-Craft Digital's portfolio, creative web solutions, and digital services.",

    openGraph: {
      title: "R-Craft Portfolio",

    description:
      "Explore our portfolio, creative designs, and digital solutions.",

    type: "website",
    }
  };

  export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <AppRouterCacheProvider>
              <Navbar/>
              {children}
          </AppRouterCacheProvider>

        </body>
      </html>
    );
  }
