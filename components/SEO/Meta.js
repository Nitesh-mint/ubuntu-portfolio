import React from "react";
import Head from "next/head";

export default function Meta() {
  return (
    <Head>
      /* Primary Meta Tags */
      <title>Nitesh Raya Portfolio</title>
      <meta charSet="utf-8" />
      <meta name="title" content="Nitesh Raya Portfolio" />
      <meta
        name="description"
        content="Nitesh Raya's (nitesh9raya) Personal Portfolio Website. Made with Ubuntu 20.4 (Linux) theme by Next.js and Tailwind CSS."
      />
      <meta name="author" content="Nitesh Raya (nitesh9raya)" />
      <meta
        name="keywords"
        content="nitesh9raya, nitesh9raya's portfolio, nitesh9raya linux, ubuntu portfolio, nitesh raya portfolio, nitesh raya computer, nitesh raya, nitesh ubuntu, nitesh raya ubuntu portfolio"
      />
      <meta name="robots" content="index, follow" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="language" content="English" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#E95420" />
      /* Search Engine */
      <meta name="image" content="images/logos/fevicon.png" />
      /* Schema.org for Google */
      <meta itemProp="name" content="Nitesh Raya Portfolio" />
      <meta
        itemProp="description"
        content="Nitesh Raya's (nitesh9raya) Personal Portfolio Website. Made with Ubuntu 20.4 (Linux) theme by Next.js and Tailwind CSS."
      />
      <meta itemProp="image" content="images/logos/fevicon.png" />
      /* Twitter */
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content="Nitesh Raya Portfolio" />
      <meta
        name="twitter:description"
        content="Nitesh Raya's (nitesh9raya) Personal Portfolio Website. Made with Ubuntu 20.4 (Linux) theme by Next.js and Tailwind CSS."
      />
      <meta name="twitter:site" content="nitesh9raya" />
      <meta name="twitter:creator" content="nitesh9raya" />
      <meta name="twitter:image:src" content="images/logos/logo_1024.png" />
      /* Open Graph general (Facebook, Pinterest & Google+) */
      <meta name="og:title" content="Nitesh Raya Portfolio" />
      <meta
        name="og:description"
        content="Nitesh Raya's (nitesh9raya) Personal Portfolio Website. Made with Ubuntu 20.4 (Linux) theme by Next.js and Tailwind CSS."
      />
      <meta name="og:image" content="images/logos/logo_1200.png" />
      <meta name="og:url" content="http://nitesh-mint.github.io/" />
      <meta name="og:site_name" content="Nitesh Raya Personal Portfolio" />
      <meta name="og:locale" content="en_IN" />
      <meta name="og:type" content="website" />
      <link rel="icon" href="images/logos/favicon.ico" />
      <link rel="apple-touch-icon" href="images/logos/logo.png" />
      <link
        rel="preload"
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        as="style"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&display=swap"
        rel="stylesheet"
      ></link>
    </Head>
  );
}
