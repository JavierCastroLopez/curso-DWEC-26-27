import { useState } from "react";
import TaskBoard from "./components/TaskBoard";
import tasks from "./data/tasks";
import type { Task } from "./types/task";

function App() {
  const [taskList, setTaskList] = useState<Task[]>(tasks);

  const handleDelete = (id: number) => {
    setTaskList(taskList.filter((t) => t.id !== id));
  };

  const handleToogleFinish = (id: number) => {
    setTaskList(
      taskList.map((t) => (t.id === id ? { ...t, isFinish: !t.isFinish } : t)),
    );
  };
  return (
    <div className="bg-gray-50 p-6">
      <h1 className="text-xl font-extrabold m-3">Mis tareas</h1>
      <TaskBoard
        state={taskList}
        onDelete={handleDelete}
        onToggleFinish={handleToogleFinish}
      />
    </div>
  );
}

export default App;
