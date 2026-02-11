export interface Span {
  id: string;
  traceId: string;
  parentId: string | null;
  service: string;
  stage: string;
  start: number;
  duration: number;
}
