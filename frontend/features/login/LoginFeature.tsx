// pages/LoginPage.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { redirect, useNavigate } from 'react-router';

const loginSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Minimum 8 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginFeature = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
    });
    const navigate = useNavigate();

    const onSubmit = async (data: LoginValues) => {
        console.log("Logging into Lumath...", data);

        
        navigate("/")

    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-stone-950 p-6 relative overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[120px] rounded-full" />
            
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[120px] rounded-full" />

            <div className="w-full max-w-md z-10">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-medium text-orange-50 tracking-tighter">Lumath</h1>
                    <p className="text-stone-500 mt-4 font-light tracking-[0.2em] uppercase text-xs">Personal CRM</p>
                </div>

                <div className="bg-stone-900/40 backdrop-blur-xl border border-stone-800 p-10 rounded-2xl shadow-2xl">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 ml-1">Email</label>
                            <input
                                {...register("email")}
                                className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-6 py-4 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none transition-all"
                                placeholder="email@example.com"
                            />
                            {errors.email && <p className="mt-2 text-xs text-rose-400 ml-1">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-3 ml-1">Password</label>
                            <input
                                {...register("password")}
                                type="password"
                                className="w-full bg-stone-950 border border-stone-800 rounded-2xl px-6 py-4 text-orange-50 focus:ring-1 focus:ring-orange-500/30 outline-none transition-all"
                                placeholder="••••••••"
                            />
                            {errors.password && <p className="mt-2 text-xs text-rose-400 ml-1">{errors.password.message}</p>}

                        </div>

                        <button
                            disabled={isSubmitting}
                            className="w-full bg-orange-200 hover:bg-orange-100 text-stone-950 font-bold py-5 rounded-2xl transition-all active:scale-[0.98] shadow-xl shadow-orange-900/10"
                        >
                            {isSubmitting ? "Authenticating..." : "Open Vault"}
                        </button>
                    </form>
                </div>

                <p className="text-center mt-12 text-stone-600 text-[10px] tracking-widest uppercase">
                    Self-Hosted Node: 127.0.0.1
                </p>
            </div>
        </div>
    );
};