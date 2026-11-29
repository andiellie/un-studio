import Link from "next/link";
import { services } from "@/data/services";
import StampPills from "./StampPills";

export type ServicesProps = Record<string, never>;

export default function Services() {
  return (
    <section className="mt-24 sm:mt-32">
      <h2 className="font-serif text-3xl italic sm:text-4xl">Lo que hacemos</h2>

      <ul className="mt-10 border-b border-black">
        {services.map((service, i) => (
          <li
            key={service.id}
            // Number on the left; title, subtitle, description and pills stacked
            // in one column at every width.
            className="grid gap-6 border-t border-black py-10 sm:grid-cols-[3rem_1fr] lg:grid-cols-[4rem_1fr] lg:gap-x-10 lg:py-14"
          >
            <span className="font-serif text-lg text-black/40 italic tabular-nums">0{i + 1}</span>

            <div>
              <h3 className="text-3xl font-medium tracking-tight sm:text-5xl">{service.title}</h3>
              <p className="mt-2 font-serif text-xl text-black/50 italic sm:text-2xl">
                {service.subtitle}
              </p>
            </div>

            {/* Capped width so the description keeps a comfortable line length on wide screens. */}
            <div className="flex max-w-3xl flex-col gap-6 sm:col-start-2">
              <p className="text-lg leading-relaxed text-black/80">{service.description}</p>
              {/* Offset by service so each list starts on a different color. */}
              <StampPills items={service.includes} offset={i * 2} />
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-2xl tracking-tight sm:text-3xl">
          ¿Tienes un proyecto en mente?
        </p>
        <Link
          href="/contact"
          className="rounded-full bg-black px-10 py-4 text-lg font-medium tracking-tight text-white transition-colors duration-200 hover:bg-[#FFE600] hover:text-black"
        >
          cuéntanos
        </Link>
      </div>
    </section>
  );
}
