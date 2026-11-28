import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[85svh] flex-col justify-center py-32">
      <p className="label mb-6 !text-accent">404 · No route matched</p>
      <h1 className="display max-w-[12ch]">
        This node is <span className="em">not connected.</span>
      </h1>
      <p className="mt-10">
        <Link href="/" className="btn btn-solid">
          Return home
        </Link>
      </p>
    </section>
  );
}
