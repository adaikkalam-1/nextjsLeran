"use client";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center  h-[calc(100vh-140px)]">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <p className="text-xl">The page you are looking for does not exist.</p>
      <button
        className="mt-4 px-4 py-2 bg-black text-white"
        onClick={() => router.push("/")}
      >
        Go Back
      </button>
    </div>
  );
}
