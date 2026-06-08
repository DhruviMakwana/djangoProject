import MagnetoLoader from "./MagnetoLoader";

export default function BrandPageLoading({ label = "Loading" }) {
  return (
    <div className="brand-page-loading" aria-busy="true" aria-live="polite">
      <MagnetoLoader variant="full" label={label} />
    </div>
  );
}
