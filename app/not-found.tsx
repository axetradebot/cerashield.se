import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec dark center">
      <div className="wrap narrow">
        <h1>Sidan kunde inte hittas</h1>
        <p>Sidan du letar efter finns inte eller har flyttats.</p>
        <Link href="/" className="btn">
          Till startsidan
        </Link>
      </div>
    </section>
  );
}
