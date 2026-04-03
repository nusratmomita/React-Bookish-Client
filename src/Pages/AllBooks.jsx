import React from 'react'
import { useQuery } from "@tanstack/react-query";

function AllBooks() {
  const {
    data,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["allTodos"],
    queryFn: async () => {
      const res = (await fetch('https://jsonplaceholder.typicode.com/todos')).json();
      return res;
    },
  });

  // console.log(data)

  if (isLoading) return <p className="text-center py-10">Loading...</p>;

  if (isError)
    return (
      <p className="text-center py-10 text-red-500">Something went wrong!</p>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 mb-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Todo List</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.slice(0, 20).map((todo) => (
          <div
            key={todo.id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">ID: {todo.id}</span>
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  todo.completed
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {todo.completed ? "Completed" : "Pending"}
              </span>
            </div>

            <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {todo.title}
            </h2>
            
            {
              todo.completed === false ? <button className="cursor-pointer mt-4 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-xl transition">
              Completed?
            </button> : <button className="cursor-pointer mt-4 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-xl transition">
              Delete?
            </button>
            }
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllBooks