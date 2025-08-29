import axios from "axios";
import "./App.css";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import type { User } from "./types";

const getUsers = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/users/"
  );
  return response.data;
};

const getUserById = async (id: number) => {
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  return response.data;
};

function App() {
  const [selectUserId, setSelectUserId] = useState<number | null>(null);
  const queryClient = useQueryClient();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const handlerMouseEnter = (id: number) => {
    queryClient.prefetchQuery({
      queryKey: ["user", id],
      queryFn: () => getUserById(id),
      staleTime: 60 * 1000,
    });
  };

  const { data: selectedUser } = useQuery({
    queryKey: ["user", selectUserId],
    queryFn: () => getUserById(selectUserId!),
    enabled: !!selectUserId,
  });

  if (isLoading) return <p>Loading...</p>;
  return (
    <div style={{ padding: "20px" }}>
      <h1>Users</h1>
      <ul>
        {users.map((user: User) => (
          <li
            key={user.id}
            onMouseEnter={() => handlerMouseEnter(user.id)}
            onClick={() => setSelectUserId(user.id)}
            style={{ cursor: "pointer", marginTop: "8px" }}
          >
            {user.name}
          </li>
        ))}
      </ul>

      {selectedUser && (
        <div style={{ marginTop: "8px" }}>
          <h2>{selectedUser.name}</h2>
          <p>{selectedUser.email}</p>
          <p>{selectedUser.phone}</p>
          <p>{selectedUser.website}</p>
        </div>
      )}
    </div>
  );
}

export default App;
