import { Navigate } from "react-router-dom";

export default function Login({ isAuth, setIsAuth }) {
  if (isAuth) {
    return <Navigate to="/dashboard" />;
  }

  const handleLogin = () => {
    setIsAuth(true);
  };

  return (
    <div className="pt-24 flex justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Connexion</h1>

        <button
          onClick={handleLogin}
          className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
        >
          Se connecter
        </button>
      </div>
    </div>
  );
}
