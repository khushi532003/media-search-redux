import React from 'react'
import { useSelector } from 'react-redux'
import ResultCard from '../components/ResultCard';

const CollectionPage = () => {
  const collections = useSelector((state)=>state.collection.items);
  console.log(collections, 'collections');
  
  return (
    <div className="w-full grid grid-cols-4 gap-5 mt-5 p-10 h-full"> 
            {collections && collections.map((item)=>(
               <ResultCard key={item.id} item={item} />
            ))}
        </div>
  )
}

export default CollectionPage