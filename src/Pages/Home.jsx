import React, { Suspense } from 'react'
import { useLoaderData, useNavigation } from 'react-router'

function Home() {
  const itemData = useLoaderData();
  console.log(itemData)

  const navigation = useNavigation();
  if(navigation.state=== "loading"){
    return <p>Loading...</p>
  }
  return (
    <div>
      {itemData.map(item => (
        <p key={item.id}>{item.name}</p>
      ))}
    </div>
  )
}

export default Home