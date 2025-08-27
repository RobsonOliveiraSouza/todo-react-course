import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      return alert("Please, fill in all fields!");
    }
    onAddTaskSubmit(title, description);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="space-y-4 p-6 bg-white rounded-xl shadow-md flex flex-col">
      <Input
        type="text"
        placeholder="Enter the task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Enter the task description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <Button
        onClick={handleSubmit}
        className="bg-indigo-600 hover:bg-indigo-700"
      >
        Add Task
      </Button>
    </div>
  );
}

export default AddTask;
