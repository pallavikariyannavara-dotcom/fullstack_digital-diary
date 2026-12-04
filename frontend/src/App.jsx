import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import WriteDiary from "./pages/WriteDiary";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/write" element={<WriteDiary />} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;