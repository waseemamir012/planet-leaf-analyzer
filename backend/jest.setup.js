// Jest global setup

// Unconditionally polyfill setImmediate and clearImmediate for ONNX runtime
global.setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
global.clearImmediate = clearTimeout;

// Polyfill TextEncoder and TextDecoder for environments where they are missing (e.g., Jest jsdom)
const { TextEncoder, TextDecoder } = require('util');
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}

// Mock process.exit to prevent Jest from terminating early during tests
jest.spyOn(process, 'exit').mockImplementation(() => {});

// Suppress noisy console.error messages from model initialization failures
const originalConsoleError = console.error;
console.error = (...args) => {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('model init failed')) {
    // Silently ignore these expected errors
    return;
  }
  originalConsoleError.apply(console, args);
};
