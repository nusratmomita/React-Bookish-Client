import React, { useContext } from "react";
import { AuthContext } from "../Authentication/AuthContext";
import { toast } from "react-toastify";

const AddTodos = () => {
  const { user } = useContext(AuthContext);

  const handleAddTodo = (e) => {
    e.preventDefault();

    const form = e.target;

    if (
      !form.todo_name.value ||
      !form.todo_author.value ||
      !form.todo_price.value ||
      !form.todo_pages.value ||
      !form.todo_image.value
    ) {
      toast.error("You must fill in all the fields to add a new todo.");
      return;
    }

    const addTodoData = {
      todo_name: form.todo_name.value,
      todo_author: form.todo_author.value,
      todo_price: form.todo_price.value,
      todo_pages: form.todo_pages.value,
      todo_image_image: form.todo_image_image.value,

      email: user?.email,
      status: "Available",
      date: new Date().toISOString(),
    };

    console.log(addTodoData)
    form.reset();
  };

  return (
    <div className="roboto-condensed-font my-20 shadow-2xl pb-24 pl-24 pr-24 max-w-4xl mx-auto">
      <div className="bg-[#ffffff] rounded-3xl pt-12 text-center space-y-5">
        <h1 className="text-4xl text-[#1B1A1A]">Add a todo</h1>

        <form onSubmit={handleAddTodo}>
            <div className="mt-15 grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* todo model */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    todo Name
                </label>
                <input
                    type="text"
                    name="todo_name"
                    className="input w-full text-xl"
                    placeholder="Enter todo Name"
                />
                </fieldset>
                {/* todo model */}
                <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
                <label className="label text-xl text-[#1B1A1A] font-bold">
                    Todo Deadline
                </label>
                <input
                    type="date"
                    name="todo_name"
                    className="input w-full text-xl"
                    placeholder="Enter todo Name"
                />
                </fieldset>
            </div>
            {/* Image */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4 mt-5">
              <label className="label text-xl text-[#1B1A1A] font-bold">
                Todo Image
              </label>
              <input
                type="url"
                name="todo_image"
                className="input w-full text-xl"
                placeholder="Enter todo Image"
              />
            </fieldset>
          <button
            type="submit"
            className="mt-10 p-2 flex gap-2 bg-[#2D336B] text-white rounded-xl justify-center items-center cursor-pointer hover:bg-transparent hover:text-[#2D336B] text-md border border-transparent hover:border-[#2D336B] w-full"
          >
            Add todo
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTodos;
