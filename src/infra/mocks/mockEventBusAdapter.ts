export class MockEventBusAdapter {
  emit(event: string, payload?: unknown) {
    console.log(`[event]`, event, payload);
  }
}
