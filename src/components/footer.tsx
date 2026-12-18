import { FaHeart } from "react-icons/fa6";
import ScrollToTopButton from "./scrolltotop"
import packageInfo from "../../package.json";
import { IoIosChatbubbles } from "react-icons/io";

export const Footer = () => {
    const currentYear = new Date().getFullYear();;
    return (
        <footer className="pb-3 pt-4 bg-black" data-bs-theme="dark">
            <ScrollToTopButton />
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-6">
                        <p className="mb-1">GPS originally published by <strong>The C Foundation</strong> and <strong>The Glass Bead Collective</strong></p>
                        <p className="mb-1">View their old website via <a href="https://web.archive.org/web/20221209101654/http://gps.tsom.org/">archive.org</a></p>
                        <p className="mb-1">
                            Made with <FaHeart className=" mb-1" /> by{' '}
                            <a href="https://quiff.report" className="text-decoration-none">
                                Quiff
                            </a>
                            {' '}and{' '}
                            <a href="https://husek.me" className="text-decoration-none">
                                Husek
                            </a>
                        </p>
                        <p>Website &copy; <a href="https://myheartland.co.uk" className="text-decoration-none">Heartland Forum</a> {currentYear}</p>
                        <p className="text-secondary small">Build v{packageInfo?.version || '1.0.0'}</p>
                    </div>
                    <div className="col text-md-end">
                        <p className="mb-4 small text-secondary">Preserved for historical and archival purposes. All original copyrights remain with their respective owners. Rights holders with concerns are welcome to contact us.</p>
                        <p className="mb-4 small text-secondary">Download the full archive: <a href="https://assets.myheartland.co.uk/gps/GlasperlenspielArchive.zip" className="text-decoration-none">GlasperlenspielArchive.zip</a> (~47mb)</p>
                        <p className="mt-4">
                            <a href="https://myheartland.co.uk" className="text-decoration-none">
                                <IoIosChatbubbles className="mb-1 me-1" />Join the discussion on Heartland Forum
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}