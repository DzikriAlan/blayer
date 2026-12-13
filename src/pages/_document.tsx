import { Html, Head, Main, NextScript } from "next/document";

import { THEME_SCRIPT } from "@/shared/lib/themeScript";
import { fontClassName } from "@/shared/styles/fonts";

export default function Document() {
  return (
    <Html lang="en" className={fontClassName} suppressHydrationWarning>
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
