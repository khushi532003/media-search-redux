import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import { ToastContainer } from 'react-toastify';

const App = () => {

  return (
    <div className="bg-gray-950 text-white w-full min-h-screen">
      <div className="w-full bg-blue-900 text-white py-4 px-10 flex justify-between items-center  ">
        <h2 className="fonta-medium text-xl"><a href="/">Media Search</a></h2>
        <div className="collection-btn bg-blue-950 px-4 py-2 rounded-lg border-t-2 border-blue-800 active:scale-95"><a href="/collection">View Collection</a></div>
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
      </Routes>
      <ToastContainer/>
    </div>
  )
}

export default App; 