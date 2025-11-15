import Sign_in from "./pages/Sign_in";
import Sign_up from "./pages/Sign_up";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import Verify from "./pages/Verify";
import Home from "./pages/Home";
function App() {
  const location = useLocation();
  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/register" element={<Sign_up />} />
          <Route path="/login" element={<Sign_in />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/home" element={<Home/>}/>
        </Routes>
      </AnimatePresence>
    </>
  );
}
export default App;
