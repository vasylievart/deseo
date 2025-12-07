import type { Metadata } from "next";
import { Comfortaa} from "next/font/google";
import "./globals.css";
import Providers from "@/providers/Providers";
import { UserSessionProvider } from "@/context/useSessionContext";

const comfortaa = Comfortaa({
    weight: ['400','500', '600', '700'],
    subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Deseo Jewelry and Accessories",
  description: "Craft hand-made jewelry Barcelona",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${comfortaa.className} w-full overflow-x-hidden`}
      >
        <Providers>
          <UserSessionProvider>
             {children}
          </UserSessionProvider>
        </Providers>
        
      </body>
    </html>
  );
}
