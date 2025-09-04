import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Employees from "./Pages/List/Employees.tsx";
import AppBarComponent from "./Components/AppBar.tsx";

function App() {
    return (
<>
  <AppBarComponent/>
        <Router>
            <Routes>
                <Route path="/" element={<Employees />} />
            </Routes>
        </Router>
</>
    );
}

export default App;

