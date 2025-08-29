import { useState } from "react";
import "./App.css";
import { useAddPost } from "./hook/useAddPost";
import { useUsers } from "./hook/useUser";
import type { User } from "./types";

function App() {
  // ✅ Carga de usuarios
  const { data: users, isLoading } = useUsers();

  // ✅ Mutación para agregar un post
  const { mutate: addPost, isPending, isSuccess } = useAddPost();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPost({ title, body, userId }); // ✅ ahora addPost es la función mutate
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="title"
          />
        </div>
        <div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="body"
          />
        </div>
        <div>
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value))}
          >
            {users?.map((user: User) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">
          {isPending ? "Adding..." : isSuccess ? "Added!" : "Add Post"}
        </button>
      </form>

      {isSuccess && (
        <p style={{ color: "green" }}>Post submitted successfully</p>
      )}

      <hr />
      <h3>Users</h3>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users?.map((user: User) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
