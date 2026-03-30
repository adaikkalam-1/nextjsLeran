"use client";

import { useRouter } from "next/navigation";
import Button from "./ui/button/Button";
import Link from "next/link";

const Navbar = () => {
  const router = useRouter();
  const handleClick = () => {
    console.log("Button clicked");
    router.push("/login");
  };
  return (
    <div className="bg-[#ffd2304a] px-8  py-2 sticky top-0 z-40 ">
      <div className="flex justify-between items-center">
        <ul className="flex flex-row gap-4">
          <li className="text-red-400">
            <Link href="/" className="font-dancing">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="font-dancing">
              About
            </Link>
          </li>
          <li>
            <Link href="/product">Product</Link>
          </li>
        </ul>
        <Button title="Sign in" onClick={handleClick} />
      </div>
    </div>
  );
};

export default Navbar;
