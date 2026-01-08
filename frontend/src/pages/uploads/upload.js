import React, { useState, useEffect } from "react";
import "./upload.css";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  /* -------------------- FILE CHANGE -------------------- */
  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  /* -------------------- CLEAN PREVIEW URL -------------------- */
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  /* -------------------- START ANALYSIS -------------------- */
  const handleStart = async () => {
    if (!file || loading) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Analysis failed");
      }

      const data = await res.json();

      navigate("/results", { state: data });
    } catch (error) {
      console.error(error);
      alert("Failed to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="upload-root">
        {/* HERO */}
        <section className="upload-hero">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Blood Cell Image Analysis</h1>
            <p>
              Upload a laboratory blood smear image to receive automated
              white blood cell classification using AI.
            </p>
          </motion.div>
        </section>

        {/* PROCESS */}
        <section className="guided-steps">
          <div className="step">Select blood smear image</div>
          <div className="step">Analyze cell morphology</div>
          <div className="step">Instant classification report</div>
        </section>

        {/* MAIN */}
        <section className="upload-layout">
          {/* LEFT */}
          <motion.div
            className="upload-panel"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2>Upload Blood Smear Image</h2>
            <p className="panel-subtext">
              Supported formats: JPG, PNG • Best results with clear staining
            </p>

            <input
              type="file"
              id="uploadInput"
              accept=".jpg,.jpeg,.png"
              hidden
              onChange={handleFileChange}
            />

            <label htmlFor="uploadInput" className="upload-zone">
              <div className="zone-icon">📤</div>
              <div className="zone-text">
                <strong>Click to select image</strong>
                <span>Microscope-captured blood smear</span>
              </div>
            </label>

            {preview && (
              <div className="preview-box">
                <img src={preview} alt="Preview" />
                <p>{file?.name}</p>
              </div>
            )}

            <button
              className="primary-action"
              onClick={handleStart}
              disabled={!file || loading}
            >
              {loading ? "Analyzing Image..." : "Start Analysis"}
            </button>

            {!file && (
              <p className="hint-text">Please select an image to continue</p>
            )}
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="info-panel"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Image Guidelines</h3>
            <ul className="rules">
              <li>Microscope image only</li>
              <li>White blood cells visible</li>
              <li>Proper staining & focus</li>
              <li>No phone photos or reports</li>
            </ul>

            <div className="confidence-box">
              Designed for academic & laboratory decision support
            </div>
          </motion.div>
        </section>

        {/* DISCLAIMER */}
        <section className="medical-note">
          <h3>Medical Disclaimer</h3>
          <p>
            This application provides AI-assisted analysis only.
            Final diagnosis must be performed by qualified professionals.
          </p>
        </section>
      </div>

      <Footer />
    </>
  );
}
