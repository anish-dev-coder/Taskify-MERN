import React, { useEffect } from "react";
import Header from "../components/Dashboard/Header";
import { useAuth } from "../contexts/AuthContext";
import AddTask from "../components/Dashboard/AddTask";
import Title from "../components/Dashboard/Title";
import YetToStart from "../components/Dashboard/YetToStart";
import InProgress from "../components/Dashboard/InProgress";
import Completed from "../components/Dashboard/Completed";
import EditTask from "../components/Dashboard/EditTask";
import { FaPlus } from "react-icons/fa";

const Dashboard = () => {
  const { setModel, model, editModel, tasks } = useAuth();

  return (
    <>
      <div className="w-full bg-gray-100 h-screen relative ">
        <div className="bg-white">
          <Header />
        </div>
        {/* <div className="pt-19 px-3 md:px-12 md:flex justify-between items-center">
          <div className="w-full">
            <div className="bg-gray-100 py-2 rounded w-full md:w-[30%] border border-gray-300">
              <input
                type="search"
                placeholder="search here..."
                className="outline-none bg-transparent w-full px-2"
              />
            </div>
          </div>
          <div className="mt-2 md:mt-0 md:flex justify-between items-center border border-gray-300 rounded py-1 px-2 space-x-3 ">
            <button className="border border-gray-300 px-4 py-1.25 rounded cursor-pointer text-nowrap">
              All 2
            </button>
            <button className="border border-orange-300 px-4 py-1.25  text-orange-500 rounded cursor-pointer text-nowrap">
              Low 4
            </button>
            <button className="border border-blue-300 px-4 py-1.25  text-blue-500 rounded cursor-pointer text-nowrap">
              Medium 10
            </button>
            <button className="border border-teal-300 px-4 py-1.25  text-teal-500 rounded cursor-pointer text-nowrap">
              High 15
            </button>
          </div>
        </div> */}
        <div className="px-3 md:px-12 py-4  md:flex  gap-12 h-screen pt-19">
          <div className="md:w-1/3">
            <div className="border-b-3  border-gray-400  pb-2 ">
              <Title title="Yet To Start" />
            </div>
            <div className="py-2">
              {tasks && <YetToStart task={tasks[0]?.yetToStart} />}
            </div>
          </div>
          <div className="md:w-1/3">
            <div className="border-b-3  border-gray-400  pb-2">
              <Title title="In Progress" />
            </div>
            <div className="py-2">
              {tasks && <InProgress task={tasks[1]?.inProgress} />}
            </div>
          </div>
          <div className="md:w-1/3">
            <div className="border-b-3 border-gray-400  pb-2">
              <Title title="Complated" />
            </div>
            <div className="py-2">
              {tasks && <Completed task={tasks[2]?.completed} />}
            </div>
          </div>
        </div>
        {/* add task  */}
        <div
          className={`w-full h-screen ${model} fixed top-0 left-0  z-50 opacity-85 bg-gray-500`}
        >
          <div
            className={`w-full h-screen fixed top-0 left-0 bg-gray-500 flex justify-center items-center`}
          >
            <AddTask />
          </div>
        </div>
        {/* edit task  */}
        <div
          className={`w-full h-screen ${editModel} fixed top-0 left-0 z-50  opacity-85 bg-gray-500`}
        >
          <div
            className={`w-full h-screen fixed top-0 left-0 bg-gray-500 flex justify-center items-center`}
          >
            <EditTask />
          </div>
        </div>

        <button
          onClick={() => setModel("block")}
          className="w-12.5 h-12.5 rounded-full cursor-pointer bg-teal-700  hover:bg-teal-800
        transition-all duration-300
        fixed bottom-3 right-3 flex justify-center items-center"
        >
          <FaPlus className="text-white text-2xl" />
        </button>
      </div>
    </>
  );
};

export default Dashboard;
