"use client";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { nearByGetThunk } from "@/store/userSlice";
const HeroSection = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state?.user.get);

  useEffect(() => {
    dispatch(nearByGetThunk());
  }, [dispatch]);
  return (
    <>
      <section className="relative w-full h-[350px]">
        <Image
          src="/hero_banner.jpg"
          alt="Hero Banner"
          fill
          className="object-cover object-center absolute"
        />
        <div className="relative z-10  p-10 top-15  text-white">
          <h1 className="text-5xl font-bold mb-4">Welcome to Our Store</h1>
          <p className="text-lg">Discover amazing products at best prices</p>
        </div>
      </section>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <></>
        // <ul>
        //   {data?.map((item) => (
        //     <li key={item.id}>{item.title}</li>
        //   ))}
        // </ul>
      )}
    </>
  );
};

export default HeroSection;
