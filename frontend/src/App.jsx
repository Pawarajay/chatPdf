import React, { useState, useRef } from "react";
import ChatBox from "./components/ChatBox";
import answers from "./data/answers";
import "./App.css";
import { Document, Page, pdfjs } from "react-pdf";

// Worker for react-pdf
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function normalize(text) {
  return text.toLowerCase().trim().replace(/[?.!,]/g, "");
}

function App() {
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileSelect = (file) => {
    if (file && file.type === "application/pdf") {
      setFileName(file.name);
      const url = URL.createObjectURL(file);
      setPdfUrl(url);
      setError("");

      // Generate thumbnail of first page
      setThumbnail(url);
    } else {
      setFileName("");
      setPdfUrl(null);
      setThumbnail(null);
      setError("Please upload a valid PDF file.");
    }
  };

  // Handle input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    handleFileSelect(file);
  };

  // Drag & drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Clear file
  const clearFile = () => {
    setFileName("");
    setPdfUrl(null);
    setThumbnail(null);
    setError("");
    setShowPreview(false);
  };

  // Q&A logic
  const findAnswer = (question) => {
    const normalizedQuestion = normalize(question);
    const match = answers.find(
      (qa) => normalize(qa.question) === normalizedQuestion
    );
    return match ? match.answer : "Sorry, I don't have an answer for that.";
  };

  return (
    <div className="app-container">
      {/* PDF Upload Section */}
      <div className="pdf-section">
        <h2>📄 Upload PDF</h2>

        {/* Drag & Drop Zone */}
        <div
          style={styles.dropZone}
          onClick={() => fileInputRef.current.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          {thumbnail ? (
            <>
              <Document file={thumbnail}>
                <Page pageNumber={1} width={100} />
              </Document>
              <div>
                <strong>{fileName}</strong>
              </div>
            </>
          ) : (
            <p>Drag & drop a PDF here or click to select</p>
          )}
        </div>

        <input
          type="file"
          accept="application/pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />

        {fileName && (
          <div style={styles.buttonRow}>
            <button style={styles.previewButton} onClick={() => setShowPreview(true)}>
              Preview PDF
            </button>
            <button style={styles.clearButton} onClick={clearFile}>
              Clear
            </button>
          </div>
        )}

        {error && <p style={styles.error}>{error}</p>}
      </div>

      {/* PDF Preview Modal */}
      {showPreview && pdfUrl && (
        <div style={styles.modalOverlay} onClick={() => setShowPreview(false)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <iframe src={pdfUrl} title="PDF Preview" width="100%" height="500px" />
            <button style={styles.closeButton} onClick={() => setShowPreview(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* Chat Section */}
      <div className="chat-section">
        <h2>💬 Ask Questions</h2>
        <ChatBox onAsk={findAnswer} />
      </div>
    </div>
  );
}

const styles = {
  dropZone: {
    border: "2px dashed #007bff",
    borderRadius: "8px",
    padding: "20px",
    textAlign: "center",
    cursor: "pointer",
    background: "#f9f9f9",
    marginBottom: "10px",
  },
  buttonRow: {
    display: "flex",
    gap: "8px",
    marginTop: "10px",
  },
  previewButton: {
    backgroundColor: "#007bff",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  clearButton: {
    backgroundColor: "#dc3545",
    border: "none",
    color: "white",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  error: {
    color: "red",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    animation: "fadeIn 0.3s ease-in-out",
    zIndex: 1000,
  },
  modalContent: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    width: "80%",
    maxWidth: "900px",
    animation: "scaleIn 0.3s ease-in-out",
  },
  closeButton: {
    backgroundColor: "#6c757d",
    border: "none",
    color: "white",
    padding: "6px 12px",
    marginTop: "10px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default App;
