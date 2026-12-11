import type { Task } from "../types/task";
import TaskItem from "./TaskItem";

type TaskBoardProps = {
  state: Task[];
  onDelete: (id: number) => void;
  onToggleFinish: (id: number) => void;
};

function TaskBoard({ state, onDelete, onToggleFinish }: TaskBoardProps) {
  return (
    <div className="max-w-md mx-auto p-4">
      <h3 className="text-lg font-bold mb-4">
        {state.filter((t) => !t.isFinish).length} de {state.length} pendientes
      </h3>

      {state.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={() => onToggleFinish(t.id)}
          onDelete={() => onDelete(t.id)}
        />
      ))}
    </div>
  );
}

export default TaskBoard;
