import { ScrollFadeIn } from "@/components/ScrollFadeIn";
import { certificates } from "@/data/certificate";
import Image from "next/image";

const roles = [
  {
    title: "Arise by INFINITAS",
    place: "Bangkok",
    date: "Jun 2023 – Present",
  }
];

const languages = [
  "Thai · Native",
  "English · Proficient (C1)",
  "IELTS Academic 7.0 · 10 October 2026",
];

export const Certificates = () => {
  return (
    <ScrollFadeIn>
      <div className="flex w-full flex-col items-center px-5 py-28 md:px-10">
        <div className="flex w-full max-w-5xl flex-col gap-12">
          <section>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-300">
              Experience
            </p>
            <ul className="mt-4 flex flex-col gap-5">
              {roles.map((role) => (
                <li key={role.title}>
                  <p className="text-xs text-white/45">{role.date}</p>
                  <p className="mt-1 text-sm font-medium text-white/90">
                    {role.title}
                  </p>
                  <p className="mt-0.5 text-sm text-white/50">{role.place}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-300">
              Awards
            </p>
            <div className="mt-4">
              <p className="text-xs text-white/45">2026</p>
              <p className="mt-1 text-sm font-medium text-white/90">
                AI MAKEATHON
              </p>
              <p className="mt-0.5 text-sm text-white/50">
                Housing loan AI lending project · Arise by INFINITAS Co., Ltd.
              </p>
            </div>
          </section>

          <section>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-300">
              Languages
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-white/75 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {languages.map((language) => (
                <li key={language}>{language}</li>
              ))}
            </ul>
          </section>

          <section>
            <p className="text-[11px] uppercase tracking-[0.22em] text-teal-300">
              Certificates
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {certificates.map((certificate) => (
                <a
                  key={certificate.title}
                  href={certificate.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:bg-white/10 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 px-4 py-4 text-white sm:gap-6 sm:px-6"
                >
                  <Image
                    src={certificate.image}
                    alt=""
                    width={96}
                    height={96}
                    className="h-16 w-16 shrink-0 object-contain sm:h-24 sm:w-24"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-teal-300">
                      {certificate.date}
                      {certificate.code ? ` · ${certificate.code}` : ""}
                    </p>
                    <p className="mt-1 text-base font-semibold leading-snug sm:text-xl">
                      {certificate.title}
                    </p>
                    <p className="mt-1 text-sm text-white/50">
                      {certificate.issuer}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </ScrollFadeIn>
  );
};
