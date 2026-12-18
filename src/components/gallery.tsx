import Dropdown from "react-bootstrap/Dropdown";
import { ImageCard } from "./card";
import { getPageCount } from "./volume";
import { doubleDigitPad } from "./utils";

const thumbHeight = parseInt(import.meta.env.VITE_THUMBNAIL_HEIGHT, 10);
const totalEditions = Number(import.meta.env.VITE_TOTAL_EDITIONS);

export const Gallery = ({ volume }: { volume: number }) => {
    const dateKey = `VITE_GPS${volume}_DATE`;
    const pubDate = import.meta.env[dateKey];;
    const pageCount = getPageCount(volume);
    return (
        <div className="album py-5 bg-utr-content">
            <div className="container">
                <div className="row my-4">
                    <div className="col">

                        <div className="d-none d-lg-inline">
                            <h1 className="heading mb-0">
                                Glasperlenspiel {doubleDigitPad(volume)}
                                <small className="ms-2 fs-6 fw-light text-muted">{pubDate}</small>
                            </h1>
                        </div>
                        <div className="d-lg-none">
                            <h2 className="heading mb-0">GPS {doubleDigitPad(volume)}</h2>
                        </div>

                    </div>
                    <div className="col text-end align-self-center">
                        <Dropdown>
                            <Dropdown.Toggle variant="outline-light" id="edition-navigation">
                                Edition: GPS {doubleDigitPad(volume)}
                            </Dropdown.Toggle>
                            <Dropdown.Menu style={{ maxHeight: "60vh", overflowY: "auto" }}>
                                <Dropdown.Item key="index" href="/" active={false}>
                                    All Editions
                                </Dropdown.Item>
                                {Array.from({ length: totalEditions }, (_, index) => {
                                    const edition = index + 1;
                                    return (
                                        <Dropdown.Item key={edition} href={`/gps${doubleDigitPad(edition)}/`} active={edition === volume}>
                                            GPS {doubleDigitPad(edition)}
                                        </Dropdown.Item>
                                    );
                                })}
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
                    {Array.from({ length: pageCount }, (_, index) => (
                        <div className="col" key={index + 1}>
                            <ImageCard volume={volume} page={index + 1} total={pageCount} height={thumbHeight} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
