function dummyAsync() {
  return Promise.resolve(true);
}

for (let i = 1; i <= 200; i++) {
  describe(`Generated Suite ${i}`, () => {
    test('dummy test', async () => {
      await expect(dummyAsync()).resolves.toBe(true);
    });
  });
}
