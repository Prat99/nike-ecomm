import type { Metadata } from "next";
import {Jost} from 'next/font/google';
import "./globals.css";

const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '500', '700'], // choose what you need
  variable: '--font-jost',       // optional: for Tailwind/custom CSS
})



export const metadata: Metadata = {
  title: "Nike Store",
  description: "An ecomm app for Nike shoes",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
