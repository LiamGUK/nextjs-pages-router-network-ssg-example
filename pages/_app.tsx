import Layout from "@/components/layout/Layout";
import type { AppProps } from "next/app";
import "@/styles/globals.css";

/**
 *  Layout = Component file do define shared layout for all pages nested under pages router folder
 */

export default function App({ Component, pageProps }: AppProps) {
  // If adding other components to render with Component need to wrap all in a fragment to prevent Hydration error
  return (
    <>
      {/* Layout component will be rendered for all page routes - add shared navigation to all pages */}
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}
