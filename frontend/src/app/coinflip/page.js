"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function CoinFlip() {

  const [choice, setChoice] =
    useState("heads");

  const [result, setResult] =
    useState("");

  const [coins, setCoins] =
    useState(0);

  const [username, setUsername] =
    useState("");

  const [flipping, setFlipping] =
    useState(false);

  const [coinFace, setCoinFace] =
    useState("🪙");

  const [bet, setBet] =
    useState(100);

  useEffect(() => {

    const savedUsername =
      localStorage.getItem("username");

    const savedCoins =
      localStorage.getItem("coins");

    if (savedUsername) {

      setUsername(savedUsername);

    }

    if (savedCoins) {

      setCoins(Number(savedCoins));

    }

  }, []);

  async function flipCoin() {

    if (flipping) return;

    if (bet <= 0) return;

    if (bet > coins) {

      setResult(
        "NOT ENOUGH COINS"
      );

      return;

    }

    setFlipping(true);

    setResult("");

    const newCoins =
      coins - bet;

    setCoins(newCoins);

    localStorage.setItem(
      "coins",
      newCoins
    );

    const animation = [
      "🪙",
      "⚪"
    ];

    let i = 0;

    const interval =
      setInterval(() => {

        setCoinFace(
          animation[i % 2]
        );

        i++;

      }, 100);

    await new Promise(resolve =>
      setTimeout(resolve, 2000)
    );

    clearInterval(interval);

    const resultCoin =
      Math.random() < 0.5
        ? "heads"
        : "tails";

    setCoinFace(
      resultCoin === "heads"
        ? "HEADS"
        : "TAILS"
    );

    if (resultCoin === choice) {

      const winnings =
        newCoins + bet * 2;

      setCoins(winnings);

      localStorage.setItem(
        "coins",
        winnings
      );

      setResult(
        `YOU WON (${resultCoin.toUpperCase()})`
      );

    } else {

      setResult(
        `YOU LOST (${resultCoin.toUpperCase()})`
      );

    }

    setFlipping(false);

  }

  return (

    <main className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex flex-col items-center justify-center py-20 px-6">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-12 w-full max-w-2xl text-center shadow-2xl">

          <h1 className="text-6xl font-black text-yellow-400 mb-4">
            Coin Flip
          </h1>

          <p className="text-zinc-400 text-xl mb-8">
            Choose heads or tails and test your luck.
          </p>

          <div className="mb-10">

            <div
              className={`w-48 h-48 mx-auto rounded-full bg-yellow-400 text-black flex items-center justify-center text-5xl font-black shadow-[0_0_60px_rgba(250,204,21,0.5)]
              ${
                flipping
                  ? "animate-spin"
                  : "animate-pulse"
              }`}
            >

              {coinFace}

            </div>

          </div>

          <p className="text-4xl font-bold text-yellow-400 mb-10">
            {coins} Coins
          </p>

          <div className="flex justify-center gap-6 mb-10">

            <button
              onClick={() =>
                setChoice("heads")
              }
              className={`px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 ${
                choice === "heads"
                  ? "bg-yellow-400 text-black scale-110 shadow-[0_0_30px_rgba(250,204,21,0.7)]"
                  : "bg-zinc-800 hover:bg-zinc-700"
              }`}
            >
              Heads
            </button>

            <button
              onClick={() =>
                setChoice("tails")
              }
              className={`px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 ${
                choice === "tails"
                  ? "bg-yellow-400 text-black scale-110 shadow-[0_0_30px_rgba(250,204,21,0.7)]"
                  : "bg-zinc-800 hover:bg-zinc-700"
              }`}
            >
              Tails
            </button>

          </div>

          <div className="mb-8">

            <p className="text-zinc-400 mb-3 text-lg">
              Bet Amount
            </p>

            <input
              type="number"
              value={bet}
              onChange={(e) =>
                setBet(
                  Number(
                    e.target.value
                  )
                )
              }
              className="bg-zinc-800 border border-zinc-700 rounded-2xl px-6 py-4 text-2xl text-center w-60"
            />

          </div>

          <button
            onClick={flipCoin}
            disabled={flipping}
            className="bg-yellow-400 text-black px-12 py-5 rounded-2xl text-2xl font-black hover:scale-105 transition disabled:opacity-50"
          >
            {
              flipping
                ? "FLIPPING..."
                : `FLIP ${bet}`
            }
          </button>

          <p className="mt-10 text-4xl font-black min-h-[50px]">

            {
              result.includes("WON")
              ? (

                <span className="text-green-400">
                  {result}
                </span>

              ) : result.includes("LOST")
              ? (

                <span className="text-red-400">
                  {result}
                </span>

              ) : (

                <span>
                  {result}
                </span>

              )
            }

          </p>

        </div>

      </div>

    </main>

  );

}