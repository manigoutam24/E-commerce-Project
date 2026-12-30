import React, { useEffect, useState } from "react";
import Nav from "./Nav";
import { Link, useLocation, useParams } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";
import axios from "../utils/axios";

const Home = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();

  const category = decodeURIComponent(search.split("=")[1]);

  // let filteredProduct = products;
  const [filteredProduct, setFilteredProduct] = useState(null);

  const getProductCategories = async () => {
    try {
      const { data } = await axios.get(`/products/category/${category}`);
      // console.log(data);
      // filteredProduct = data;
      setFilteredProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!filteredProduct || category == "undefined")
      setFilteredProduct(products);
    if (category != "undefined") getProductCategories();
  }, [category, products]);

  // console.log(filteredProduct);
  return products ? (
    <>
      <Nav />
      <div className="w-[85%] bg-gray-50 flex flex-wrap overflow-x-hidden overflow-y-auto mt-10">
        {filteredProduct &&
          filteredProduct.map((e, i) => {
            return (
              <Link
                key={e.id}
                to={`/details/${e.id}`}
                className="group w-72 h-[55vh] m-auto bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ml-3 my-3 "
              >
                {/* Image Section */}
                <div className="relative w-full h-40 bg-gray-100 overflow-hidden">
                  <img
                    // src={item.image}
                    src={e.image}
                    alt={e.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Wishlist */}
                  {/* <button className="absolute top-3 right-3 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-red-50 transition"> */}
                  {/* <Heart size={17} className="text-gray-600 hover:text-red-500" /> */}
                  {/* </button> */}
                </div>

                {/* Content Section */}
                <div className="p-4">
                  {/* Category */}
                  <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                    {e.category}
                  </p>

                  {/* Title */}
                  <h2 className="text-lg font-semibold text-gray-800 mt-1 line-clamp-1">
                    {e.title}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                    {e.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mt-3">
                    {/* <Star size={15} className="fill-yellow-400 text-yellow-400" /> */}
                    <span className="text-sm font-semibold text-gray-700">
                      {e.rating.rate}
                    </span>
                    <span className="text-xs text-gray-400">
                      {e.rating.count} +reviews
                    </span>
                  </div>

                  {/* Price & Button */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                    <div>
                      <p className="text-xs text-gray-400">Price</p>
                      <h3 className="text-xl font-bold text-gray-900">
                        ₹ {e.price}
                      </h3>
                    </div>

                    <button className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200">
                      {/* <ShoppingCart size={16} /> */}
                      Add
                    </button>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
