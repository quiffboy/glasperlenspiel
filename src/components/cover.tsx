
import { getPageCount, getPageImageUrl } from "./volume";
import { convertToRomanNumerals } from "./utils";

export const EditionCover = ({ src, height }: { src: string; height: number }) => {
    const volume = parseInt(src, 10);
    const imageSrc = `${getPageImageUrl(volume, 1)}?height=${height}&v=x`;
    const pageCount = getPageCount(volume);
    const dateKey = `VITE_UTR${volume}_DATE`;
    const pubDate = import.meta.env[dateKey];
    return (
        <>
            <div className="card shadow-sm h-100">
                <a href={`/utr${volume}/`} className="position-relative d-block overflow-hidden">
                    <img
                        src={imageSrc}
                        className="card-img-top"
                        alt={`UTR ${volume} cover`}
                    />
                    <span className="cover-ribbon " aria-label={`UTR ${volume} - ${pubDate}`}>
                        UTR {convertToRomanNumerals(volume)} <br />
                        <span className="fw-bold">{pubDate}</span>
                    </span>
                </a>
                <div className="card-body px-2 d-flex flex-column">
                    <div className="mt-auto">
                        <a href={`/utr${volume}/`} className="text-decoration-none">UTR {convertToRomanNumerals(volume)}</a>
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