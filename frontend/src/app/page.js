"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function MainPage() {

  return (
    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <section className="relative overflow-hidden py-32 px-6 text-center">

        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent"></div>

        <div className="relative z-10">

          <h1 className="text-7xl font-black text-yellow-400 mb-8 tracking-wide">
            LUCK ARCADE
          </h1>

          <p className="text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Play high quality arcade games, build your coin balance,
            unlock rewards, and climb the leaderboards.
          </p>

          <div className="flex gap-6 justify-center">

            <Link
              href="/login"
              className="bg-yellow-400 text-black px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition"
            >
              LOGIN
            </Link>

            <Link
              href="/register"
              className="border border-yellow-400 px-10 py-5 rounded-2xl text-xl hover:bg-yellow-400 hover:text-black transition"
            >
              REGISTER
            </Link>

          </div>

        </div>

      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <h2 className="text-5xl font-bold mb-12">
          Popular Games
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

  <Link
    href="/coinflip"
    className="bg-zinc-900 border border-zinc-800 hover:border-yellow-400 rounded-3xl p-8 transition hover:-translate-y-2"
  >
    <div className="text-5xl mb-6">🪙</div>

    <h3 className="text-3xl font-bold mb-4">
      Coin Flip
    </h3>

    <p className="text-zinc-400 text-lg leading-relaxed">
      Double your coins with a lucky flip.
    </p>
  </Link>

  <Link
    href="/roulette"
    className="bg-zinc-900 border border-zinc-800 hover:border-yellow-400 rounded-3xl p-8 transition hover:-translate-y-2"
  >
    <div className="text-5xl mb-6">🎰</div>

    <h3 className="text-3xl font-bold mb-4">
      Roulette
    </h3>

    <p className="text-zinc-400 text-lg leading-relaxed">
      Bet on red, black or green and win big.
    </p>
  </Link>

  <Link
    href="/blackjack"
    className="bg-zinc-900 border border-zinc-800 hover:border-yellow-400 rounded-3xl p-8 transition hover:-translate-y-2"
  >
    <div className="text-5xl mb-6">🃏</div>

    <h3 className="text-3xl font-bold mb-4">
      Blackjack
    </h3>

    <p className="text-zinc-400 text-lg leading-relaxed">
      Beat the dealer and hit 21.
    </p>
  </Link>

  <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 opacity-70">
    <div className="text-5xl mb-6">📦</div>

    <h3 className="text-3xl font-bold mb-4">
      Cases
    </h3>

    <p className="text-zinc-400 text-lg leading-relaxed">
      Coming soon.
    </p>
  </div>

</div>

      </section>

    </main>
  );
}