"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function BlackjackPage() {

  const suits = ["♠", "♥", "♦", "♣"];

  const values = [

    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K"
  ];

  function createDeck() {

    const newDeck = [];

    for (let suit of suits) {

      for (let value of values) {

        newDeck.push({
          suit,
          value
        });

      }

    }

    return shuffle(newDeck);

  }

  function shuffle(array) {

    const arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {

      const j =
        Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] =
        [arr[j], arr[i]];

    }

    return arr;

  }

  const [deck, setDeck] =
    useState([]);

  const [playerCards, setPlayerCards] =
    useState([]);

  const [dealerCards, setDealerCards] =
    useState([]);

  const [coins, setCoins] =
    useState(1000);

  const [bet, setBet] =
    useState(100);

  const [result, setResult] =
    useState("");

  const [gameOver, setGameOver] =
    useState(true);

  const [username, setUsername] =
    useState("");

  const [dealing, setDealing] =
    useState(false);

  useEffect(() => {

    const savedCoins =
      localStorage.getItem("coins");

    const savedUsername =
      localStorage.getItem("username");

    if (savedCoins) {

      setCoins(Number(savedCoins));

    } else {

      localStorage.setItem(
        "coins",
        1000
      );

    }

    if (savedUsername) {

      setUsername(savedUsername);

    }

    setDeck(createDeck());

  }, []);

  function saveCoins(amount) {

    setCoins(amount);

    localStorage.setItem(
      "coins",
      amount
    );

  }

  function drawCard(currentDeck) {

    const updatedDeck = [...currentDeck];

    const card =
      updatedDeck.pop();

    return {
      card,
      updatedDeck
    };

  }

  function cardValue(card) {

    if (
      card.value === "J" ||
      card.value === "Q" ||
      card.value === "K"
    ) {
      return 10;
    }

    if (card.value === "A") {
      return 11;
    }

    return Number(card.value);

  }

  function getTotal(hand) {

    let total = 0;

    let aces = 0;

    for (let card of hand) {

      total += cardValue(card);

      if (card.value === "A") {

        aces++;

      }

    }

    while (
      total > 21 &&
      aces > 0
    ) {

      total -= 10;

      aces--;

    }

    return total;

  }

  async function startGame() {

    if (dealing) return;

    if (!gameOver) return;

    if (bet <= 0) return;

    if (bet > coins) {

      setResult(
        "NOT ENOUGH COINS"
      );

      return;

    }

    setDealing(true);

    setResult("");

    setGameOver(false);

    saveCoins(coins - bet);

    let currentDeck = [...deck];

    if (currentDeck.length < 15) {

      currentDeck =
        createDeck();

    }

    const draw1 =
      drawCard(currentDeck);

    const player1 =
      draw1.card;

    currentDeck =
      draw1.updatedDeck;

    const draw2 =
      drawCard(currentDeck);

    const dealer1 =
      draw2.card;

    currentDeck =
      draw2.updatedDeck;

    const draw3 =
      drawCard(currentDeck);

    const player2 =
      draw3.card;

    currentDeck =
      draw3.updatedDeck;

    const draw4 =
      drawCard(currentDeck);

    const dealer2 =
      draw4.card;

    currentDeck =
      draw4.updatedDeck;

    setDeck(currentDeck);

    setPlayerCards([]);

    setDealerCards([]);

    await new Promise(resolve =>
      setTimeout(resolve, 400)
    );

    setPlayerCards([player1]);

    await new Promise(resolve =>
      setTimeout(resolve, 400)
    );

    setDealerCards([dealer1]);

    await new Promise(resolve =>
      setTimeout(resolve, 400)
    );

    setPlayerCards([
      player1,
      player2
    ]);

    await new Promise(resolve =>
      setTimeout(resolve, 400)
    );

    setDealerCards([
      dealer1,
      dealer2
    ]);

    const total =
      getTotal([
        player1,
        player2
      ]);

    if (total === 21) {

      saveCoins(
        coins + bet * 2.5
      );

      setResult(
        "BLACKJACK!"
      );

      setGameOver(true);

    }

    setDealing(false);

  }

  function hit() {

    if (gameOver) return;

    let currentDeck =
      [...deck];

    const draw =
      drawCard(currentDeck);

    const card =
      draw.card;

    currentDeck =
      draw.updatedDeck;

    setDeck(currentDeck);

    const newHand = [
      ...playerCards,
      card
    ];

    setPlayerCards(newHand);

    const total =
      getTotal(newHand);

    if (total > 21) {

      setResult("BUST!");

      setGameOver(true);

    }

  }

  async function stand() {

    if (gameOver) return;

    let dealerHand =
      [...dealerCards];

    let currentDeck =
      [...deck];

    while (
      getTotal(dealerHand) < 17
    ) {

      await new Promise(resolve =>
        setTimeout(resolve, 700)
      );

      const draw =
        drawCard(currentDeck);

      dealerHand.push(
        draw.card
      );

      currentDeck =
        draw.updatedDeck;

      setDealerCards([
        ...dealerHand
      ]);

    }

    setDeck(currentDeck);

    const playerTotal =
      getTotal(playerCards);

    const dealerTotal =
      getTotal(dealerHand);

    if (
      dealerTotal > 21 ||
      playerTotal > dealerTotal
    ) {

      saveCoins(
        coins + bet * 2
      );

      setResult(
        "YOU WIN"
      );

    } else if (
      playerTotal === dealerTotal
    ) {

      saveCoins(
        coins + bet
      );

      setResult("PUSH");

    } else {

      setResult(
        "YOU LOSE"
      );

    }

    setGameOver(true);

  }

  return (

    <main className="min-h-screen bg-[#08130d] text-white overflow-hidden">

      <Navbar />

      <div className="flex flex-col items-center py-10 px-6">

        <h1 className="text-7xl font-black text-yellow-400 tracking-[8px] mb-10">
          BLACKJACK
        </h1>

        <div className="relative w-full max-w-7xl rounded-[70px] border-[12px] border-yellow-700 bg-[radial-gradient(circle,_#166534_0%,_#14532d_70%)] p-14 shadow-[0_0_120px_rgba(0,0,0,0.9)] overflow-hidden">

          <div className="absolute inset-0 rounded-[70px] border-[8px] border-green-800 pointer-events-none"></div>

          <div className="flex justify-between items-center mb-12">

            <div>

              <p className="text-zinc-300 text-xl">
                PLAYER
              </p>

              <h2 className="text-5xl font-black text-yellow-400">
                {username}
              </h2>

            </div>

            <div className="bg-yellow-400 text-black px-8 py-4 rounded-3xl text-4xl font-black shadow-[0_0_40px_rgba(250,204,21,0.8)]">
              {coins}
            </div>

          </div>

          <div className="mb-20">

            <div className="flex justify-between mb-6">

              <h2 className="text-4xl font-black text-red-400">
                🎩 DEALER
              </h2>

              <p className="text-3xl font-black">

                {
                  gameOver
                    ? getTotal(dealerCards)
                    : dealerCards.length > 0
                    ? cardValue(dealerCards[0])
                    : 0
                }

              </p>

            </div>

            <div className="flex -space-x-8">

              {dealerCards.map((card, index) => (

                <div
                  key={index}
                  className={`w-32 h-44 rounded-3xl bg-white border-4 border-zinc-200 shadow-[0_15px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between p-4 text-5xl font-black transition-all duration-500 hover:-translate-y-4 animate-[deal_0.5s_ease] ${
                    card.suit === "♥" ||
                    card.suit === "♦"
                      ? "text-red-500"
                      : "text-black"
                  }`}
                >

       {
  index === 1 &&
  !gameOver ? (

    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-red-700 via-black to-red-900 border-4 border-red-500 animate-pulse"></div>

  ) : (

    <div className="w-full h-full animate-[flip_0.7s_ease] flex flex-col justify-between">

      <span>
        {card.value}
      </span>

      <span className="self-center text-5xl">
        {card.suit}
      </span>

      <span className="self-end rotate-180">
        {card.value}
      </span>

    </div>

  )
}

                </div>

              ))}

            </div>

          </div>

          <div className="mb-20">

            <div className="flex justify-between mb-6">

              <h2 className="text-4xl font-black text-yellow-400">
                🃏 YOUR HAND
              </h2>

              <p className="text-3xl font-black">
                {getTotal(playerCards)}
              </p>

            </div>

            <div className="flex -space-x-8">

              {playerCards.map((card, index) => (

                <div
                  key={index}
                  className={`w-32 h-44 rounded-3xl bg-white border-4 border-zinc-200 shadow-[0_15px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between p-4 text-5xl font-black transition-all duration-500 hover:-translate-y-4 animate-[deal_0.5s_ease] ${
                    card.suit === "♥" ||
                    card.suit === "♦"
                      ? "text-red-500"
                      : "text-black"
                  }`}
                >

                  <span>
                    {card.value}
                  </span>

                  <span className="self-center text-5xl">
                    {card.suit}
                  </span>

                  <span className="self-end rotate-180">
                    {card.value}
                  </span>

                </div>

              ))}

            </div>

          </div>

          <div className="flex flex-wrap justify-center gap-5 mb-10">

            <input
              type="number"
              value={bet}
              onChange={(e) =>
                setBet(
                  Number(e.target.value)
                )
              }
              className="bg-zinc-900 border-2 border-zinc-700 rounded-2xl px-6 py-4 text-3xl font-black w-52"
            />

            <button
              onClick={startGame}
              disabled={!gameOver}
              className="bg-green-500 hover:bg-green-400 px-10 py-5 rounded-2xl text-3xl font-black transition-all hover:scale-105 disabled:opacity-50"
            >
              DEAL
            </button>

            <button
              onClick={hit}
              disabled={gameOver}
              className="bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-5 rounded-2xl text-3xl font-black transition-all hover:scale-105 disabled:opacity-50"
            >
              HIT
            </button>

            <button
              onClick={stand}
              disabled={gameOver}
              className="bg-red-500 hover:bg-red-400 px-10 py-5 rounded-2xl text-3xl font-black transition-all hover:scale-105 disabled:opacity-50"
            >
              STAND
            </button>

          </div>

          <div className="text-center min-h-[100px]">

            <h2
              className={`text-7xl font-black tracking-[4px] ${
                result.includes("WIN") ||
                result.includes("BLACKJACK")
                  ? "text-green-400"
                  : result.includes("LOSE") ||
                    result.includes("BUST")
                  ? "text-red-500"
                  : "text-white"
              }`}
            >
              {result}
            </h2>

          </div>

          <p className="text-center mt-10 text-green-200 text-xl tracking-[10px] font-black opacity-40">
            BLACKJACK PAYS 3 TO 2
          </p>

        </div>

      </div>

      <style jsx>{`
        @keyframes deal {
        @keyframes flip {

  0% {

    transform:
      rotateY(90deg);

    opacity: 0;

  }

  100% {

    transform:
      rotateY(0deg);

    opacity: 1;

  }

}

          0% {

            transform:
              translateY(-200px)
              rotate(-20deg)
              scale(0.5);

            opacity: 0;

          }

          100% {

            transform:
              translateY(0)
              rotate(0deg)
              scale(1);

            opacity: 1;

          }

        }
      `}</style>

    </main>

  );

}