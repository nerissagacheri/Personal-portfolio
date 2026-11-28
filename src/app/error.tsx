"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="wrap flex min-h-[85svh] flex-col justify-center py-32">
      <p className="label mb-6 !text-accent">Something failed</p>
      <h1 className="display max-w-[12ch]">
        Even good systems need a <span className="em">retry.</span>
      </h1>
      <p className="mt-10">
        <button type="button" className="btn btn-solid" onClick={reset}>
          Try again
        </button>
      </p>
    </section>
  );
}
