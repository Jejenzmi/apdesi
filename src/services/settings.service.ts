import prisma from '../prisma';

export async function getSetting(key: string) {
  const setting = await prisma.siteSetting.findUnique({ where: { key } });
  return setting ? { key: setting.key, value: setting.value } : null;
}

export async function listSettings() {
  return prisma.siteSetting.findMany({ orderBy: { key: 'asc' } });
}

export async function upsertSetting(key: string, value: string) {
  return prisma.siteSetting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

export async function deleteSetting(key: string) {
  const existing = await prisma.siteSetting.findUnique({ where: { key } });
  if (!existing) return null;
  await prisma.siteSetting.delete({ where: { key } });
  return { message: 'Setting deleted successfully' };
}
