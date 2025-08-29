import axios from "axios";
import "./App.css";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Fragment } from "react";
import type { Post } from "./types";

const getPost = async ({ pageParam = 1 }) => {
  const limit = 10;
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=${limit}`
  );
  return response.data;
};

function App() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isPending,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["infinitePosts"],
    queryFn: getPost,
    initialPageParam: 1, // usar páginas 1-based
    getNextPageParam: (lastPage, allPages) => {
      const limit = 10;
      // si la última página vino completa, probablemente hay una siguiente
      if (lastPage.length === limit) {
        return allPages.length + 1; // siguiente número de página (1,2,3...)
      }
      return undefined; // no hay más páginas
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {String(error)}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Infinite Posts</h1>

      {data?.pages.map((page, i) => (
        <Fragment key={i}>
          {page.map((post: Post) => (
            <div
              key={post.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px 0",
              }}
            >
              <h2>
                {post.id}. {post.title}
              </h2>
              <p>{post.body}</p>
            </div>
          ))}
        </Fragment>
      ))}

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage} // corrección aquí
        style={{
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff", // corregido
          border: "none",
          borderRadius: "5px",
          cursor: !hasNextPage || isFetchingNextPage ? "not-allowed" : "pointer",
        }}
      >
        {isFetchingNextPage ? "Loading more..." : hasNextPage ? "Load More" : "No more posts"}
      </button>

      <div style={{ marginTop: "20px", fontSize: ".8rem", color: "#666" }}>
        <p>Has next page : {hasNextPage ? "Yes" : "No"}</p>
        <p>Is fetching next page : {isFetchingNextPage ? "Yes" : "No"}</p>
        <p>Total pages fetched : {data?.pages?.length ?? 0}</p>
        <p>
          Total posts :{" "}
          {data?.pages?.reduce((acc, page) => acc + (page?.length || 0), 0) ?? 0}
        </p>
      </div>
    </div>
  );
}

export default App;
