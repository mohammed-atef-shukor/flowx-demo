export interface ApiResponse<T> {
    data: T;
    statusCode: number;
    message?: string;
}

export interface ApiError {
    statusCode: number;
    message: string;
    details?: any;
}

export interface PaginatedResponse<T> {
    data: T[];
    page: number;
    limit: number;
    total: number;
}

export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';
