import type { Metadata } from "next";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import WhatsAppFloat from "./whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lulu Kaya",
  description: "Lulu Kaya website rebuild",
  icons: {
    icon: "/reference/img/lk-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}