import { useEffect } from "react";
import { Header } from "./components/header";
import { About } from "./components/about";
import { Footer } from "./components/footer";
import { Covers } from "./components/frontPages";
import { Gallery } from "./components/gallery";
import { doubleDigitPad } from "./components/utils";


function App() {
  const path = window.location.pathname;
  const volumeMatch = /^\/gps(0[1-9]|[1-9]\d+)\/?$/.exec(path);
  const volume = volumeMatch ? Number(volumeMatch[1]) : null;
  const totalEditions = Number(import.meta.env.VITE_TOTAL_EDITIONS);
  const isVolumePage = volume !== null && Number.isSafeInteger(volume) && volume <= totalEditions;
  const siteTitle = "The Sisters of Mercy - Glasperlenspiel - GPS Fanzine";
  const pageTitle = path === "/" ? siteTitle : isVolumePage ? `GPS ${doubleDigitPad(volume)} - ${siteTitle}` : `Page not found - ${siteTitle}`;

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