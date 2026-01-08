import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

export const MyContext = createContext();

export const AuthContext = ({ children }) => {
  const [model, setModel] = useState("hidden");
  const [editModel, setEditModel] = useState("hidden");
  const [token, setToken] = useState(localStorage.getItem("jwtToken"));
  const [taskId, setTaskId] = useState(localStorage.getItem("taskId"));
  const [tasks, setTasks] = useState();
  const [userData, setUserData] = useState();
  useEffect(() => {
    const FetchUserData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/get-user", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (response.data.success) {
          setTasks(response.data.tasks);
          setUserData(response.data.user);
        }
      } catch (error) {
        console.log(error);
      }
    };
    FetchUserData();
    if (taskId) {
      setEditModel("block");
    }
  }, [model]);
  let isLoggedIn = !!token;
  const storeToken = (token) => {
    return localStorage.setItem("jwtToken", token);
  };

  const storeId = (id) => {
    return localStorage.setItem("taskId", id);
  };

  const logout = () => {
    setToken("");
    window.location.reload();
    return localStorage.removeItem("jwtToken");
  };
  return (
    <MyContext.Provider
      value={{
        Navigate,
        model,
        setModel,
        storeToken,
        token,
        isLoggedIn,
        logout,
        tasks,
        editModel,
        setEditModel,
        storeId,
        setTaskId,
        taskId,
        userData,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export const useAuth = () => useContext(MyContext);
