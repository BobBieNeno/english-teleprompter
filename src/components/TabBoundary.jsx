import React, { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import SkeletonLoader from './SkeletonLoader.jsx';

export default function TabBoundary({ resetKey, children }) {
  return (
    <ErrorBoundary resetKey={resetKey}>
      <Suspense fallback={<SkeletonLoader />}>{children}</Suspense>
    </ErrorBoundary>
  );
}
