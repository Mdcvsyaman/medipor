export interface HttpPort {
  get(url: string, options?: unknown): Promise<unknown>;
  post(url: string, body: unknown, options?: unknown): Promise<unknown>;
}
