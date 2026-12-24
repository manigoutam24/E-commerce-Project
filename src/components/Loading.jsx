import React from "react";

const Loading = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center bg-zinc-50">
      {/* Animated Loader */}
      <div className="relative w-20 h-20 flex justify-center items-center">
        <div className="absolute inset-0 border-4 border-zinc-200 rounded-full"></div>

        <div className="absolute inset-0 border-4 border-transparent border-t-indigo-600 rounded-full animate-spin"></div>

        <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
      </div>

      {/* Loading Content */}
      <div className="text-center mt-7">
        <h1 className="text-2xl font-bold text-zinc-800 tracking-wide">
          Loading
          <span className="inline-flex ml-1">
            <span className="animate-bounce">.</span>
            <span className="animate-bounce [animation-delay:150ms]">.</span>
            <span className="animate-bounce [animation-delay:300ms]">.</span>
          </span>
        </h1>

        <p className="text-sm text-zinc-500 mt-2">
          Please wait while we prepare everything for you.
        </p>
      </div>

      {/* Bottom Progress Line */}
      <div className="w-48 h-1 bg-zinc-200 rounded-full mt-7 overflow-hidden">
        <div className="h-full w-1/2 bg-indigo-600 rounded-full animate-pulse"></div>
      </div>

      <p className="text-xs text-zinc-400 mt-4 tracking-wider">PLEASE WAIT</p>
    </div>
  );
};

export default Loading;
