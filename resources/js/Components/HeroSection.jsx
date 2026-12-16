
export default function HeroSection({ children }) {
    const imageUrl = "/images/wisata/pulau-pahawang.jpg";

    return (
        <section className="relative z-20 isolate min-h-0 overflow-visible text-white">

            {/* Background wrapper */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div
                    className="absolute inset-0 scale-105 bg-cover bg-center"
                    style={{
                        backgroundImage: `url("${imageUrl}")`,
                    }}
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-[#102B20]/55" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#102B20]/20 via-transparent to-[#102B20]/70" />
            </div>

            {/* Main content */}
            <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-4 pb-14 pt-28 text-center sm:px-8 sm:pb-20 sm:pt-36">
                <h1 className="text-lg font-semibold tracking-tight sm:text-3xl">
                    Mau ke mana di Lampung?
                </h1>

                <div className="mt-6 w-full sm:mt-8">
                    {children}
                </div>
            </div>
        </section>
    );
}
