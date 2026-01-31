import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTab } from '../redux/slices/SearchSlice';

const Tabs = () => {
    const tabs = ['photos', 'videos'];

    const dispatch = useDispatch();
    const activeTab = useSelector((state)=>state.search.activeTab);

  return (
    <div className="flex gap-5 items-center my-5 w-full justify-center">
        {tabs.map((tab, i)=>(
            <button
            onClick={()=>{
                dispatch(setActiveTab(tab))
            }}
            key={i} className={`${activeTab===tab ? 'bg-amber-700' : 'bg-gray-700'} px-5 uppercase cursor-pointer active:scale-95 py-2 outline-none `}>{tab}</button>
        ))}
    </div>
  )
}

export default Tabs