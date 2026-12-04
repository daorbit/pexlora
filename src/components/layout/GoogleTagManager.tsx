import Script from "next/script";
import { analyticsConfig } from "@/config/analytics";

const initCode = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`;

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-init" strategy="lazyOnload">
        {initCode}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${analyticsConfig.gtmId}`}
        strategy="lazyOnload"
      />
    </>
  );
}
