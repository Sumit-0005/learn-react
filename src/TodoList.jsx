import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
  let [todos, setTodos] = useState([
    {task: "sample task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodos) => {
      return [...todos, {task: newTodo, id: uuidv4(), isDone: false }]
    });
    setNewTodo("");
  };

  let deleteTodo = (id) => {
    setTodos((prevTodo) => todos.filter((todo) => todo.id != id));
  }

  let markAsDone = (id) => {
    setTodos((prevTodos) => (
      prevTodos.map((todo) =>{
        if(todo.id === id){
          return {
            ...todo, 
            isDone: true};
        }else{
          return todo;
        }
      }) 
    ));
  };

  return (
    <div>
        <input type="text" 
        placeholder="Enter the task" 
        value={newTodo} 
        onChange={(e) => setNewTodo(e.target.value)} 
         />
        <br></br>
        <button onClick={addNewTask}>Add Todo</button>
        <br></br>
        <hr></hr>
      <h4>Todo List :- </h4>
      <ul>
        {
          todos.map((todo) => {
          return <li key={todo.id}>
            <span style={todo.isDone ? {textDecorationLine: "line-through"} : {} }>{todo.task}</span>
            &nbsp;&nbsp;
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            <button onClick={() => markAsDone(todo.id)}> Mark as completed</button>
          </li>
       })}
      </ul>
    </div>
  );  
}