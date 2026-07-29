import { useState } from 'react';
import { supabase } from '../services/supabase'; // <- ye path change
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion";

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    navigate('/admin'); // login success hone pe admin pe bhej do
  }

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Glass Box */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 border-white/10 shadow-2xl shadow-purple-500/10">
          
          {/* Heading */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Admin Login
            </h1>
            <p className="text-gray-400 text-sm">Welcome back! Please sign in</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="admin@example.com" 
                required 
                className="w-full bg-white/10 border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="••••••••" 
                required 
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            {/* Error */}
            {error && 
              <div className="bg-red-500/20 border-red-500/30 text-red-300 px-4 py-2 rounded-lg text-sm">
                {error}
              </div>
            }

            {/* Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-lg font-semibold transition"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

        </div>
      </motion.div>

    </div>
  );
}

export default LoginPage;