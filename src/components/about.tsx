export const About = ({ showQuote }: { showQuote: boolean }) => {
    return (
        <section className="py-3 text-center container">
            <div className="row py-4">
                <div className="col-lg-9 col-md-12 mx-auto">
                    <h1 className="fw-light heading text-uppercase ls-1">&middot;&nbsp; The Sisters of Mercy &nbsp;&middot;</h1>
                    <h1 className="fw-light heading text-uppercase ls-1">Glasperlenspiel<span className="d-none d-md-inline"> - 1998 - 2003</span></h1>
                    {showQuote && (
                        <div className="pt-2">
                            <blockquote className="mt-4 mb-0 fs-5 fw-light">
                                Glasperlenspiel was an officially-endorsed fanzine dedicated to The Sisters of Mercy. First published in late 1997/early 1998, it was considered the successor to the band's official magazine, Underneath the Rock. Running for six issues, it featured interviews, articles and other material documenting the band, its activities and cultural influences.
                            </blockquote>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}