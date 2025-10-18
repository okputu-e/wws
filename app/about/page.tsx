import Hero from "../components/hero/Hero";
import Image from "next/image";
import MoonLight from "@/public/illustrations/moonlight.svg";

export default function About() {
  return (
    <>
      <Hero>
        <section className="w-full">
          <Image
            src="about-us.svg"
            alt="About White Works services"
            className="object fit w-full h-full"
            priority
            width={96}
            height={96}
          />
        </section>
        <section className="w-full">
          <h1 className="text-4xl font-bold md:text-5xl text-primary">
            Built on Passion, Driven by Purpose
          </h1>
          <p className="mt-5 mb-5 text-xl text-secondary">
            Learn about our journey, our people, and the values that fuel our
            commitment to excellence.
          </p>
        </section>
      </Hero>

      <section className="w-full gap-8 px-6 py-4 max-w-7xl m-auto">
        <h2 className="text-3xl font-bold md:text-4xl text-primary">
          Our Mission
        </h2>
        <section className="flex flex-col-reverse md:flex-row justify-center items-center">
          <p className="text-lg md:text-xl text-secondary flex-1/2 my-5">
            To empower individuals and organizations through creative
            innovation, reliable printing solutions, and digital excellence. We
            aim to bridge the gap between imagination and impact—turning ideas
            into tangible results that inspire and transform communities.
          </p>
          <section className="flex-1/2 my-5">
            <Image
              src="goal.svg"
              alt="about"
              className="w-full h-full"
              priority
              width={96}
              height={96}
            />
          </section>
        </section>
      </section>

      <section className="w-full gap-8 px-6 py-4 max-w-7xl m-auto">
        <h2 className="text-3xl font-bold md:text-4xl text-primary">
          Our Vision
        </h2>
        <section className="flex flex-col-reverse md:flex-row-reverse justify-center items-center">
          <p className="text-lg md:text-xl text-secondary flex-1/2 my-5">
            To be a leading hub for creativity, research, and digital
            transformation across Africa and beyond—where every client, creator,
            and collaborator finds the tools and support to bring bold ideas to
            life.
          </p>
          <section className="flex-1/2 my-5">
            <Image
              src="stars.svg"
              alt="about"
              className="w-full h-full"
              priority
              width={96}
              height={96}
            />
          </section>
        </section>
      </section>
      <section className="w-full gap-8 px-6 py-4 max-w-7xl m-auto">
        <h2 className="text-3xl font-bold md:text-4xl text-primary text-center">
          Meet the Team
        </h2>
        <p className="text-sm md:text-lg text-secondary text-center my-2">
          Behind every great service is a passionate team.
        </p>
        <p className="text-lg md:text-xl text-secondary my-2">
          Our people are designers, researchers, developers, and strategists who
          share one goal—to deliver quality, innovation, and trust in everything
          we do. Together, we build solutions that not only meet expectations
          but set new standards for creativity and excellence.
        </p>
      </section>
    </>
  );
}
