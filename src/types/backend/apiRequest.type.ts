export type RequestConfig = {
  revalidate?: number | false;
  tags?: string[];
  cache?: RequestCache;
};

export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
