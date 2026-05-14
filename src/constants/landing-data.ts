interface INavbars {
  name: string;
  path: string;
  image?: string;
  submenu?: {
    name: string;
    path: string;
  }[];
}

export const DataNavbar: INavbars[] = [
  { name: "Beranda", path: "/" },
  {
    name: "Profil",
    path: "#",
    submenu: [
      { name: "Tentang Kami", path: "/tentang-kami" },
      { name: "Struktur Organisasi", path: "/struktur-organisasi" },
    ],
  },
  { name: "Berita", path: "/berita" },
  { name: "Galeri", path: "/galeri" },
  { name: "Ensiklopedia Desa", path: "/ensiklopedia" },
  { name: "Potensi Desa", path: "/potensi-desa" },
  { name: "Peta Desa", path: "/gis" },
];
