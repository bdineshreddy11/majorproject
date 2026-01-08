import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function About() {
    return (
        <>
            <Navbar />

            <div style={{ padding: "80px", maxWidth: "900px", margin: "auto" }}>
                <h1>About HemaVision</h1>
                <p>
                    HemaVision is designed to assist laboratories and researchers in
                    identifying white blood cell types from microscopic blood smear images.
                </p>

                <p>
                    The platform provides structured image-based analysis to support
                    consistency, efficiency, and research workflows.
                </p>
            </div>

            <Footer />
        </>
    );
}
