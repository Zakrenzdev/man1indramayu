// Public school documentation. Verify image republication permissions before official launch.
const site="https://man1indramayu.sch.id";
const media=site+"/wp-content/uploads/";
const adiwiyata=site+"/2025/07/22/deklarasi-man-1-indramayu-menuju-madrasah-adiwiyata-dan-pengukuhan-kader-adiwiyata/";
export type CampusPhoto={id:string;src:string;title:string;alt:string;source:string;year:number};
export const photos:CampusPhoto[]=[
 {id:"jpi",src:media+"2024/11/IRMA-MAN-1-IM-raih-prestasi-di-JPI-04-11-2024.jpeg",title:"Prestasi di Jumpa Pelajar Islam",alt:"Dokumentasi prestasi IRMA MAN 1 Indramayu di Jumpa Pelajar Islam",source:site+"/2024/11/04/irma-man-1-indramayu-raih-prestasi-gemilang-di-lomba-jumpa-pelajar-islam/",year:2024},
 {id:"paskibra",src:media+"2025/09/IMG_8114-2-300x169.jpg",title:"Paskibra Kabupaten Indramayu",alt:"Dokumentasi perwakilan MAN 1 Indramayu pada Paskibra kabupaten",source:site+"/2025/09/03/mengharumkan-nama-madrasah-dua-siswa-man-1-indramayu-terpilih-sebagai-anggota-paskibra-kabupaten-indramayu-2025/",year:2025},
 {id:"inklusi",src:media+"2025/07/WhatsApp-Image-2025-07-09-at-08.57.26-298x300.jpeg",title:"Duta Inklusi",alt:"Dokumentasi Duta Inklusi MAN 1 Indramayu",source:site+"/2025/07/09/prestasi-membanggakan-siswa-man-1-indramayu-melaju-ke-tingkat-provinsi-duta-inklusi/",year:2025},
 {id:"adiwiyata",src:media+"2025/07/WhatsApp-Image-2025-07-22-at-08.53.14-300x195.jpeg",title:"Deklarasi menuju Madrasah Adiwiyata",alt:"Dokumentasi deklarasi Adiwiyata MAN 1 Indramayu",source:adiwiyata,year:2025},
 {id:"kader",src:media+"2025/07/WhatsApp-Image-2025-07-22-at-08.54.29-300x169.jpeg",title:"Pengukuhan kader Adiwiyata",alt:"Dokumentasi pengukuhan kader Adiwiyata",source:adiwiyata,year:2025},
 {id:"lingkungan",src:media+"2025/07/WhatsApp-Image-2025-07-22-at-08.53.45-300x169.jpeg",title:"Kegiatan peduli lingkungan",alt:"Dokumentasi kegiatan Adiwiyata MAN 1 Indramayu",source:adiwiyata,year:2025},
 {id:"madrasah",src:media+"2025/01/WhatsApp-Image-2025-01-15-at-15.30.41-1024x768.jpeg",title:"MAN 1 Indramayu",alt:"Dokumentasi pada beranda situs MAN 1 Indramayu",source:site+"/",year:2025},
 {id:"sains",src:media+"2023/10/Faiz-300x300.jpg",title:"Kompetisi Sains Merdeka Indonesia",alt:"Dokumentasi capaian Kompetisi Sains Merdeka Indonesia",source:site+"/2023/10/04/siswa-man-1-indramayu-berhasil-raih-tiga-medali-sekaligus-di-kompetisi-sains-merdeka-indonesia-tingkat-nasional/",year:2023}
];
export const heroPhotos=photos.filter(p=>["jpi","paskibra","inklusi","adiwiyata","kader","madrasah"].includes(p.id));
export const aboutPhoto=photos.find(p=>p.id==="madrasah")!;
export const galleryPhotos=photos.filter(p=>["adiwiyata","kader","lingkungan","jpi","paskibra","madrasah"].includes(p.id));
export const newsAchievements=[
 {photo:photos[1],name:"Bumi Saptaguna & Raisya Putri Zaharani",title:"Terpilih sebagai Paskibra Kabupaten Indramayu",year:2025,label:"Paskibra"},
 {photo:photos[2],name:"Muhammad Jihad Aljabar",title:"Duta Inklusi Kabupaten Indramayu",year:2025,label:"Kepemimpinan"},
 {photo:photos[0],name:"Tim IRMA MAN 1 Indramayu",title:"Juara 2 Marawis dan Juara Harapan 1 MTQ",year:2024,label:"Jumpa Pelajar Islam"},
 {photo:photos[7],name:"Faiz Abi Nuryana",title:"Dua medali emas dan satu perak di KS Merdeka Indonesia",year:2023,label:"Akademik"}
];
export const schoolContact={address:"Jl. Soekarno Hatta No. 3, Komplek Islamic Center, Pekandangan, Indramayu, Jawa Barat",phone:"(0234) 274024",tel:"+62234274024",instagram:"https://www.instagram.com/man1_indramayu/",site:site+"/",contact:site+"/kontak/",map:"https://www.google.com/maps/search/?api=1&query=MAN+1+Indramayu+Pekandangan",video:"https://www.youtube.com/watch?v=UAs073w-8ew"};
// Null values are deliberately not fictional enrollment/achievement totals.
export const statDefaults=[
 {key:"accreditation",label:"Akreditasi",value:"A",description:"Akreditasi madrasah",pattern:/akreditasi/i},
 {key:"students",label:"Jumlah siswa",value:null,description:"Menunggu data resmi",pattern:/siswa|peserta didik/i},
 {key:"achievements",label:"Prestasi",value:null,description:"Menunggu data resmi",pattern:/prestasi/i},
 {key:"clubs",label:"Ekstrakurikuler",value:null,description:"Menunggu data resmi",pattern:/ekstra|ekskul/i}
];
