import { baseMeta } from '~/utils/meta';

export async function clientLoader() {
  return { posts: [], featured: null };
}

export function meta() {
  return baseMeta({
    title: 'Articles',
    description: 'Technical articles and notes.',
  });
}

export { Articles as default } from './articles';
