import React, { Suspense } from 'react'
import { useLoaderData } from 'react-router'

function Home() {
  const items = useLoaderData();
  console.log(items);

  return (
    <div>
      {
        items.map(item => (
          <p key={item.id}>{item.name}</p>
        ))
      }
    </div>
  )
}

export default Home