import React from 'react'

const Footer = () => {
  return (
    <div>
        <footer id="footer" className="footer">

            <div className="footer-content position-relative">
                <div className="container">
                    <div className="row">

                        <div className="col-lg-4 col-md-6">
                            <div className="footer-info">
                                <h3>PROCAD</h3>
                                <p>
                                    Amuwodofin <br />
                                    Lagos, Nigeria<br /><br />
                                    <strong>Phone:</strong> +234 8119018487<br />
                                    <strong>Email:</strong> tijaanioluwakayode@gmail.com<br />
                                </p>
                                <div className="social-links d-flex mt-3">
                                    <a href="#" className="d-flex align-items-center justify-content-center"><i className="bi bi-twitter"></i></a>
                                    <a href="#" className="d-flex align-items-center justify-content-center"><i className="bi bi-facebook"></i></a>
                                    <a href="#" className="d-flex align-items-center justify-content-center"><i className="bi bi-instagram"></i></a>
                                    <a href="#" className="d-flex align-items-center justify-content-center"><i className="bi bi-linkedin"></i></a>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-2 col-md-3 footer-links">
                            <h4>Useful Links</h4>
                            <ul>
                            <li><a href="">Home</a></li>
                            <li><a href="">About us</a></li>
                            <li><a href="">Services</a></li>
                            <li><a href="">Terms of service</a></li>
                            <li><a href="">Privacy policy</a></li>
                            </ul>
                        </div>

                        <div className="col-lg-2 col-md-3 footer-links">
                            <h4>Our Services</h4>
                            <ul>
                            <li><a href="">Construction</a></li>
                            <li><a href="">Project design</a></li>
                            <li><a href="">Product Management</a></li>
                            <li><a href="">Architechtural design</a></li>
                            <li><a href="">Structural Engineering</a></li>
                            </ul>
                        </div>

                        <div className="col-lg-2 col-md-3 footer-links">
                            <h4>Social media</h4>
                            <ul>
                            <li><a href="#">Whatsapp</a></li>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Linkdn</a></li>
                            {/* <li><a href="#">Dilecta</a></li>
                            <li><a href="#">Sit quas consectetur</a></li> */}
                            </ul>
                        </div>

                        <div className="col-lg-2 col-md-3 footer-links">
                            {/* <h4>Nobis illum</h4>
                            <ul>
                            <li><a href="#">Ipsam</a></li>
                            <li><a href="#">Laudantium dolorum</a></li>
                            <li><a href="#">Dinera</a></li>
                            <li><a href="#">Trodelas</a></li>
                            <li><a href="#">Flexo</a></li>
                            </ul> */}
                        </div>

                    </div>
                </div>
            </div>

            <div className="footer-legal text-center position-relative">
                <div className="container">
                    <div className="copyright">
                        &copy; Copyright <strong><span>PROCAD</span></strong>. All Rights Reserved
                    </div>
                    {/* <div className="credits">
                        
                        Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a> Distributed by <a
                            href="https://themewagon.com">ThemeWagon</a>
                    </div> */}
                </div>
            </div>
        </footer>
    </div>
  )
}

export default Footer