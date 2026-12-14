const FRONTEND_URL = process.env.FRONTEND_URL;
const REVALIDATION_SECRET = process.env.REVALIDATION_SECRET;

async function revalidateNextStorefront() {
  if (!FRONTEND_URL || !REVALIDATION_SECRET) {
    return;
  }

  const endpoint = `${FRONTEND_URL.replace(/\/+$/, '')}/api/revalidate`;

  try {
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${REVALIDATION_SECRET}`,
      },
    });
  } catch (error) {
    strapi.log.warn(`Storefront revalidation failed: ${String(error)}`);
  }
}

export default {
  async afterCreate() {
    await revalidateNextStorefront();
  },
  async afterUpdate() {
    await revalidateNextStorefront();
  },
  async afterDelete() {
    await revalidateNextStorefront();
  },
};
