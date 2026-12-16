import RecommendationCard from "./RecommendationCard";

export default function RecommendationSection({ wisata = [] }) {
    const rekomendasi = [...wisata]
        .sort((a, b) => Number(b.rating) - Number(a.rating))
        .slice(0, 6);

    const cardLayouts = [
        // Gambar 1
        "h-[230px] sm:h-[260px] md:col-span-2 md:h-[250px] lg:col-span-7 lg:h-[300px]",

        // Gambar 2
        "h-[290px] sm:h-[320px] md:col-span-1 md:h-[320px] lg:col-span-5 lg:h-[260px] lg:mt-10",

        // Gambar 3
        "h-[220px] sm:h-[240px] md:col-span-1 md:h-[220px] lg:col-span-3 lg:h-[340px]",

        // Gambar 4
        "h-[260px] sm:h-[280px] md:col-span-2 md:h-[230px] lg:col-span-3 lg:h-[240px] lg:mt-12",

        // Gambar 5
        "h-[300px] sm:h-[320px] md:col-span-1 md:h-[300px] lg:col-span-3 lg:h-[340px] lg:-mt-4",

        // Gambar 6
        "h-[220px] sm:h-[250px] md:col-span-1 md:h-[220px] lg:col-span-3 lg:h-[250px] lg:mt-8",
    ];

    return (
        <section
            id="rekomendasi"
            className="relative z-10 scroll-mt-24 pb-24 pt-12 sm:pt-16"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                {/* Section Heading */}
                <div className="mb-8 sm:mb-10">
                    <h2 className="text-2xl font-medium tracking-tight text-[#18392B] sm:text-3xl">
                       Jangan berhenti menjelajah.
                    </h2>
                </div>

                {/* Recommendation Grid */}
                <div
                    className="
                grid grid-cols-1 gap-8
                md:grid-cols-2 md:gap-x-6 md:gap-y-10
                lg:grid-cols-12 lg:gap-x-7 lg:gap-y-14
            "
                >
                    {rekomendasi.map((item, index) => (
                        <div
                            key={item.id_wisata}
                            className={`
                        min-w-0
                        ${cardLayouts[index]}
                    `}
                        >
                            <RecommendationCard item={item} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
