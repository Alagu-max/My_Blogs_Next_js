"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "/api";

  useEffect(() => {
    fetch(apiUrl + "/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }
        return res.json();
      })
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        setError(error.message);
      });
  }, [apiUrl]);

  const searchPost = (e) => {
    if(e.type == 'keydown' && e.key !=='Enter')
    {
      return;
    }
    const value = inputRef.current.value.trim();

    setQuery(value);
    setSearch(true);
    setError("");

    setTimeout(() => {
      fetch(apiUrl + "/posts?q=" + encodeURIComponent(value))
        .then((res) => {
          if (!res.ok) {
            throw new Error("Search failed");
          }
          return res.json();
        })
        .then((data) => {
          setPosts(data);
        })
        .catch((error) => {
          setError(error.message);
        })
        .finally(() => {
          setSearch(false);
        });
    }, 1000);
  };

  return (
    <>
      <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to Our Blog
        </h2>

        <p>Here you can see the Blog</p>

        <div className="flex justify-end px-4 my-6">
          <input onKeyDown={searchPost}  
          disabled={search} 
            ref={inputRef}
            type="text"
            className="px-4 py-2 border border-gray-300 rounded-md"
            placeholder="Search..."
          />

          <button
            onClick={searchPost}
            disabled={search} 
            className="px-4 py-2 bg-blue-500 text-white rounded-md ml-4"
          >
            {search ? "Searching..." : "Search"}
          </button>
        </div>

        {error && (
          <p className="text-red-500">{error}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={"/post/" + post._id}
            >
              <div className="border border-gray-200 p-4 h-full">
                <Image
                  unoptimized
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover mb-4"
                  src={post.image}
                  alt={post.title}
                />

                <h2 className="text-xl font-semibold mb-2 min-h-14">
                  {post.title}
                </h2>

                <p className="text-gray-600 dark:text-gray-300">
                  {post.short_description || post.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {posts.length === 0 && query && !search && !error && (
          <p className="text-center text-xl mt-6">
            No posts available for the searched query:
            <b> {query}</b>
          </p>
        )}
      </main>
    </>
  );
}