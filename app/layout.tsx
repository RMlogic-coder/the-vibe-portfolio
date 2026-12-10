import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryan Manchanda — Builder, Developer, Storyteller",
  description: "The personal portfolio of Ryan Manchanda: projects, experiments, entrepreneurship and stories.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
