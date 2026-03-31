'use client';

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Game1 from "../../components/Game1";

export default function Home() {
  const router = useRouter();

  // Proteksi Halaman: Cek status login di localStorage
  useEffect(() => {
    const userStatus = localStorage.getItem('isLoggedIn');
    if (!userStatus) {
      // Jika tidak ada data login, lempar ke halaman not-authorized
      router.push('/auth/not-authorized');
    }
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen min-w-screen bg-slate-900">
      <h1 className="text-4xl font-bold mb-4 text-white">Selamat Datang!</h1>
      
      {/* Tombol Logout untuk testing (Opsional) */}
      <button 
        onClick={() => {
          localStorage.removeItem('isLoggedIn');
          router.push('/auth/login');
        }}
        className="mb-8 bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md text-sm transition-colors"
      >
        Logout
      </button>

      <Game1 />
    </div>
  );
}