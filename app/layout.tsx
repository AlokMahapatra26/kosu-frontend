import type { Metadata } from "next";
import { Outfit } from 'next/font/google';
import "./globals.css";
import QueryProvider from '@/providers/QueryProvider';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: "Kosu - Online Learning Platform",
  description: "Learn from the best instructors around the world",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}


