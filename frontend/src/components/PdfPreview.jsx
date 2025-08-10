import React, { useState } from "react";

export default function PdfUpload({ onFileSelect }) {
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setError("");
    setShowPreview(false); // hide preview on new upload
    if (file) {
      if (file.type === "application/pdf") {
        setFileName(file.name);
        const url = URL.createObjectURL(file);
        setPdfUrl(url);
        onFileSelect(url);
      } else {
        setFileName("");
        setPdfUrl(null);
        setError("Please upload a valid PDF file.");
        onFileSelect(null);
      }
    }
  };

  const clearFile = () => {
    setFileName("");
    setPdfUrl(null);
    setError("");
    setShowPreview(false);
    onFileSelect(null);
  };

  return (
    <div style={styles.container}>
      <label htmlFor="pdf-upload" style={styles.label}>
        📄 Upload PDF
      </label>
      <input
        id="pdf-upload"
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        style={styles.input}
      />

      {fileName && (
        <div style={styles.fileInfo}>
          <span>Selected file: {fileName}</span>
          <div>
            <button
              style={styles.previewButton}
              onClick={() => setShowPreview(true)}
            >
              Preview PDF
            </button>
            <button onClick={clearFile} style={styles.clearButton}>
              Clear
            </button>
          </div>
        </div>
      )}

      {/* {error && <p style={styles.error}>{error}</p>} */}

      {showPreview && pdfUrl && (
        <div style={styles.previewContainer}>
          <iframe
            src={pdfUrl}
            title="PDF Preview"
            width="100%"
            height="500px"
          />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    marginBottom: "15px",
  },
  label: {
    display: "block",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  input: {
    display: "block",
  },
  fileInfo: {
    marginTop: "8px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#eef2f7",
    padding: "6px 10px",
    borderRadius: "5px",
    flexWrap: "wrap",
  },
  previewButton: {
    backgroundColor: "#007bff",
    border: "none",
    color: "white",
    padding: "4px 8px",
    marginRight: "5px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  clearButton: {
    backgroundColor: "#dc3545",
    border: "none",
    color: "white",
    padding: "4px 8px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  // error: {
  //   color: "red",
  //   marginTop: "6px",
  // },
  previewContainer: {
    marginTop: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    overflow: "hidden",
  },
};
