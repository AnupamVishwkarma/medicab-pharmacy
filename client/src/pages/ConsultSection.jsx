import React from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileUpload } from "@fortawesome/free-solid-svg-icons";
import { faUserDoctor } from "@fortawesome/free-solid-svg-icons";

export default function ConsultSection() {
  return (
    <Container className="my-5">
      <Row className="g-4">
        {/* ✅ Left Section - Prescription Upload */}
        <Col md={6}>
      <Card className="shadow-sm p-4 border-0 rounded-3 text-center bg-body-secondary">
        <h4 className="text-success fw-bold mb-3">Upload Your Prescription</h4>
        <p className="text-muted fw-medium">
          Upload your doctor’s prescription and we’ll help you find the medicines instantly.
        </p>
        <Form className="text-center">
          <Link to="/upload">
            <Button variant="success" className="d-flex align-items-center gap-2 mx-auto">
              <FontAwesomeIcon icon={faFileUpload} />
              <span>Upload Prescription</span>
            </Button>
          </Link>
        </Form>
      </Card>
    </Col>

        {/* ✅ Right Section - Doctor Consultation */}
        <Col md={6}>
      <Card className="shadow-sm p-4 border-0 rounded-3 text-center bg-body-secondary">
        <h4 className="text-primary fw-bold mb-3">Consult a Doctor</h4>
        <p className="text-muted fw-medium">
          Need help understanding your symptoms? Talk to a certified doctor online.
        </p>

        <Link to="/consult">
          <Button variant="primary" className="d-flex align-items-center gap-2 mx-auto">
            <FontAwesomeIcon icon={faUserDoctor} />
            <span>Consult Now</span>
          </Button>
        </Link>
      </Card>
    </Col>
      </Row>
    </Container>
  );
}
