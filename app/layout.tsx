import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FitMirror AI | 3D Avatar Fit Preview",
  description: "Experience the future of fashion with interactive 3D avatar fitting room.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#050505] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
