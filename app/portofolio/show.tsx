'use client';

import Image from "next/image";
import Link from "next/link";

type Porto = {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
};

type Props = {
  portofolios: Porto[];
  activeCategory: string | null;
};

export default function Showportofolio({
  portofolios,
  activeCategory,
}: Props) {

  return (
    <main className="min-h-screen bg-[#f3eadf]">
      <div className="mx-auto max-w-7xl px-6 py-24">

        {/* TITLE */}
        <h2 className="text-center text-4xl font-bold text-black mb-12">
          My Portfolio
        </h2>

        {/* CATEGORY FILTER */}
        <div className="mt-6 mb-14 flex justify-center gap-8 text-sm">
          <Link
            href="/portofolio"
            className={!activeCategory ? "font-semibold text-black underline underline-offset-4" : "text-[#5a524a] hover:text-black"}
          >
            All
          </Link>
          <Link
            href="/portofolio?category=website"
            className={activeCategory === "website" ? "font-semibold text-black underline underline-offset-4" : "text-[#5a524a] hover:text-black"}
          >
            Web
          </Link>
          <Link
            href="/portofolio?category=mobile"
            className={activeCategory === "mobile" ? "font-semibold text-black underline underline-offset-4" : "text-[#5a524a] hover:text-black"}
          >
            Mobile
          </Link>
        </div>

        {/* PORTFOLIO GRID - Menggunakan layout yang mirip dengan Blog */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {portofolios.map((porto) => (
            <Link
              key={porto.id}
              href={`/portofolio/${porto.id}`}
              className="group flex flex-col bg-white rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* IMAGE CONTAINER */}
              <div className="relative overflow-hidden rounded-xl h-52 w-full mb-6">
                <Image
                  src={porto.image}
                  alt={porto.name}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* CONTENT - Mirip dengan style kartu Blog */}
              <div className="flex flex-col flex-grow text-left">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 font-bold">
                  {porto.category || "Project"}
                </span>
                <h3 className="text-xl font-bold text-black mb-3">
                  {porto.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-6">
                  {porto.description}
                </p>
                
                {/* TOMBOL READ MORE - Untuk menyamakan look dengan blog */}
                <div className="mt-auto pt-4 border-t border-gray-50">
                  <span className="text-xs font-bold text-black group-hover:underline">
                    View Project →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}