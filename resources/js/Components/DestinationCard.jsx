
import { useState } from "react";

export default function DestinationCard({ item }) {
    const [imageError, setImageError] = useState(false);

    const imageName = item.gambar
        ? item.gambar.split("/").pop()
        : null;

    const imageUrl = imageName
        ? `/images/wisata/${imageName}`
        : null;

    return (
        <article className="group min-w-0">
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-[#D9E4D5]">
                {imageUrl && !imageError ? (
                    <img
                        src={imageUrl}
                        alt={item.nama_wisata}
                        loading="lazy"
                        onError={() => setImageError(true)}
                        className="
                            h-full w-full object-cover
                            transition-transform duration-500
                            group-hover:scale-[1.03]
                        "
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-[#18392B]/70">
                        <span className="text-3xl" aria-hidden="true">
                            🌿
                        </span>
                        <span className="text-xs font-medium">
                            Foto belum tersedia
                        </span>
                    </div>
                )}
            </div>

            {/* Information */}
            <div className="pt-3">
                <h3 className="text-base font-semibold leading-snug tracking-tight text-[#18392B] sm:text-lg">
                    {item.nama_wisata}
                </h3>

                <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-[#647567] sm:text-sm">
                    <span className="truncate">
                        {item.kabupaten?.nama_kabupaten ?? "Lampung"}
                    </span>

                    <span className="shrink-0">
                        <span className="text-[#C87941]">★</span>{" "}
                        {item.rating ?? "—"}
                    </span>
                </div>
            </div>
        </article>
    );
}
