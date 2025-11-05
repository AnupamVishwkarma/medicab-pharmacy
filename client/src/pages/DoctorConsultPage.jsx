import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

export default function DoctorConsultPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    symptoms: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your consultation request has been submitted successfully!");
    // yahan backend API call connect kar sakte ho later
    setFormData({ name: "", email: "", symptoms: "" });
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm p-4 border-0 rounded-3">
            <h3 className="text-center text-primary mb-4">Consult a Doctor</h3>
            <p className="text-center text-muted mb-4">
              Fill out the form below and our certified doctor will reach out to you shortly.
            </p>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="symptoms">
                <Form.Label>Describe Your Symptoms</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="symptoms"
                  placeholder="Briefly describe what you're feeling..."
                  value={formData.symptoms}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <div className="d-grid">
                <Button variant="primary" type="submit">
                  Submit Consultation Request
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
