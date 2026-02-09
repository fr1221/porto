import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import MouseGlow from "@/components/MouseGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Fakhri Pratama | Fullstack Developer",
  description: "Senior Software Engineer specializing in high-performance web applications and premium digital experiences.",
  keywords: ["Software Engineer", "Frontend", "React", "Next.js", "Portfolio"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground selection:bg-accent/30 selection:text-accent`}
      >
        <MouseGlow />
        {children}
      </body>
    </html>
  );
}

