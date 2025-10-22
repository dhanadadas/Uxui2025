import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/ui/navigation";
import { Toaster } from "@/components/ui/toast";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "WebTools - Modern Web Development Platform",
  description: "Explore powerful web development tools, comprehensive documentation, and interactive API playground. Built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["web tools", "api", "documentation", "development", "playground"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ThemeProvider defaultTheme="system">
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="border-t border-[hsl(var(--border))] py-6 md:py-0">
            <div className="container mx-auto px-4 flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
              <p className="text-center text-sm leading-loose text-[hsl(var(--muted-foreground))] md:text-left">
                Built with Next.js, TypeScript, and Tailwind CSS. A modern web tools showcase.
              </p>
            </div>
          </footer>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
