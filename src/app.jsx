import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./containers/login/login";
import Register from "./containers/login/Register"; // Sua nova página de cadastro

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;