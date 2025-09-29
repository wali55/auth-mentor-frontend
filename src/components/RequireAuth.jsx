import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";
import { useEffect } from "react";

const RequireAuth = ({ children, roles }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) {
      dispatch(logout());
      navigate("/login");
    }

    if (!roles.includes(user?.role)) {
      dispatch(logout());
      navigate("/login");
    }
  }, [dispatch, user, roles]);

  if (!user || !roles.includes(user.role)) {
    return null; 
  }

  return children;
};

export default RequireAuth;
