export const getApiUrl = (endpoint: string, end_slash = true) =>
    `${import.meta.env.VITE_API_URL}/api/${endpoint}${end_slash ? '/' : ''}`;