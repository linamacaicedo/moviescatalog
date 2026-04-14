import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Catalogue from "./pages/Catalogue";
import Saved from "./pages/Saved";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/catalogue" />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/saved" element={<Saved />} />
      </Routes>
    </>
  );
}

export default App;