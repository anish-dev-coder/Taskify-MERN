import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();

  const [register, setRegister] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegister({
      ...register,
      [name]: value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/register",
        register
      );
      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response.data.error);
    }
  };
  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gray-100">
      <div className="p-4 w-[60vw] md:w-[50vw] lg:w-[30vw]  shadow bg-white rounded">
        <h1 className="text-3xl font-bold text-center mb-1 text-teal-800">
          Taskify
        </h1>
        <h3 className="text-center font-semibold text-gray-800">
          Register with Taskify
        </h3>
        <div className="mt-4">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              onChange={handleChange}
              placeholder="Enter Fullname"
              required
              className="w-full text-gray-800 block py-2 px-3 outline-none border-0 bg-gray-100  rounded mb-3"
            />
            <input
              type="text"
              name="email"
              onChange={handleChange}
              placeholder="Enter Email"
              required
              className="w-full text-gray-800 block py-2 px-3 outline-none border-0 bg-gray-100  rounded mb-3"
            />
            <input
              type="text"
              name="password"
              onChange={handleChange}
              placeholder="Enter Password"
              required
              className="w-full text-gray-800 block py-2 px-3 outline-none border-0 bg-gray-100  rounded mb-2"
            />
            <button
              type="submit"
              className="w-full bg-teal-700 py-2 rounded text-white font-semibold my-2 cursor-pointer hover:bg-teal-800 transition-all duration-300"
            >
              Register
            </button>
            <p className=" mt-2 text-xm font-medium text-gray-800">
              Already have an account ?
              <Link
                className="text-teal-700 underline hover:text-teal-800  transition-all duration-300 ml-1"
                to="/login"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
