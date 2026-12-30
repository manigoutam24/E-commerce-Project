import React, { useContext } from "react";
import { ProductContext } from "../utils/Context";
import { Link } from "react-router-dom";

const Nav = () => {
  const [products] = useContext(ProductContext);
  // console.log(products);

  let distinct =
    products && products.reduce((acc, cv) => [...acc, cv.category], []);

  distinct = [...new Set(distinct)];

  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()},${(Math.random() * 255).toFixed()},${(Math.random() * 255).toFixed()},0.4)`;
  };

  // console.log(color());

  return (
    <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center pt-5">
      <Link
        className="py-3 px-5 border rounded border-blue-200 text-blue-400"
        to={"/create"}
      >
        Add new Product
      </Link>

      <hr className="w-[80%] my-3" />

      <h1 className="text-2xl w-[80%] mb-3">Categories</h1>
      <div className="w-[80%]">
        {distinct.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${c}`}
            className="flex gap-2 mr-2 items-center mb-3"
          >
            <span
              style={{ backgroundColor: color() }}
              className="w-3.5 h-3.5 rounded-full"
            ></span>
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
