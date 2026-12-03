import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import MediaCard from "../MediaCard/Mediacard"
import "../../index.css"
import "./MediaRow.css"

export default function MediaRow({ title, items = [], loading = false, onPlay }) {
  const rowRef = useRef(null)

  // CHANGE 1: Guarantee safeItems is always an array so .map() never crashes if an API returns undefined or an object
  const safeItems = Array.isArray(items) ? items : []

  // CHANGE 2: Check safeItems.length instead of items.length
  if (!loading && safeItems.length === 0) return null

  // CHANGE 3: Added scroll handler so the left/right Chevron buttons actually scroll rowRef horizontally
  const handleScroll = (direction) => {
    if (!rowRef.current) return
    const scrollAmount = rowRef.current.clientWidth * 0.75
    rowRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  return (
    <section className="media-row">
      <div className="medai-row-header">
        <h2 className="media-row-title">{title}</h2>
        <div className="media-row-control">
          {/* CHANGE 4: Wired onClick={() => handleScroll("left")} and fixed attribute spacing */}
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => handleScroll("left")}
          >
            <ChevronLeft size={20} />
          </button>

          {/* CHANGE 5: Wired onClick={() => handleScroll("right")} */}
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => handleScroll("right")}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="media-row-list" ref={rowRef}>
        {loading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="media-row-skeleten" />
            ))
          : /* CHANGE 6: Map over safeItems instead of items to prevent "items.map is not a function" */
            safeItems.map((item) => (
              <MediaCard key={item.id} item={item} onPlay={onPlay} />
            ))}
      </div>
    </section>
  )
}