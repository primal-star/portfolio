import type { Metadata } from "next";
import { Sora, Ubuntu } from "next/font/google";
import "./globals.css";
import GlobalNav from "./components/GlobalNav";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Wylisse Cérénic Santos — Fullstack Developer",
  description:
    "Fullstack Developer specializing in Java, TypeScript, React, Next.js, and Spring Boot. Building clean, robust applications with a passion for 3D experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${ubuntu.variable} antialiased`}>
        <GlobalNav />
        {children}
      </body>
    </html>
  );
}
