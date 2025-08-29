import axios from "axios";
import "./App.css";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import type { Post } from "./types";

const getPost = async (page = 1, limit = 10) => {
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
  );
  return response.data;
};

const App = () => {
  const [page, setPage] = useState(1);
  const postPerPage = 10;

  const {
    data: posts,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
    isPlaceholderData,
  } = useQuery({
    queryKey: ["posts", page, postPerPage],
    queryFn: () => getPost(page, postPerPage),
    placeholderData: (previousData) => previousData,
  });

  const handleNextPage = () => {
    if (posts && posts.length === postPerPage) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePreviousPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  if (isPending) return <div>Loading...</div>;
  if (isError) return <div>Error {error.message}</div>;

  return (
    <div>
      <h1>Posts per page : {page}</h1>
      <ul>
        {posts.map((post: Post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>

      <button onClick={handlePreviousPage} disabled={page === 1 || isFetching}>
        Previous Page
      </button>

      <button
        onClick={handleNextPage}
        disabled={isFetching || (posts && posts.length < postPerPage)}
      >
        Next Page
      </button>

      <div style={{ marginTop: "20px", fontSize: "0.08m", color: "#666" }}>
        <p>Is Fetching : {isFetching ? "Yes" : "NO"}</p>
        <p>Is Placehoder data : {isPlaceholderData ? "Yes" : "NO"}</p>
      </div>
    </div>
  );
};

export default App;
