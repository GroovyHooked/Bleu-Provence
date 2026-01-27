/**
 * Build version utility for debugging cache issues.
 * BUILD_TIMESTAMP is injected at build time by Vite.
 */
export const BUILD_TIMESTAMP = '__BUILD_TIMESTAMP__' as string;

/**
 * Check if this build is newer than a cached version.
 * Useful for debugging cache issues in production.
 */
export function logBuildInfo(): void {
  if (import.meta.env.PROD) {
    console.info(`[Bleu Provence] Build: ${BUILD_TIMESTAMP}`);
  }
}
