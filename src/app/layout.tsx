import type { Metadata, Viewport } from "next";

import Footer from "~/components/Footer";
import Header from "~/components/Header";

import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/schibsted-grotesk";

import "~/styles/globals.css";

const SITE_URL = "https://lukejodice.com";

// Runs before the page paints: use the saved theme, otherwise follow the
// system setting, so there is no flash of the wrong theme.
const themeScript = `(function () {
  try {
    var saved = localStorage.getItem("theme");
    var dark = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    var root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  } catch (e) {}
})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Luke Jodice — Software Engineer",
    template: "%s · Luke Jodice",
  },
  description:
    "Personal portfolio of Luke Jodice — software engineer. Explore my projects, professional experience, and published articles.",
  authors: [{ name: "Luke Jodice", url: SITE_URL }],
  creator: "Luke Jodice",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Luke Jodice",
    title: "Luke Jodice — Software Engineer",
    description:
      "Personal portfolio of Luke Jodice — software engineer. Projects, experience, and writing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luke Jodice — Software Engineer",
    description:
      "Personal portfolio of Luke Jodice — software engineer. Projects, experience, and writing.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f2ee" },
    { media: "(prefers-color-scheme: dark)", color: "#111316" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The theme script sets the class and color-scheme on <html> before React
    // hydrates, so the attributes differ from the server render on purpose.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Inline and blocking on purpose: it must run before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="blueprint min-h-screen antialiased">
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
