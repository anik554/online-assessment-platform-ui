"use client";
import { RegisterFormData } from "@/interfaces/auth/user.interface";
import Link from "next/link";
import { useForm } from "react-hook-form";

export function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>();

  const onSubmit = (data: RegisterFormData) => {
    console.log("data", data);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-gray-50 flex items-center justify-center ">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Sign Up
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-900"
            >
              Full Name
            </label>
            <input
              id="name"
              placeholder="Your full name"
              {...register("name")}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-900"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Your primary email address"
              {...register("email")}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-900"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              {...register("password")}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
            <div className="flex justify-end pt-1">
              <button
                type="button"
                className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition"
              >
                Forget Password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white font-semibold text-sm rounded-full transition-colors"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Logging in..." : "Submit"}
          </button>
          <div>
            <p>
              If already have an account{" "}
              <Link href={"/login"}>Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
