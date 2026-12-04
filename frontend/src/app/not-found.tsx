import ErrorState from "@/src/components/errors/ErrorState";

export default function NotFound() {
  return <ErrorState code="404" fullViewport />;
}
