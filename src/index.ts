import type { Core } from '@strapi/strapi';

const PUBLIC_PRODUCT_ACTIONS = ['api::product.product.find', 'api::product.product.findOne'];

async function enablePublicProductRead(strapi: Core.Strapi) {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });

  if (!publicRole) {
    strapi.log.warn('Public role not found; Product API stays private until permissions are set.');
    return;
  }

  const existing = await strapi.db.query('plugin::users-permissions.permission').findMany({
    where: {
      role: publicRole.id,
      action: { $in: PUBLIC_PRODUCT_ACTIONS },
    },
  });

  const existingActions = new Set(existing.map((permission) => permission.action));

  for (const action of PUBLIC_PRODUCT_ACTIONS) {
    if (!existingActions.has(action)) {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: {
          action,
          role: publicRole.id,
        },
      });
    }
  }
}

export default {
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await enablePublicProductRead(strapi);
  },
};
