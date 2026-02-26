const origWarn = console.warn;
console.warn = function(...args) {
  if (typeof args[0] === 'string' && args[0].includes('postcss')) return;
  origWarn.apply(console, args);
};
