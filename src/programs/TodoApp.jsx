import React, { useState } from "react";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  console.log("🚀 ~ TodoApp ~ tasks:", tasks)
  const [newTask, setNewTask] = useState("");

const addTodo =()=>{
  setTasks([...tasks,{task:newTask,completed:false}])
  setNewTask("")
}

const remvoeTodo=(ind)=>{
  setTasks(tasks.filter((__,index)=>ind !==index))
}
const completetask =(ind)=>{
  setTasks(tasks.map((item,index)=>ind === index?{...item,completed:!item.completed}:item))
}
  const keydown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  

  return (
    <>
      <div>Todo App</div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "5rem ",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <input
            style={{ marginRight: "1rem" }}
            type="text"
            onKeyPress={keydown}
            value={newTask}
            onChange={(e) => {
              setNewTask(e.target.value);
            }}
          />
          <button style={{backgroundColor:'cyan',color:'black', height:'30px',width:'80px',borderRadius:'5px',border:'none'}} onClick={addTodo}>Add toto</button>
        </div>
        <div>Todo List</div>
        <div>
          <ul>
            {tasks.map((item, index) => (
              <li style={{ display: "flex", justifyContent: "center",alignItems:'center' }}>
                <p
                  onClick={() => completetask(index)}
                  style={{ marginRight: "10px" ,cursor:'pointer'}}
                >
                  {item.task}
                </p>
                <button style={{backgroundColor:'red',color:'white', height:'30px',width:'80px',borderRadius:'5px',border:'none'}} onClick={() => remvoeTodo(index)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default TodoApp;
