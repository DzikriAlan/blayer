import { Html, Head, Main, NextScript } from "next/document";

import { fontClassName } from "@/shared/styles/fonts";

export default function Document() {
  return (
    <Html lang="en" className={fontClassName}>
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
