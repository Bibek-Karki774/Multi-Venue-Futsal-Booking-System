import { useState } from "react";
import futsalImg from "../../assets/hero_section_image.webp";


// Hardcoded albums for now
const albums = [
  {
    id: "match-nights",
    title: "Match nights",
    desc: "Floodlit games after dark, when the turf is busiest.",
    cover: futsalImg,
    photos: [futsalImg, futsalImg, futsalImg, futsalImg],
  },
  {
    id: "our-venues",
    title: "Our venues",
    desc: "Turf, roofs and lines from approved venues across Nepal.",
    cover: futsalImg,
    photos: [futsalImg, futsalImg, futsalImg, futsalImg, futsalImg, futsalImg],
  },
  {
    id: "tournaments",
    title: "Tournaments",
    desc: "League walls, knockouts and final nights.",
    cover: futsalImg,
    photos: [futsalImg, futsalImg, futsalImg, futsalImg],
  },
  {
    id: "training",
    title: "Training",
    desc: "Drills, warm ups and team practice sessions.",
    cover: futsalImg,
    photos: [futsalImg, futsalImg, futsalImg, futsalImg],
  },
];


const Gallery = () => {
  const [openAlbum, setOpenAlbum] = useState(null);

  const album = albums.find((a) => a.id === openAlbum);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-container px-5 md:px-8">
        {!album ? (
          <>
            <div className="mb-6">
              <div className="mb-2 text-base font-semibold text-green">
                From real venues on Maidan
              </div>
              <h1 className="font-display text-5xl font-extrabold leading-none text-white md:text-6xl">
                Gallery<span className="text-green">.</span>
              </h1>
              <p className="mt-3 max-w-xl text-[#C9C4B8]">
                Four collections from real venues on Maidan. Tap an album and
                its photos open right here.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {albums.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setOpenAlbum(a.id)}
                  className="flex flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-[#1B1A17] text-left"
                >
                  <span className="relative block overflow-hidden">
                    <img
                      src={a.cover}
                      alt={a.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-dark/80 px-3 py-1.5 text-[12px] font-semibold text-white">
                      {a.photos.length} photos
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-[18px]">
                    <span className="font-display text-[21px] font-extrabold leading-tight text-white">
                      {a.title}
                    </span>
                    <span className="mt-1.5 text-[13px] leading-relaxed text-[#C9C4B8]">
                      {a.desc}
                    </span>
                    <span className="mt-auto pt-3.5 text-sm font-extrabold text-white">
                      <span className="border-b-[3px] border-green">
                        Open album
                      </span>{" "}
                      →
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setOpenAlbum(null)}
              className="border-b-[3px] border-green py-1 font-extrabold text-white"
            >
              ← All albums
            </button>

            <div className="mb-6 mt-5">
              <div className="mb-2 text-base font-semibold text-green">
                {album.photos.length} photos
              </div>
              <h2 className="font-display text-4xl font-extrabold leading-none text-white md:text-5xl">
                {album.title}
              </h2>
              <p className="mt-3 max-w-xl text-[#C9C4B8]">{album.desc}</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {album.photos.map((src, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-3xl border border-white/[0.08]"
                >
                  <img
                    src={src}
                    alt={album.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Gallery;