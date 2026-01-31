
import { useDispatch, useSelector } from 'react-redux'
import { addCollection, addedToast, removeCollection, removedToast } from '../redux/slices/CollectionSlice';
const ResultCard = ({ item }) => {
    const collectionItems = useSelector(state => state.collection.items);

    const isInCollection = collectionItems.some(
        collectionItem => collectionItem.id === item.id
    );
    const dispatch = useDispatch();
    const addToCollection = (item) => {
        dispatch(addCollection(item));
        dispatch(addedToast());
    }
    const removeFromCollection = (item) => {
        dispatch(removeCollection(item));
        dispatch(removedToast());
    }
    return (
        <div key={item.id} className="flex flex-col gap-2">
            <div className="w-full h-60 bg-gray-800 rounded overflow-hidden flex items-center justify-center">
                <a href={item?.url} target="_blank" rel="noopener noreferrer">
                    {item.type === 'photo' ? (
                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                    ) : (
                        <video autoPlay loop muted src={item.src} className="w-full h-full object-cover" />
                    )}
                </a>
            </div>
            <div className="flex justify-between items-center">
                <h2 className="text-white ">{item.title.slice(0, 50)}...</h2>

                {!isInCollection ? (
                    <button
                        onClick={() => {
                            addToCollection(item)
                        }}
                        className="bg-blue-700 px-4 py-2 text-white cursor-pointer active:scale-95 rounded"
                    >
                        Save
                    </button>
                ) : (
                    <button
                        onClick={() => {
                            removeFromCollection(item)
                        }}
                        className="bg-red-700 px-4 py-2 text-white cursor-pointer active:scale-95 rounded"
                    >
                        Remove
                    </button>
                )}

            </div>
        </div>
    )
}

export default ResultCard