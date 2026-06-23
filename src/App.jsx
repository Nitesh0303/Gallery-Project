import React, { useEffect } from 'react'
import { useState } from 'react';

const App = () => {

  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);

  const  fData = async ()=>{
     const response = await fetch (`https://picsum.photos/v2/list?page=${index}&limit=10`);

      const data = await response.json();

    setData(data);
  }

  useEffect(function(){
    fData();
  }, [index])
 
  let printUserData =<h2 className='flex '>Loading...</h2>
   
  if(data.length > 0){
    printUserData = data.map((user, index) => {
      return (
        <a href={user.download_url} target="_blank" rel="noopener noreferrer">
          <div key={index} className='bg-gray-100 p-4 rounded-lg'>
          
          <img alt={user.author} src={user.download_url}  className='h-[200px] w-[200px] rounded-lg'/>
          <h1 className='text-lg font-bold mt-2'>{user.author}</h1>
        </div>
        </a>
      )
    })
  }
  return (
    <div className='justify-center align-center my-10'>
      <h1 className='flex justify-center align-center text-3xl font-extrabold py-8'>GALLERY</h1>
       <div className='flex justify-center align-center flex-wrap gap-4'>
        
        {printUserData}
       </div>

       <div className='flex justify-center mt-10'>
        <button onClick={() => setIndex(index + 1)} className='bg-blue-500 text-white px-4 py-2 rounded-lg active:scale-95 cursor-pointer'>Load More</button> 
        <p className='font-bold flex ml-3  items-center justify-center bg-blue-100 px-4 py-1 rounded-lg border border-blue-300'>Page: {index}</p>
        <button onClick={() => setIndex(Math.max(1, index - 1))} className='bg-blue-500 text-white px-4 py-2 rounded-lg ml-4 active:scale-95 cursor-pointer'>Load Less</button>
        
       </div>
    </div>  
  )
}
 
export default App 