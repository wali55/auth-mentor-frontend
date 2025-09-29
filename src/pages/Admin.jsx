import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";

const Admin = () => {
    const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/login");
  }
  return (
    <div>
        <h1>Admin</h1>
        <button onClick={handleLogout} className="px-2 py-1 rounded-md bg-red-500 hover:bg-red-600 m-4 text-sm text-white font-semibold">Logout</button>
    </div>
  )
}

export default Admin