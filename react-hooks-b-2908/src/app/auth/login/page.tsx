'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthFromWrapper from '../../../components/AuthFromWrapper';
import SocialAuth from '../../../components/SocialAuth';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash, FaSync } from 'react-icons/fa';

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  remberMe: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const MY_NPM = "241712908"; 
const DEFAULT_CAPTCHA = 'AbCdEf';

const LoginPage = () => {
  const router = useRouter();
  const [kesempatan, setKesempatan] = useState(3);
  const [showPassword, setShowPassword] = useState(false);
  
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    captchaInput: "",
    remberMe: false
  });

  const [errors, setErrors] = useState<ErrorObject>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: ErrorObject = {};
    if (!formData.email.trim()) newErrors.email = 'Email tidak boleh kosong';
    if (!formData.password.trim()) newErrors.password = 'Password tidak boleh kosong';
    if (!formData.captchaInput.trim()) newErrors.captcha = 'Captcha belum diisi';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Validasi NPM 241712908
    if (formData.email !== `${MY_NPM}@gmail.com` || formData.password !== MY_NPM) {
      const sisa = Math.max(0, kesempatan - 1);
      setKesempatan(sisa);
      toast.error(`Login Gagal! Sisa kesempatan: ${sisa}`, { theme: 'dark' });
      return;
    }

    if (formData.captchaInput !== DEFAULT_CAPTCHA) {
      toast.error('Captcha salah', { theme: 'dark' });
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    toast.success('Login Berhasil!', { theme: 'dark', position: 'top-right' });
    router.push('/home');
  };

  const handleReset = () => {
    setKesempatan(3);
    toast.success('Kesempatan login berhasil direset', { theme: 'light' });
  };

  return (
    <AuthFromWrapper title="Login">
      <p className="text-center text-sm mb-4 font-bold text-gray-600">
        Sisa kesempatan: {kesempatan}
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-5 w-full">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
          <input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukkan email (241712908@gmail.com)"
          />
          {errors.email && <p className="text-red-600 text-sm italic mt-1">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-lg border ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Masukkan password (241712908)"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.password && <p className="text-red-600 text-sm italic mt-1">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between mt-2">
          <label className="flex items-center text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              name="remberMe"
              checked={formData.remberMe}
              onChange={handleChange}
              className="mr-2 h-4 w-4 rounded border-gray-300"
            />
            Ingat Saya
          </label>
          {/* Perbaikan di sini: Menghapus size dan gap-1 */}
          <Link href="/auth/forgot-password" title="Forgot Password" className="text-blue-600 hover:text-blue-800 text-sm font-semibold">
            Forgot Password?
          </Link>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Captcha:</span>
              <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded select-none">
                {DEFAULT_CAPTCHA}
              </span>
            </div>
            <button type="button" className="text-blue-600 p-2 hover:bg-gray-100 rounded-full">
              <FaSync />
            </button>
          </div>
          <input
            type="text"
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${errors.captcha ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Masukkan captcha"
          />
          {errors.captcha && <p className="text-red-600 text-sm italic mt-1">{errors.captcha}</p>}
        </div>

        <button
          type="submit"
          disabled={kesempatan === 0}
          className={`w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${
            kesempatan === 0 
              ? 'bg-gray-400 cursor-not-allowed text-gray-200' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={kesempatan > 0}
          className={`w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${
            kesempatan > 0 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Tidak punya akun?{' '}
          <Link href="/auth/register" className="text-blue-600 hover:text-blue-800 font-semibold">
            Daftar
          </Link>
        </p>
      </form>
    </AuthFromWrapper>
  );
};

export default LoginPage;