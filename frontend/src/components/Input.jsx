import React from "react";

// Floating label input/select component with themed dropdown
export const Input = ({ id, icon, label, type = "text", children, ...props }) => {
  if (type === "select") {
    return (
      <div className="relative">
        <select
          id={id}
          {...props}
          className="peer block w-full appearance-none rounded-lg border border-teal-800 bg-[#0A192F] px-4 pb-2.5 pt-5 text-sm text-gray-200 focus:border-cyan-400 focus:outline-none focus:ring-0"
        >
          {children}
        </select>

        {/* Floating Label */}
        <label
          htmlFor={id}
          className="absolute left-4 top-4 z-10 origin-[0] -translate-y-4 scale-75 transform text-sm text-gray-400 duration-300 
          peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
          peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:text-cyan-400"
        >
          {label}
        </label>

        {/* Right Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-500 peer-focus:text-cyan-400">
          {icon}
        </div>

        {/* Custom dropdown arrow */}
        <div className="absolute inset-y-0 right-10 flex items-center pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-400 peer-focus:text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </div>
      </div>
    );
  }

  // Default input
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        {...props}
        className="peer block w-full appearance-none rounded-lg border border-teal-800 bg-transparent px-4 pb-2.5 pt-5 text-sm text-gray-200 focus:border-cyan-400 focus:outline-none focus:ring-0"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className="absolute left-4 top-4 z-10 origin-[0] -translate-y-4 scale-75 transform text-sm text-gray-400 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:text-cyan-400"
      >
        {label}
      </label>
      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-gray-500 peer-focus:text-cyan-400">
        {icon}
      </div>
    </div>
  );
};
