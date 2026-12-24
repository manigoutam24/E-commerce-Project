import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "../utils/axios";
import Loading from "./Loading";

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  //   console.log(id);
  const getSingleProduct = async () => {
    try {
      const { data } = await axios.get(`/products/${id}`);
      //   console.log(data);
      setProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

  return product ? (
    <div className="min-h-screen m-auto bg-zinc-50 px-5 py-12">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-block mb-8 text-zinc-600 hover:text-blue-600 transition"
      >
        ← Back to Products
      </Link>

      {/* Product Details Container */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="bg-zinc-100 p-8 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-87.5 md:h-112.5 object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Product Information */}
          <div className="p-8 md:p-12">
            {/* Category */}
            <span className="inline-block px-4 py-2 bg-blue-50 text-blue-600 text-sm font-semibold rounded-full">
              {product.category}
            </span>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-zinc-800 mt-5">
              {product.title}
            </h1>

            {/* Price */}
            <div className="mt-7">
              <p className="text-sm text-zinc-400">Price</p>

              <h2 className="text-3xl font-bold text-blue-600 mt-1">
                ₹{product.price.toLocaleString("en-IN")}
              </h2>
            </div>

            {/* Stock */}
            <div className="mt-6">
              <span
                className={`px-3 py-2 rounded-md text-sm font-semibold ${
                  product.stock
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {product.stock ? "● In Stock" : "● Out of Stock"}
              </span>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-xs font-semibold text-zinc-800 mb-3">
                {product.description}
              </h2>

              {/* <p className="text-zinc-500 leading-7">{product.description}</p> */}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/edit-product"
                className="px-7 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Edit Product
              </Link>

              <button className="px-7 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition duration-300">
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default ProductDetails;
