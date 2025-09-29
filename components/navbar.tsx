import Image from "next/image";
import Link from "next/link";
import React from "react";
import Button from "./Button";

const Navbar = () => {
  const navItems = [
    { name: "Founders", href: "/#" },
    { name: "Guide", href: "/#" },
    { name: "Pricing", href: "/#" },
    { name: "Log in", href: "/#" },
  ];
  return (
    <div className="flex items-center justify-between">
      <Image
        src="/finta-logo-light.svg"
        height={70}
        width={70}
        alt="Logo"
        draggable={false}
        loading="lazy"
        className="cursor-pointer"
      />

      <div className="flex items-center justify-center gap-6">
        {navItems.map((item, idx) => (
          <Link
            className="text-sm font-medium text-neutral-800 hover:text-neutral-500 transition-all ease-in duration-100"
            href={item.href}
            key={idx}
          >
            {item.name}
          </Link>
        ))}

        <Button className="text-sm font-medium">Get started</Button>
      </div>
    </div>
  );
};

export default Navbar;
