import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-small text-primary">404</p>
      <h1 className="mt-3 font-display text-h2 font-semibold text-ink">
        This address does not resolve.
      </h1>
      <p className="mt-4 max-w-md text-body">
        The page you are looking for is not part of this network.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-sm bg-primary px-5 py-3 text-small font-medium text-white transition-colors hover:bg-ink"
      >
        Back to home
      </Link>
    </div>
  );
}
