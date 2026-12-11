import type { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggle?: () => void;
  onDelete?: () => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <article className="border border-gray-300 rounded-lg p-3 mb-2 bg-white flex items-center justify-between">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.isFinish}
          onChange={onToggle}
          className={`w-5 h-5 rounded ${
            task.isFinish ? "bg-blue-600 border-blue-600" : "border-gray-400"
          }`}
        />
        <span
          className={`text-gray-700 ${
            task.isFinish ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </span>
      </div>
      <button
        onClick={onDelete}
        className="text-red-500 hover:text-red-700 underline"
      >
        Borrar
      </button>
    </article>
  );
}

export default TaskItem;
