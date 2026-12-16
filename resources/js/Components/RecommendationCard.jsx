export default function RecommendationCard({ item }) {
    return (
        <a
            href="#"
            aria-label={`Lihat detail ${item.nama_wisata}`}
            className="
                group relative isolate block
                h-full w-full overflow-hidden
                bg-[#18392B]
            "
        >
            <img
                src={`/images/wisata/${item.gambar.split("/").pop()}`}
                alt={item.nama_wisata}
                loading="lazy"
                className="
                    absolute inset-0 -z-20
                    h-full w-full object-cover
                    transition-transform duration-700
                    group-hover:scale-[1.03]
                "
            />

            <div
                className="
                    absolute inset-0 -z-10
                    bg-gradient-to-t
                    from-black/65 via-transparent to-transparent
                "
            />

            <div className="absolute right-4 top-4 flex items-center gap-1 text-xs font-medium text-white">
                <span className="text-amber-300">★</span>
                {item.rating ?? "—"}
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[10px] font-medium uppercase tracking-wider text-white/75 sm:text-xs">
                    {item.kabupaten?.nama_kabupaten ?? "Lampung"}
                </p>

                <h3 className="mt-1 text-base font-medium text-white sm:text-lg">
                    {item.nama_wisata}
                </h3>
            </div>
        </a>
    );
}