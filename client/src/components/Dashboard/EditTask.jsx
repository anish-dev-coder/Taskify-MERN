import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth } from "../../contexts/AuthContext";
const EditTask = () => {
  const { setEditModel, setModel, token, setTaskId, taskId } = useAuth();

  const navigate = useNavigate();
  const [task, setTask] = useState({
    title: "",
    priority: "",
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

  useEffect(() => {
    const FetchSingleUserData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/get-task/${taskId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response.data.success) {
          setTask(response.data.oneTask);
        }
      } catch (error) {}
    };
    FetchSingleUserData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:3000/api/edit-task/${taskId}`,
        task,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        window.localStorage.removeItem("taskId");
        setEditModel("hidden");
        setInterval(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (error) {
      toast.error(error.response.data.error);
    }
  };

  return (
    <div className="bg-white p-4 rounded w-[95%] md:w-[40%]">
      <div className="flex items-center justify-between">
        <h1 className="text-gray-800 font-semibold text-xl">Update Task</h1>
        <button
          onClick={(e) => {
            e.preventDefault();
            setTaskId("");
            localStorage.removeItem("taskId");
            setEditModel("hidden");
          }}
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
              value={task.priority}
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
              value={task.status}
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
            Update Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditTask;
