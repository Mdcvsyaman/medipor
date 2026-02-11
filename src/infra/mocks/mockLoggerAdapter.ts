export class MockLoggerAdapter {
  info(message: string, data?: unknown) {
    console.log(`[info]`, message, data);
  }

  error(message: string, data?: unknown) {
    console.error(`[error]`, message, data);
  }
}
