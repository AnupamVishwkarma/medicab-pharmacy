import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ProgressBar,
  Alert,
  Spinner,
} from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePrescription, faCloudArrowUp } from "@fortawesome/free-solid-svg-icons";
import Tesseract from "tesseract.js";

const PrescriptionUpload = () => {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [medicines, setMedicines] = useState([]);

  const knownMedicines = [
    "Paracetamol",
    "Cough Syrup",
    "Vitamin C",
    "Amoxicillin",
    "Azithromycin",
    "Ibuprofen",
  ];

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setText("");
    setMedicines([]);
  };

  const handleUpload = () => {
    if (!file) return alert("Please upload a prescription image!");

    setLoading(true);
    setProgress(0);
    setText("");
    setMedicines([]);

    Tesseract.recognize(file, "eng", {
      logger: (m) => {
        if (m.status === "recognizing text") {
          setProgress(Math.round(m.progress * 100));
        }
      },
    })
      .then(({ data: { text } }) => {
        setText(text);

        // Extract medicine names (simple matching)
        const found = knownMedicines.filter((med) =>
          text.toLowerCase().includes(med.toLowerCase())
        );
        setMedicines(found.length ? found : ["No known medicines found"]);
      })
      .finally(() => setLoading(false));
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="p-4 shadow-lg border-0 rounded-4">
            <div className="text-center mb-4">
              <FontAwesomeIcon
                icon={faFilePrescription}
                size="2x"
                className="text-primary"
              />
              <h3 className="fw-bold mt-2">Upload Prescription</h3>
              <p className="text-muted">We’ll read your prescription and list the medicines below.</p>
            </div>

            <div
              className="text-center p-5 border border-2 border-dashed rounded-4 bg-light"
              style={{ cursor: "pointer" }}
              onClick={() => document.getElementById("fileInput").click()}
            >
              <FontAwesomeIcon icon={faCloudArrowUp} size="3x" className="text-secondary mb-2" />
              <p className="fw-semibold mb-1 text-dark">
                Click or Drag & Drop your prescription here
              </p>
              <small className="text-muted">Supported: JPG, PNG, PDF</small>
              <input
                type="file"
                id="fileInput"
                className="d-none"
                accept="image/*,.pdf"
                onChange={handleFileChange}
              />
              {file && <div className="mt-3 text-success fw-semibold">{file.name}</div>}
            </div>

            {progress > 0 && (
              <ProgressBar
                now={progress}
                label={`${progress}%`}
                className="my-3"
                variant="info"
              />
            )}

            <div className="text-center mt-3">
              <Button onClick={handleUpload} variant="primary" disabled={loading}>
                {loading ? <Spinner animation="border" size="sm" /> : "Read Prescription"}
              </Button>
            </div>

            {text && (
              <div className="mt-4">
                <h5 className="fw-bold">Detected Text:</h5>
                <Card className="p-3 bg-light text-dark">
                  <pre className="mb-0" style={{ whiteSpace: "pre-wrap" }}>
                    {text}
                  </pre>
                </Card>
              </div>
            )}

            {medicines.length > 0 && (
              <div className="mt-4">
                <h5 className="fw-bold">Detected Medicines:</h5>
                <ul className="list-group">
                  {medicines.map((med, idx) => (
                    <li
                      key={idx}
                      className={`list-group-item ${
                        med === "No known medicines found" ? "text-danger" : "text-success fw-semibold"
                      }`}
                    >
                      {med}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PrescriptionUpload;
