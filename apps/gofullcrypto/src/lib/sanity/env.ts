export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'e4q5r5bt';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
export const apiVersion = '2024-01-01';

export function isStudioConfigured(): boolean {
  return Boolean(projectId && dataset);
}
