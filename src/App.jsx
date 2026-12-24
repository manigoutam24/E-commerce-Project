import React from "react";
import Home from "./components/Home";
import { Route, Routes } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";

const App = () => {
  return (
    <div className="h-screen w-screen flex overflow-x-hidden">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default App;
