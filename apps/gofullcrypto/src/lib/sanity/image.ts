import imageUrlBuilder from '@sanity/image-url';
import { projectId, dataset } from './env';

const builder = imageUrlBuilder({ projectId, dataset });

export function urlFor(source: { asset: { _ref: string } }) {
  return builder.image(source);
}
