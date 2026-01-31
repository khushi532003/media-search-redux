import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/slices/SearchSlice'

const SearchBar = () => {

    const [text, setText] = useState('')
    const dispatch = useDispatch();

    const submitHandler = (e)=>{
        e.preventDefault();
        dispatch(setQuery(text));

        setText('');
        
    }
  return (
   <div className='p-10 bg-gray-900'>
    <form onSubmit={(e)=>{
        submitHandler(e);
    }} className='flex gap-5'>
        <input value={text} onChange={(e)=>{
            setText(e.target.value);
            
        }} required type="text" placeholder='Search Anything...' className='w-full border-2 px-4 py-2 outline-none rounded' />
        <button className='active:scale-95 border-2 px-4 py-2 outline-none rounded cursor-pointer'>Search</button>
    </form>
   </div>
  )
}

export default SearchBar