import { useState, useEffect } from "react";
import {X} from "lucide-react"
import { getTmdbTrailerKey } from "../../api/tmdbClient";
import "./VideoModal.css"

export default function Videomodal ({ item , onClose }){
    const [youtubeId, setYoutubeId] = useState(null)
    const [loading, setLoding] = useState(false)

    useEffect(() =>{
        if (!item) return;

        let isMounted = true
        async function resolveTrailer(){
            if(item.trailerYoutubeId){
                setYoutubeId(item.trailerYoutubeId)
                return
            }

            if(item.source === "netflix"){
                setLoding(true)
                try{
                    const key = await getTmdbTrailerKey(item.mediaType, item.rawId)
                if(isMounted) setYoutubeId(key)
                }catch{
                    if(isMounted) setYoutubeId(null)
                }finally{
                    if(isMounted) setLoding(false)
                }
            }else{
                setYoutubeId(null)
            }
        }

        resolveTrailer()
        return () => {
            isMounted = false
        }
    }, [item])
    if(!item)   return null

    return(
        <div className="video-modal" onClick={onClose} aria-modal="true">
            <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
                <div className="video-model-header">
                    <h3>{item.title} - Trailer</h3>
                    <button type="button" className="video-modal-close" onClick={onClose} aria-label="Close Trailer">
                        <X size={23}/>
                    </button>
                </div>

                <div className="video-modal-player">
                    {loading ? (
                        <p className="video-modal-status">Loading trailer....</p>
                    ) : youtubeId ? (
                        <iframe 
                            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`} 
                            title={`${item.title} Trailer`}
                            allow="autoplay; encrypted-media fullscreen"
                            allowFullScreen 
                        />
                    ) :(
                        <p className="video-modal-status">
                            Trailer unavailable for this title.
                        </p>
                    )
                }
                </div>
            </div>
        </div>
    )
}