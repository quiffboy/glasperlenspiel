import type { ReactElement } from "react";
import { EditionCover } from "./cover";

const totalEditions = parseInt(import.meta.env.VITE_TOTAL_EDITIONS);
const thumbHeight = parseInt(import.meta.env.VITE_THUMBNAIL_HEIGHT);

//call the card component in a loop up to max pagenumber
const imageTitleCards: ReactElement[] = [];
for (let i = 1; i <= totalEditions; i++) {
    imageTitleCards.push(
        <div className="col" key={i}>
            <EditionCover src={i.toString().padStart(2, '0')} height={thumbHeight} />
        </div>
    );
}

export const Covers = () => {
    return (
        <div className="album py-5 bg-utr-content">
            <div className="container">
                {totalEditions === 0 && <p className="text-center">Coming soon.</p>}
                {totalEditions > 0 &&
                    <>
                        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-4">
                            {totalEditions > 0 && imageTitleCards}
                        </div>
                    </>
                }
            </div>
        </div>
    )
}