"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function About() {
  const router = useRouter();

  return (
    <div
      className="flex flex-1 justify-center items-center
  bg-purple-300 "
    >
      <div
        className="bg-purple-400 py-4 px-6 rounded-lg shadow border
        border-purple-300"
      >
        <p className="text-lf font-bold text-center">About</p>
        <img
          className="w-64 rounded-full shadow-lg"
          src="https://static.wikia.nocookie.net/hellokitty/images/3/3f/Kuromi_witch.png/revision/latest/scale-to-width-down/534?cb=20240414012303"
        />
      </div>
      <button
        onClick={() => router.back()}
        className="bg-purple-400 py-2 px-4 rounded-4x1   shadow"
      >
        Back to Home
      </button>
    </div>
  );
}
