import type { Metadata } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLOW AI — Build Less. Scale Smarter. | Business Automation & Digital Solutions",
  description:
    "FLOW AI simplifies business operations through intelligent automation, AI-powered workflows, custom software development, CRM systems, and enterprise integrations.",
  keywords: [
    "FLOW AI",
    "business automation",
    "AI workflows",
    "custom software development",
    "office automation",
    "CRM solutions",
    "HR payroll automation",
    "WhatsApp Business automation",
  ],
  openGraph: {
    title: "FLOW AI — Make Your Business Work Smarter. Not Harder.",
    description:
      "Intelligent business automation, AI-powered workflows, and custom digital solutions designed to help organisations save time and scale smarter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#FFFFFF] text-[#17221C] antialiased selection:bg-[#B9E8D1] selection:text-[#17221C]">
        {children}
      </body>
    </html>
  );
}
