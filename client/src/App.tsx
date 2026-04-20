import "./App.css";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const query = gql`
  query GetTodosWithUsers {
    getTodos {
      id
      title
      completed
      user {
        id
        name
      }
    }
  }
`;

type Todo = {
  id: string;
  title: string;
  completed: boolean;
  user: {
    id: string;
    name: string;
  };
};

type GetTodosResponse = {
  getTodos: Todo[];
};

function App() {
  const { loading, error, data } = useQuery<GetTodosResponse>(query);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      {data?.getTodos.map((todo) => (
        <tr key={todo.id}>
          <td>{todo.title}</td>
          <td>{todo.completed ? "Yes" : "No"}</td>
          <td>{todo.user.name}</td>
        </tr>
      ))}
    </div>
  );
}

export default App;
