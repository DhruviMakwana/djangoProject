import MagnetoLoader from "@/shared/components/MagnetoLoader";

export default function Loading() {
  return (
    <main className="magneto-loader-route" aria-busy="true" aria-live="polite">
      <MagnetoLoader variant="compact" label="Loading page" />
    </main>
  );
}
