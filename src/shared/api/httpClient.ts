const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

async function apiRequest<T>(url: string, method: string, data?: any): Promise<T> {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    const config: RequestInit = {
        method,
        headers,
    };

    if (data) {
        config.body = JSON.stringify(data);
    }

    try {
        const response = await fetch(`${API_BASE_URL}${url}`, config);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `API error: ${response.statusText}`);
        }

        return await response.json();
    } catch (error: any) {
        console.error(`API Request Error (${method} ${url}):`, error);
        throw error;
    }
}

export const apiGet = <T>(url: string) => apiRequest<T>(url, 'GET');
export const apiPost = <T>(url: string, data: any) => apiRequest<T>(url, 'POST', data);
export const apiPut = <T>(url: string, data: any) => apiRequest<T>(url, 'PUT', data);
export const apiPatch = <T>(url: string, data: any) => apiRequest<T>(url, 'PATCH', data);
export const apiDelete = <T>(url: string) => apiRequest<T>(url, 'DELETE');
