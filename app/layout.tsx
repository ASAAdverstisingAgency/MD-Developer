import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import ContentAlign from "@/components/ContentAlign";
import { site } from "@/lib/site";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";

config.autoAddCss = false;

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MD Developers | Land to Landmark",
  description: site.description,
  verification: {
    google: "Xs0jLTCJDopoQBkEGE7O4vkAgsZoCfH5T1K7Jdb0ZLk",
  },
  icons: {
    icon: [
      {
        url: "/images/MD_Developer_site_icon.png",
        type: "image/png",
        sizes: "32x32",
      },
    ],
    shortcut: "/images/MD_Developer_site_icon.png",
    apple: "/images/MD_Developer_site_icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-offwhite font-sans text-charcoal">
        <ContentAlign />
        {children}
      </body>
    </html>
  );
}
