"use client";

import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";

export default function RoulettePage() {

  const [spinning, setSpinning] = useState(false);

  const [choice, setChoice] = useState("red");

  const [result, setResult] = useState("");

  const [offset, setOffset] = useState(0);

  const [transition, setTransition] = useState(true);

  const [coins, setCoins] = useState(0);

  const [bet, setBet] = useState(100);

  const colors = [];

  for (let i = 0; i < 200; i++) {

    if (i % 15 === 0) {
      colors.push("green");
    } else if (i % 2 === 0) {
      colors.push("red");
    } else {
      colors.push("black");
    }

  }

  useEffect(() => {

    const savedCoins =
      localStorage.getItem("coins");

    if (savedCoins) {
      setCoins(Number(savedCoins));
    }

  }, []);

  async function spin() {

    if (spinning) return;

    if (bet <= 0) return;

    if (bet > coins) {

      setResult("NOT ENOUGH COINS");

      return;

    }

    setSpinning(true);

    setResult("");

    setTransition(false);

    setOffset(0);

    await new Promise(resolve =>
      setTimeout(resolve, 50)
    );

    setTransition(true);

    const randomOffset =
      Math.floor(Math.random() * 4000) + 3000;

    setOffset(randomOffset);

    setTimeout(() => {

      const itemWidth = 136;

      const center =
        Math.floor((randomOffset + 400) / itemWidth);

      const landed =
        colors[center % colors.length];

      if (landed === choice) {

        let winnings = 0;

        if (landed === "green") {

          winnings = bet * 14;

        } else {

          winnings = bet;

        }

        const newCoins =
          coins + winnings;

        setCoins(newCoins);

        localStorage.setItem(
          "coins",
          newCoins
        );

        setResult(
          `YOU WON +${winnings}`
        );

      } else {

        const newCoins =
          coins - bet;

        setCoins(newCoins);

        localStorage.setItem(
          "coins",
          newCoins
        );

        setResult(
          `YOU LOST -${bet}`
        );

      }

      setSpinning(false);

    }, 5000);

  }

  return (

    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex flex-col items-center py-20">

        <h1 className="text-6xl font-black text-yellow-400 mb-16">
          Roulette
        </h1>

        <div className="relative">

          <div className="absolute left-1/2 top-[-50px] -translate-x-1/2 text-5xl z-50">
            ▼
          </div>

          <div className="overflow-hidden w-[800px] border-4 border-zinc-700 rounded-3xl bg-zinc-900 p-6">

            <div
              className={`flex gap-4 ${
                transition
                  ? "transition-all duration-[5000ms] ease-out"
                  : ""
              }`}
              style={{
                transform: `translateX(-${offset}px)`
              }}
            >

              {colors.map((color, index) => (

                <div
                  key={index}
                  className={`min-w-[120px] h-[120px] rounded-2xl flex items-center justify-center text-2xl font-black uppercase
                  ${
                    color === "red"
                      ? "bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.7)]"
                      : color === "black"
                      ? "bg-black border border-zinc-700"
                      : "bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.7)]"
                  }`}
                >
                  {color}
                </div>

              ))}

            </div>

          </div>

        </div>

        <p className="text-4xl font-black text-yellow-400 mt-10">
          {coins} COINS
        </p>

        <input
          type="number"
          value={bet}
          onChange={(e) =>
            setBet(Number(e.target.value))
          }
          className="mt-8 bg-zinc-900 border border-zinc-700 rounded-2xl px-6 py-4 text-2xl font-bold text-center w-[220px]"
        />

        <div className="flex gap-6 mt-12">

          <button
            onClick={() => setChoice("red")}
            className={`px-8 py-4 rounded-2xl text-2xl font-bold transition-all duration-300 ${
              choice === "red"
                ? "bg-red-500 scale-110 shadow-[0_0_40px_rgba(239,68,68,0.8)]"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            RED
          </button>

          <button
            onClick={() => setChoice("black")}
            className={`px-8 py-4 rounded-2xl text-2xl font-bold transition-all duration-300 ${
              choice === "black"
                ? "bg-zinc-700 scale-110 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            BLACK
          </button>

          <button
            onClick={() => setChoice("green")}
            className={`px-8 py-4 rounded-2xl text-2xl font-bold transition-all duration-300 ${
              choice === "green"
                ? "bg-green-500 scale-110 shadow-[0_0_40px_rgba(34,197,94,0.8)]"
                : "bg-zinc-800 hover:bg-zinc-700"
            }`}
          >
            GREEN
          </button>

        </div>

        <button
          onClick={spin}
          disabled={spinning}
          className="mt-12 bg-yellow-400 text-black px-14 py-5 rounded-2xl text-2xl font-black hover:scale-105 transition disabled:opacity-50"
        >
          {spinning ? "SPINNING..." : `SPIN ${bet}`}
        </button>

        <p
          className={`mt-12 text-5xl font-black ${
            result.includes("WON")
              ? "text-green-400"
              : result.includes("LOST")
              ? "text-red-400"
              : "text-white"
          }`}
        >
          {result}
        </p>

      </div>

    </main>

  );

}