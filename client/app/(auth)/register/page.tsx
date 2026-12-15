"use client";
import Link from "next/link";
import { useState } from "react";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const registerUser = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isPasswordValid = password.length >= 8;
    if (!isPasswordValid) {
      setError("Password Should be 8 cherecters");
      return;
    }
    try {
      const res = await fetch("http://localhost:4001/api/users/usr", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      console.log("user registred: ", data);
    } catch (err) {
      console.error("error while fetching data: ", err);
    }
  };
  return (
    <div className="h-screen w-full flex items-center bg-black-400 justify-center">
      <div className="w-100 h-150 bg-[#141416] border-[1px] border-[#FFFFFF12] shadow-2xl/20 rounded-2xl p-8 flex flex-col gap-5 ">
        <section className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <img src="/icon.png" className="h-10" alt="kritiq-icon" />
            <span>Kritiq</span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="tracking-wide text-2xl font-medium">
              Create your account
            </h1>
            <p className="text-sm text-gray-300">
              Start reviewing code with AI — free forever
            </p>
          </div>
        </section>
        <section className="flex flex-col gap-4">
          <form
            action=""
            onSubmit={registerUser}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-gray-300 text-sm tracking-wider"
              >
                Full Name
              </label>
              <input
                type="text"
                required
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="h-8.5 border border-gray-500 outline-0 w-full rounded-lg focus:border-sky-500 focus:outline focus:outline-sky-500 pl-3"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-gray-300 text-sm tracking-wider"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Johndoe@example.com"
                className="h-8.5 rounded-lg border border-gray-500 outline-0 w-full focus:border-sky-500 focus:outline focus:outline-sky-500 pl-3"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-gray-300 text-sm tracking-wider"
              >
                Password
              </label>
              <input
                type="password"
                required
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 8 characters"
                className="h-8.5 rounded-lg border pl-3 border-gray-500 outline-0 w-full focus:border-sky-500 focus:outline focus:outline-sky-500"
              />
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button
              type="submit"
              className="h-10 w-full bg-[#7b6ef6] rounded-md cursor-pointer"
            >
              Create account
            </button>
          </form>
          <div className="flex flex-col gap-2 justify-center items-center">
            <div className="flex h-7 w-full items-center gap-3">
              <span className="bg-gray-300 h-[0.1px] w-1/2"></span>
              <span className=" flex">or</span>
              <span className="bg-gray-300 h-[0.1px] w-1/2"></span>
            </div>
            <div>
              <h3>here put google provider</h3>
            </div>
            <div>
              <span className="text-sm">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-700">
                  Log in
                </Link>
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Register;
