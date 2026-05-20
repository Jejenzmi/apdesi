import { PrismaClient, Role, PotensiType, OrgLevel } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // ─── Super Admin ──────────────────────────────────────────────────────────
  const superAdminPassword = await bcrypt.hash('SuperAdmin@123', 12);

  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@apdesi.or.id' },
    update: {},
    create: {
      username: 'superadmin',
      email: 'superadmin@apdesi.or.id',
      password: superAdminPassword,
      role: Role.SUPER_ADMIN,
      confirmed: true,
    },
  });
  console.log('Created super admin:', superAdmin.email);

  // ─── Admin User ───────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('Admin@123456', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@apdesi.or.id' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@apdesi.or.id',
      password: adminPassword,
      role: Role.ADMIN,
      confirmed: true,
    },
  });
  console.log('Created admin:', admin.email);

  // ─── Sample Category ──────────────────────────────────────────────────────
  const category = await prisma.category.upsert({
    where: { slug: 'berita' },
    update: {},
    create: {
      name: 'Berita',
      slug: 'berita',
      publishedAt: new Date(),
    },
  });
  console.log('Created category:', category.name);

  const kategoriKegiatan = await prisma.category.upsert({
    where: { slug: 'kegiatan' },
    update: {},
    create: {
      name: 'Kegiatan',
      slug: 'kegiatan',
      publishedAt: new Date(),
    },
  });
  console.log('Created category:', kategoriKegiatan.name);

  // ─── Sample Articles ──────────────────────────────────────────────────────
  const article1 = await prisma.article.upsert({
    where: { slug: 'selamat-datang-di-apdesi' },
    update: {},
    create: {
      title: 'Selamat Datang di APDESI',
      slug: 'selamat-datang-di-apdesi',
      excerpt:
        'APDESI (Asosiasi Pemerintah Desa Seluruh Indonesia) hadir sebagai wadah perjuangan bersama para kepala desa dan perangkat desa seluruh Indonesia dalam mewujudkan desa yang mandiri, maju, dan sejahtera.',
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'APDESI (Asosiasi Pemerintah Desa Seluruh Indonesia) hadir sebagai wadah perjuangan bersama para kepala desa dan perangkat desa seluruh Indonesia.',
              },
            ],
          },
        ],
      },
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: category.id,
    },
  });
  console.log('Created article:', article1.title);

  const article2 = await prisma.article.upsert({
    where: { slug: 'program-unggulan-apdesi-2025' },
    update: {},
    create: {
      title: 'Program Unggulan APDESI 2025',
      slug: 'program-unggulan-apdesi-2025',
      excerpt:
        'APDESI menetapkan berbagai program unggulan untuk tahun 2025 yang berfokus pada peningkatan kapasitas aparatur desa, digitalisasi pelayanan desa, dan pengembangan ekonomi desa berbasis potensi lokal.',
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Program unggulan APDESI tahun 2025 mencakup berbagai aspek pembangunan desa.',
              },
            ],
          },
        ],
      },
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: kategoriKegiatan.id,
    },
  });
  console.log('Created article:', article2.title);

  const article3 = await prisma.article.upsert({
    where: { slug: 'musyawarah-nasional-apdesi' },
    update: {},
    create: {
      title: 'Musyawarah Nasional APDESI Digelar di Jakarta',
      slug: 'musyawarah-nasional-apdesi',
      excerpt:
        'Musyawarah Nasional (Munas) APDESI digelar di Jakarta dengan dihadiri oleh ribuan perwakilan kepala desa dari seluruh penjuru Indonesia untuk membahas agenda strategis organisasi ke depan.',
      content: {
        type: 'doc',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Musyawarah Nasional APDESI berlangsung meriah dan menghasilkan keputusan-keputusan strategis.',
              },
            ],
          },
        ],
      },
      publishedAt: new Date(),
      authorId: superAdmin.id,
      categoryId: kategoriKegiatan.id,
    },
  });
  console.log('Created article:', article3.title);

  // ─── Sample Gallery ───────────────────────────────────────────────────────
  const gallery1 = await prisma.gallery.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'Musyawarah Nasional APDESI 2024',
      location: 'Jakarta Convention Center, Jakarta',
      date: new Date('2024-11-15'),
      isHeader: true,
      publishedAt: new Date(),
    },
  });
  console.log('Created gallery:', gallery1.title);

  const gallery2 = await prisma.gallery.upsert({
    where: { id: 2 },
    update: {},
    create: {
      title: 'Pelatihan Digitalisasi Desa',
      location: 'Balai Pelatihan, Bandung',
      date: new Date('2024-10-20'),
      isHeader: true,
      publishedAt: new Date(),
    },
  });
  console.log('Created gallery:', gallery2.title);

  const gallery3 = await prisma.gallery.upsert({
    where: { id: 3 },
    update: {},
    create: {
      title: 'Kunjungan ke Desa Percontohan',
      location: 'Desa Ponggok, Klaten, Jawa Tengah',
      date: new Date('2024-09-05'),
      isHeader: false,
      publishedAt: new Date(),
    },
  });
  console.log('Created gallery:', gallery3.title);

  // ─── Structures: DPP / DPD / DPC ─────────────────────────────────────────
  await prisma.structure.deleteMany();

  const structureData: {
    name: string;
    position: string;
    quote: string;
    level: OrgLevel;
    region?: string;
    order: number;
  }[] = [
    // ── DPP (Dewan Pimpinan Pusat) ──────────────────────────────────────────
    {
      name: 'H. Surta Wijaya, S.H.',
      position: 'Ketua Umum',
      quote: 'Bersama APDESI, kita wujudkan desa yang mandiri, kuat, dan berdaya saing untuk Indonesia yang lebih maju.',
      level: 'DPP',
      order: 1,
    },
    {
      name: 'Drs. Ahmad Fauzi, M.M.',
      position: 'Sekretaris Jenderal',
      quote: 'Organisasi yang kuat lahir dari sinergi antara pengurus dan anggota yang solid dalam satu visi dan misi.',
      level: 'DPP',
      order: 2,
    },
    {
      name: 'Ir. Sri Wahyuni, M.Si.',
      position: 'Bendahara Umum',
      quote: 'Pengelolaan keuangan yang transparan dan akuntabel adalah fondasi kepercayaan seluruh anggota APDESI.',
      level: 'DPP',
      order: 3,
    },
    {
      name: 'Dr. H. Bambang Santoso, M.Pd.',
      position: 'Wakil Ketua Umum I',
      quote: 'Pemberdayaan desa adalah kunci kemajuan bangsa yang harus kita perjuangkan bersama.',
      level: 'DPP',
      order: 4,
    },
    {
      name: 'Hj. Nuraini Rahayu, S.Sos.',
      position: 'Wakil Ketua Umum II',
      quote: 'Perempuan desa harus diberdayakan agar desa kita semakin maju dan sejahtera.',
      level: 'DPP',
      order: 5,
    },
    {
      name: 'H. Dedi Kurniawan, S.H., M.H.',
      position: 'Wakil Sekretaris Jenderal',
      quote: 'Administrasi yang baik adalah cerminan organisasi yang profesional dan amanah.',
      level: 'DPP',
      order: 6,
    },
    {
      name: 'Agus Prasetyo, S.E.',
      position: 'Wakil Bendahara Umum',
      quote: 'Kami berkomitmen mengelola keuangan organisasi dengan penuh tanggung jawab dan integritas.',
      level: 'DPP',
      order: 7,
    },
    {
      name: 'Prof. Dr. Hendra Gunawan',
      position: 'Ketua Dewan Pakar',
      quote: 'Kebijakan yang berbasis data dan riset adalah fondasi pembangunan desa yang berkelanjutan.',
      level: 'DPP',
      order: 8,
    },

    // ── DPD (Dewan Pimpinan Daerah) ──────────────────────────────────────────
    {
      name: 'H. Rachmat Hidayat, S.H.',
      position: 'Ketua DPD',
      quote: 'DPD Jawa Barat siap mendorong setiap desa menjadi pusat pertumbuhan ekonomi lokal.',
      level: 'DPD',
      region: 'Jawa Barat',
      order: 1,
    },
    {
      name: 'Siti Maryam, S.Pd., M.M.',
      position: 'Ketua DPD',
      quote: 'Sinergi antara pemerintah desa dan masyarakat adalah kunci keberhasilan pembangunan daerah.',
      level: 'DPD',
      region: 'Jawa Tengah',
      order: 2,
    },
    {
      name: 'Drs. I Wayan Artawan',
      position: 'Ketua DPD',
      quote: 'Desa wisata berbasis kearifan lokal menjadi prioritas kami dalam memajukan Bali.',
      level: 'DPD',
      region: 'Bali',
      order: 3,
    },
    {
      name: 'H. Syamsuddin, S.H., M.Hum.',
      position: 'Ketua DPD',
      quote: 'Potensi alam Sulawesi Selatan harus dikelola oleh dan untuk masyarakat desa.',
      level: 'DPD',
      region: 'Sulawesi Selatan',
      order: 4,
    },
    {
      name: 'Hj. Fatimah Usman, S.E.',
      position: 'Ketua DPD',
      quote: 'Kalimantan Timur yang kaya SDA harus mampu mensejahterakan masyarakat desanya.',
      level: 'DPD',
      region: 'Kalimantan Timur',
      order: 5,
    },
    {
      name: 'Drs. Yusuf Manaf, M.Si.',
      position: 'Ketua DPD',
      quote: 'Papua memiliki potensi luar biasa yang harus dikelola dengan bijak demi kesejahteraan masyarakat adat.',
      level: 'DPD',
      region: 'Papua',
      order: 6,
    },
    {
      name: 'H. Abdul Muis, S.H.',
      position: 'Ketua DPD',
      quote: 'Desa-desa di Sumatera Utara siap berkolaborasi membangun kawasan yang sejahtera dan berdaya.',
      level: 'DPD',
      region: 'Sumatera Utara',
      order: 7,
    },
    {
      name: 'Dra. Endang Sri Lestari',
      position: 'Ketua DPD',
      quote: 'Jawa Timur dengan ribuan desanya adalah kekuatan besar dalam pembangunan bangsa.',
      level: 'DPD',
      region: 'Jawa Timur',
      order: 8,
    },

    // ── DPC (Dewan Pimpinan Cabang) ──────────────────────────────────────────
    {
      name: 'H. Endi Suhendra, S.H.',
      position: 'Ketua DPC',
      quote: 'Bogor sebagai penyangga ibu kota harus memiliki desa-desa yang modern dan mandiri.',
      level: 'DPC',
      region: 'Kab. Bogor',
      order: 1,
    },
    {
      name: 'Slamet Riyanto, S.E.',
      position: 'Ketua DPC',
      quote: 'Kami terus mendorong digitalisasi pelayanan desa di seluruh wilayah Semarang.',
      level: 'DPC',
      region: 'Kota Semarang',
      order: 2,
    },
    {
      name: 'Hj. Nining Apriani',
      position: 'Ketua DPC',
      quote: 'Pariwisata desa di Badung harus memberikan manfaat langsung kepada masyarakat lokal.',
      level: 'DPC',
      region: 'Kab. Badung',
      order: 3,
    },
    {
      name: 'Drs. Rusli Hakim',
      position: 'Ketua DPC',
      quote: 'Makassar sebagai pintu gerbang timur Indonesia harus punya desa-desa yang kuat secara ekonomi.',
      level: 'DPC',
      region: 'Kota Makassar',
      order: 4,
    },
    {
      name: 'H. Firdaus, S.H., M.H.',
      position: 'Ketua DPC',
      quote: 'Balikpapan siap menjadi contoh kabupaten/kota dengan tata kelola desa terbaik di Indonesia.',
      level: 'DPC',
      region: 'Kota Balikpapan',
      order: 5,
    },
    {
      name: 'Mulyadi Santoso, S.Pd.',
      position: 'Ketua DPC',
      quote: 'Desa-desa di Surabaya harus menjadi percontohan pelayanan publik berbasis teknologi.',
      level: 'DPC',
      region: 'Kota Surabaya',
      order: 6,
    },
    {
      name: 'Hj. Rosmawati, S.Sos.',
      position: 'Ketua DPC',
      quote: 'Medan sebagai kota metropolitan membutuhkan sinergi kuat antara desa dan kelurahan.',
      level: 'DPC',
      region: 'Kota Medan',
      order: 7,
    },
    {
      name: 'Drs. H. Sutrisno, M.M.',
      position: 'Ketua DPC',
      quote: 'Bandung Barat memiliki potensi agraris yang besar untuk mendorong ekonomi desa.',
      level: 'DPC',
      region: 'Kab. Bandung Barat',
      order: 8,
    },
  ];

  for (const s of structureData) {
    const created = await prisma.structure.create({
      data: { ...s, publishedAt: new Date() },
    });
    console.log(`Created structure [${created.level}]: ${created.name}`);
  }

  // ─── Single Types ─────────────────────────────────────────────────────────
  await prisma.tentang.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      text: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'APDESI (Asosiasi Pemerintah Desa Seluruh Indonesia) adalah organisasi yang menjadi wadah bagi para kepala desa dan perangkat desa di seluruh Indonesia. Didirikan untuk memperjuangkan hak-hak dan kepentingan pemerintah desa dalam kerangka Negara Kesatuan Republik Indonesia.',
            },
          ],
        },
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'APDESI berperan aktif dalam mendorong pembangunan desa yang berkelanjutan, meningkatkan kapasitas aparatur desa, dan memperkuat otonomi desa sesuai dengan amanat Undang-Undang Nomor 6 Tahun 2014 tentang Desa.',
            },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });
  console.log('Created/updated Tentang singleton');

  await prisma.visi.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      text: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Terwujudnya desa yang mandiri, maju, adil, dan makmur melalui penguatan tata kelola pemerintahan desa yang demokratis, transparan, dan akuntabel dalam bingkai Negara Kesatuan Republik Indonesia.',
            },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });
  console.log('Created/updated Visi singleton');

  await prisma.misi.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      text: [
        {
          type: 'list',
          format: 'ordered',
          children: [
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Memperkuat kapasitas dan kompetensi aparatur pemerintah desa di seluruh Indonesia.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Mendorong peningkatan kesejahteraan masyarakat desa melalui pemberdayaan ekonomi lokal.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Memperjuangkan kebijakan yang berpihak pada kepentingan desa di tingkat nasional.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Membangun solidaritas dan sinergi antar sesama pemerintah desa seluruh Indonesia.',
                },
              ],
            },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });
  console.log('Created/updated Misi singleton');

  await prisma.tugasPokok.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      text: [
        {
          type: 'list',
          format: 'unordered',
          children: [
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Menghimpun dan menyalurkan aspirasi para kepala desa dan perangkat desa kepada pemerintah pusat dan daerah.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Menyelenggarakan pendidikan, pelatihan, dan bimbingan teknis bagi aparatur pemerintah desa.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Melakukan koordinasi dan konsultasi dengan lembaga pemerintah dan non-pemerintah terkait penyelenggaraan pemerintahan desa.',
                },
              ],
            },
            {
              type: 'list-item',
              children: [
                {
                  type: 'text',
                  text: 'Memfasilitasi penyelesaian permasalahan yang dihadapi oleh pemerintah desa di seluruh Indonesia.',
                },
              ],
            },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });
  console.log('Created/updated TugasPokok singleton');

  // ─── Ensiklopedia Desa ────────────────────────────────────────────────────

  const desaPonggok = await prisma.desaEntry.upsert({
    where: { slug: 'desa-ponggok' },
    update: {},
    create: {
      name: 'Desa Ponggok',
      slug: 'desa-ponggok',
      province: 'Jawa Tengah',
      regency: 'Kabupaten Klaten',
      district: 'Kecamatan Polanharjo',
      postalCode: '57474',
      population: 3892,
      area: 2.4,
      foundedYear: 1945,
      villageHead: 'Junaedhi Mulyono',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Desa Ponggok adalah desa wisata yang terkenal dengan kolam renang alami Umbul Ponggok. Desa ini menjadi percontohan nasional untuk desa mandiri berbasis BUMDes.',
            },
          ],
        },
      ],
      latitude: -7.6833,
      longitude: 110.6167,
      altitude: 162.0,
      publishedAt: new Date(),
    },
  });
  console.log('Created desa:', desaPonggok.name);

  const desaPenglipuran = await prisma.desaEntry.upsert({
    where: { slug: 'desa-penglipuran' },
    update: {},
    create: {
      name: 'Desa Penglipuran',
      slug: 'desa-penglipuran',
      province: 'Bali',
      regency: 'Kabupaten Bangli',
      district: 'Kecamatan Bangli',
      postalCode: '80613',
      population: 1100,
      area: 1.12,
      foundedYear: 1200,
      villageHead: 'I Wayan Supat',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Desa Penglipuran dikenal sebagai salah satu desa terbersih di dunia. Desa adat ini menjaga tradisi dan arsitektur Bali kuno dengan sangat baik.',
            },
          ],
        },
      ],
      latitude: -8.4333,
      longitude: 115.3667,
      altitude: 700.0,
      publishedAt: new Date(),
    },
  });
  console.log('Created desa:', desaPenglipuran.name);

  const desaSade = await prisma.desaEntry.upsert({
    where: { slug: 'desa-sade' },
    update: {},
    create: {
      name: 'Desa Sade',
      slug: 'desa-sade',
      province: 'Nusa Tenggara Barat',
      regency: 'Kabupaten Lombok Tengah',
      district: 'Kecamatan Pujut',
      postalCode: '83573',
      population: 700,
      area: 0.5,
      foundedYear: 1500,
      villageHead: 'Raden Tama',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Desa Sade adalah desa wisata tradisional suku Sasak di Pulau Lombok. Rumah-rumah adatnya terbuat dari bambu dan jerami dengan lantai yang dipoles kotoran kerbau.',
            },
          ],
        },
      ],
      latitude: -8.8667,
      longitude: 116.2833,
      altitude: 50.0,
      publishedAt: new Date(),
    },
  });
  console.log('Created desa:', desaSade.name);

  const desaBatubulan = await prisma.desaEntry.upsert({
    where: { slug: 'desa-batubulan' },
    update: {},
    create: {
      name: 'Desa Batubulan',
      slug: 'desa-batubulan',
      province: 'Bali',
      regency: 'Kabupaten Gianyar',
      district: 'Kecamatan Sukawati',
      postalCode: '80582',
      population: 15000,
      area: 5.7,
      foundedYear: 1350,
      villageHead: 'I Made Sudana',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Desa Batubulan terkenal sebagai pusat seni ukir batu dan pertunjukan tari Barong & Kris. Kerajinan patung batu andesit dari desa ini diekspor ke berbagai negara.',
            },
          ],
        },
      ],
      latitude: -8.5833,
      longitude: 115.2667,
      altitude: 75.0,
      publishedAt: new Date(),
    },
  });
  console.log('Created desa:', desaBatubulan.name);

  const desaDisanah = await prisma.desaEntry.upsert({
    where: { slug: 'desa-disanah' },
    update: {},
    create: {
      name: 'Desa Disanah',
      slug: 'desa-disanah',
      province: 'Jawa Timur',
      regency: 'Kabupaten Sampang',
      district: 'Kecamatan Sreseh',
      postalCode: '69261',
      population: 4200,
      area: 3.8,
      foundedYear: 1920,
      villageHead: 'H. Moh. Saleh',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Desa Disanah adalah desa nelayan di pesisir Madura dengan potensi perikanan laut yang besar. Desa ini aktif mengembangkan produk olahan ikan dan garam rakyat.',
            },
          ],
        },
      ],
      latitude: -7.1167,
      longitude: 113.4833,
      altitude: 5.0,
      publishedAt: new Date(),
    },
  });
  console.log('Created desa:', desaDisanah.name);

  // ─── DesaPotensi ──────────────────────────────────────────────────────────

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-ponggok-wisata' },
    update: {},
    create: {
      documentId: 'seed-potensi-ponggok-wisata',
      desaId: desaPonggok.id,
      type: PotensiType.PARIWISATA,
      title: 'Wisata Umbul Ponggok',
      description: [
        {
          type: 'paragraph',
          children: [
            {
              type: 'text',
              text: 'Umbul Ponggok adalah kolam alami berair jernih yang menjadi destinasi wisata snorkeling dan underwater photography paling populer di Jawa Tengah.',
            },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-ponggok-pertanian' },
    update: {},
    create: {
      documentId: 'seed-potensi-ponggok-pertanian',
      desaId: desaPonggok.id,
      type: PotensiType.PERTANIAN,
      title: 'Pertanian Padi Organik',
      description: [
        {
          type: 'paragraph',
          children: [
            { type: 'text', text: 'Lahan sawah produktif menghasilkan padi organik berkualitas tinggi dengan sistem irigasi teknis yang baik.' },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-penglipuran-budaya' },
    update: {},
    create: {
      documentId: 'seed-potensi-penglipuran-budaya',
      desaId: desaPenglipuran.id,
      type: PotensiType.BUDAYA,
      title: 'Wisata Budaya Adat Bali',
      description: [
        {
          type: 'paragraph',
          children: [
            { type: 'text', text: 'Penglipuran mempertahankan tata ruang desa tradisional Bali dengan Tri Hita Karana sebagai filosofi hidup yang menarik wisatawan mancanegara.' },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-sade-kerajinan' },
    update: {},
    create: {
      documentId: 'seed-potensi-sade-kerajinan',
      desaId: desaSade.id,
      type: PotensiType.KERAJINAN,
      title: 'Tenun Tradisional Sasak',
      description: [
        {
          type: 'paragraph',
          children: [
            { type: 'text', text: 'Kain tenun songket khas Sasak dibuat oleh para wanita desa dengan motif-motif tradisional yang memiliki nilai jual tinggi.' },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-batubulan-kerajinan' },
    update: {},
    create: {
      documentId: 'seed-potensi-batubulan-kerajinan',
      desaId: desaBatubulan.id,
      type: PotensiType.KERAJINAN,
      title: 'Kerajinan Ukir Batu Padas',
      description: [
        {
          type: 'paragraph',
          children: [
            { type: 'text', text: 'Pengrajin batu padas Desa Batubulan menghasilkan patung dan ornamen arsitektur tradisional Bali yang diekspor ke Asia, Eropa, dan Amerika.' },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  await prisma.desaPotensi.upsert({
    where: { documentId: 'seed-potensi-disanah-perikanan' },
    update: {},
    create: {
      documentId: 'seed-potensi-disanah-perikanan',
      desaId: desaDisanah.id,
      type: PotensiType.PERIKANAN,
      title: 'Perikanan Laut Madura',
      description: [
        {
          type: 'paragraph',
          children: [
            { type: 'text', text: 'Nelayan Desa Disanah menangkap ikan laut segar dengan perahu tradisional. Hasil tangkapan meliputi ikan tongkol, cumi-cumi, dan udang laut.' },
          ],
        },
      ],
      publishedAt: new Date(),
    },
  });

  console.log('Created DesaPotensi entries');

  // ─── GisFeature ───────────────────────────────────────────────────────────

  await prisma.gisFeature.upsert({
    where: { documentId: 'seed-gis-umbul-ponggok' },
    update: {},
    create: {
      documentId: 'seed-gis-umbul-ponggok',
      name: 'Umbul Ponggok',
      featureType: 'Point',
      latitude: -7.6840,
      longitude: 110.6175,
      color: '#0088cc',
      icon: 'water',
      description: 'Obyek wisata utama Desa Ponggok — kolam renang alami berair jernih',
      desaId: desaPonggok.id,
      publishedAt: new Date(),
    },
  });

  await prisma.gisFeature.upsert({
    where: { documentId: 'seed-gis-kantor-desa-ponggok' },
    update: {},
    create: {
      documentId: 'seed-gis-kantor-desa-ponggok',
      name: 'Kantor Desa Ponggok',
      featureType: 'Point',
      latitude: -7.6828,
      longitude: 110.6160,
      color: '#e63946',
      icon: 'building',
      description: 'Kantor Kepala Desa Ponggok',
      desaId: desaPonggok.id,
      publishedAt: new Date(),
    },
  });

  await prisma.gisFeature.upsert({
    where: { documentId: 'seed-gis-pura-penglipuran' },
    update: {},
    create: {
      documentId: 'seed-gis-pura-penglipuran',
      name: 'Pura Penataran Desa Penglipuran',
      featureType: 'Point',
      latitude: -8.4320,
      longitude: 115.3680,
      color: '#f4a261',
      icon: 'temple',
      description: 'Pura utama di pusat Desa Penglipuran sebagai pusat kegiatan adat',
      desaId: desaPenglipuran.id,
      publishedAt: new Date(),
    },
  });

  await prisma.gisFeature.upsert({
    where: { documentId: 'seed-gis-kawasan-adat-sade' },
    update: {},
    create: {
      documentId: 'seed-gis-kawasan-adat-sade',
      name: 'Kawasan Rumah Adat Sade',
      featureType: 'Point',
      latitude: -8.8670,
      longitude: 116.2840,
      color: '#2a9d8f',
      icon: 'home',
      description: 'Kompleks rumah adat tradisional suku Sasak Desa Sade',
      desaId: desaSade.id,
      publishedAt: new Date(),
    },
  });

  await prisma.gisFeature.upsert({
    where: { documentId: 'seed-gis-pelabuhan-disanah' },
    update: {},
    create: {
      documentId: 'seed-gis-pelabuhan-disanah',
      name: 'Pelabuhan Nelayan Disanah',
      featureType: 'Point',
      latitude: -7.1100,
      longitude: 113.4820,
      color: '#264653',
      icon: 'anchor',
      description: 'Dermaga dan tempat pelelangan ikan Desa Disanah',
      desaId: desaDisanah.id,
      publishedAt: new Date(),
    },
  });

  console.log('Created GisFeature entries');

  // ─── Site Settings ───────────────────────────────────────────────────────────

  await prisma.siteSetting.upsert({
    where: { key: 'marquee' },
    update: {},
    create: {
      key: 'marquee',
      value: 'Portal Official Dewan Pimpinan Pusat Asosiasi Pemerintahan Desa Seluruh Indonesia (DPP APDESI) Merah Putih.',
    },
  });

  await prisma.siteSetting.upsert({
    where: { key: 'site_name' },
    update: {},
    create: { key: 'site_name', value: 'APDESI Merah Putih' },
  });

  await prisma.siteSetting.upsert({
    where: { key: 'site_description' },
    update: {},
    create: {
      key: 'site_description',
      value: 'Asosiasi Pemerintahan Desa Seluruh Indonesia',
    },
  });

  // Footer
  const footerSettings = [
    { key: 'footer_org_name', value: 'Asosiasi Pemerintahan Desa Seluruh Indonesia Merah Putih' },
    { key: 'footer_address', value: 'Jln. Gandaria 1 No.87 Keramat Pela, Kec. Kebayoran Baru, Jakarta Selatan.' },
    { key: 'footer_phone', value: '(+62) 82121468180 | (+62) 82315452323' },
    { key: 'footer_email', value: 'apdesimerahputih@gmail.com' },
    { key: 'footer_copyright', value: '© 2025 | APDESI Merah Putih - Hak Cipta Dilindungi' },
  ];
  for (const s of footerSettings) {
    await prisma.siteSetting.upsert({ where: { key: s.key }, update: {}, create: s });
  }

  // Social Media (empty by default — admin fills them in)
  const socialKeys = ['social_facebook', 'social_instagram', 'social_youtube', 'social_twitter', 'social_tiktok'];
  for (const key of socialKeys) {
    await prisma.siteSetting.upsert({ where: { key }, update: {}, create: { key, value: '' } });
  }

  // Page banners
  const bannerSettings = [
    { key: 'banner_profil_title', value: 'Memperkuat Desa, Menggerakkan Perubahan' },
    { key: 'banner_profil_description', value: 'Dengan semangat gotong royong dan inovasi, APDESI Merah Putih membangun ekosistem pemerintahan desa yang terbuka, modern, dan berpihak pada kemajuan warga.' },
    { key: 'banner_organisasi_title', value: '#TimAPDESIMerahPutih' },
    { key: 'banner_organisasi_description', value: 'Susunan dan pembagian tugas dalam lingkungan APDESI Merah Putih yang mendukung pelaksanaan fungsi desa secara efektif dan terkoordinasi.' },
    { key: 'banner_galeri_title', value: 'Galeri Kegiatan dan Publikasi APDESI Merah Putih' },
    { key: 'banner_galeri_description', value: 'Mengabadikan setiap langkah kami dalam mewujudkan APDESI Merah Putih yang informatif, transparan, dan berdaya melalui teknologi.' },
    { key: 'banner_ensiklopedia_title', value: 'Ensiklopedia Desa' },
    { key: 'banner_ensiklopedia_subtitle', value: 'Direktori Desa Indonesia' },
    { key: 'banner_ensiklopedia_description', value: 'Temukan informasi lengkap tentang desa-desa di seluruh Indonesia — dari profil, potensi, hingga data geografis dan kependudukan.' },
    { key: 'banner_gis_title', value: 'Peta Desa Interaktif' },
    { key: 'banner_gis_subtitle', value: 'Sistem Informasi Geografis' },
    { key: 'banner_gis_description', value: 'Visualisasi peta interaktif seluruh desa di Indonesia beserta fitur-fitur geografis, infrastruktur, dan potensi wilayah.' },
    { key: 'banner_potensi_title', value: 'Potensi Desa' },
    { key: 'banner_potensi_subtitle', value: 'Kekayaan & Unggulan Desa' },
    { key: 'banner_potensi_description', value: 'Eksplorasi berbagai potensi unggulan desa di Indonesia — mulai dari pertanian, pariwisata, kerajinan, hingga budaya lokal yang kaya.' },
  ];
  for (const s of bannerSettings) {
    await prisma.siteSetting.upsert({ where: { key: s.key }, update: {}, create: s });
  }

  // Homepage sections
  const homepageSettings = [
    { key: 'homepage_partner_heading', value: 'Didukung Oleh' },
    { key: 'homepage_partner_description', value: 'APDESI Merah Putih berkolaborasi dengan Kementerian Dalam Negeri dan Kementerian Desa, Pembangunan Daerah Tertinggal, dan Transmigrasi dalam memperkuat peran desa di seluruh Indonesia.' },
    { key: 'homepage_partner_1_name', value: 'Kementrian Dalam Negeri' },
    { key: 'homepage_partner_2_name', value: 'Kementrian Desa & Pembangunan Daerah Tertinggal' },
    { key: 'homepage_news_heading', value: 'Berita Desa Terkini' },
    { key: 'homepage_news_description', value: 'Update kegiatan, program, dan publikasi resmi dari APDESI Merah Putih' },
    { key: 'homepage_gallery_heading', value: 'Galeri Kegiatan' },
  ];
  for (const s of homepageSettings) {
    await prisma.siteSetting.upsert({ where: { key: s.key }, update: {}, create: s });
  }

  console.log('Created SiteSetting entries');

  console.log('\nSeed completed successfully!');
  console.log('\nDefault credentials:');
  console.log('  Super Admin: superadmin@apdesi.or.id / SuperAdmin@123');
  console.log('  Admin:       admin@apdesi.or.id / Admin@123456');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
