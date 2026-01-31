import React from 'react'
import Tabs from '../components/Tabs'
import SearchBar from '../components/SearchBar'
import ResultGrid from '../components/ResultGrid'
import { useSelector } from 'react-redux'

const HomePage = () => {
 const {query} = useSelector((store)=> store.search)
  return (
    <div>
        <SearchBar/>
        {query && <Tabs/>}
        {query && <ResultGrid/>}
    </div>
  )
}

export default HomePage