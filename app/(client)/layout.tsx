import type { Metadata } from "next";
import "../globals.css";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/NavigationBar/Header";
import Footer from "@/components/Footer";

const raleway = localFont({
  src: "../fonts/Raleway.woff2",
  variable: "--font-raleway",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "HopShop",
  description: "An E-commerce store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${raleway.variable} antialiased`}>
          <Header />
          {children}
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
