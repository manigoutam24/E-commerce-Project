import React from "react";

const Nav = () => {
  return (
    <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center pt-5">
      <a
        className="py-3 px-5 border rounded border-blue-200 text-blue-400"
        href="/create"
      >
        Add new Product
      </a>

      <hr className="w-[80%] my-3" />

      <h1 className="text-2xl w-[80%] mb-3">Categories</h1>
      <ul className="w-[80%]">
        <li className="flex gap-2 mr-2 items-center mb-3">
          <span className="bg-blue-200 w-3.5 h-3.5 rounded-full"></span>
          cat 1
        </li>
        <li className="flex gap-2 mr-2 items-center mb-3">
          <span className="bg-sky-200 w-3.5 h-3.5 rounded-full"></span>
          cat 2
        </li>
        <li className="flex gap-2 mr-2 items-center mb-3">
          <span className="bg-green-200 w-3.5 h-3.5 rounded-full"></span>
          cat 3
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
