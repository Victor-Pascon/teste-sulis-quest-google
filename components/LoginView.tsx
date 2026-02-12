import React, { useState } from 'react';
import { MailIcon, LockIcon, GoogleIcon } from './Icons';

interface Props {
  onLogin: () => void;
}

export const LoginView: React.FC<Props> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for now
    onLogin();
  };

  const handleGoogleLogin = () => {
    // Simulate Google login
    onLogin();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-10">
      
      {/* Logo Section */}
      <div className="text-center mb-8 animate-in slide-in-from-bottom-5 duration-500">
        <div className="inline-flex mb-4 relative group">
           <div className="absolute inset-0 bg-violet-600 blur-[40px] opacity-20 group-hover:opacity-40 transition-opacity" />
           <img 
             src="https://cdn-icons-png.flaticon.com/512/3408/3408506.png" 
             alt="Logo" 
             className="w-20 h-20 relative z-10 drop-shadow-xl"
           />
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-violet-300 via-indigo-300 to-slate-200 drop-shadow-sm mb-2">
          Sulis Quest
        </h1>
        <p className="text-slate-400 text-sm font-medium">
          Transforme sua rotina em uma jornada épica
        </p>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-sm bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl shadow-black/50 animate-in zoom-in-95 duration-500 delay-100">
        
        {/* Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-950/60 rounded-xl mb-6 relative">
          <div 
            className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-violet-600 rounded-lg shadow-lg shadow-violet-900/30 transition-all duration-300 ease-out ${
              isRegister ? 'left-[calc(50%+2px)]' : 'left-1'
            }`} 
          />
          <button
            type="button"
            onClick={() => setIsRegister(false)}
            className={`relative z-10 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              !isRegister ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Entrar
          </button>
          <button
            type="button"
            onClick={() => setIsRegister(true)}
            className={`relative z-10 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              isRegister ? 'text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Cadastrar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 ml-1">Email</label>
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors">
                <MailIcon className="w-5 h-5" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 ml-1">Senha</label>
            <div className="relative group">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-violet-400 transition-colors">
                <LockIcon className="w-5 h-5" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950/60 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all"
              />
            </div>
          </div>

          {!isRegister && (
            <div className="flex justify-end">
              <button type="button" className="text-xs text-slate-500 hover:text-violet-400 transition-colors">
                Esqueceu a senha?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-bold text-white shadow-lg shadow-violet-900/20 hover:shadow-violet-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            {isRegister ? 'Criar Conta' : 'Entrar na Aventura'}
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-800"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-slate-900 px-2 text-slate-500">ou continue com</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center gap-3 transition-colors group"
        >
          <GoogleIcon className="w-5 h-5" />
          <span className="text-sm font-medium text-slate-300 group-hover:text-white">Google</span>
        </button>

      </div>

      <p className="mt-8 text-[10px] text-center text-slate-600 max-w-xs leading-relaxed">
        Ao continuar, você concorda com os <br/>
        <a href="#" className="underline hover:text-slate-400">Termos de Uso</a> e <a href="#" className="underline hover:text-slate-400">Política de Privacidade</a>.
      </p>

    </div>
  );
};
