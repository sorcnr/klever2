import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const client = createClient({
  projectId: 'bsdd39m4',
  dataset: 'production',
  useCdn: true, // set to false if you want to ensure fresh data
  apiVersion: '2023-05-03', // use current date (YYYY-MM-DD) to target the latest API version
});

const builder = createImageUrlBuilder({ projectId: 'bsdd39m4', dataset: 'production' });

export function urlFor(source: Parameters<typeof builder.image>[0]) {
  if (!source) return null;
  return builder.image(source);
}
