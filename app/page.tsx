import Container from "@/components/container";
import Hero from "@/components/Hero";
import Navbar from "@/components/navbar";
import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen relative [background:radial-gradient(125%_100%_at_50%_0%,#FFF_6.32%,#E0F0FF_29.28%,#E7EFFD_68.68%,#FFF_100%)]">
      <div className="max-w-5xl absolute mx-auto inset-0 h-full w-full mask-b-from-0% to-100% ">
        <div className="absolute h-full w-px top-0 left-0 bg-gradient-to-b from-neutral-300 to-neutral-200 pointer-events-none z-0" />
        <div className="absolute h-full w-px top-0 right-0 bg-gradient-to-b from-neutral-300 to-neutral-200 pointer-events-none z-0" />
      </div>
      <Container>
        <Navbar />
        <Hero />
      </Container>

      <div className="relative">
        <div className="h-px w-full absolute inset-x-0 bg-gradient-to-r from-neutral-300 to-neutral-200" />

        <div className="max-w-5xl mx-auto p-4">
          <Image
            src="/hero-ui-v5 (1).webp"
            width={1000}
            height={1000}
            alt="hero image"
            className="rounded-md mt-2 w-full object-cover object-left-top border border-neutral-200 shadow-xl mask-b-from-0% to-100%"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
