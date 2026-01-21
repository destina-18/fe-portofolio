'use client';

import { Phone, Mail, MapPin } from 'lucide-react';
import { contactData } from '../data/contact';

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-[#f3eadf]">

      {/* HEADER */}
      <div className="w-full pt-20 pb-16 flex flex-col items-center text-center">
        <div className="flex flex-col items-center mb-4">
          <div className="w-10 h-10 md:w-12 md:h-12 mb-3 text-center">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
            </svg>
          </div>
          <p className="tracking-[0.25em] uppercase text-[10px] font-light text-gray-600">
            {contactData.companyName}
          </p>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-center">
          {contactData.title}
        </h1>
      </div>

      {/* KARTU KONTAK */}
      <div className="w-full max-w-lg px-4 md:px-6 mb-20">
        <div className="bg-[#fdf8f2] rounded-[40px] md:rounded-[50px] p-8 md:p-16 shadow-2xl flex flex-col items-center gap-8 md:gap-10 text-center">

          <a
            href={`https://wa.me/6285735255082`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
          >
            <div className="bg-[#2E2E2E] p-3 md:p-4 rounded-full text-white mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md">
              <Phone fill="currentColor" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <p className="text-gray-800 text-base md:text-xl font-semibold hover:text-[#2E2E2E] transition-colors">
              {contactData.phone}
            </p>
          </a>


          {/* EMAIL - KLIK */}
          <a href={`mailto:${contactData.email}`} className="flex flex-col items-center group w-full">
            <div className="bg-[#2E2E2E] p-3 md:p-4 rounded-full text-white mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md">
              <Mail fill="currentColor" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <p className="text-gray-800 text-sm md:text-xl font-semibold break-all hover:text-[#2E2E2E] transition-colors">
              {contactData.email}
            </p>
          </a>

          {/* LOKASI - KLIK */}
          <a
            href={contactData.addressUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group w-full"
          >
            <div className="bg-[#2E2E2E] p-3 md:p-4 rounded-full text-white mb-3 md:mb-4 transition-transform duration-300 group-hover:scale-110 shadow-md">
              <MapPin fill="currentColor" className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <p className="text-gray-800 text-base md:text-xl font-semibold hover:text-[#2E2E2E] transition-colors">
              {contactData.address}
            </p>
          </a>

          {/* INSTAGRAM */}
          <div className="pt-8 border-t border-gray-200 w-full">
            <a
              href={contactData.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 text-[10px] md:text-sm font-medium tracking-[0.25em] uppercase hover:text-[#2E2E2E] transition-colors"
            >
              {contactData.socialMedia}
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}
