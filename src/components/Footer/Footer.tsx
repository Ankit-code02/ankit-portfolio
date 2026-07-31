import "./Footer.css";

export default function Footer() {

    const scrollToTop = () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"
        });
    };

    return (

        <footer className="footer">

            <div className="footer-content">

                <h3 className="footer-logo">
                    Ankit<span> Maurya</span>
                </h3>

                <p>
                    Designing scalable backend systems with Java,
                    Spring Boot and modern cloud technologies.
                </p>

                <div className="footer-bottom">

                    <span>

                        © 2026 Ankit Maurya • Crafted with React & Spring Boot

                    </span>

                    <button
                        onClick={scrollToTop}
                        className="back-top"
                    >

                        ↑ Back to Top

                    </button>

                </div>

            </div>

        </footer>

    );
}