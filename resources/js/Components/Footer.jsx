
export default function Footer() {
    return (
        <footer
            id="tentang"
            className="border-t border-[#18392B]/10 bg-[#F8F7F2]"
        >
            <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <a
                            href="#"
                            className="text-lg font-semibold tracking-tight text-[#18392B]"
                        >
                            RUWALOKA
                        </a>

                        <p className="mt-1 text-xs text-[#647567]">
                            Jelajahi keindahan Lampung.
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 text-xs text-[#647567] sm:justify-end">
                        <a
                            href="#destinasi"
                            className="transition-colors hover:text-[#18392B]"
                        >
                            Destinasi
                        </a>

                        <a
                            href="#rekomendasi"
                            className="transition-colors hover:text-[#18392B]"
                        >
                            Rekomendasi
                        </a>

                        <a
                            href="#"
                            className="transition-colors hover:text-[#18392B]"
                        >
                            Kembali ke atas ↑
                        </a>
                    </div>
                </div>

                <div className="mt-8 border-t border-[#18392B]/10 pt-4">
                    <p className="text-[11px] text-[#647567]">
                        © {new Date().getFullYear()} RUWALOKA.
                    </p>
                </div>
            </div>
        </footer>
    );
}