import { Fragment } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <Fragment>
            <footer className="footer mt-auto py-3 bg-white text-center">
                <div className="container">
                    <span className="text-muted">
                        {" "}
                        Copyright ©  <span id="year">{currentYear}</span>{" "}
                        <Link to="#" className="text-secondary fw-semibold">
                            HR Management System
                        </Link>
                        . Designed by{" "}
                        <Link target="_blank" to="https://AvisaDev.com/">
                            <span className="fw-semibold text-primary text-decoration-underline">
                                AvisaDev
                            </span>
                        </Link>{" "}
                        All rights reserved
                    </span>
                </div>
            </footer>
        </Fragment>
    );
};

export default Footer;
