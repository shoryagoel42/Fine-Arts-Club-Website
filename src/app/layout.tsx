import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fine Arts Club | IIT Kanpur",
  description: "The official website of the Fine Arts Club, IIT Kanpur. Showcasing sketches, paintings, sculptures, digital art, and creative expressions from the student community.",
  keywords: ["Fine Arts Club", "IIT Kanpur", "IITK Fine Arts", "Student Art", "Art Club IIT", "Painting", "Charcoal Sketching", "Sculpting", "Digital Art"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-brand-rose/30 selection:text-white">
        {/* Decorative background glow elements */}
        <div className="glow-orb top-20 left-10 w-96 h-96 bg-brand-violet" />
        <div className="glow-orb top-[40vh] right-[5vw] w-96 h-96 bg-brand-rose" />
        <div className="glow-orb bottom-[20vh] left-[5vw] w-96 h-96 bg-brand-amber" />

        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
