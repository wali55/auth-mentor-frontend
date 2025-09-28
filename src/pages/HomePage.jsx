import { useNavigate } from "react-router-dom"

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={() => navigate("/login")} className="px-2 py-1 rounded-md bg-green-500 hover:bg-green-600 m-4 text-sm text-white font-semibold">Login</button>
    </div>
  )
}

export default HomePage