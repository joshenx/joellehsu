import "@mantine/core/styles.css";
import "./globals.css";

import { ColorSchemeScript, MantineProvider } from "@mantine/core";
import Noise from "@/components/Noise";

export const metadata = {
  title: "Joelle Hsu | Violist",
  description: "Joelle Hsu is a violist based in New York City.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript />
      </head>
      <body>
        <MantineProvider>{children}</MantineProvider>
        <Noise />
      </body>
    </html>
  );
}
