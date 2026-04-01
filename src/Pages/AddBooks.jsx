import React, { useContext } from "react";
import { AuthContext } from "../Authentication/AuthContext";
import { toast } from "react-toastify";

const AddBooks = () => {
  const { user } = useContext(AuthContext);

  const handleAddBook = (e) => {
    e.preventDefault();

    const form = e.target;

    if (
      !form.book_name.value ||
      !form.book_author.value ||
      !form.book_price.value ||
      !form.book_pages.value ||
      !form.book_image.value
    ) {
      toast.error("You must fill in all the fields to add a new book.");
      return;
    }

    const addBookData = {
      book_name: form.book_name.value,
      book_author: form.book_author.value,
      book_price: form.book_price.value,
      book_pages: form.book_pages.value,
      book_image_image: form.book_image_image.value,

      email: user?.email,
      status: "Available",
      date: new Date().toISOString(),
    };


    form.reset();
  };

  return (
    <div className="roboto-condensed-font my-20 shadow-2xl pb-24 pl-24 pr-24 max-w-4xl mx-auto">
      <div className="bg-[#ffffff] rounded-3xl pt-12 text-center space-y-5">
        <h1 className="text-4xl text-[#1B1A1A]">Add a Book</h1>

        <form onSubmit={handleAddBook}>
            <div className="mt-15 grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* book model */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    Book Name
                </label>
                <input
                    type="text"
                    name="book_name"
                    className="input w-full text-xl"
                    placeholder="Enter Book Name"
                />
                </fieldset>
                {/* Author Name */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    Author Name 
                </label>
                <input
                    type="text"
                    name="book_author"
                    className="input w-full text-xl"
                    placeholder="Enter Author Name"
                />
                </fieldset>
                {/* book price */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    Price
                </label>
                <input
                    type="number"
                    name="book_price"
                    className="input w-full text-xl"
                    placeholder="Enter Price"
                />
                </fieldset>
                {/* Total Pages */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    Total Pages
                </label>
                <input
                    type="tel"
                    name="book_pages"
                    className="input w-full text-xl"
                    placeholder="Enter Total Pages"
                />
                </fieldset>
            </div>
            {/* Image */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4 mt-5">
              <label className="label text-xl text-[#1B1A1A] font-bold">
                Book Image
              </label>
              <input
                type="url"
                name="book_image"
                className="input w-full text-xl"
                placeholder="Enter Book Image"
              />
            </fieldset>
          <button
            type="submit"
            className="mt-10 p-2 flex gap-2 bg-[#2D336B] text-white rounded-xl justify-center items-center cursor-pointer hover:bg-transparent hover:text-[#2D336B] text-md border border-transparent hover:border-[#2D336B] w-full"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBooks;
