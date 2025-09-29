import React from "react";
import Button from "./Button";

const Hero = () => {
  return (
    <div className="flex items-center flex-col w-full my-20">
      <button className="border border-neutral-200 rounded-full bg-neutral-100 text-neutral-600 px-3 transition-all duration-100 ease-linear flex items-center justify-center text-xs font-semibold cursor-pointer hover:bg-neutral-200 py-1">
        <span>Cap table basics</span>
        <svg width="16" height="16" fill="none">
          <path
            stroke="#1E1F25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={0.5}
            strokeWidth={1.25}
            color="#525252"
            d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
          ></path>
        </svg>
      </button>

      <div>
        <h1 className="mt-13 font-medium text-6xl text-center tracking-tighter text-black">
          Magically simplify <br /> accounting and taxes
        </h1>

        <p className="text-neutral-700 text-lg text-center max-w-lg mt-7 leading-6">
          Automated bookkeeping, effortless tax filing, real‑time insights. Set
          up in 10 mins. Back to building by 12:54pm.
        </p>
      </div>

      <div className="flex items-center gap-5 mt-6">
        <Button className="text-sm font-medium">Get started</Button>
        <Button className="bg-transparent transition ease-linear duration-150 hover:bg-[#efeff1] text-black shadow-none text-sm text-shadow-none font-medium flex items-center">
          <span>Get started</span>
          <svg width="16" height="16" fill="none">
            <path
              stroke="#1E1F25"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity={0.5}
              strokeWidth={1.25}
              color="#525252"
              d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"
            ></path>
          </svg>
        </Button>
      </div>
    </div>
  );
};

export default Hero;
