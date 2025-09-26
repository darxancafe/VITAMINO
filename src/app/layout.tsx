import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs';
import QueryProvider from '@/providers/QueryProvider';
import { Toaster } from "@/components/ui/sonner";
import { ttNeoris } from '@/lib/fonts';

export const metadata: Metadata = {
  title: "VITAMINO Store - Интернет-магазин",
  description: "Широкий ассортимент качественных товаров с быстрой доставкой",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
           <ClerkProvider>
             <html lang="ru" className={ttNeoris.className}>
               <body className="font-sans antialiased">
               <QueryProvider>
                 {children}
               </QueryProvider>
                 <Toaster />
               </body>
             </html>
           </ClerkProvider>
  );
}
