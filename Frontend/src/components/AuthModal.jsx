import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AuthModal = ({ type, onClose }) => {
  const { signUp, signIn } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = type === "signup" ? signUp : signIn;
    const result = action(email, password);
    if (result.success) {
      setMessage("Success! 🎉");
      setTimeout(onClose, 800);
    } else {
      setMessage(result.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-80">
        <h2 className="text-xl font-semibold mb-4 text-center">
          {type === "signup" ? "Create Account" : "Sign In"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full border rounded-md p-2 text-sm"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full border rounded-md p-2 text-sm"
          />
          <button
            type="submit"
            className="w-full bg-rose-600 text-white py-2 rounded-md"
          >
            {type === "signup" ? "Sign Up" : "Sign In"}
          </button>
        </form>
        {message && (
          <p className="text-center text-sm text-gray-600 mt-3">{message}</p>
        )}
        <button
          onClick={onClose}
          className="block mt-4 mx-auto text-xs text-gray-500 hover:underline"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
