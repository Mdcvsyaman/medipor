export interface EventBusPort {
  emit(event: string, payload?: unknown): void;
}
