import React from "react";
import {
  faFacebook,
  faTwitter,
  faLinkedin,
  faYoutube,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Container,
  Row,
  Col,
  InputGroup,
  FormControl,
  Button,
} from "react-bootstrap";

export default function Footer() {
  return (
    <footer className="bg-light text-dark pt-5 pb-3 mt-5 border-top">
      <Container fluid className="px-5">
        <Row>
          <Col md={2} className="mb-4">
            <h6 className="fw-bold pb-3">COMPANY</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-dark">About Netmeds</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Career</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Sitemap</a></li>
            </ul>
          </Col>

          <Col md={2} className="mb-4">
            <h6 className="fw-bold pb-3">OUR POLICIES</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-dark">Terms & Conditions</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Privacy Policy</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Fees & Payments Policy</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Shipping & Delivery Policy</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Return & Refund Policy</a></li>
            </ul>
          </Col>

          <Col md={2} className="mb-4">
            <h6 className="fw-bold pb-3">SHOPPING</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-decoration-none text-dark">Medicines A To Z</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Shop By Categories</a></li>
              <li><a href="#" className="text-decoration-none text-dark">Offers / Coupons</a></li>
              <li><a href="#" className="text-decoration-none text-dark">FAQs</a></li>
            </ul>
          </Col>

          <Col md={2} className="mb-4">
            <h6 className="fw-bold pb-3">SOCIAL</h6>
            <div className="d-flex gap-3">
              <a href="#"><FontAwesomeIcon icon={faFacebook} size="lg" /></a>
              <a href="#"><FontAwesomeIcon icon={faTwitter} size="lg" /></a>
              <a href="#"><FontAwesomeIcon icon={faLinkedin} size="lg" /></a>
              <a href="#"><FontAwesomeIcon icon={faYoutube} size="lg" /></a>
              <a href="#"><FontAwesomeIcon icon={faInstagram} size="lg" /></a>
            </div>
          </Col>

          <Col md={4}>
            <h6 className="fw-bold pb-3">SUBSCRIBE TO OUR NEWSLETTER</h6>
            <p className="small pb-3">
              Get health and wellness tips and updates on latest offers.
            </p>
            <InputGroup className="mb-3">
              <FormControl placeholder="Enter your email" />
              <Button variant="success">→</Button>
            </InputGroup>

            {/* 💳 Payment Icons Section */}
            <div className="d-flex align-items-center gap-3 mt-3 flex-wrap">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" width="50" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="MasterCard" width="50" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" width="50" />
              <img src="https://upload.wikimedia.org/wikipedia/en/6/6b/RuPay.svg" alt="RuPay" width="50" />
              <img src="https://companieslogo.com/img/orig/PAYTM.NS_BIG-5b55be9c.png?t=1727155550" alt="Paytm" width="50" />
            </div>
          </Col>
        </Row>

        <hr />
        <div className="text-center">
          <small>#MadeInIndia © 2025 MediCab Marketplace Ltd</small>
        </div>
      </Container>
    </footer>
  );
}
