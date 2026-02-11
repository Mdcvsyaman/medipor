export type AnalyticsEvent = {
  id: string;
  type: string;
  payload: unknown;
  createdAt: string;
};

export type TrackEventInput = {
  type: string;
  payload: unknown;
};
