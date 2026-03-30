"use client";

import React from "react";
import { useRouter } from "next/navigation";

const ProductList = ({ products }) => {
  const router = useRouter();

  return (
    <div className="grid grid-cols-4 gap-4">
      {products?.map((item) => (
        <div
          key={item.id}
          className="border p-2 rounded cursor-pointer bg-green-100  border-green-500 "
          onClick={() => router.push(`/product/${item.id}`)}
        >
          {item.name} <br />
          <span className="text-green-500"> ${item.price}</span>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
