import Image from "next/image";
import Hero from "../components/hero/Hero";

export default function Contact() {
  return (
    <>
      <Hero>
        <section className="w-full">
          <h1 className="text-4xl font-bold md:text-5xl text-primary">
            Let’s Bring Your Ideas to Life
          </h1>
          <p className="mt-5 mb-5 text-xl text-secondary">
            Reach out to our team today — whether you need printing, workspace,
            or digital solutions, we’re here to help you get started fast.
          </p>
        </section>
        <section className="w-full">
          <Image
            src="conversion.svg"
            alt="contact us"
            className="object fit w-full h-full"
            width={96}
            height={96}
          />
        </section>
      </Hero>
      <section className="py-16 px-4 bg-white">
        <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <section className="rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d993.5957128882889!2d7.924744516986083!3d5.04151536351706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x105d57b038888d61%3A0xc8070bcbde9eedc8!2sData%20Analysis%20Using%20SPSS!5e0!3m2!1sen!2seg!4v1760733491958!5m2!1sen!2seg"
              width={600}
              height={450}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </section>
          <section>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-[#0000FF] to-[#007DDB] bg-clip-text text-transparent">
              We’d Love to Hear From You
            </h2>
            <p className="text-gray-600 mb-8">
              Reach out with questions, project details, or service requests. We
              respond within 24 hours.
            </p>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg px-4 py-2"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-lg px-4 py-2"
              />
              <textarea
                placeholder="Your Message"
                className="w-full border rounded-lg px-4 py-2"
              ></textarea>
              <button
                type="submit"
                className="bg-gradient-to-r from-[#0000FF] to-[#007DDB] text-white font-semibold px-6 py-2 rounded-lg hover:opacity-90"
              >
                Send Message
              </button>
            </form>
          </section>
        </section>
      </section>
    </>
  );
}
