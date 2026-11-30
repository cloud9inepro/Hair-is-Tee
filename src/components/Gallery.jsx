import { useEffect, useState } from "react";
import { fetchGallery } from "../lib/sanity";
import Lightbox from "./Lightbox";
// import { gallery } from "../data/gallery";

const PAGE_SIZE = 9;
// const categories = ["All", ...new Set(gallery.map((g) => g.category))];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);

  const [items, setItems] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchGallery()
    .then((data) =>
      setItems(
        data
          .filter((d) => (d.mediaType === "video" ? d.video : d.image))
          .map((d) => ({
            id: d._id,
            type: d.mediaType === "video" ? "video" : "image",
            src:
              d.mediaType === "video"
                ? d.video
                : `${d.image}?w=1200&auto=format`,
            alt: d.caption || `${d.category} by Hair Is Tee`,
            category: d.category,
          }))
      )
    )
    .catch((e) => console.error("Sanity fetch failed:", e))
    .finally(() => setLoading(false));
}, []);

const categories = ["All", ...new Set(items.map((g) => g.category))];

  const filtered =
  active === "All" ? items : items.filter((g) => g.category === active);

  const shown = filtered.slice(0, visible);

  const pick = (cat) => {
    setActive(cat);
    setVisible(PAGE_SIZE);
  };

  return (
    <section id="gallery" className="scroll-mt-16 bg-blush-100 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="font-script text-3xl text-rose-gold">Our work</p>
          <h2 className="mt-1 text-4xl font-semibold text-rose-gold-dark md:text-5xl">
            Gallery
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-rose-gold-light" />
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => pick(cat)}
              className={`rounded-full border px-5 py-2 text-lg transition ${
                active === cat
                  ? "border-rose-gold bg-rose-gold text-white"
                  : "border-rose-gold-light text-rose-gold-dark hover:bg-blush-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        {!loading && items.length === 0 && (
  <p className="mt-10 text-center text-xl text-ink/60">
    New photos coming soon.
  </p>
)}

        {/* Masonry grid */}
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {shown.map((item, i) => (
         <figure
  key={item.id}
  className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-rose-gold-light/50 bg-white"
>
  <button
    onClick={() => setSelected(i)}
    className="block w-full cursor-zoom-in"
    aria-label={`Open: ${item.alt}`}
  >
    {item.type === "video" ? (
      <div className="relative">
        <video
          src={`${item.src}#t=0.1`}
          muted
          playsInline
          preload="metadata"
          className="h-auto w-full"
        />
        <span className="absolute inset-0 flex items-center justify-center text-5xl text-white drop-shadow-lg">
          ▶
        </span>
      </div>
    ) : (
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="h-auto w-full transition duration-500 hover:scale-105"
      />
    )}
  </button>
</figure>
          ))}
        </div>

        {visible < filtered.length && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setVisible(visible + PAGE_SIZE)}
              className="rounded-full border border-rose-gold px-8 py-3 text-lg text-rose-gold-dark transition hover:bg-blush-200"
            >
              Load more
            </button>
          </div>
        )}
      </div>
      <Lightbox
  items={shown}
  index={selected}
  onClose={() => setSelected(null)}
  onChange={setSelected}
/>
    </section>
  );
}