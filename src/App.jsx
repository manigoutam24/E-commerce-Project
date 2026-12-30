import React from "react";
import Home from "./components/Home";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";
import Create from "./components/Create";

const App = () => {
  const { search, pathname } = useLocation();
  console.log(search, pathname);
  return (
    <div className="h-screen w-screen flex overflow-x-hidden">
      {(pathname != "/" || search.length > 0) && (
        <Link
          to={"/"}
          className="text-white text-sm px-5 py-1 bg-sky-300 rounded-md shadow absolute left-[18%] top-[1.5%]"
        >
          Home
        </Link>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/details/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default App;
