import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import logo from "../assets/airbnb-logo.svg";

const Auth = () => {
  const { signUp, logIn } = useContext(AuthContext);
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await signUp(form.name, form.email, form.password);
        setIsSignUp(false);
      } else {
        await logIn(form.email, form.password);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <img src={logo} alt="logo" className="w-32 mb-6" />
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-80">
        {isSignUp && (
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border p-2 mb-3 rounded"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border p-2 mb-3 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border p-2 mb-3 rounded"
        />
        <button
          type="submit"
          className="w-full bg-rose-600 text-white py-2 rounded hover:bg-rose-700"
        >
          {isSignUp ? "Sign Up" : "Sign In"}
        </button>

        <p className="text-center text-sm mt-4">
          {isSignUp ? "Already have an account?" : "Don’t have an account?"}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-rose-600 ml-1 underline"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default Auth;
