"use client";

import { useState, useEffect, useRef } from "react";
import GlobeScene from "@/components/GlobeScene";

export default function Home() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, isPaused]);

  const start = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const pause = () => {
    setIsPaused(true);
  };

  const resume = () => {
    setIsPaused(false);
  };

  const reset = () => {
    setTime(0);
    setIsRunning(false);
    setIsPaused(false);
  };

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);
    return {
      minutes: minutes.toString().padStart(2, "0"),
      seconds: seconds.toString().padStart(2, "0"),
      milliseconds: ms.toString().padStart(2, "0"),
    };
  };

  const { minutes, seconds, milliseconds } = formatTime(time);

  const isGlobeVisible = isRunning && !isPaused;

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* 背景エフェクト */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyber-purple/20 via-cyber-darker to-cyber-darker"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-pink/10 rounded-full blur-3xl animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1s" }}></div>
        
        {/* スキャンラインエフェクト */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan/50 to-transparent animate-scan-line"></div>
        </div>
      </div>

      {/* グリッドパターン */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(#00ffff 1px, transparent 1px),
            linear-gradient(90deg, #00ffff 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* 3D地球儀 - 画面中央 */}
      <GlobeScene isVisible={isGlobeVisible} isRotating={isGlobeVisible} />

      <div className="relative z-10 flex flex-col items-center space-y-12">
        {/* タイトル */}
        <h1 className="text-5xl font-bold text-cyber-cyan text-cyber-glow tracking-wider">
          CYBER TIMER
        </h1>

        {/* タイマー表示 */}
        <div className="relative">
          {/* 外側のグローリング */}
          <div className="absolute inset-0 bg-cyber-cyan/20 blur-3xl rounded-full animate-glow-pulse"></div>
          
          {/* メインタイマー */}
          <div className="relative bg-cyber-dark/80 backdrop-blur-sm border-2 border-cyber-cyan rounded-3xl p-12 shadow-cyber-cyan border-cyber-glow">
            <div className="flex items-center justify-center space-x-4">
              {/* 分 */}
              <div className="flex flex-col items-center">
                <div className="text-8xl font-mono font-bold text-cyber-cyan text-cyber-glow tabular-nums">
                  {minutes}
                </div>
                <div className="text-sm text-cyber-cyan/70 mt-2 tracking-widest">MIN</div>
              </div>

              <div className="text-6xl text-cyber-pink font-bold animate-glow-pulse">:</div>

              {/* 秒 */}
              <div className="flex flex-col items-center">
                <div className="text-8xl font-mono font-bold text-cyber-pink text-cyber-glow tabular-nums">
                  {seconds}
                </div>
                <div className="text-sm text-cyber-pink/70 mt-2 tracking-widest">SEC</div>
              </div>

              <div className="text-6xl text-cyber-cyan font-bold animate-glow-pulse">:</div>

              {/* ミリ秒 */}
              <div className="flex flex-col items-center">
                <div className="text-8xl font-mono font-bold text-cyber-purple text-cyber-glow tabular-nums">
                  {milliseconds}
                </div>
                <div className="text-sm text-cyber-purple/70 mt-2 tracking-widest">MS</div>
              </div>
            </div>
          </div>
        </div>

        {/* コントロールボタン */}
        <div className="flex items-center space-x-6">
          {!isRunning ? (
            <button
              onClick={start}
              className="px-8 py-4 bg-cyber-cyan/20 border-2 border-cyber-cyan text-cyber-cyan font-bold text-lg tracking-wider rounded-lg hover:bg-cyber-cyan/30 hover:shadow-cyber-cyan transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              START
            </button>
          ) : isPaused ? (
            <button
              onClick={resume}
              className="px-8 py-4 bg-cyber-pink/20 border-2 border-cyber-pink text-cyber-pink font-bold text-lg tracking-wider rounded-lg hover:bg-cyber-pink/30 hover:shadow-cyber-pink transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              RESUME
            </button>
          ) : (
            <button
              onClick={pause}
              className="px-8 py-4 bg-cyber-pink/20 border-2 border-cyber-pink text-cyber-pink font-bold text-lg tracking-wider rounded-lg hover:bg-cyber-pink/30 hover:shadow-cyber-pink transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              PAUSE
            </button>
          )}

          <button
            onClick={reset}
            className="px-8 py-4 bg-cyber-purple/20 border-2 border-cyber-purple text-cyber-purple font-bold text-lg tracking-wider rounded-lg hover:bg-cyber-purple/30 hover:shadow-cyber-purple transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            RESET
          </button>
        </div>

        {/* ステータス表示 */}
        <div className="text-center">
          <div className="inline-block px-6 py-2 bg-cyber-dark/60 border border-cyber-cyan/50 rounded-lg">
            <span className="text-cyber-cyan/70 text-sm tracking-widest">
              STATUS:{" "}
              <span className="text-cyber-cyan font-bold">
                {isRunning ? (isPaused ? "PAUSED" : "RUNNING") : "STOPPED"}
              </span>
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}

