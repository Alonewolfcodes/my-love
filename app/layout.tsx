import { Dancing_Script, Kalam } from "next/font/google";
import "./globals.css";

const scriptFont = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
});

// Handwritten font with Hindi (Devanagari) letters
const hindiFont = Kalam({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-hindi",
});

export const metadata = {
  title: "For You ❤️",
  description: "Made with Love",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${scriptFont.variable} ${hindiFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
