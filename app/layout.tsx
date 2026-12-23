import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import "./globals.css";

const font = Rethink_Sans({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  title: "Dinka hula caps",
  description: "Tall, structured hula caps covered in embroidery.",
};

// The frame around every page of the site.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
