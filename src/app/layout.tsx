import type { Metadata } from "next";
import { Tajawal } from "next/font/google"; // Using Tajawal for a modern, legible Arabic look
import "./globals.css";
import { StickyContactButton } from "@/components/ui/StickyContactButton";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "مركز الدكتور الحاج العروسي | Dr. Haj Laroussi Center",
  description: "مركز متخصص في الأعشاب الطبيعية المغربية الأصيلة - صحة، توازن، وطبيعة.",
  icons: {
    icon: '/dr-aroussi logo.png',
    shortcut: '/dr-aroussi logo.png',
    apple: '/dr-aroussi logo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${tajawal.variable} antialiased font-sans bg-stone-50 text-stone-900`}
      >
        {children}
        <StickyContactButton />
      </body>
    </html>
  );
}
