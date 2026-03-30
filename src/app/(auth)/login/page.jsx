"use client";
import { logout, setToken, setUser } from "@/store/authSlice";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

const Page = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const dispatch = useDispatch();
  useEffect(() => {
    if (usernameRef.current?.value || passwordRef.current?.value) {
      setFormData({
        username: usernameRef.current.value,
        password: passwordRef.current.value,
      });
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    dispatch(setUser(formData));
    dispatch(setToken("token"));
    console.log("formData", formData);
  };
  const handleLogout = () => {
    dispatch(logout());
  };
  const handleRemoveName = () => {
    dispatch(setUser(null));
  };

  return (
    <div className="w-1/4 mx-auto">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label htmlFor="username">Username</label>
        <input
          ref={usernameRef}
          type="text"
          placeholder="Username"
          className="border p-2 rounded"
          name="username"
          value={formData.username}
          onInput={handleChange}
        />

        <label htmlFor="password">Password</label>
        <input
          ref={passwordRef}
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          name="password"
          value={formData.password}
          onInput={handleChange}
        />

        <button
          type="submit"
          className="bg-orange-500 text-white p-2 mt-2 rounded"
        >
          Submit
        </button>
      </form>
      <button
        onClick={handleLogout}
        className="bg-orange-500 text-white p-2 mt-2 rounded"
      >
        Logout
      </button>
      <button
        className="bg-orange-500 text-white p-2 mt-2 rounded"
        onClick={handleRemoveName}
      >
        Remove name
      </button>
    </div>
  );
};

export default Page;
