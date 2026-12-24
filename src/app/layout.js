import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/navigation/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MobileHeader } from "@/components/navigation/MobileHeader";
import { Footer } from "@/components/navigation/Footer";
import DotBackground from "@/components/ui/DotBackground";
import PageIntro from "@/components/ui/PageIntro";
import ScrollToTop from "@/components/ScrollToTop";
import { SoundProvider } from "@/components/SoundProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
});

const introScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var r=document.documentElement;r.classList.add("intro-pending");setTimeout(function(){r.classList.remove("intro-pending")},10000)}}catch(e){}`;

export const metadata = {
  title: "Full-Stack Developer: Kent Villalun",
  description:
    "Full-stack developer building web apps meant to be used, not just submitted. See my projects and writings.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-full flex flex-col md:flex-row">
        <PageIntro />
        <ScrollToTop />
        <SoundProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <aside className="hidden md:block sticky top-0 h-svh shrink-0">
              <Sidebar />
            </aside>
            <MobileHeader />

            <main className="flex-1 relative isolate pt-18.5 md:pt-0">
              <DotBackground />
              <div className="mx-auto w-full lg:max-w-3xl md:max-w-2xl px-4">
                {children}
                <Footer />
              </div>
            </main>
          </ThemeProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
