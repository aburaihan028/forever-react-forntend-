import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrenState] = useState("Sign Up");

  const handleSubmit = (e) => {
    e.prevenDefault();
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="prata-regular text-3xl">
          {currentState === "Login" ? "Login" : "Sign Up"}
        </p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>
      {currentState === "Login" ? (
        ""
      ) : (
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full px-3 py-2 border border-gray-800"
        />
      )}

      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="w-full px-3 py-2 border border-gray-800"
      />
      <input
        type="password  "
        name="password"
        placeholder="Password"
        required
        className="w-full px-3 py-2 border border-gray-800"
      />
      <div className="w-full flex justify-between text-sm -mt-2">
        <p className="cursor-pointer">Forgot your password?</p>
        {currentState === "Login" ? (
          <p
            onClick={() => setCurrenState("Sign Up")}
            className="cursor-pointer"
          >
            Create account
          </p>
        ) : (
          <p onClick={() => setCurrenState("Login")} className="cursor-pointer">
            Login here
          </p>
        )}
      </div>
      <button
        type="submit"
        className="bg-black text-white font-light px-8 py-2 mt-4"
      >
        {currentState === "Login" ? "Sign In" : "Sing Up"}
      </button>
    </form>
  );
};

export default Login;
