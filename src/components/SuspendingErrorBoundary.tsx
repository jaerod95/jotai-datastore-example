import React, { Suspense } from "react";

import ErrorBoundary from "./ErrorBoundary";

/**
 * A component that suspends while loading and shows an error fallback if there is an error.
 * Just a helper component to ensure you handle errors properly when working with suspense.
 */
const SuspendingErrorBoundary = ({
  loadingFallback,
  errorFallback,
  children,
}: {
  loadingFallback: React.ReactNode;
  errorFallback: React.ReactNode;
  children: React.ReactNode;
}) => {
  return (
    <ErrorBoundary fallback={errorFallback}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
};

export default SuspendingErrorBoundary;
