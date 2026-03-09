import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal = ({ isOpen, onClose }: LoginModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      console.log("Lumath Midnight Login:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500)); 
      reset();
      onClose();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      <div className="relative bg-warm-surface rounded-3xl w-full max-w-md p-10 transform transition-all border border-stone-800">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-600 hover:text-orange-200 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-orange-50 ">Lumath</h2>
          <p className="text-stone-500 text-sm mt-2 font-light tracking-widest uppercase">Privacy First CRM</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-2 ml-1">Access Email</label>
            <input 
              {...register("email")}
              type="email"
              className={`w-full px-5 py-4 rounded-2xl bg-stone-950 border ${errors.email ? 'border-rose-900' : 'border-stone-800'} text-orange-50 focus:ring-1 focus:ring-orange-500/30 focus:border-orange-500/50 outline-none transition-all placeholder:text-stone-700`}
              placeholder="admin@lumath.local"
            />
            {errors.email && <p className="mt-2 text-xs text-rose-400 ml-1">{errors.email.message}</p>}
          </div>

          <div>
            <div className="flex justify-between mb-2 ml-1">
              <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">Security Key</label>
              <button type="button" className="text-xs font-medium text-orange-400/60 hover:text-orange-300">Reset</button>
            </div>
            <input 
              {...register("password")}
              type="password" 
              className={`w-full px-5 py-4 rounded-2xl bg-stone-950 border ${errors.password ? 'border-rose-900' : 'border-stone-800'} text-orange-50 focus:ring-1 focus:ring-orange-500/30 focus:border-orange-500/50 outline-none transition-all placeholder:text-stone-700`}
              placeholder="••••••••"
            />
            {errors.password && <p className="mt-2 text-xs text-rose-400 ml-1">{errors.password.message}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-orange-200 hover:bg-orange-100 text-stone-950 font-bold py-4 rounded-2xl shadow-lg shadow-orange-900/10 transition-all flex items-center justify-center space-x-2 active:scale-[0.97] disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Unlock Dashboard</span>
            )}
          </button>
        </form>

        <div className="mt-10 pt-6 border-t border-stone-800 text-center">
            <p className="text-[10px] text-stone-600 tracking-widest uppercase">Encrypted • Self-Hosted • 2026</p>
        </div>
      </div>
    </div>
  );
};