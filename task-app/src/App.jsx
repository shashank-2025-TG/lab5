import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  const addTask = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setTasks([...tasks, { id: Date.now(), text, done: false }]);
    setText("");
  };

  return (
    <div>
      <h2>Task App</h2>
      <form onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add task"
        />
        <button>Add</button>
      </form>
    </div>
  );
}

export default App;