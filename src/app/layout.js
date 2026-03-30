import {
  Geist,
  Geist_Mono,
  Dancing_Script,
  Slabo_27px,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/store/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

const slabo27px = Slabo_27px({
  variable: "--font-slabo-27px",
  weight: "400",
});

export const metadata = {
  title: "Ecommerce",
  description: "Ecommerce website",
};

export default function RootLayout({ children, modal }) {
  return (
    <html lang="en">
      <body
        className={`${slabo27px.className} ${dancingScript.variable} ${geistSans.variable} ${geistMono.variable}  antialiased`}
      >
        <Providers>
          <Navbar />
          <main className="m-4 min-h-[calc(100vh-120px)]">
            {children} {modal}
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
