import cat from '../assets/cat.png';
import cute from '../assets/cute.jpeg';

export const Portfolio = () => {
    return (
        <main>
            <nav>
                <div className='logo'>
                    Logo.
                </div>
                <div className='nav-links'>
                    <ul>
                        <li>Services</li>
                        <li>Works</li>
                        <li>Notes</li>
                        <li>Experience</li>
                    </ul>
                </div>

                <div className='contact'>
                    Contact

                    <img src={cat} alt="cat" className='cat' />
                </div>
            </nav>

            <section className='hero hero-container'>
                <div className='wrapper'>
                    <div className='hero-content'>
                        <div className='hero-content-top'>
                            <h1> PHP AND<br /></h1>
                            <div className='hero-content-info'>
                                <h2>2026</h2>
                                <h2>Takhangma Rai</h2>
                            </div>
                        </div>
                        <h1 className='hero-content-bottom'>LARAVEL DEVELOPER</h1>
                    </div>

                    <div className='hero-bottom'>
                        <h3 className='hero-bottom-info'> THIS IS A PERSONAL PORTFOLIO WEBSITE</h3>

                        <div className='hero-bottom-media'>
                            <h3 className='hero-bottom-text'>
                                CONTENT AND MORE CONTENT
                            </h3>
                            <img src={cute} alt="cute" className='hero-bottom-img' />
                        </div>
                    </div>
                </div>
            </section>
            <section className='work'>
                <div className='work-top'>
                    <h1 className='work-title'>
                        WHAT I DO ?
                    </h1>
                    <img src={cute} alt="cute" className='work-img' />
                </div>

                <div className='work-contents'>
                    <div className='work-content-first'>
                        Build a website
                    </div>
                    <div className='work-content-first'>
                        seocnd
                    </div>
                    <div className='work-content-first'>
                        third
                    </div>
                </div>
            </section>
            <footer className='footer'>
                <div className='footer-content'>
                    <div className='footer-wrapper'>
                        <p>Portfolio 2026</p>
                        <p>Developed by Takhangma Rai</p>
                    </div>
                </div>
            </footer>

            {/* <section>
        </section>

        <section>
          work experience
        </section>

        <section>
          latest work
        </section>

        <section>
          reviews
        </section>

        <section>
          contact
        </section>

        <footer>
          footer
        </footer> */}
        </main>
    )
}
