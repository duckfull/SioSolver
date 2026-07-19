import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SioSolver - hCaptcha Solving API",
  description: "A fast, reliable hCaptcha solving API backed by a multi-worker cluster.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&family=Geist:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-background font-body-base overflow-x-hidden selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}