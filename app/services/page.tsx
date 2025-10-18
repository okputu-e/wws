import Hero from "../components/hero/Hero";
import Image from "next/image";

export default function Services() {
  return (
    <>
      <Hero>
        <section className="w-full">
          <Image
            src="/illustrations/golden-gate-bridge.svg"
            alt="About White Works services"
            className="object fit w-full h-full"
            priority
            width={96}
            height={96}
          />
        </section>
        <section className="w-full">
          <h1 className="text-4xl font-bold md:text-5xl text-primary">
            Bridging Your Ideas to Reality
          </h1>
          <p className="mt-5 mb-5 text-xl text-secondary">
            We connect creativity, technology, and expertise to deliver services
            that move your vision from concept to completion.
          </p>
        </section>
      </Hero>
    </>
  );
}
