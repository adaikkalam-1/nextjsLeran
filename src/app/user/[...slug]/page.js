"use client";

import { useRouter } from "next/navigation";
import React from "react";
import { use } from "react";

export default function UserPage({ params }) {
  const router = useRouter();
  const resolvedParams = use(params);

  const slugArray = resolvedParams.slug || [];

  console.log("resolvedParams", resolvedParams);
  const fullSlug = slugArray[0] ? decodeURIComponent(slugArray[0]) : "";
  const firstPart = fullSlug.split(" ")[0];

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Page</h1>
      <p onClick={() => router.push(`${slugArray}`)}>Full slug: {firstPart}</p>
      <p onClick={() => router.push(`/user/${slugArray}`)}>
        Full slug: {fullSlug}
      </p>
    </div>
  );
}
