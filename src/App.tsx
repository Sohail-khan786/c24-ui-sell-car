import { BrowserRouter as Router } from "react-router-dom";
import SellCarApp from "./SellCarApp";

import "antd/dist/reset.css";
import "./index.css";

function App() {
  return (
    <Router>
      <SellCarApp />
    </Router>
  );
}

export default App;
