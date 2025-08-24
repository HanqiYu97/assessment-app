"use client";

import "../styles/globals.css";
import { ThemeProvider } from "next-themes";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider attribute="class" enableSystem>
          <Header />
          <main>{children}</main>
          <Footer
            studentName="Your Name"
            studentNumber="YourNumber"
            projectName="assignment1"
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
