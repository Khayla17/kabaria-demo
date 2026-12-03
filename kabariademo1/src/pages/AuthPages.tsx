import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, Mail, Sparkles, User } from 'lucide-react';
import { DemoUser, Language, PageId } from '../types';
import { GoldenRings, KabariaLogo, SwirlDoodles } from '../components/KabariaArt';

interface AuthPagesProps {
  mode: 'login' | 'signup' | 'forgot-password' | 'email-sent';
  language: Language;
  resetEmail: string;
  onSetResetEmail: (email: string) => void;
  onAuthSuccess: (user: DemoUser) => void;
  navigate: (page: PageId) => void;
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  mode,
  language,
  resetEmail,
  onSetResetEmail,
  onAuthSuccess,
  navigate,
}) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleLoginOrSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) {
      setError(language === 'en' ? 'Please enter a username.' : 'Mohon isi username.');
      return;
    }
    if (mode === 'signup' && !email.includes('@')) {
      setError(language === 'en' ? 'Please enter a valid email.' : 'Mohon masukkan email valid.');
      return;
    }
    if (password.length < 4) {
      setError(
        language === 'en'
          ? 'Password must be at least 4 characters.'
          : 'Kata sandi minimal 4 karakter.'
      );
      return;
    }

    const cleanName = username.trim();
    onAuthSuccess({
      username: cleanName,
      email: email.trim() || `${cleanName.toLowerCase().replace(/\s+/g, '')}@kabaria.studio`,
      avatarInitials: cleanName.slice(0, 2).toUpperCase(),
    });
  };

  if (mode === 'forgot-password') {
    return (
      <div className="py-8 sm:py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg mx-auto bg-white rounded-[32px] p-6 sm:p-9 border border-[#EFD7E2] shadow-lg"
        >
          <button
            type="button"
            onClick={() => navigate('login')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'en' ? 'Back to login' : 'Kembali ke login'}</span>
          </button>

          <h1 className="font-display font-bold text-3xl text-[#4D0C2D]">
            {language === 'en' ? 'Forgot your password?' : 'Lupa kata sandi?'}
          </h1>
          <p className="text-sm text-[#6E4D5D] mt-1 mb-6">
            {language === 'en'
              ? "Let's help you get back to creating."
              : 'Kami bantu Anda kembali berkarya.'}
          </p>

          {/* Plum Card matching Figma Account · Reset password */}
          <div className="kabaria-grunge-plum rounded-3xl p-6 text-white mb-6 relative overflow-hidden">
            <GoldenRings className="absolute -top-10 -right-10 w-48 h-36 opacity-40" />
            <h2 className="font-display font-bold text-2xl mb-1 relative z-10">A fresh start</h2>
            <p className="text-xs sm:text-sm text-white/85 relative z-10">
              {language === 'en'
                ? 'Enter your account email to receive a password reset link.'
                : 'Masukkan email akun Anda untuk menerima tautan atur ulang sandi.'}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate('email-sent');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                {language === 'en' ? 'Account email' : 'Email akun'}
              </label>
              <input
                required
                type="email"
                value={resetEmail}
                onChange={(e) => onSetResetEmail(e.target.value)}
                placeholder="hello@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-[#E6CED9] text-sm focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
              />
            </div>

            <div className="rounded-2xl bg-[#FDF4F7] border border-[#F2DFE8] p-4">
              <p className="text-xs font-bold text-[#4D0C2D] mb-0.5">A safe demo experience</p>
              <p className="text-xs text-[#7D5E6D]">
                {language === 'en'
                  ? 'This interactive studio simulates password recovery without sending external email.'
                  : 'Mode studio interaktif ini mensimulasikan pemulihan sandi secara aman.'}
              </p>
            </div>

            <div className="text-center text-xs text-[#7D5E6D] pt-1">
              <span>{language === 'en' ? 'Remember your password?' : 'Ingat kata sandi?'} </span>
              <button
                type="button"
                onClick={() => navigate('login')}
                className="font-bold text-[#64133D] underline underline-offset-2 cursor-pointer"
              >
                {language === 'en' ? 'Return to login' : 'Kembali ke login'}
              </button>
            </div>

            <button
              type="submit"
              className="btn-shimmer w-full py-3.5 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm shadow-md cursor-pointer"
            >
              {language === 'en' ? 'Send reset link' : 'Kirim tautan reset'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  if (mode === 'email-sent') {
    return (
      <div className="py-8 sm:py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg mx-auto bg-white rounded-[32px] p-6 sm:p-9 border border-[#EFD7E2] shadow-lg"
        >
          <button
            type="button"
            onClick={() => navigate('login')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'en' ? 'Back to login' : 'Kembali ke login'}</span>
          </button>

          <h1 className="font-display font-bold text-3xl text-[#4D0C2D]">Check your inbox</h1>
          <p className="text-sm text-[#6E4D5D] mt-1 mb-6">
            {language === 'en'
              ? 'One more step to get back to your account.'
              : 'Satu langkah lagi untuk kembali ke akun Anda.'}
          </p>

          {/* Yellow Card matching Figma Account · Email sent */}
          <div className="rounded-3xl bg-[#FDE588] p-7 text-center mb-6 shadow-sm">
            <h2 className="font-display font-bold text-2xl text-[#64133D] tracking-wide uppercase">
              RESET LINK
              <br />
              REQUESTED
            </h2>
            <p className="mt-3 text-sm font-bold text-[#4D0C2D]">
              {resetEmail || 'hello@example.com'}
            </p>
            <p className="mt-1 text-[11px] text-[#64133D]/80 font-medium">
              Demo confirmation • no external email sent
            </p>
          </div>

          <div className="mb-6">
            <h3 className="font-display font-bold text-base text-[#4D0C2D] mb-3">
              What happens next?
            </h3>
            <div className="space-y-3">
              {[
                {
                  n: '1',
                  title: 'Open your inbox',
                  desc: 'Look for a password reset email.',
                },
                {
                  n: '2',
                  title: 'Choose a new password',
                  desc: 'Use the secure link in that email.',
                },
                {
                  n: '3',
                  title: 'Sign in again',
                  desc: 'Continue creating your invitation.',
                },
              ].map((s) => (
                <div key={s.n} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#FDF4F7] text-[#64133D] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#4D0C2D]">{s.title}</p>
                    <p className="text-xs text-[#7D5E6D]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mb-4">
            <button
              type="button"
              onClick={() => navigate('forgot-password')}
              className="text-xs font-bold text-[#64133D] underline underline-offset-2 cursor-pointer"
            >
              Try another email address
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('login')}
            className="btn-shimmer w-full py-3.5 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm shadow-md cursor-pointer"
          >
            Back to login
          </button>
        </motion.div>
      </div>
    );
  }

  /* SIGN UP or LOGIN (Split-screen Desktop + Faithful Figma Styling) */
  const isSignup = mode === 'signup';

  return (
    <div className="py-8 sm:py-12 px-4">
      <div className="max-w-4xl mx-auto rounded-[36px] overflow-hidden shadow-[0_26px_65px_-20px_rgba(77,12,45,0.35)] border border-[#EFD7E2] grid grid-cols-1 md:grid-cols-12 bg-white">
        {/* Artistic Brand Panel (Left on Desktop, Top on Mobile) */}
        <div
          className={`md:col-span-5 relative p-8 flex flex-col justify-between overflow-hidden ${
            isSignup ? 'kabaria-grunge-plum text-white' : 'bg-[#FDF4F7] text-[#4D0C2D]'
          }`}
        >
          {/* Plum circular grunge splash for Login matching Figma */}
          {!isSignup && (
            <div className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full kabaria-grunge-plum opacity-95" />
          )}
          <GoldenRings
            className="absolute -top-10 -left-10 w-64 h-48 opacity-75"
            stroke="#FDE588"
          />

          <div className="relative z-10 mt-10 md:mt-20">
            <KabariaLogo inverted={isSignup} onClick={() => navigate('home')} />
            <h2
              className={`font-display font-bold text-2xl sm:text-3xl mt-5 leading-tight ${
                isSignup ? 'text-white' : 'text-[#4D0C2D]'
              }`}
            >
              {isSignup
                ? language === 'en'
                  ? 'Start crafting animated stories.'
                  : 'Mulai buat undangan animasi Anda.'
                : language === 'en'
                  ? 'Welcome back to your studio.'
                  : 'Selamat datang kembali di studio.'}
            </h2>
            <p
              className={`text-xs sm:text-sm mt-2 leading-relaxed ${
                isSignup ? 'text-white/80' : 'text-[#6E4D5D]'
              }`}
            >
              {language === 'en'
                ? 'Save your personalized birthday, wedding, and graduation invitations anytime.'
                : 'Simpan undangan ulang tahun, pernikahan, dan wisuda personal Anda kapan saja.'}
            </p>
          </div>

          <SwirlDoodles
            className="relative z-10 mt-8 w-full h-14 opacity-70"
            stroke={isSignup ? '#FDE588' : '#64133D'}
          />
        </div>

        {/* Form Panel */}
        <motion.div
          key={mode}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className={`md:col-span-7 p-7 sm:p-10 relative flex flex-col justify-center ${
            isSignup ? 'kabaria-grunge-plum md:bg-none md:bg-white' : 'bg-white'
          }`}
        >
          <div className="max-w-sm mx-auto w-full">
            <div className="text-center mb-7">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#8C285B] mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#F7CE46]" />
                Kabaria! Account
              </span>
              <h1
                className={`font-display font-bold text-3xl sm:text-4xl tracking-wide ${
                  isSignup ? 'text-[#FDE588] md:text-[#64133D]' : 'text-[#64133D]'
                }`}
              >
                {isSignup ? 'SIGN UP' : 'LOGIN'}
              </h1>
            </div>

            {error && (
              <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
                {error}
              </div>
            )}

            <form onSubmit={handleLoginOrSignup} className="space-y-4">
              {/* Username Pill Input */}
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full pl-5 pr-11 py-3.5 rounded-full bg-white border border-[#DEC4D1] text-sm text-[#4D0C2D] placeholder:text-[#9A7A89] shadow-[0_6px_16px_-8px_rgba(100,19,61,0.2)] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]"
                />
                <User className="w-4 h-4 text-[#64133D]/70 absolute right-4 top-1/2 -translate-y-1/2" />
              </div>

              {/* Email Pill Input (Sign Up only) */}
              {isSignup && (
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full pl-5 pr-11 py-3.5 rounded-full bg-white border border-[#DEC4D1] text-sm text-[#4D0C2D] placeholder:text-[#9A7A89] shadow-[0_6px_16px_-8px_rgba(100,19,61,0.2)] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]"
                  />
                  <Mail className="w-4 h-4 text-[#64133D]/70 absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
              )}

              {/* Password Pill Input with Eye Toggle */}
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full pl-5 pr-11 py-3.5 rounded-full bg-white border border-[#DEC4D1] text-sm text-[#4D0C2D] placeholder:text-[#9A7A89] shadow-[0_6px_16px_-8px_rgba(100,19,61,0.2)] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="text-[#64133D]/70 hover:text-[#64133D] absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => navigate('forgot-password')}
                  className={`text-xs font-medium hover:underline cursor-pointer ${
                    isSignup ? 'text-white/90 md:text-[#64133D]' : 'text-[#64133D]'
                  }`}
                >
                  Forgot password?
                </button>
              </div>

              {/* Butter-yellow Pill Submit Button matching Figma */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-shimmer w-full py-3.5 rounded-full bg-[#FDE588] hover:bg-[#fcd956] text-[#4D0C2D] font-extrabold text-sm tracking-wide shadow-[0_10px_22px_-8px_rgba(100,19,61,0.3)] transition-colors cursor-pointer"
              >
                {isSignup ? 'SIGN UP' : 'LOGIN'}
              </motion.button>
            </form>

            <div
              className={`mt-6 text-center text-xs ${
                isSignup ? 'text-white/85 md:text-[#6E4D5D]' : 'text-[#6E4D5D]'
              }`}
            >
              {isSignup ? (
                <>
                  <span>
                    {language === 'en' ? 'Already have an account?' : 'Sudah punya akun?'}{' '}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('login')}
                    className={`font-bold underline cursor-pointer ${
                      isSignup ? 'text-[#FDE588] md:text-[#64133D]' : 'text-[#64133D]'
                    }`}
                  >
                    Login
                  </button>
                </>
              ) : (
                <>
                  <span>
                    {language === 'en' ? "Don't have an account?" : 'Belum punya akun?'}{' '}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('signup')}
                    className="font-bold text-[#64133D] underline cursor-pointer"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
