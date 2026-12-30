import React, { useState } from "react";

const Create = () => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const product = {
      image,
      title,
      category,
      price,
      description,
    };
    console.log(product);

    setTitle("");
    setImage("");
    setCategory("");
    setPrice("");
    setDescription("");
  };
  return (
    <form
      onSubmit={handleSubmit}
      action=""
      className="p-[5%] w-screen h-screen flex flex-col items-center"
    >
      <h1 className="text-3xl mb-5 w-1/2 font-semibold">Add new Product</h1>

      <div className="w-1/2 flex flex-col mb-5">
        <label className="font-semibold text-sm  mb-2" htmlFor="">
          Image <span className="text-red-500">*</span>
        </label>
        <input
          className="outline-none border-none px-5  py-1 rounded-md bg-zinc-100 hover:ring-1 hover:ring-zinc-400"
          type="url"
          placeholder="Enter your product Image url.."
          onChange={(e) => setImage(e.target.value)}
          value={image}
        />
      </div>

      <div className="w-1/2 flex flex-col mb-5">
        <label className="font-semibold text-sm mb-2" htmlFor="">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          className="outline-none border-none px-5  py-1 rounded-md bg-zinc-100 hover:ring-1 hover:ring-zinc-400"
          type="text"
          placeholder="Enter your product Title.."
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
      </div>

      <div className="w-1/2 flex justify-between mb-5">
        <div className="flex flex-col w-[48%]">
          <label className="font-semibold text-sm mb-2" htmlFor="">
            Category <span className="text-red-500">*</span>
          </label>
          <input
            className="outline-none border-none px-5  py-1 rounded-md bg-zinc-100 hover:ring-1 hover:ring-zinc-400"
            type="text"
            placeholder="Enter your category..."
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          />
        </div>
        <div className="flex flex-col w-[48%]">
          <label className="font-semibold text-sm mb-2" htmlFor="">
            Price <span className="text-red-500">*</span>
          </label>
          <input
            className="outline-none border-none px-5  py-1 rounded-md bg-zinc-100 hover:ring-1 hover:ring-zinc-400"
            type="number"
            placeholder="Enter your price..."
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
        </div>
      </div>

      <div className="w-1/2 flex flex-col mb-5">
        <label className="font-semibold text-sm mb-2" htmlFor="">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          rows={10}
          className="outline-none border-none px-5  py-1 rounded-md bg-zinc-100 hover:ring-1 hover:ring-zinc-400"
          placeholder="Enter your product Description.."
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        ></textarea>
      </div>
      <div className="w-1/2">
        <button className="bg-zinc-100 px-5 py-1 rounded-md text-sm font-semibold cursor-pointer">
          Submit
        </button>
      </div>
    </form>
  );
};

export default Create;
