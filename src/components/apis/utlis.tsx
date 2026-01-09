const REACT_APP_API_URL = 'http://localhost:8000'
// process.env.REACT_APP_API_URL

export const getApiUrl = (endpoint, end_slash = true) =>
    `${REACT_APP_API_URL}/api/${endpoint}${end_slash ? '/' : ''}`;