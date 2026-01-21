export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "UKL JAVA",
    slug: "ukl-java",
    date: "2024-11-11",
    excerpt:
      "Pengalaman pertama mengerjakan ukl Java.",
    content: `
Fokus utama dari tugas ini adalah memahami bagaimana struktur data Array bekerja bersama metode-metode dalam kelas (OOP) untuk membangun aplikasi yang efisien dan terorganisir
    `,
  },

  {
    id: 2,
    title: "UKL HTML CSS",
    slug: "ukl-html-css",
    date: "2025-04-20",
    excerpt:
      "Pengalaman pertama membuat web menggunakan html css",
    content: `
Mengimplementasikan teknik layouting modern dan desain responsif untuk menciptakan antarmuka web yang estetik dan fungsional. Poin utama dalam tugas ini adalah memastikan tampilan website tetap proporsional saat diakses melalui berbagai perangkat, baik desktop maupun mobile.
    `,
  },

  {
    id: 3,
    title: "Prototype Pt.Rembaka LaTulipe",
    slug: "Prototype-Pt.Rembaka-LaTulipe",
    date: "2026-01-15",
    excerpt:
      "Pengalaman membuat prototype tentang perusahaan",
    content: `
Mengimplementasikan konsep desain modern yang selaras dengan identitas brand, menggunakan tata letak yang bersih dan tipografi yang elegan untuk meningkatkan pengalaman visual. Prototype ini mencakup simulasi interaksi antarmuka yang lengkap, memberikan gambaran nyata tentang bagaimana pengguna akan berinteraksi dengan fitur-fitur utama website nantinya
    `,
  },

  {
    id: 4,
    title: "Prototype Tugas Akhir",
    slug: "tips-warna-earth-tone-website",
    date: "2026-01-18",
    excerpt:
      "Membuat prototype tentang ide bisnis kelompok saya",
    content: `
Menggabungkan prinsip desain UI/UX dasar dengan eksplorasi kreatif di Figma untuk menghasilkan prototipe website yang interaktif dan estetis. Fokus utama adalah memastikan setiap transisi antar halaman terasa halus, sehingga memberikan gambaran fungsional yang jelas sebelum masuk ke tahap pengembangan kode.
    `,
  },

  {
    id: 5,
    title: "Ukl Back-end ",
    slug: "ukl-back-end",
    date: "2026-01-19",
    excerpt:
      "Belajar menggunakan next.js",
    content: `
Menitikberatkan pada arsitektur Server-Side dan manajemen data yang efisien, proyek ini menghubungkan logika bisnis di backend dengan antarmuka pengguna secara seamless. Melalui proyek ini, saya belajar bagaimana menyelaraskan struktur backend yang kokoh dengan kecepatan pengembangan yang ditawarkan oleh ekosistem Next.js.
    `,
  },

];

