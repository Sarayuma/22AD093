export function logEvent(action, details = {}) {
  console.log(`[LOG] ${new Date().toLocaleString()} - ${action}`, details);
}
