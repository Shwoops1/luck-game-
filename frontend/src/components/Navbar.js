"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [coins, setCoins] = useState(0);
  const [username, setUsername] = useState("Guest");

  useEffect(() => {

    const savedCoins = localStorage.getItem("coins");
    const savedUsername = localStorage.getItem("username");

    if (savedCoins) {
      setCoins(savedCoins);
    }

    if (savedUsername) {
      setUsername(savedUsername);
    }

  }, []);

  return (
    <nav className="w-full border-b border-zinc-800 bg-black/80 backdrop-blur sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-3xl font-bold text-yellow-400"
        >
          LUCK ARCADE
        </Link>

        <div className="flex gap-6 items-center text-lg">

          <Link href="/coinflip" className="hover:text-yellow-400 transition">
            Coin Flip
          </Link>

          <Link
  href="/roulette"
  className="hover:text-yellow-400 transition"
>
  Roulette
</Link>

          <Link href="/blackjack" className="hover:text-yellow-400 transition">
            Blackjack
          </Link>

          <Link href="#" className="hover:text-yellow-400 transition">
            Cases
          </Link>

        </div>

        <div className="flex items-center gap-4">

  <div className="bg-yellow-400 text-black px-5 py-2 rounded-xl font-bold">
    {coins} Coins
  </div>

  <div className="bg-zinc-900 px-5 py-2 rounded-xl border border-zinc-800">
    {username}
  </div>

  <button
    onClick={() => {

      localStorage.removeItem("username");
      localStorage.removeItem("coins");

      window.location.href = "/";

    }}
    className="bg-red-500 px-4 py-2 rounded-xl font-bold"
  >
    Logout
  </button>

</div>
      </div>

    </nav>
  );
}