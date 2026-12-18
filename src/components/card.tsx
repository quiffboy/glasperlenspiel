//import { LazyLoadImage } from 'react-lazy-load-image-component';
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { getPageImageUrl } from './volume';

const fullSizeImageWidth = 1200; //parseInt(import.meta.env.VITE_FULL_SIZE_WIDTH);

function ModalImage({ src, page }: { src: string; page: number }) {
    const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

    return (
        <>
            {status === 'loading' && (
                <div className='text-center'>
                    <div className="my-4 mx-auto spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            )}
            {status === 'error' && (
                <p className="text-center my-4" role="alert">Unable to load page {page}.</p>
            )}
            <img
                src={src}
                alt={`Page ${page}`}
                className="w-100 h-auto"
                hidden={status !== 'loaded'}
                onLoad={() => setStatus('loaded')}
                onError={() => setStatus('error')}
            />
        </>
    );
}

export const ImageCard = ({ volume, page, total, height }: { volume: number; page: number; total: number; height: number }) => {

    const [show, setShow] = useState(false);
    const [currentPage, setCurrentPage] = useState(page);
    const handleClose = () => setShow(false);
    const handleShow = () => {
        setCurrentPage(page);
        setShow(true);
    };

    return (
        <>
            <div className="card shadow-sm h-100">
                <a onClick={handleShow} style={{ cursor: 'pointer' }}>
                    <img
                        src={`${getPageImageUrl(volume, page)}?height=${height}`}
                        className="card-img-top"
                        alt={`Page ${page}`}
                    />
                </a>    
                <div className="card-body px-2 d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                        <small className="text-body-tertiary">Page {page} <span className='d-none d-lg-inline-block'>/ {total}</span></small>
                        <div className="btn-group">
                            <Button onClick={handleShow} variant="outline-secondary" className="btn-sm">
                                View hi-res <span className='d-none d-xl-inline-block'>version</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>


            <Modal
                show={show}
                onHide={handleClose}
                size="xl"
            >
                <Modal.Header closeButton>
                    <Modal.Title className='heading text-uppercase fs-4'>Page {currentPage} / {total}</Modal.Title>
                    <div className="d-flex gap-2 ms-auto me-2">
                        <Button variant="outline-light" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(current => Math.max(1, current - 1))}>
                            Previous
                        </Button>
                        <Button variant="outline-light" size="sm" disabled={currentPage === total} onClick={() => setCurrentPage(current => Math.min(total, current + 1))}>
                            Next
                        </Button>
                    </div>
                </Modal.Header>
                <Modal.Body className='p-0 m-0'>

                    <ModalImage
                        key={`${volume}-${currentPage}`}
                        src={`${getPageImageUrl(volume, currentPage)}?width=${fullSizeImageWidth}`}
                        page={currentPage}
                    />

                </Modal.Body>
            </Modal>

        </>
    )
}