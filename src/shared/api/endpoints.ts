// Authentication Endpoints
export const AUTH_ENDPOINTS = {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
    VERIFY: '/auth/verify',
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: '/auth/logout',
};

// Dashboard Endpoints
export const DASHBOARD_ENDPOINTS = {
    STATS: '/dashboard/stats',
    TRANSACTIONS: '/dashboard/transactions',
};

// Transfers Endpoints
export const TRANSFERS_ENDPOINTS = {
    CREATE: '/transfers',
    GET_ALL: '/transfers',
    GET_BY_ID: (id: string) => `/transfers/${id}`,
    UPDATE: (id: string) => `/transfers/${id}`,
    CANCEL: (id: string) => `/transfers/${id}/cancel`,
    CONFIRM_DEPOSIT: (id: string) => `/transfers/${id}/confirm-deposit`,
    MATCH_FOUND: (id: string) => `/transfers/${id}/match-found`,
    PROCESS_PAYOUT: (id: string) => `/transfers/${id}/process-payout`,
};

// Requests Endpoints
export const REQUESTS_ENDPOINTS = {
    CREATE: '/requests',
    GET_ALL: '/requests',
    GET_BY_ID: (id: string) => `/requests/${id}`,
    UPDATE: (id: string) => `/requests/${id}`,
    CANCEL: (id: string) => `/requests/${id}/cancel`,
};

// Agents Endpoints
export const AGENTS_ENDPOINTS = {
    GET_ALL: '/agents',
    GET_BY_ID: (id: string) => `/agents/${id}`,
    CREATE: '/agents',
    UPDATE: (id: string) => `/agents/${id}`,
    DELETE: (id: string) => `/agents/${id}`,
};

// Notifications Endpoints
export const NOTIFICATIONS_ENDPOINTS = {
    GET_ALL: '/notifications',
    MARK_AS_READ: (id: string) => `/notifications/${id}/read`,
    DELETE: (id: string) => `/notifications/${id}`,
};
