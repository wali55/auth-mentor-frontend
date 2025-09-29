import { useDispatch } from "react-redux"
import { logout } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/login");
  }
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={handleLogout} className="px-2 py-1 rounded-md bg-red-500 hover:bg-red-600 m-4 text-sm text-white font-semibold">Logout</button>
      <button onClick={() => navigate("/admin")} className="px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 m-4 text-sm text-white font-semibold">Admin</button>
    </div>
  )
}

export default Dashboard