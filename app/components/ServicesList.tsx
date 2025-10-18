import { servicesData } from "@/app/data/services";
import Link from "next/link";

export default function ServicesList() {
  return (
    <section className="flex flex-wrap">
      {servicesData.map((service) => (
        <section
          key={service.id}
          className="w-full md:w-[300px] h-[250px] shadow-[#3f3d56] shadow hover:shadow-2xs flex flex-col justify-evenly my-2 mx-auto p-4 rounded-lg"
        >
          <img
            src={`/illustrations/${service.slug}.svg`}
            alt=""
            className="w-10 my-2"
          />
          <h3 className="text-xl text-primary">{service.title}</h3>
          <p className="mt-1 text-lg text-secondary">{service.description}</p>
        </section>
      ))}
      <section className="md:w-[300px] md:h-[250px] flex flex-col md:items-end md:justify-end my-2 md:mx-auto md:p-4">
        <Link
          href={"/services"}
          className="px-6 py-3 text-secondary transition duration-100 bg-white border-2 border-secondary hover:border-primary hover:bg-primary hover:text-white"
        >
          See More
        </Link>
      </section>
    </section>
  );
}
