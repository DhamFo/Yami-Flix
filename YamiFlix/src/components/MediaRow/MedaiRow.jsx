import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import MediaCard from "../MediaCard/Mediacard"
import "../../index.css"
import "./MediaRow.css"

export default function MediaRow({title, items = [], loading = false, onPlay}){

    const rowRef = useRef(null)

    if(!loading && items.length === 0)   return null

    return(
        <section className="media-row">
            <div className="medai-row-header">
                <h2 className="media-row-title">{title}</h2>
                <div className="media-row-control">
                    <button type ="button"aria-label={`Scroll ${title} left`}>
                        <ChevronLeft size={20}/>
                    </button>
                    <button type="button" aria-label={`Scroll ${title} right`}>
                        <ChevronRight size={20}/>
                    </button>
                </div>
            </div>

            <div className="media-row-list" ref={rowRef}>
                {loading ? Array.from({length: 8}).map((_, idx) => (
                    <div key= {idx} className="media-row-skeleten" />
                )) : items.map((item) => (
                    <MediaCard key={item.id} item={item} onPlay={onPlay}/>
                ))}
            </div>
        </section>
    )
}