import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./App.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Restaurant web app",
  description: "Restaurant web app",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body
        className={` antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
