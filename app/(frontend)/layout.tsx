import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import "@mantine/carousel/styles.css";
import { Drawer, MantineProvider } from "@mantine/core";

import localFont from "next/font/local";

import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";

// import { NavList } from "@/modules/homepage2/common/NavList";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const gotham = localFont({
  src: [
    {
      path: "../fonts/Gotham-Book.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Gotham-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/Gotham-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-gotham",
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sapana Store ",
  description: "Ecommerce app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={gotham.variable}>
      {/* <meta name="viewport" content="width=device-width, initial-scale=1.0"></meta> */}
      <body className={`antialiased`}>
        <MantineProvider
          theme={{
            fontFamily: "var(--font-gotham), sans-serif",
            headings: {
              fontFamily: "var(--font-gotham), sans-serif",
            },
          }}
        >
          <Notifications
            position="top-right"
            zIndex={1000}
            containerWidth="100%"
            styles={{
              root: {
                width: "100%",
                maxWidth: "360px",
              },
            }}
          />

          <div>{children}</div>
        </MantineProvider>
      </body>
    </html>
  );
}
