import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "PixelWizard - AI Background Remover",
  description: "Remove image backgrounds instantly with AI.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
      </body>
    </html>
  );
}


