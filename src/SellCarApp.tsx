import { Routes, Route, Navigate } from "react-router-dom";
import SellCarHome from "./pages/SellCarHome";
import SellCarFAQ from "./pages/SellCarFAQ";

const SellCarApp = () => {
  return (
    <Routes>
      <Route index element={<SellCarHome />} />
      <Route path="faq" element={<SellCarFAQ />} />
      <Route path="*" element={<Navigate to="" replace />} />
    </Routes>
  );
};

export default SellCarApp;
