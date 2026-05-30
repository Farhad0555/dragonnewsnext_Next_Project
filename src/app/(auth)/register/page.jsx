'use client'
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";

const registerPage = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

  
    const onSubmit = async (data) => {
            const {name , email , password , photo}=data;

        const { data:res , error} = await authClient.signUp.email({
            name:name,
            email:email,
            password:password, 
            image:photo,
            callbackURL: "/news",
        });
        console.log(res , error);
        if(res){ alert("Sign up Successful ...")}
        if(error){ alert("Error found ...")}
    }
    return (
        <div className="min-h-screen flex justify-center items-center bg-slate-100">
            <div className="w-full max-w-md p-6 rounded-xl bg-white shadow-lg">

                <h1 className="text-center text-2xl font-bold mb-4">
                    Register your account
                </h1>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <fieldset className="space-y-3">

                        <div>
                            <label className="label">Name</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Name"
                                {...register("name", { required: "Name field required..." })}
                            />
                            {errors?.name && <p className="text-red-500">{errors.name.message}</p>}
                        </div>
                        <div>
                            <label className="label">Photo URL</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                placeholder="Photo URL"
                                {...register("photo", { required: "Photo url field required..." })}
                            />
                            {errors?.photo && <p className="text-red-500">{errors.photo.message}</p>}
                        </div>
                        <div>
                            <label className="label">Email</label>
                            <input
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="Email"
                                {...register("email", { required: "Email field required..." })}
                            />
                            {errors?.email && <p className="text-red-500">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className="label">Password</label>
                            <input
                                type="password"
                                className="input input-bordered w-full"
                                placeholder="Password"
                                {...register("password", { required: "Password field is reqired .." })}
                            />
                            {errors?.password && <p className="text-red-500">{errors.password.message}</p>}
                        </div>

                        <button className="btn btn-neutral w-full mt-4" type="submit">
                            Register Now
                        </button>

                        <p className="mt-2 text-sm">
                            Already have an account?{" "}
                            <Link
                                href="/login"
                                className="text-blue-500"
                            >
                                Sign in Here
                            </Link>
                        </p>

                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default registerPage;