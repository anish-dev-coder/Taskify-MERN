import React from "react";
import { FaPen, FaTrashAlt } from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";

const TaskCard = ({ data }) => {
  const { storeId, token, setEditModel } = useAuth();

  const EditModel = (e, id) => {
    e.preventDefault();
    window.location.reload();
    storeId(id);
  };

  const deleteTask = async (e, id) => {
    e.preventDefault();
    if (confirm("Are You Sure Delete this Task")) {
      try {
        const response = await axios.delete(
          `http://localhost:3000/api/delete-task/${id}`,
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
          }, 1000);
        }
      } catch (error) {
        toast.error(error.response.data.error);
      }
    }
  };
  return (
    <div
      className={`py-4 w-full bg-white shadow px-4 rounded border-t-6  ${
        data.priority == "low"
          ? "border-orange-600"
          : data.priority == "medium"
          ? "border-blue-600"
          : "border-teal-600"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b-3
   border-gray-400  pb-2  `}
      >
        <h3 className="text-gray-700 font-medium capitalize">{data.title}</h3>
        <span
          className={`block  ${
            data.priority == "low"
              ? "bg-orange-200 text-orange-600"
              : data.priority == "medium"
              ? "bg-blue-200 text-blue-600"
              : "bg-teal-200 text-teal-600"
          }   px-4 py-1 rounded-full capitalize`}
        >
          {data.priority}
        </span>
      </div>
      <div className="py-2">
        <p className="text-gray-600 text-justify">{data.description}</p>
      </div>
      <div className="flex items-center justify-between mt-1">
        <h3 className="text-gray-700 font-medium text-[14px] capitalize">
          {new Date(data.createAt).toLocaleDateString()}
        </h3>
        <span className="inline-flex items-center gap-4">
          <button
            className="cursor-pointer text-teal-700 "
            onClick={(e) => EditModel(e, data._id)}
          >
            <FaPen />
          </button>
          <button
            className="cursor-pointer  text-red-700"
            onClick={(e) => deleteTask(e, data._id)}
          >
            <FaTrashAlt />
          </button>
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
