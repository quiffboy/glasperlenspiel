import { useEffect } from "react";
import { Header } from "./components/header";
import { About } from "./components/about";
import { Footer } from "./components/footer";
import { Covers } from "./components/frontPages";
import { Gallery } from "./components/gallery";


function App() {
  const path = window.location.pathname;
  const volumeMatch = /^\/utr([1-9]\d*)\/?$/.exec(path);
  const volume = volumeMatch ? Number(volumeMatch[1]) : null;
  const totalEditions = Number(import.meta.env.VITE_TOTAL_EDITIONS);
  const isVolumePage = volume !== null && Number.isSafeInteger(volume) && volume <= totalEditions;
  const siteTitle = "The Sisters of Mercy - Underneath The Rock - UTR Magazine";
  const pageTitle = path === "/" ? siteTitle : isVolumePage ? `UTR ${volume} - ${siteTitle}` : `Page not found - ${siteTitle}`;

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <>
      <div className="bg-utr">
        <Header />
        {(path === "/" || isVolumePage) && <About showQuote={path === "/"} />}
      </div>
      <>
        {path === "/" ? (
          <Covers />
        ) : isVolumePage ? (
          <Gallery volume={volume} />
        ) : (
          <div className="container py-5">
            <h1>Page not found</h1>
            <a href="/">All editions</a>
          </div>
        )}
      </>
      <Footer />
    </>
  )
}

export default App