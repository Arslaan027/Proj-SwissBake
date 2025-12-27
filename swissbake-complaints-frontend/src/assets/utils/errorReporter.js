// utils/errorReporter.js

let listener = null;

/**
 * Subscribe to errors emitted from the ErrorBoundary.
 * This function is usually called inside a custom hook like useReportError.
 */
export const subscribeToErrors = (fn) => {
  listener = fn;
};

/**
 * Emit an error caught by the ErrorBoundary.
 * This will trigger the function subscribed via subscribeToErrors.
 */
export const emitError = (error, info) => {
  if (listener) {
    listener(error, info);
  }
};