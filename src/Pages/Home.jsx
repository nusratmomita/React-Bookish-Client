import React, { Suspense, useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'
import { FaRegStar, FaStar } from "react-icons/fa";


function Home() {
  const items = useLoaderData();
  console.log(items);

  const [showLoader,setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    },1000)

    return () => clearTimeout(timer);
  })

  if(showLoader){
    return <p>Items are loading....</p>
  }
  return (
    <div>
      <div className='mt-20 mb-20 grid gap-3.75 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 px-10 md:px-10 lg:px-10 xl:px-0'>
            {
              items.map((product) => (
                <div key={product.id} className='cursor-pointer transition-all duration-300 hover:shadow-lg group'>
                  <div className='object-cover relative'>
                    <img className='rounded-2xl' src={product.image} alt="product_image" />
                  </div>
                  <div className='p-3 shadow-[0_5px_5px_rgba(0,0,0,0.10)] rounded-md'>
                    <div className='flex justify-between items-center mt-2'>
                      <h3 className='my-2 text-xl font-bold text-[#0A400C]'>{product.name}</h3>
                      <h2 className='text-xl font-bold text-[#0A400C]'>{product.price}$</h2>
                    </div>

                    <div className='flex gap-1 items-center text-xl'>
                      <h4 className='text-md md:text-lg lg:text-lg font-medium text-[#0A400C]'>Average Rating:</h4>
                      {
                        [1,2,3,4,5].map((star) => (
                          <span key={star}>
                            {
                              star <= product.rating ? <FaStar className='text-green-900 text-lg md:text-xl lg:text-xl'/> : <FaRegStar className='text-lg md:text-xl lg:text-xl'/>
                            }
                          </span>
                        ))
                      }
                    </div>

                    <h3 className='mt-2 font-bold'> <span className='font-medium text-[#0A400C]'>Max Discount: </span>{product.discount}%</h3>

                    <div className="mt-4 border-t-2 border-dashed border-gray-600"></div>

                    <div className='mt-4 mb-2'>
                      <button
                        className='bg-transparent text-[#0A400C] border border-[#0A400C] w-full py-2 text-md font-medium rounded-3xl cursor-pointer group-hover:bg-[#0A400C] group-hover:text-white transition-all duration-300'>
                          Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
    </div>
  )
}

export default Home