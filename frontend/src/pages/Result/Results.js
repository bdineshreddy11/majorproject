import { useLocation } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./Results.css";

export default function Results() {
    const { state } = useLocation(); // get the prediction object from navigation

    return (
        <>
            <Navbar />

            <div className="results-container">
                <h1>Analysis Results</h1>

                <div className="result-card">
                    <h3>Predicted Cell Type</h3>
                    <p className="result-main">{state?.class || "N/A"}</p>
                </div>

                <div className="note">
                    This result is provided for decision-support only and should not replace
                    professional medical judgment.
                </div>
            </div>

            <Footer />
        </>
    );
}
