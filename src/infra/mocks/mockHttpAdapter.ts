export class MockHttpAdapter {
  async get(url: string) {
    return { url, method: "GET", ok: true };
  }

  async post(url: string, body: unknown) {
    return { url, method: "POST", body, ok: true };
  }
}
