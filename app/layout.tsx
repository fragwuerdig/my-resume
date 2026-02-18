import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getSiteContent } from "@/lib/content";
import { getCurrentLocale } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Till - Portfolio",
  description: "Personal portfolio and CV",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getCurrentLocale();
  const content = await getSiteContent(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen text-text-primary bg-bg">
        <div className="flex min-h-screen w-full flex-col">
          <div className="print:hidden">
            <Header navLinks={content.layout.navLinks} currentLanguage={locale} />
          </div>
          <main className="flex flex-1 justify-center px-4 py-6 md:py-10">
            <div className="w-full max-w-5xl">{children}</div>
          </main>
          <div className="print:hidden">
            <Footer
              rightsReservedLabel={content.layout.footer.rightsReserved}
              links={content.layout.footer.links}
            />
          </div>
        </div>
      </body>
    </html>
  );
}
