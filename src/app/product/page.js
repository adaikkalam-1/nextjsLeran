// "use client";
// import { Button, Space, Table } from "antd";
// import React, { useEffect, useState } from "react";
// import EditProduct from "./editProduct";
// import AddProduct from "./addProduct";
// import Link from "next/link";
// import Search from "@/components/ui/search/Search";

import ProductList from "@/components/pages/ProductList";
import { getProducts } from "../lib/api/product";

// const Page = () => {
//   const [product, setProduct] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const GetProduct = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch("http://localhost:5000/api/products", {
//         cache: "force-cache",
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       const data = await res.json();
//       console.log("data", data);
//       setProduct(
//         data?.map((item) => ({
//           ...item,
//           key: item.id,
//           slug: item.title,
//         })),
//       );
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     GetProduct();
//   }, []);

//   const columns = [
//     {
//       title: "Name",
//       dataIndex: "name",
//       key: "name",
//       render: (_, item) => (
//         <Link href={`/product/${item.id}`}>
//           {item.name} {item.id}
//         </Link>
//       ),
//     },
//     {
//       title: "ID",
//       dataIndex: "id",
//       key: "id",
//     },

//     {
//       title: "price",
//       key: "price",
//       dataIndex: "price",
//       render: (_, item) => item.price,
//     },
//     {
//       title: "Action",
//       key: "action",
//       render: (_, item) => (
//         <Space size="medium">
//           <EditProduct datas={item} />
//           <Button type="primary">Delete</Button>
//         </Space>
//       ),
//     },
//   ];

//   return (
//     <div>
//       <AddProduct />
//       <Search />
//       <Table columns={columns} dataSource={product} loading={loading} />
//     </div>
//   );
// };

// export default Page;

// app/product/page.jsx

const ProductPage = async () => {
  const products = await getProducts();
  // const res = await fetch(`http://localhost:5000/api/products`, {
  //   cache: "no-store",
  //   method: "GET",
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  // });

  // if (!res.ok) {
  //   return <p>Products not found</p>;
  // }

  // const products = await res.json();
  return (
    <div>
      <ProductList products={products} />
    </div>
  );
};

export default ProductPage;
