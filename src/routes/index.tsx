import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const App = lazy(() => import("../App.jsx"));

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--clr-bg)]" />}>
      <App />
    </Suspense>
  );
}
