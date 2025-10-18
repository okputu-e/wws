import Hero from "./components/hero/Hero";
import Link from "next/link";
import HeroSlider from "@/app/components/hero/HeroSlider";
import MoonLight from "@/public/illustrations/moonlight.svg";
import Image from "next/image";
import ServicesList from "./components/ServicesList";

export default function Home() {
  return (
    <>
      <Hero>
        <section className="w-full h-[400px]">
          <h1 className="text-4xl font-bold md:text-5xl text-primary">
            Empowering creators, students, and professionals.
          </h1>
          <p className="mt-5 mb-5 text-lg md:text-xl text-secondary">
            Be part of a growing network redefining education, printing, and
            digital innovation — where ideas meet execution.
          </p>
          <section className="flex gap-4">
            <Link
              href="/services"
              className="px-6 py-3 text-secondary transition duration-100 bg-white border-2 border-secondary hover:border-primary hover:bg-primary hover:text-white"
            >
              Explore Services
            </Link>
          </section>
        </section>
        <HeroSlider />
      </Hero>

      {/* ABOUT */}
      <section className="w-full md:h-screen flex items-center">
        <section className="gap-8 px-6 py-4 max-w-7xl m-auto">
          <h2 className="text-3xl font-bold md:text-4xl text-primary">
            About Us
          </h2>

          <section className="flex flex-col-reverse md:flex-row-reverse justify-center md:items-end gap-5 md:my-10">
            <p className="text-lg md:text-xl text-secondary flex-1/2 mt-2 md:mb-0 mb-5">
              At WhiteWorks Services, we believe knowledge and innovation open
              doors. From academic research to tech solutions, training, and
              workspace access, we help students, professionals, and
              organizations achieve their goals.
            </p>
            <section className="flex-1/2">
              <Image
                src={MoonLight}
                alt="about"
                className="w-full h-full"
                priority
                width={96}
                height={96}
              />
            </section>
          </section>

          <section className="flex gap-4">
            <Link
              href={"/about"}
              className="px-6 py-3 text-secondary transition duration-100 bg-white border-2 border-secondary hover:border-primary hover:bg-primary hover:text-white"
            >
              Learn More About Us{" "}
            </Link>
          </section>
        </section>
      </section>

      {/* SERVICES */}
      <section className="w-full md:h-screen flex items-center">
        <section className="gap-8 px-6 py-4 max-w-7xl m-auto">
          <h2 className="text-3xl font-bold md:text-4xl text-primary mb-3">
            Our Services
          </h2>
          <ServicesList />
        </section>
      </section>

      {/* CONTACT */}
      {/* <section className="w-full md:h-screen flex items-center">
        <section className="px-6 py-4">
          <h2>Contact Us</h2>
          <address>
            <Link href="mailto:emmanuel@whiteworksservices.com">
              emmanuel@whiteworksservices.com
            </Link>
            <br />
            <Link href="tel:+2348024223106">+2348 0242 23106 </Link>
            <br />
            You may also want to visit us:
            <br />
            Behind ECN BLOCK
            <br />
            Town Campus
            <br />
            University of Uyo, Uyo.
            <br />
            Akwa Ibom State
          </address>
          <Link href={"/contact/"}>Email Us</Link>
        </section>
      </section> */}
    </>
  );
}
