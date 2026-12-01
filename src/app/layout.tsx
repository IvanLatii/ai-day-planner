import type { Metadata } from "next";
import { Geist, Geist_Mono, Alumni_Sans } from "next/font/google";
import { TasksProvider } from "@/lib/tasks/useTasks";
import { TabBar } from "@/components/TabBar";
import { CaptureFab } from "@/components/CaptureFab";
import { MainContent } from "@/components/MainContent";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const alumniSans = Alumni_Sans({
  variable: "--font-alumni-sans",
  subsets: ["latin", "cyrillic"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "Prism",
  description:
    "Dump everything on your mind — AI turns it into tasks and a plan for today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${alumniSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <TasksProvider>
          <MainContent>{children}</MainContent>
          <CaptureFab />
          <TabBar />
        </TasksProvider>
      </body>
    </html>
  );
}
