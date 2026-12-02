import { Dancing_Script } from "next/font/google";
import "./globals.css";

const scriptFont = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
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
    <html lang="en" className={scriptFont.variable}>
      <body>{children}</body>
    </html>
  );
}
