import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3eadf]">
      <section className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 min-h-screen">

        {/* LEFT SIDE */}
        <div className="bg-[#f6ede3] px-10 md:px-16 py-20 flex flex-col justify-between">
          <div>

            <div className="relative w-[150px] h-[200px] sm:w-[200px] sm:h-[260px]">
              <Image
                src="/profile.jpeg"
                alt="Destina"
                fill
                className="object-cover rounded-xl"
              />
            </div>

            <h1 className="mt-10 font-serif text-5xl leading-tight text-[#2b2b2b]">
              DESTINA <br />
              Amelia Sari
            </h1>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#5a524a]">
              Saya adalah siswa SMK Telkom Malang kelas XI RPL 1. Saya menekuni bidang Fullstack Development, mulai dari pembuatan tampilan website yang responsif hingga pengelolaan logika aplikasi dan database di sisi backend. Saya juga terus berusaha meningkatkan skill dengan mempelajari teknologi baru dan menerapkannya langsung dalam proyek yang saya kerjakan.
            </p>
          </div>

          <div className="flex justify-between text-xs text-[#8a7f73]">
            <span>© 2026 Portfolio</span> 
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-[#e7dfd4] flex items-center justify-center px-10 py-20">
          <img
            src="https://i.pinimg.com/1200x/d3/aa/a7/d3aaa7c294f510e83dcdbfceda82dcd6.jpg"
            alt="Portrait"
            width={600}
            height={600}
            className="rounded-sm shadow-xl"
          />
        </div>

      </section>
    </main>
  );
}
