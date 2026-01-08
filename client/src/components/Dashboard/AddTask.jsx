import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth } from "../../contexts/AuthContext";
const AddTask = () => {
  const { setModel, token } = useAuth();

  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: "",
    priority: "low",
    status: "yetToStart",
    description: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask({
      ...task,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/add-task",
        task,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        setTask({
          title: "",
          priority: "low",
          status: "yetToStart",
          description: "",
        });
        setModel("hidden");
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(error.response.data.error);
    }
  };
  return (
    <div className="bg-white p-4 z-50 rounded w-[95%] md:w-[40%]">
      <div className="flex items-center justify-between">
        <h1 className="text-gray-800 font-semibold text-xl">Add Task</h1>
        <button
          onClick={() => setModel("hidden")}
          className="bg-red-600 p-2 rounded-full text-white cursor-pointer"
        >
          <FaTimes />
        </button>
      </div>
      <hr className="mb-4 mt-2 " />
      <form onSubmit={handleSubmit}>
        <div className="">
          <h3 className="font-medium mb-1 text-sm">Task Title</h3>
          <input
            type="text"
            name="title"
            value={task.title}
            onChange={handleChange}
            placeholder="enter title"
            className="w-full block py-2 px-3 border border-gray-500 rounded outline-none"
          />
        </div>
        <div className="my-4 md:flex justify-between items-center md:gap-2">
          <div className="w-full">
            <h3 className="font-medium mb-1 text-sm">Select Priority</h3>
            <select
              type="text"
              name="priority"
              onChange={handleChange}
              className="w-full block py-2 px-3 border border-gray-500 rounded outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="w-full mt-3 md:mt-0">
            <h3 className="font-medium mb-1 text-sm">Select Status</h3>
            <select
              type="text"
              name="status"
              onChange={handleChange}
              className="w-full block py-2 px-3 border border-gray-500 rounded outline-none"
            >
              <option value="yetToStart">Yet To Start</option>
              <option value="inProgress">in Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>
        <div className="">
          <h3 className="font-medium mb-1 text-sm">Description</h3>
          <textarea
            type="text"
            name="description"
            value={task.description}
            onChange={handleChange}
            placeholder="enter description"
            className="w-full block py-2 h-[20vh] px-3 border border-gray-500 rounded outline-none"
          />
        </div>
        <div className="mt-4">
          <button
            type="submit"
            className="w-full block py-2 px-3  bg-teal-700 text-white hover:bg-teal-800 rounded outline-none transition-all duration-300 cursor-pointer"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTask;
