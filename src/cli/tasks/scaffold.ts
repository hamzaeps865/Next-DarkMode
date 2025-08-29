import fs from "node:fs";
import path from "node:path";

const TEMPLATE_PROVIDERS = `\"use client\";
import { ThemeProvider } from "next-darkmode-lite";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider defaultTheme="system">{children}</ThemeProvider>;
}
`;

const TEMPLATE_TOGGLE = `\"use client\";
import { ThemeToggle } from "next-darkmode-lite";
export default function ThemeToggleButton() { return <ThemeToggle />; }
`;

export function scaffold(baseDir: string, router: "app" | "pages") {
  const targetProviders =
    router === "app"
      ? path.join(baseDir, "app", "providers.tsx")
      : path.join(baseDir, "components", "Providers.tsx");

  const targetToggle = path.join(baseDir, "components", "ThemeToggleButton.tsx");

  // ensure dirs
  fs.mkdirSync(path.dirname(targetProviders), { recursive: true });
  fs.mkdirSync(path.dirname(targetToggle), { recursive: true });

  // write files if not exist
  if (!fs.existsSync(targetProviders)) fs.writeFileSync(targetProviders, TEMPLATE_PROVIDERS);
  if (!fs.existsSync(targetToggle)) fs.writeFileSync(targetToggle, TEMPLATE_TOGGLE);

  const message =
`✅ Scaffolding complete!

- Providers: ${path.relative(baseDir, targetProviders)}
- Theme Toggle: ${path.relative(baseDir, targetToggle)}

Next steps:

${router === "app" ? `1) In app/layout.tsx:
   import Providers from "./providers";
   import { ThemeScript } from "next-darkmode-lite";

   export default function RootLayout({ children }) {
     return (
       <html lang="en" suppressHydrationWarning>
         <head>
           <ThemeScript />
         </head>
         <body>
           <Providers>{children}</Providers>
         </body>
       </html>
     );
   }`
: `1) In pages/_app.tsx:
   import Providers from "../components/Providers";
   function MyApp({ Component, pageProps }) {
     return <Providers><Component {...pageProps} /></Providers>;
   }
   export default MyApp;

2) In pages/_document.tsx (head):
   import { Html, Head, Main, NextScript } from 'next/document';
   import { ThemeScript } from "next-darkmode-lite";
   export default function Document() {
     return (
       <Html lang="en" suppressHydrationWarning>
         <Head>
           <ThemeScript />
         </Head>
         <body><Main /><NextScript /></body>
       </Html>
     );
   }`}

2) Use the button:
   import ThemeToggleButton from "${router === "app" ? "@/components/ThemeToggleButton" : "../components/ThemeToggleButton"}";
   // place <ThemeToggleButton /> anywhere.

3) If using Tailwind, ensure "darkMode: 'class'" in tailwind.config.js.
`;

  return message;
}
