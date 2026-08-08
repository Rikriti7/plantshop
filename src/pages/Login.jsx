import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    const savedUser = localStorage.getItem("registeredUser");

    if (!savedUser) {
      setError("No account found. Please register first.");
      return;
    }

    const registeredUser = JSON.parse(savedUser);

    if (
      form.email !== registeredUser.email ||
      form.password !== registeredUser.password
    ) {
      setError("Invalid email or password.");
      return;
    }

    login(form.email);

    navigate("/");
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6 py-16">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-8">
          Welcome Back 🌿
        </h1>

        {error && (
          <p className="bg-red-100 text-red-600 p-3 rounded-lg mb-5 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          <label className="block font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full border rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <label className="block font-medium mb-2">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
            className="w-full border rounded-lg p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Login
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-green-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>
    </section>
  );
}

export default Login;