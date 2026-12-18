export const About = ({ showQuote }: { showQuote: boolean }) => {
    return (
        <section className="py-3 text-center container">
            <div className="row py-4">
                <div className="col-lg-9 col-md-12 mx-auto">
                    <h1 className="fw-light heading text-uppercase ls-1">&middot;&nbsp; The Sisters of Mercy &nbsp;&middot;</h1>
                    <h1 className="fw-light heading text-uppercase ls-1">Underneath The Rock<span className="d-none d-md-inline"> - 1990 - 1997</span></h1>
                    {showQuote && (
                        <div className="pt-2">
                            <blockquote className="mt-4 mb-0 editorial-quote fs-4">
                                Underneath The Rock was a print magazine published by The Reptile House, an entertaining and uniquely clear look into the workings of the Sisters and the broad phenomenon of popular music. Fabulous.
                            </blockquote>
                            <div className="text-center small italic">- from thesistersofmercy.com</div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}