export function devConsoleError(...args) {
  if (typeof process !== "undefined" && process.env.NODE_ENV === "production") {
    return;
  }
  console.error(...args);
}
