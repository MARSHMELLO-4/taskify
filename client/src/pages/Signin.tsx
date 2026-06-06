import axios from "axios";
import { useForm, type SubmitHandler } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

interface UserSignin {
  email: string;
  password: string;
}

const Signin = () => {
  const { register, handleSubmit } = useForm<UserSignin>();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<UserSignin> = async (data: UserSignin) => {
    try {
      const res = await axios.post("http://localhost:8000/user/signin", data, {
        withCredentials: true,
      });
      console.log(res);
      toast("logged in success");
      navigate("/");
    } catch (error : any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
  <div className="min-h-screen bg-slate-950 flex">
    {/* Left Side */}
    <div className="hidden lg:flex flex-1 flex-col justify-center px-20 text-white bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950">
      <h1 className="text-6xl font-extrabold mb-6">
        Taskify
      </h1>

      <p className="text-xl text-slate-300 max-w-lg leading-relaxed">
        Organize your work, manage your daily tasks, and stay productive
        with a simple and elegant task management platform.
      </p>

      <div className="mt-12 flex gap-8">
        <div>
          <h3 className="text-3xl font-bold">100%</h3>
          <p className="text-slate-400">Productivity</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">24/7</h3>
          <p className="text-slate-400">Access</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">∞</h3>
          <p className="text-slate-400">Tasks</p>
        </div>
      </div>
    </div>

    {/* Right Side */}
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-slate-800">
              Welcome Back
            </h2>

            <p className="text-slate-500 mt-2">
              Sign in to continue managing your tasks
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                {...register("email")}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                {...register("password")}
                className="w-full px-4 py-3 border border-slate-300 rounded-xl outline-none transition-all focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              Don't have an account?
              <span
                onClick={() => navigate("/signup")}
                className="ml-1 text-indigo-600 font-semibold cursor-pointer hover:text-indigo-700"
              >
                Sign Up
              </span>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Built with React, Express, MongoDB & Tailwind CSS
        </p>
      </div>
    </div>
  </div>
);
};

export default Signin;
