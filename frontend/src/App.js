import { BrowserRouter, Routes, Route } from "react-router-dom";

import Upload from "./pages/uploads/upload";
import Results from "./pages/Result/Results";
import About from "./pages/About/About";
import Home from "./pages/Home/Home";

function App() {
  return (
    // <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/results" element={<Results />} />
        <Route path="/about" element={<About />} />
        <Route path="/upload" element={<Upload />} />
      </Routes>
    // </BrowserRouter>
  );
}

export default App;
