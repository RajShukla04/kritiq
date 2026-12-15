import React from "react";
import Link from "next/link";
import ButtonK from "./button";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <div className="h-50 flex justify-center items-center">
      <div className="flex flex-col gap-6 items-center">
        <h2 className="text-3xl tracking-wider">Ready to write better code?</h2>
        <p className="text-gray-400 text-sm">
          Join developers who get instant AI feedback on every line they write
        </p>
        <Link href="/register">
          <ButtonK text={`Get started for free`} varient="primary" />
        </Link>
      </div>
    </div>
  );
};

export default Footer;
