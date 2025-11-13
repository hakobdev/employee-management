import type React from "react";

const Header: React.FC = () => {
  return (
    <div className=" w-full flex flex-col gap-1.5 bg-white p-5 rounded-md shadow-sm">
      <h1 className="text-4xl font-semibold text-gray-700">
        Employee Menagement
      </h1>
      <p className="text-[14px] text-gray-400">
        Manage employee records with Redux Toolkit
      </p>
    </div>
  );
};

export default Header;
