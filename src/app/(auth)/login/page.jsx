'use client'
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const onSubmit = async (data) => {
        const { email, password } = data;
        const { data: res, error } = await authClient.signIn.email({
            email: email,
            password: password,
            rememberMe: true,
            callbackURL: "/news",
        });
        if (res) {
            alert("Sign in Successful ...");
        }
        
    };

    return (
        <div className="min-h-screen flex justify-center items-center bg-slate-100">
            <div className="w-full max-w-md p-6 rounded-xl bg-white shadow-lg">
                <h1 className="text-center text-2xl font-bold mb-4">
                    Login to your account
                </h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="space-y-3">
                        <div>
                            <label className="label">Email</label>
                            <input
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="Email"
                                {...register("email", { required: "Email field is required..." })}
                            />
                            {errors?.email && <p className="text-red-500">{errors.email.message}</p>}
                        </div>

                        <div className="relative">
                            <label className="label">Password</label>
                            <input
                                type={showPassword ? "text" : "password"}
                                className="input input-bordered w-full pr-12"
                                placeholder="Password"
                                {...register("password", { required: "Password field is required..." })}
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                            {errors?.password && <p className="text-red-500">{errors.password.message}</p>}
                        </div>

                        <button className="btn btn-neutral w-full mt-4" type="submit">
                            Login
                        </button>

                        <p className="mt-2 text-sm">
                            Do not have an account?{" "}
                            <Link href="/register" className="text-blue-500">
                                Register
                            </Link>
                        </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;