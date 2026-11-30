import { createContext, useContext, useEffect, useState } from "react";

const WatchListContext = createContext(null);

export default function WatchListProvider({ children }){

    const [platformMode, setPlatformMode] = useState("all");

    const [myList, setMyList] = useState(() => {
        try{
            const saved = localStorage.getItem("yamiflix_mylist");
            return saved ? JSON.parse(saved) : [];
        }catch{
            return [];
        }
    })

    const [continueWatching, setContinueWatching] = useState(() =>{
        try{
            const history = localStorage.getItem("yamiflix_history")
            return history ? JSON.parse(history) : []
        }catch{
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem("yamiflix_mylist", JSON.stringify(myList))
    }, [myList])

    useEffect(() => {
        localStorage.setItem("yamiflix_history", JSON.stringify(continueWatching))
    }, [continueWatching])

    function toggleMyList(item){
        setMyList((prev) => 
            prev.some((x) => x.id === item.id) ? prev.filter(x => x.id !== item.id) : [item, ...prev]
        )
    }

    function isInMyList(id){
        return myList.some(item => item.id === id);
    }
    
    function addToHistory(item){
        setContinueWatching(prev => [item, ...prev.filter(x => x.id !== item.id)].slice(0, 12))
    }

    return(
        <WatchListContext.Provider
            value={{
                platformMode,
                setPlatformMode,
                myList,
                continueWatching,
                toggleMyList,
                isInMyList,
                addToHistory,
            }}
        >
            {children}
        </WatchListContext.Provider>
    )
}
export function useWatchList(){
    const context = useContext(WatchListContext)
    if(!context){
        throw new Error("useWatchlist must be used inside a <WatchlistProvider>")
    }
    return context
}