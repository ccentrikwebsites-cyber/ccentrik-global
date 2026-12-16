import Image from "next/image";
import Link from "next/link";

export default function BusinessStrip({ title, copy, href, action, image, alt }) {
  return (
    <section className="business-strip" aria-label={title}>
      <div className="business-strip-photo">
        <Image src={`/assets/generated/${image}.webp`} alt={alt} fill sizes="(max-width: 800px) 100vw, 52vw" />
      </div>
      <div className="business-strip-content">
        <h2>{title}</h2>
        <p>{copy}</p>
        <Link className="business-strip-button" href={href}>{action}</Link>
      </div>
    </section>
  );
}
