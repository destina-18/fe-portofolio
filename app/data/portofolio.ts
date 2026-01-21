
export interface PortofolioItem {
   id: number;
   name: string;
   image: string;
   description: string;
   category: string
}


export const arrayPorto: PortofolioItem[] = [
   {
     id: 1,
     name: "Ukl Semester 1",
     image: "https://i.pinimg.com/736x/bd/89/3a/bd893a529d494acb0977cf90413987f1.jpg",
     description: "Proyek ini merupakan implementasi dari materi Uji Kompetensi Lintasan (UKL) semester 1 yang mencakup penguasaan logika pemrograman Java Dasar, konsep Object-Oriented Programming (OOP), dan manipulasi data menggunakan Array ",
     category: "mobile"
   },
   {
     id: 2,
     name: "Ukl Semester 2",
     image: "https://i.pinimg.com/1200x/e8/7e/26/e87e26c1f79051d2a615218fbeaec6a2.jpg",
     description: "Proyek ini merupakan hasil Uji Kompetensi Lintasan (UKL) Semester 2 yang fokus pada pengembangan front-end dasar menggunakan HTML5 untuk struktur konten dan CSS3 untuk gaya visual",
     category: "mobile"
   },
   {
     id: 3,
     name: "Membuat Prototype Waktu P5 Kebekerjaan",
     image: "https://i.pinimg.com/736x/cd/ad/bb/cdadbbb6450c8ad203ff26174049fc26.jpg",
     description: "Proyek ini berfokus pada perancangan high-fidelity prototype untuk website Rembaka Latulip, yang mengedepankan aspek keanggunan dan kemudahan navigasi bagi pengguna",
     category: "website"
   },
   {
     id: 4,
     name: "Membuat Prototype Tugas Akhir Kelas 10",
     image: "https://i.pinimg.com/736x/18/55/a6/1855a6a52d6e39bcd9e281c7a9e2cc50.jpg",
     description: "Proyek akhir kelas 10 ini merupakan perancangan high-fidelity prototype menggunakan Figma untuk menciptakan alur pengguna yang intuitif dan antarmuka web yang modern",
     category: "website"
   },
  {
    id: 5,
    name: "Ukl Back-end kelas 11",
    image: "https://i.pinimg.com/736x/0a/a8/f2/0aa8f22119104f2d7c53f29f40dab6a8.jpg",
    description: "Proyek ini merupakan implementasi mendalam mengenai pengembangan backend modern menggunakan fitur API Routes pada Next.js untuk membangun sistem aplikasi yang dinamis dan terintegrasi. Fokus utama proyek ini adalah mengelola logika bisnis yang kompleks dan memastikan keamanan serta efisiensi pertukaran data antara klien dan server. Melakukan pengujian menyeluruh terhadap setiap endpoint menggunakan Postman untuk memvalidasi respons status (200 OK, 404 Not Found, 500 Error), menguji payload JSON, serta memastikan keamanan otentikasi sebelum diintegrasikan ke frontend.",
    category: "website"

  },
 ]



