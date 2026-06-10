"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function login() {

    const response = await fetch(
      "http://127.0.0.1:8000/users/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      }
    );

    const data = await response.json();

    setMessage(data.message);

if (data.message === "Login successful") {
  

  localStorage.setItem(
    "username",
    username
  );

  localStorage.setItem(
    "coins",
    data.coins
  );
  router.push("/");

}
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">

      <div className="bg-zinc-900 p-10 rounded-2xl w-[400px]">

        <h1 className="text-4xl font-bold text-yellow-400 mb-8 text-center">
          Login
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-4 mb-4 rounded-xl bg-zinc-800"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 mb-6 rounded-xl bg-zinc-800"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-yellow-400 text-black p-4 rounded-xl font-bold"
        >
          LOGIN
        </button>

        <p className="mt-6 text-center">
          {message}
        </p>

      </div>

    </main>
  );
}