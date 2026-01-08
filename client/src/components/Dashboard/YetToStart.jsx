import React from "react";
import TaskCard from "./TaskCard";

const YetToStart = ({ task }) => {
  return (
    <div className="mt-2 flex flex-col gap-5">
      {task && task.map((item, i) => <TaskCard data={item} key={i} />)}
    </div>
  );
};

export default YetToStart;
