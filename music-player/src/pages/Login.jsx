import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/home", { replace: true });
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-6 border rounded w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Login</h1>

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;