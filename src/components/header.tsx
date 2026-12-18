import { useState } from 'react'
import heartlandLogo from '../assets/hl-logo.svg'
import { FaBars, FaBluesky, FaGlobe, FaXTwitter, FaBook, FaPaypal } from 'react-icons/fa6'
import { IoStarOutline } from 'react-icons/io5'
import Button from 'react-bootstrap/Button'
import Dropdown from 'react-bootstrap/Dropdown'
import Offcanvas from 'react-bootstrap/Offcanvas'
//import { ModePicker } from './mode-picker'

export function Header() {
    const [showNav, setShowNav] = useState(false)

    return (
        <header data-bs-theme="dark">
            <div className="navbar navbar-dark navbar-fade">
                <div className="container pb-2 d-flex justify-content-between align-items-center">
                    <a href="/" className="navbar-brand">
                        <span
                            role="img"
                            aria-label="Heartland Logo"
                            className="d-inline-block align-middle me-2 my-1"
                            style={{
                                width: 36,
                                height: 36,
                                backgroundColor: 'currentColor',
                                mask: `url("${heartlandLogo}") center / contain no-repeat`,
                                WebkitMask: `url("${heartlandLogo}") center / contain no-repeat`,
                            }}
                        />
                        <span className="heading text-uppercase ls-1 d-none">gps.myheartland.co.uk</span>
                    </a>
                    <div className="d-flex align-items-center gap-2">
                        <nav className="d-none d-md-flex align-items-center" aria-label="Main navigation">
                            <a href="https://myheartland.co.uk" className="me-3 text-white text-decoration-none" title="Heartland Forum">
                                <FaGlobe className="mb-1" /> <span className="d-none d-xl-inline small">Heartland Forum</span>
                            </a>
                            <a href="https://sisterswiki.org" className="ms-3 me-3 text-white text-decoration-none" title="Sisters Wiki">
                                <IoStarOutline className="mb-1" /> <span className="d-none d-xl-inline small">SistersWiki</span>
                            </a>
                            <Dropdown className="ms-3 me-3">
                                <Dropdown.Toggle variant="link" id="archive-dropdown" className="p-0 text-white text-decoration-none" title="Sisters archives">
                                    <FaBook className="mb-1" /> <span className="d-none d-xl-inline small">Archive projects</span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Item href="https://scrapbook.myheartland.co.uk">Scrapbook <span className="text-secondary">1982 - 1985</span></Dropdown.Item>
                                    <Dropdown.Item href="https://utr.myheartland.co.uk/">Underneath The Rock <span className="text-secondary">1990 - 1997</span></Dropdown.Item>
                                    <Dropdown.Item href="https://gps.myheartland.co.uk/">Glasperlenspiel <span className="text-secondary">1997 - 2003</span></Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                            <a href="https://x.com/heartlandforum" className="ms-3 me-3 text-white" title="Follow us on X/Twitter">
                                <FaXTwitter className="mb-1" />
                            </a>
                            <a href="https://bsky.app/profile/heartlandforum.bsky.social" className="ms-3 me-3 text-white" title="Follow us on Bluesky">
                                <FaBluesky className="mb-1" />
                            </a>
                            <a href="https://www.paypal.com/donate/?hosted_button_id=XA3HTJFWBN4WY" className="ms-3 me-2 text-white" title="Support us on PayPal">
                                <FaPaypal className="mb-1" />
                            </a>
                        </nav>
                        <Button
                            className="d-md-none d-flex align-items-center justify-content-center"
                            variant="outline-light"
                            aria-label="Open navigation menu"
                            aria-controls="nav"
                            onClick={() => setShowNav(true)}
                        >
                            <FaBars className="d-block" />
                        </Button>
                    </div>
                </div>
            </div>
            <Offcanvas className="d-md-none bg-utr-content" show={showNav} onHide={() => setShowNav(false)} placement="end" data-bs-theme="dark">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title><span className="fs-4">Navigation</span></Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <nav className="nav flex-column fs-5" id="nav">
                        <a href="https://myheartland.co.uk" className="nav-link offcanvas-nav-link my-1" title="Heartland Forum" onClick={() => setShowNav(false)}>
                            <FaGlobe className="me-2 mb-1" />Heartland Forum
                        </a>
                        <a href="https://sisterswiki.org" className="nav-link offcanvas-nav-link my-1" title="Sisters Wiki" onClick={() => setShowNav(false)}>
                            <IoStarOutline className="me-2 mb-1" />SistersWiki
                        </a>
                        <a href="https://scrapbook.myheartland.co.uk" className="nav-link offcanvas-nav-link my-1" title="Sisters Scrapbook 1982 - 1985" onClick={() => setShowNav(false)}>
                            <FaBook className="me-2 mb-1" />Scrapbook 1982 - 1985
                        </a>
                        <a href="https://utr.myheartland.co.uk/" className="nav-link offcanvas-nav-link my-1" title="Underneath The Rock" onClick={() => setShowNav(false)}>
                            <FaBook className="me-2 mb-1" />Underneath The Rock 1990 - 1997
                        </a>
                        <a href="https://gps.myheartland.co.uk/" className="nav-link offcanvas-nav-link my-1" title="Glasperlenspiel" onClick={() => setShowNav(false)}>
                            <FaBook className="me-2 mb-1" />Glasperlenspiel 1997 - 2003
                        </a>
                        <a href="https://x.com/heartlandforum" className="nav-link offcanvas-nav-link my-1" title="Follow us on X/Twitter" onClick={() => setShowNav(false)}>
                            <FaXTwitter className="me-2 mb-1" />X / Twitter
                        </a>
                        <a href="https://bsky.app/profile/heartlandforum.bsky.social" className="nav-link offcanvas-nav-link my-1" title="Follow us on Bluesky" onClick={() => setShowNav(false)}>
                            <FaBluesky className="me-2 mb-1" />Bluesky
                        </a>
                        <hr className="my-4" />
                        <a href="https://www.paypal.com/donate/?hosted_button_id=XA3HTJFWBN4WY" className="nav-link offcanvas-nav-link my-1" title="Support us on PayPal" onClick={() => setShowNav(false)}>
                            <FaPaypal className="me-2 mb-1" />Support us on PayPal
                        </a>
                    </nav>
                </Offcanvas.Body>
            </Offcanvas>
        </header>
    )
}