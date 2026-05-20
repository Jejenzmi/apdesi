-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'AUTHOR');

-- CreateEnum
CREATE TYPE "PotensiType" AS ENUM ('PERTANIAN', 'PERKEBUNAN', 'PERIKANAN', 'PARIWISATA', 'KERAJINAN', 'INDUSTRI', 'BUDAYA', 'INFRASTRUKTUR', 'LAINNYA');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "confirmed" BOOLEAN NOT NULL DEFAULT false,
    "blocked" BOOLEAN NOT NULL DEFAULT false,
    "provider" TEXT NOT NULL DEFAULT 'local',
    "role" "Role" NOT NULL DEFAULT 'AUTHOR',
    "resetPasswordToken" TEXT,
    "confirmationToken" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Media" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "alternativeText" TEXT,
    "caption" TEXT,
    "width" INTEGER,
    "height" INTEGER,
    "formats" JSONB,
    "hash" TEXT NOT NULL,
    "ext" TEXT NOT NULL,
    "mime" TEXT NOT NULL,
    "size" DOUBLE PRECISION NOT NULL,
    "url" TEXT NOT NULL,
    "previewUrl" TEXT,
    "provider" TEXT NOT NULL DEFAULT 'minio',
    "providerMetadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Media_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Category" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Article" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "content" JSONB,
    "views" INTEGER NOT NULL DEFAULT 0,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "authorId" INTEGER,
    "categoryId" INTEGER,
    "thumbnailId" INTEGER,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Gallery" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "isHeader" BOOLEAN NOT NULL DEFAULT false,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "mediaId" INTEGER,

    CONSTRAINT "Gallery_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Structure" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "quote" TEXT NOT NULL,
    "order" INTEGER NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "photoId" INTEGER,

    CONSTRAINT "Structure_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tentang" (
    "id" SERIAL NOT NULL,
    "text" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Tentang_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visi" (
    "id" SERIAL NOT NULL,
    "text" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Visi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Misi" (
    "id" SERIAL NOT NULL,
    "text" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Misi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TugasPokok" (
    "id" SERIAL NOT NULL,
    "text" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TugasPokok_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DesaEntry" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "province" TEXT NOT NULL,
    "regency" TEXT NOT NULL,
    "district" TEXT NOT NULL,
    "postalCode" TEXT,
    "population" INTEGER,
    "area" DOUBLE PRECISION,
    "foundedYear" INTEGER,
    "villageHead" TEXT,
    "description" JSONB,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "altitude" DOUBLE PRECISION,
    "geoJson" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "thumbnailId" INTEGER,

    CONSTRAINT "DesaEntry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DesaPotensi" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "type" "PotensiType" NOT NULL DEFAULT 'LAINNYA',
    "title" TEXT NOT NULL,
    "description" JSONB,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "desaId" INTEGER NOT NULL,
    "thumbnailId" INTEGER,

    CONSTRAINT "DesaPotensi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GisFeature" (
    "id" SERIAL NOT NULL,
    "documentId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "featureType" TEXT NOT NULL DEFAULT 'Point',
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "geoJson" JSONB,
    "color" TEXT NOT NULL DEFAULT '#3388ff',
    "icon" TEXT,
    "description" TEXT,
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "desaId" INTEGER,

    CONSTRAINT "GisFeature_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_documentId_key" ON "User"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Media_documentId_key" ON "Media"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "Category_documentId_key" ON "Category"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Article_documentId_key" ON "Article"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "Article_slug_key" ON "Article"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Article_thumbnailId_key" ON "Article"("thumbnailId");

-- CreateIndex
CREATE UNIQUE INDEX "Gallery_documentId_key" ON "Gallery"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "Gallery_mediaId_key" ON "Gallery"("mediaId");

-- CreateIndex
CREATE UNIQUE INDEX "Structure_documentId_key" ON "Structure"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "Structure_order_key" ON "Structure"("order");

-- CreateIndex
CREATE UNIQUE INDEX "Structure_photoId_key" ON "Structure"("photoId");

-- CreateIndex
CREATE UNIQUE INDEX "DesaEntry_documentId_key" ON "DesaEntry"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "DesaEntry_slug_key" ON "DesaEntry"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "DesaEntry_thumbnailId_key" ON "DesaEntry"("thumbnailId");

-- CreateIndex
CREATE UNIQUE INDEX "DesaPotensi_documentId_key" ON "DesaPotensi"("documentId");

-- CreateIndex
CREATE UNIQUE INDEX "GisFeature_documentId_key" ON "GisFeature"("documentId");

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Article" ADD CONSTRAINT "Article_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Gallery" ADD CONSTRAINT "Gallery_mediaId_fkey" FOREIGN KEY ("mediaId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Structure" ADD CONSTRAINT "Structure_photoId_fkey" FOREIGN KEY ("photoId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DesaEntry" ADD CONSTRAINT "DesaEntry_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DesaPotensi" ADD CONSTRAINT "DesaPotensi_desaId_fkey" FOREIGN KEY ("desaId") REFERENCES "DesaEntry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DesaPotensi" ADD CONSTRAINT "DesaPotensi_thumbnailId_fkey" FOREIGN KEY ("thumbnailId") REFERENCES "Media"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GisFeature" ADD CONSTRAINT "GisFeature_desaId_fkey" FOREIGN KEY ("desaId") REFERENCES "DesaEntry"("id") ON DELETE SET NULL ON UPDATE CASCADE;
