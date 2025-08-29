import "./App.css";
import { useQuery } from "@tanstack/react-query";
import {
  createSinglePostQueryOptions,
  createUserQueryOptions,
} from "./queryOptions/createTodoQueryOptions";

function App() {
  const { data: users } = useQuery(createUserQueryOptions());
  const randomId = Math.floor(Math.random() * (users?.length || 0));

  const { data: posts, isSuccess } = useQuery({
    ...createSinglePostQueryOptions(randomId),
    enabled: !!users,
  });

  return (
    <div>
      <h2>Posts</h2>
      {JSON.stringify(posts)}
      <div>{isSuccess && <h3>Post is successfully loaded</h3>}</div>
    </div>
  );
}

export default App;
