import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="page">

            {/* NAVBAR */}
            <nav className="navbar">
                <div className="brand">
                    <div className="brand-name">HemoVision</div>
                    <div className="brand-tagline">
                        Microscopic Blood Cell Analysis Platform
                    </div>
                </div>

                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/upload">Image Analysis</Link></li>
                    <li><Link to="/about">About</Link></li>
                </ul>
            </nav>

            {/* HERO */}
            <section className="hero">
                <video
                    className="hero-video"
                    src="/videos/medical_background.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                />

                <div className="hero-layer">
                    <h1>
                        Structured Classification of <br />
                        <span>Peripheral Blood Cells</span>
                    </h1>

                    <p>
                        A clinically inspired, image-based decision support system designed
                        to assist hematological analysis by delivering consistent,
                        reproducible interpretation of microscopic blood smear images.
                    </p>

                    <div className="hero-cta">
                        <Link to="/upload">
                            <button className="btn-primary">
                                Start Image-Based Analysis
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* USER BENEFITS */}
            <section className="benefits">
                <div className="benefit-card">
                    <h3>Fast Image Analysis</h3>
                    <p>
                        Upload a blood smear image and receive white blood cell
                        classification results within seconds.
                    </p>
                </div>

                <div className="benefit-card">
                    <h3>Clear & Simple Results</h3>
                    <p>
                        Results are presented in an easy-to-understand format,
                        suitable for students, researchers, and laboratory users.
                    </p>
                </div>

                <div className="benefit-card">
                    <h3>AI-Assisted Accuracy</h3>
                    <p>
                        Deep learning models assist in identifying leukocyte types
                        based on cell morphology patterns.
                    </p>
                </div>

                <div className="benefit-card">
                    <h3>Academic & Lab Ready</h3>
                    <p>
                        Built for educational, research, and laboratory decision-support
                        workflows.
                    </p>
                </div>
            </section>


            {/* CLINICAL CONTEXT */}
            <section className="section light">
                <h2>Why This System Matters</h2>
                <p className="section-text">
                    Manual microscopic evaluation of peripheral blood smears remains
                    a fundamental diagnostic procedure in hematology. However, it is
                    inherently dependent on visual interpretation, professional experience,
                    and time availability — factors that introduce variability and fatigue-related
                    inconsistency.
                </p>
                <p className="section-text">
                    HemaScope is designed to support—not replace—clinical expertise by
                    providing a structured image interpretation layer that enhances
                    reproducibility, documentation clarity, and workflow efficiency.
                </p>
            </section>

            {/* SYSTEM ARCHITECTURE */}
            <section className="section soft-bg">
                <h2>System Architecture Overview</h2>

                <div className="architecture">
                    <div className="arch-step">
                        <h4>Image Acquisition</h4>
                        <p>
                            High-resolution peripheral blood smear images captured under
                            standardized staining and illumination conditions.
                        </p>
                    </div>

                    <div className="arch-step">
                        <h4>Preprocessing & Normalization</h4>
                        <p>
                            Input images undergo resizing, normalization, and quality
                            standardization to ensure uniform downstream analysis.
                        </p>
                    </div>

                    <div className="arch-step">
                        <h4>Cell Morphology Assessment</h4>
                        <p>
                            Visual patterns including nuclear shape, cytoplasmic texture,
                            and staining characteristics are evaluated through learned
                            representations.
                        </p>
                    </div>

                    <div className="arch-step">
                        <h4>Structured Classification Output</h4>
                        <p>
                            Results are presented in an interpretable format to support
                            reporting, review, and educational use.
                        </p>
                    </div>
                </div>
            </section>

            {/* DATA & VALIDATION */}
            <section className="section light">
                <h2>Dataset Integrity & Validation Focus</h2>
                <p className="section-text">
                    The system is developed using expert-annotated microscopic datasets
                    containing representative samples of major leukocyte classes.
                    Emphasis is placed on morphological clarity, staining consistency,
                    and balanced representation across categories.
                </p>
                <p className="section-text">
                    Validation prioritizes robustness across cell types, reproducibility
                    of results, and transparent interpretation rather than opaque prediction.
                </p>
            </section>

            {/* USE CASES */}
            <section className="section soft-bg">
                <h2>Primary Use Scenarios</h2>

                <div className="use-grid">
                    <div>Clinical laboratory support</div>
                    <div>Hematology training & education</div>
                    <div>Research dataset exploration</div>
                    <div>Workflow standardization</div>
                    <div>Academic demonstrations</div>
                    <div>Preliminary screening assistance</div>
                </div>
            </section>

            {/* IMAGE CONTEXT */}
            <section className="section light">
                <h2>Microscopic Image Context</h2>

                <div className="image-grid">
                    <img src="/images/wbc1.jpg" alt="Peripheral smear" />
                    <img src="/images/wbc2.jpg" alt="Leukocyte morphology" />
                    <img src="/images/lab.jpg" alt="Laboratory environment" />
                </div>
            </section>

            {/* RESPONSIBILITY */}
            <section className="section soft-bg">
                <h2>Intended Use & Clinical Responsibility</h2>
                <p className="section-text">
                    HemaScope functions strictly as a decision-support and research
                    assistance platform. It does not provide diagnoses or treatment
                    recommendations. All clinical decisions remain the responsibility
                    of licensed medical professionals.
                </p>
            </section>

            {/* FINAL CTA */}
            <section className="cta">
                <h2>Explore Structured Blood Cell Analysis</h2>
                <p>
                    Experience how image-based classification can support modern
                    hematology workflows.
                </p>
                <Link to="/upload">
                    <button className="btn-primary">Proceed to Analysis</button>
                </Link>
            </section>

            {/* FOOTER */}
            <footer className="footer">
                © 2026 HemaScope · Image-Based Hematology Support System
            </footer>

        </div>
    );
}

export default Home;
