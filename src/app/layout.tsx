import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "padaria",
  description: "padaria em next",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
