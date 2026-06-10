"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function register() {

    const response = await fetch(
      "http://127.0.0.1:8000/users/register",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          username,
          password
        })
      }
    );

    if (response.ok) {

      alert("Account created");

      router.push("/login");

    } else {

      alert("Register failed");

    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="bg-zinc-900 p-12 rounded-3xl border border-zinc-800 w-full max-w-md">

        <h1 className="text-5xl font-black text-yellow-400 mb-10 text-center">
          Register
        </h1>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-4 p-4 rounded-xl bg-black border border-zinc-700"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-8 p-4 rounded-xl bg-black border border-zinc-700"
        />

        <button
          onClick={register}
          className="w-full bg-yellow-400 text-black p-4 rounded-xl font-black text-xl"
        >
          CREATE ACCOUNT
        </button>

      </div>

    </main>
  );
}