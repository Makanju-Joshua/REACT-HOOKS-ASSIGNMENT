import { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
	  const [todos, setTodos] = useState([]);
	  const [input, setInput] = useState("");

	  const addTodo = () => {
		      if (input.trim() === "") return;

		      setTodos([...todos, input]);
		      setInput("");
		    };

	  const deleteTodo = (index) => {
		      setTodos(todos.filter((_, i) => i !== index));
		    };

	  return (
		      <div className="todo-container">
		        <h2>Todo List</h2>

		        <div className="todo-input">
		          <input
		            type="text"
		            placeholder="Enter a todo..."
		            value={input}
		            onChange={(e) => setInput(e.target.value)}
		          />
		          <button onClick={addTodo}>Add</button>
		        </div>

		        <ul className="todo-list">
		          {todos.map((todo, index) => (
				            <li key={index}>
				              {todo}
				              <button onClick={() => deleteTodo(index)}>Delete</button>
				            </li>
				          ))}
		        </ul>
		      </div>
		    );
};

export default TodoList;
