
import { getPageCount, getPageImageUrl } from "./volume";
import { doubleDigitPad } from "./utils";

export const EditionCover = ({ src, height }: { src: string; height: number }) => {
    const volume = parseInt(src, 10);
    const imageSrc = `${getPageImageUrl(volume, 1)}?height=${height}&v=x`;
    const pageCount = getPageCount(volume);
    const dateKey = `VITE_GPS${volume}_DATE`;
    const pubDate = import.meta.env[dateKey];
    return (
        <>
            <div className="card shadow-sm h-100">
                <a href={`/gps${doubleDigitPad(volume)}/`} className="position-relative d-block overflow-hidden">
                    <img
                        src={imageSrc}
                        className="card-img-top"
                        alt={`GPS ${volume} cover`}
                    />
                    <span className="cover-ribbon " aria-label={`GPS ${volume} - ${pubDate}`}>
                        GPS {doubleDigitPad(volume)} <br />
                        <span className="fw-bold">{pubDate}</span>
                    </span>
                </a>
                <div className="card-body px-2 d-flex flex-column">
                    <div className="mt-auto">
                        <a href={`/gps${doubleDigitPad(volume)}/`} className="text-decoration-none">GPS {doubleDigitPad(volume)}</a>
                        <div className="pt-3 text-body-tertiary small">
                            {pubDate}<br />
                            {pageCount} pages
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}