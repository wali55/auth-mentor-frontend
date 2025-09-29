import {Route, Routes} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";
import RequireAuth from "./components/RequireAuth";
import Admin from "./pages/Admin";

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<RequireAuth roles={["USER", "ADMIN"]}><Dashboard /></RequireAuth>} />
      <Route path="/admin" element={<RequireAuth roles={["ADMIN"]}><Admin /></RequireAuth>} />
    </Routes>
  )
}

export default App
