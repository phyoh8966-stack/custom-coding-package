import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Min Thant Kyaw & May Thiri Maung — A Golden Hour Wedding",
  description:
    "With joy in their hearts, Min Thant Kyaw and May Thiri Maung invite you to celebrate their wedding in Yangon, Myanmar.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
