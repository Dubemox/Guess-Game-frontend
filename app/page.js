"use client";
import { useState } from "react";

export default function Home() {
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(5);

  async function sendGuess() {
    const res = await fetch("https://guess-game-backend-e9bt.onrender.com/guess", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ guess }),
    });

    const data = await res.json();
    setMessage(data.message);
    setAttempts(data.attempts);
    setGuess("");
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-900 to-green-900 flex items-center justify-center text-white">
      <div className="bg-emerald-800/40 backdrop-blur-sm p-8 rounded-2xl shadow-xl w-[350px] text-center border border-emerald-400/30">
        
        <h1 className="text-3xl font-bold mb-2">
          <img src="/site-icon.png" className="w-10 h-10 inline mr-2" /> 
          Guess Game
        </h1>
        <p className="text-emerald-200 mb-6">Guess a number between 1 and 10</p>

        <div className="bg-teal-950/60 rounded-xl p-3 mb-4 border border-lime-400/20">
          <p className="text-sm text-lg text-lime-300">Attempts left</p>
          <p className="text-3xl font-bold text-orange-400">{attempts}</p>
        </div>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          placeholder="Enter number..."
          className="w-full p-3 rounded-lg text-black mb-3 outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          onClick={sendGuess}
          className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transition p-3 rounded-xl font-semibold text-black shadow-lg hover:shadow-orange-500/50"
        >
          Guess
        </button>

        <div className="h-10 mt-4">
          <p className="text-lg font-medium text-orange-300">{message}</p>
        </div>

      </div>
    </main>
  );
}
