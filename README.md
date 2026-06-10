# 🎰 Luck Arcade

Luck Arcade is a casino-style web application built with Next.js and FastAPI.

Players can create an account, earn coins, and play multiple games to increase their balance. The project was created to learn full-stack development while building a realistic online arcade experience.

---

## 🎮 Current Games

### 🪙 Coin Flip

Choose Heads or Tails and place a bet.

- 50/50 odds
- Custom betting amounts
- Live coin flip animation
- Automatic coin balance updates

### 🃏 Blackjack

Play Blackjack against the dealer.

Features:

- Real 52-card deck
- Dealer follows casino rules
- Blackjack pays 3:2
- Hit / Stand actions
- Card dealing animations
- Dealer hidden card
- Realistic hand scoring with Ace support

### 🎰 Roulette

Bet on different roulette outcomes.

Features:

- Red / Black / Green betting
- Animated wheel
- Coin rewards
- Casino-style interface

---

## 👤 User System

Players can:

- Register accounts
- Login securely
- Store coin balances
- Save progress between sessions

Data is handled through a FastAPI backend connected to a database.

---

## 🛠 Tech Stack

### Frontend

- Next.js
- React
- Tailwind CSS

### Backend

- FastAPI
- Python
- SQLite

---

## 🚀 Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Run the backend:

```bash
uvicorn main:app --reload
```

Backend default address:

```text
http://127.0.0.1:8000
```

---

## 📁 Project Structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── page.js
│   │   ├── login/
│   │   ├── register/
│   │   ├── coinflip/
│   │   ├── roulette/
│   │   └── blackjack/
│   └── components/
│       └── Navbar.js

backend/
├── main.py
├── database.db
└── models/
```

---

## ✨ Future Plans

- Daily rewards
- Cases opening system
- Leaderboards
- Achievements
- Inventory system
- Multiplayer games
- Poker
- Crash
- Slot Machines
- Better casino animations
- Sound effects
- Mobile optimization

---

## 📸 Project Goal

The goal of Luck Arcade is to create a modern casino-style arcade website with realistic gameplay, smooth animations, and a professional user experience while learning real-world full-stack web development.

Built with ❤️ using Next.js and FastAPI.
