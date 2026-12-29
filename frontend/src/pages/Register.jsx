import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      alert("Registration Successful");
      navigate("/login");
    } catch {
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400">
            Create Account
          </h1>

          <p className="text-slate-400 mt-2">
            Join PhishGuard AI
          </p>
        </div>

        <form onSubmit={submit} className="space-y-5">

          <input
            placeholder="Full Name"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            onChange={(e)=>setForm({...form,password:e.target.value})}
          />

          <button className="w-full bg-cyan-500 hover:bg-cyan-600 rounded-lg py-3 font-semibold text-slate-900">
            Create Account
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?

          <Link
            to="/login"
            className="text-cyan-400 ml-2"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}
