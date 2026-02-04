import { CmsProvider } from '@prisma/client';
import { storyblokConnector } from '@headmin/cms-storyblok';
import { payloadConnector } from '@headmin/cms-payload';
import { strapiConnector } from '@headmin/cms-strapi';

export function getCmsConnector(provider: CmsProvider) {
  switch (provider) {
    case 'STORYBLOK':
      return storyblokConnector;
    case 'PAYLOAD':
      return payloadConnector;
    case 'STRAPI':
      return strapiConnector;
    default:
      throw new Error(`Unsupported provider: ${provider}`);
  }
}
