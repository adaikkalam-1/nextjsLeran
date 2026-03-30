import { getProductById } from "@/app/lib/api/product";
import React from "react";

const ProductPage = async ({ params }) => {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const product = await getProductById(id);

  return (
    <div>
      <h1> Product Name :{product.name}</h1>
      <p>Price: ${product.price}</p>
    </div>
  );
};

export default ProductPage;
