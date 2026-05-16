import React from "react";

export default function CuteApologySite() {
  const { useState, useEffect } = React;

  const [step, setStep] = useState(1);
  const [noPosition, setNoPosition] = useState({
    top: 60,
    left: 55,
  });

  // 💣 кнопка постоянно убегает (ТОЛЬКО на step 3)
  useEffect(() => {
    if (step !== 3) return;

    const interval = setInterval(() => {
      setNoPosition({
        top: Math.random() * 75,
        left: Math.random() * 75,
      });
    }, 120);

    return () => clearInterval(interval);
  }, [step]);

  // 💖 сердечки анимация
  useEffect(() => {
    const hearts = document.querySelectorAll(".heart");

    hearts.forEach((heart, index) => {
      heart.style.animationDelay = `${index * 0.2}s`;
    });
  }, [step]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-rose-100 to-red-200 flex justify-center items-center overflow-hidden relative p-5">
      {/* floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="heart absolute text-pink-400 text-2xl animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-sm bg-white/70 backdrop-blur-xl rounded-[35px] shadow-2xl p-8 text-center border border-white/50">
        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-8">
            <h1 className="text-4xl font-bold text-rose-500">
              Ты грустная? 🥺
            </h1>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(2)}
                className="px-7 py-3 bg-pink-500 text-white rounded-2xl text-xl shadow-lg active:scale-95 transition"
              >
                Да
              </button>

              <button
                onClick={() => setStep(99)}
                className="px-7 py-3 bg-gray-200 rounded-2xl text-xl shadow-lg active:scale-95 transition"
              >
                Нет
              </button>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-rose-500">Из-за чего? 💔</h1>

            <div className="flex flex-col gap-4">
              <button
                onClick={() => setStep(3)}
                className="py-4 bg-rose-500 text-white rounded-2xl text-xl shadow-lg active:scale-95 transition"
              >
                Из-за тебя
              </button>

              <button
                onClick={() => setStep(4)}
                className="py-4 bg-pink-200 rounded-2xl text-xl shadow-lg active:scale-95 transition"
              >
                Само по себе
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div className="space-y-7 relative min-h-[420px]">
            <div className="text-6xl">💌</div>

            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>Прости меня...</p>
              <p>Я правда не хотел делать тебе больно.</p>
              <p>Ты для меня очень важна ❤️</p>
              <p>И я очень хочу увидеть твою улыбку снова 🥺</p>
            </div>

            <div className="flex justify-center mt-10">
              <button
                onClick={() => setStep(5)}
                className="px-10 py-4 bg-pink-500 text-white rounded-2xl text-2xl shadow-xl active:scale-95 transition"
              >
                Да ❤️
              </button>
            </div>

            {/* 😈 УБЕГАЮЩАЯ КНОПКА */}
            <button
              onClick={() => setStep(6)}
              style={{
                position: "absolute",
                top: `${noPosition.top}%`,
                left: `${noPosition.left}%`,
                transition: "top 0.1s linear, left 0.1s linear",
              }}
              className="px-6 py-3 bg-gray-200 rounded-2xl text-lg shadow-lg"
            >
              Нет 😡
            </button>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div className="space-y-8">
            <div className="text-7xl">🌸</div>

            <h1 className="text-3xl font-bold text-rose-500">
              Не переживай ❤️
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed">
              Всё обязательно будет хорошо.
              <br />
              Ты сильная 🫶
            </p>
          </div>
        )}

        {/* STEP 5 */}
        {step === 5 && (
          <div className="space-y-8">
            <div className="text-8xl animate-bounce">🫂</div>

            <h1 className="text-4xl font-bold text-rose-500">Спасибо ❤️</h1>

            <p className="text-2xl text-gray-700">
              Я так и знал, что ты лучшая 💖
            </p>

            <div className="flex justify-center gap-2 text-3xl animate-pulse">
              ❤️ 💕 💖 💘
            </div>
          </div>
        )}

        {/* STEP 6 */}
        {step === 6 && (
          <div className="space-y-8">
            <div className="text-8xl">👃</div>

            <h1 className="text-3xl font-bold text-rose-500">
              Агане бнита бгаз 😭
            </h1>

            <p className="text-xl text-gray-700">
              Но всё равно знай...
              <br />
              ты очень дорога мне ❤️
            </p>
          </div>
        )}

        {/* STEP 99 */}
        {step === 99 && (
          <div className="space-y-8">
            <div className="text-7xl">😤</div>

            <h1 className="text-3xl font-bold text-rose-500">
              Ты испортила сюрприз 😭
            </h1>
          </div>
        )}
      </div>
    </div>
  );
}
