import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ filteredTodos, todos, setTodos }) {
  return (
    <ul>
      {filteredTodos.map((t) => (
        <TodoItem key={t.id} t={t} todos={todos} setTodos={setTodos} />
      ))}
    </ul>
  );
}

export default TodoList;
