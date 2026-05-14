import { StaticImageData } from "next/image";

export const bannerVideo = "https://youtu.be/Ou59mZ314t4?si=AMb5CLF5xPKwlg3D";

export interface IBanner {
  id: number;
  title: string;
  description: string;
  image: string | StaticImageData;
}

export const BannerData: IBanner[] = [
  {
    id: 1,
    title: "Selamat Datang di Website APDESI Merah Putih",
    description:
      "Bersama APDESI Merah Putih, kami mendorong tata kelola pemerintahan desa yang terbuka, transparan, dan terintegrasi melalui inovasi digital.",
    image: "/images/apdesi-banner-1.webp",
  },
  // {
  //   id: 2,
  //   title: "Membangun Desa, Menguatkan Digitalisasi.",
  //   description:
  //     "Bersama APDESI Merah Putih, kami mendorong tata kelola pemerintahan desa yang terbuka, transparan, dan terintegrasi melalui inovasi digital.",
  //   image: "/images/apdesi-banner-1.webp",
  // },
];

interface IService {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export const ServiceData: IService[] = [
  {
    id: 1,
    title: "PPID Purwakarta",
    subtitle: "Pusat Pelayanan Informasi Publik",
    description:
      "Akses Informasi Resmi Pemerintah Kabupaten Purwakarta Secara Terbuka, Cepat, Dan Transparan.",
    image: "https://picsum.photos/id/1015/800/400",
  },
  {
    id: 2,
    title: "SP4N Lapor",
    subtitle: "Sampaikan Aspirasi dan Keluhan Anda",
    description:
      "Laporkan permasalahan atau saran Anda secara langsung agar segera ditindaklanjuti oleh instansi terkait.",
    image: "https://picsum.photos/id/1016/800/400",
  },
  {
    id: 3,
    title: "Inovasi Digital",
    subtitle: "Transformasi Layanan Publik",
    description:
      "Memanfaatkan teknologi digital untuk meningkatkan efisiensi, transparansi, dan kualitas layanan publik.",
    image: "https://picsum.photos/id/1020/800/400",
  },
  {
    id: 4,
    title: "Partisipasi Masyarakat",
    subtitle: "Bersama Membangun Kabupaten Purwakarta",
    description:
      "Dorong keterlibatan masyarakat dalam pengambilan keputusan melalui platform informasi dan partisipasi digital.",
    image: "https://picsum.photos/id/1035/800/400",
  },
];
