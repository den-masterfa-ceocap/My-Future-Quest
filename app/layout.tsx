import type { Metadata } from "next";
import { Inter, Sarabun } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sarabun = Sarabun({ 
  weight: ["300", "400", "700"], 
  subsets: ["thai", "latin"],
  variable: "--font-sarabun" 
});

export const metadata: Metadata = {
  title: "My Future Quest | ระบบแนะแนวพลังดวงดาว",
  description: "ค้นหาตัวตนและเส้นทางอาชีพสำหรับนักเรียนชั้นมัธยมศึกษาปีที่ 3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${inter.variable} ${sarabun.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
