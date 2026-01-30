"use client";

import { useState } from "react";
import { FiEdit, FiX } from "react-icons/fi";

export function FavoriteCard() {
  const [input, setInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [gameName, setGameName] = useState("");

  const handleInput = () => {
    setShowInput((prev) => !prev);
    setGameName(input.trim());
    setInput("");
  };

  return (
    <div
      className="w-full h-44 flex flex-col justify-between p-4 rounded-lg
        bg-gray-900 text-white"
    >
      {showInput ? (
        <div className="flex justify-center items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-8 rounded-md px-3 bg-white text-black"
          />

          <button onClick={handleInput}>
            <FiX size={24} color="#FFF" />
          </button>
        </div>
      ) : (
        <button
          onClick={handleInput}
          className="self-start hover:scale-110 transition-all duration-200"
        >
          <FiEdit size={24} color="#FFF" />
        </button>
      )}

      {gameName ? (
        <div>
          <span>Jogo favorito:</span>

          <p className="font-bold">
            {gameName}
          </p>
        </div>
      ) : (
        <p className="font-bold">
          Adicionar jogo
        </p>
      )}
    </div>
  );
}