import { useState } from "react";
import { CheckIcon, ChevronRightIcon, Trash2 } from "lucide-react";
import Button from "./Button";
import TaskModal from "./TaskModal";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  const [selectedTask, setSelectedTask] = useState(null);

  return (
    <>
      <ul className="space-y-3 p-4 bg-gray-100 rounded-md shadow">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between gap-2 bg-white rounded-md p-2 shadow-sm"
          >
            {/* Área da tarefa */}
            <button
              onClick={() => onTaskClick(task.id)}
              className={`flex items-center gap-2 text-gray-800 flex-1 text-left ${
                task.isCompleted ? "line-through opacity-70" : ""
              }`}
            >
              {task.isCompleted && (
                <CheckIcon size={18} className="text-green-500" />
              )}
              <span className="truncate max-w-[200px] sm:max-w-[280px] md:max-w-[350px]">
                {task.title}
              </span>
            </button>

            {/* Ações */}
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => setSelectedTask(task)}>
                <ChevronRightIcon size={18} />
              </Button>

              <Button
                variant="danger"
                onClick={() => onDeleteTaskClick(task.id)}
              >
                <Trash2 size={18} />
              </Button>
            </div>
          </li>
        ))}

        {tasks.length === 0 && (
          <p className="text-center text-gray-500">
            Nenhuma tarefa encontrada.
          </p>
        )}
      </ul>

      {/* Modal */}
      {selectedTask && (
        <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </>
  );
}

export default Tasks;
