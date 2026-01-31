import { useDispatch, useSelector } from "react-redux"
import { fetchPhotos, fetchVideos } from '../api/mediaApi'
import { useEffect } from "react";
import { setError, setLoading, setResults } from "../redux/slices/SearchSlice";
import ResultCard from "./ResultCard";

const ResultGrid = () => {

    const { query, activeTab, results, loading, error } = useSelector((store) => store.search);

    const dispatch = useDispatch();

    useEffect(() => {
        if(!query) return;  
        const getData = async () => {
           try {
            dispatch(setLoading());
             let data = [];
            if (activeTab == 'photos') {
                let response = await fetchPhotos(query);
                console.log(response);
                
                data = response?.results.map((item)=>({
                    id: item.id,
                    type: 'photo',
                    title: item.alt_description,
                    thumbnail: item.urls.small,
                    image: item.urls.full
                }));
            }
            if (activeTab == 'videos') {
                let response = await fetchVideos(query);
                data = response?.videos.map((item)=>({
                    id: item.id,
                    type: 'video',
                    title: item?.user.name,
                    thumbnail: item?.image,
                    src: item?.video_files[0]?.link
                }));
            }

            dispatch(setResults(data));
           } catch (error) {
            dispatch(setError(error.message));
           }
        }
        getData();
    }, [query, activeTab, dispatch])

    if(error) return <h1>No results found</h1>
    if(loading) return <h1>Loading...</h1>
    return (
        <div className="w-full grid grid-cols-4 gap-5 mt-5 p-10 h-full"> 
            {results && results.map((item)=>(
               <ResultCard key={item.id} item={item} />
            ))}
        </div>
    )
}

export default ResultGrid;