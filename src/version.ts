/** Build-time injected version string from git describe */
export const APP_VERSION: string = import.meta.env.VITE_APP_VERSION ?? '0.0.0-dev'
