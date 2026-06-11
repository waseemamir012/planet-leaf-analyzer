// Jest test suite for live_scan module – Test Cases 60
// -------------------------------------------------------
// These tests cover the scenarios described in the Word document "Test_Cases_60_Updated.docx".
// The liveScan function is imported from the frontend module and mocked where necessary.

const { liveScan } = require('../../js/live_scan'); // Adjust path if needed

// Mock the fetch API used inside live_scan.js
global.fetch = jest.fn();

// Helper to create a mock File object
function createMockFile(name, type, size) {
  const blob = new Blob(['a'.repeat(size)], { type });
  return new File([blob], name, { type, lastModified: Date.now() });
}

describe('Test Cases 60 – liveScan', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('processes a valid leaf image successfully', async () => {
    const mockFile = createMockFile('leaf.jpg', 'image/jpeg', 120000);
    // Mock successful fetch response
    fetch.mockResolvedValueOnce({
      json: async () => ({ results: [{ label: 'Mango', confidence: 0.92 }], isSimulation: false })
    });
    const result = await liveScan(mockFile);
    expect(result.success).toBe(true);
    expect(result.prediction).toBe('Mango');
  });

  test('rejects a non‑leaf image', async () => {
    const mockFile = createMockFile('cat.png', 'image/png', 90000);
    fetch.mockResolvedValueOnce({ json: async () => ({ error: 'Invalid leaf image' }) });
    const result = await liveScan(mockFile);
    expect(result.success).toBe(false);
    expect(result.error).toMatch(/invalid leaf/i);
  });

  test('rejects an oversized file', async () => {
    const mockFile = createMockFile('big_leaf.jpg', 'image/jpeg', 10 * 1024 * 1024);
    const result = await liveScan(mockFile);
    expect(result.success).toBe(false);
    expect(result.error).toMatch(/too large/i);
  });

  test('handles missing MIME type gracefully', async () => {
    // Create a file without a type (empty string)
    const mockFile = createMockFile('unknown', '', 50000);
    const result = await liveScan(mockFile);
    expect(result.success).toBe(false);
    expect(result.error).toMatch(/unsupported file type/i);
  });

  test('includes metadata in a successful response', async () => {
    const mockFile = createMockFile('leaf_meta.jpg', 'image/jpeg', 130000);
    fetch.mockResolvedValueOnce({
      json: async () => ({ results: [{ label: 'Tomato', confidence: 0.88 }], isSimulation: false, metadata: { source: 'frontend' } })
    });
    const result = await liveScan(mockFile);
    expect(result.success).toBe(true);
    expect(result.metadata).toBeDefined();
    expect(result.metadata.source).toBe('frontend');
  });
});
