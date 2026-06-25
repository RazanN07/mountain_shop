import React, { useState, useEffect } from "react";
import axios from "axios";
import Home from "./Home";

const API_URL = "http://127.0.0.1:8000/api";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [page, setPage] = useState("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);
  const [role, setRole] = useState("user");

  // 1. EFFECT UNTUK LOADING & CEK STATUS LOGIN (AUTO LOGIN)
  useEffect(() => {
    // Jalankan progress bar animasi loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          // ─── PENGURUS AUTO LOGIN SETELAH LOADING SELESAI ───
          const savedToken = localStorage.getItem("token");
          const savedRole = localStorage.getItem("role");

          if (savedToken && savedRole) {
            setRole(savedRole);
            setPage("main"); // Langsung kunci ke halaman utama
          } else {
            setPage("login"); // Kalau gak ada token, ke form login
          }

          setTimeout(() => setIsLoading(false), 300);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // 2. FUNGSI LOGIN (SIMPAN DATA KE LOCALSTORAGE)
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: email,
        password: password,
      });

      alert(response.data.message);

      // Ambil token dan data user dari Laravel response
      const token = response.data.access_token;
      const currentRole = response.data.user.role;

      // Simpan data penting ke dalam storage browser biar gak ilang pas direfresh
      localStorage.setItem("token", token);
      localStorage.setItem("role", currentRole);

      setUser(response.data.user);
      setRole(currentRole);
      setPage("main");
    } catch (error) {
      alert(error.response?.data?.message || "Terjadi kesalahan saat login.");
    }
  };

  // 3. FUNGSI REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/register`, {
        name: name,
        email: email,
        password: password,
      });

      alert(response.data.message);
      setName("");
      setEmail("");
      setPassword("");
      setPage("login");
    } catch (error) {
      alert(error.response?.data?.message || "Gagal mendaftarkan akun.");
    }
  };

  // 4. FUNGSI LOGOUT (HAPUS DATA DARI LOCALSTORAGE)
  const handleLogout = () => {
    // Bersihkan semua jejak login di browser
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    setUser(null);
    setRole("user");
    setPage("login");
  };

  // TAMPILAN 1: SPLASH SCREEN ANIMASI
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-slate-900 select-none">
        <div className="flex flex-col items-center">
          <h1 className="text-3xl font-black tracking-[0.25em] text-slate-900 font-mono uppercase">
            Mountain<span className="text-red-600">Shop</span>
          </h1>
          <p className="text-xs text-slate-400 tracking-widest uppercase mt-1">
            Outdoor Equipment
          </p>
        </div>
        <div className="mt-10 w-64">
          <div className="w-full h-[3px] bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-red-600 transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  // TAMPILAN 2: HALAMAN LOGIN
  if (page === "login") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 w-full max-w-md">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black uppercase text-slate-900 tracking-wide">
              Masuk Akun
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Silakan masuk ke akun MountainShop Anda
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="nama@email.com"
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-red-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-red-600"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-md transition-colors text-sm uppercase tracking-wider mt-2"
            >
              Masuk
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Belum punya akun?{" "}
            <button
              onClick={() => setPage("register")}
              className="text-red-600 font-bold hover:underline"
            >
              Daftar Sekarang
            </button>
          </p>
        </div>
      </div>
    );
  }

  // TAMPILAN 3: HALAMAN REGISTER
  if (page === "register") {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-md border border-slate-200 w-full max-w-md">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black uppercase text-slate-900 tracking-wide">
              Daftar Akun
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Gabung dan mulai petualanganmu
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                placeholder="Masukkan nama lengkap Anda"
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-red-600"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="nama@email.com"
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-red-600"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="Buat password minimal 8 karakter"
                className="w-full px-4 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:border-red-600"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-md transition-colors text-sm uppercase tracking-wider mt-4"
            >
              Daftar Sekarang
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Sudah punya akun?{" "}
            <button
              onClick={() => setPage("login")}
              className="text-red-600 font-bold hover:underline"
            >
              Masuk di sini
            </button>
          </p>
        </div>
      </div>
    );
  }

  // TAMPILAN 4: HALAMAN UTAMA (HOME)
  return <Home role={role} onLogout={handleLogout} />;
}

export default App;
