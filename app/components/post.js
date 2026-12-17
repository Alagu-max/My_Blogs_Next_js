"use client";

import { use, useEffect, useState } from "react";

export default function Post({ params }) {
  const { id } = use(params);
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + "/post/" + id)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch post");
        }
        return res.json();
      })
      .then((res) => setPost(res))
      .catch((error) => console.log(error));
  }, [id]);

  return (
    <>
      {post && (
        <main className="container mx-auto px-4 py-6">
          <h2 className="text-4xl font-bold mb-4">
            {post.title}
          </h2>

          <p className="text-gray-500">
            Published on {post.created_at_formatted}
          </p>

          <img width={300} height={200}
            src={post.image}
            alt={post.title}
            className="my-4"
          />

          <p>{post.description}</p>
        </main>
      )}
    </>
  );
}