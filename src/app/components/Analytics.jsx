
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const GA_ID = "G-Q2R002JV0J";
export default function Analytics() {
    if (process.env.NODE_ENV !== "production") return null;
    const pathname = usePathname();
    
    useEffect(() => {
        if (window.gtag) {
            window.gtag("config", GA_ID, {
                page_path: pathname,
            });
        }
    }, [pathname]);
    
    return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />

      <Script
        id="ga-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `,
        }}
      />
    </>
  );
}
