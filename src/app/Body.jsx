"use client";

import { useState } from "react";

const whatsapp = "https://wa.me/971586045588";
const phone = "tel:+971586045588";
const workshopCopy =
  "We work exclusively with specialist partner workshops in the UAE to produce custom furniture, bespoke joinery, handcrafted tables, statement seating, upholstery and storage for individual rooms and large developments.";

// Shared spacing follows the homepage margins and the three-column drawing grid.
const wrap = "tw:px-(--m)";
const section = wrap + " tw:mt-[clamp(64px,5.4vw,144px)]";
const grid =
  "tw:grid tw:grid-cols-1 tw:gap-y-8 tw:lg:grid-cols-3 tw:lg:gap-x-(--gut)";
const three =
  "tw:grid tw:gap-x-[clamp(16px,1.25vw,36px)] tw:sm:grid-cols-2 tw:lg:grid-cols-3";
const label =
  "tw:text-[clamp(11px,0.56vw,15px)]! tw:uppercase tw:tracking-[0.025em] tw:leading-[1.35] tw:font-normal!";
const fine = "tw:text-[clamp(11px,0.56vw,15px)]! tw:leading-[1.5]";
const muted = "tw:text-[#696560]";
const rule =
  "tw:border-t tw:border-solid tw:border-x-0 tw:border-b-0 tw:border-black/10";
const title =
  "tw:text-[clamp(25px,1.56vw,42px)]! tw:tracking-[-0.035em] tw:leading-[1.08] tw:font-light!";
const links = "tw:flex tw:flex-wrap tw:gap-x-9 tw:gap-y-3 tw:items-center";
const action =
  label +
  " tw:inline-flex tw:items-center tw:justify-center tw:tracking-[0.055em] tw:min-h-[44px] tw:lg:min-h-[clamp(34px,1.9vw,48px)] tw:px-5! tw:border! tw:border-solid! tw:border-[#151515]! tw:transition-colors";
const solid = action + " tw:bg-[#111]! tw:text-white! tw:hover:bg-[#414141]!";
const outline = action + " tw:hover:bg-[#111]! tw:hover:text-white!";

export default function Body() {
  return (
    <div className="tw:text-[clamp(14px,0.68vw,18px)] tw:lg:text-[clamp(13px,0.68vw,18px)] tw:leading-[1.46] tw:pb-[clamp(76px,6.3vw,170px)]">
      <About />
      <Projects />
      <Capabilities />
      <Areas />
      <WhyCalibro />
      <PrivateClients />
      <Drawings />
      <Production />
      <Process />
      <Insights />
      <Visit />
      <FAQs />
      <QuoteForm />
    </div>
  );
}

function More({ href, children }) {
  return (
    <a
      href={href}
      className={
        label +
        " tw:inline-flex tw:items-center tw:gap-2 tw:hover:underline! tw:underline-offset-4"
      }
    >
      <span aria-hidden="true">+</span>
      {children}
    </a>
  );
}
function Heading({ id, eyebrow, children, note }) {
  return (
    <div
      className={
        grid + " tw:items-end tw:mb-[clamp(28px,2.2vw,64px)] tw:max-lg:gap-y-4"
      }
    >
      <div className="tw:lg:col-span-2">
        <p className={label + " tw:opacity-70 tw:mb-[clamp(18px,1.5vw,42px)]!"}>
          {eyebrow}
        </p>
        <h2 className={title} id={id}>
          {children}
        </h2>
      </div>
      {note && <p className="tw:max-w-[46ch] tw:opacity-85">{note}</p>}
    </div>
  );
}
function NumberLabel({ index }) {
  return (
    <span className={fine + " tw:block tw:opacity-65 tw:tabular-nums"}>
      {String(index + 1).padStart(2, "0")}
    </span>
  );
}

const media = {
  lounge: [
    "sobha-lounge",
    1080,
    1440,
    "Sculptural lounge chairs and a bronze fireplace wall at Sobha – The S Tower",
  ],
  drawing: [
    "drawing-st35-sheet",
    2000,
    1299,
    "ST35 adjustable bar stool shop drawing with dimensions, elevations and finish notes",
  ],
  sample: [
    "sample-board-swivel-chair-flat",
    752,
    1004,
    "Calibro swivel chair sample board with numbered leather, fabric and finish swatches",
  ],
  workshop: [
    "workshop-development-section",
    960,
    1280,
    "Development section at a partner workshop in Dubai",
  ],
  upholstery: [
    "studyhouse-a24",
    2560,
    1706,
    "Detail of the green upholstery on a custom chair at Study House",
  ],
  bedroom: [
    "ilprimo-a14",
    2560,
    1706,
    "Upholstered bed and full-height headboard in the Il Primo penthouse",
  ],
};
function Photo({
  name,
  sizes = "(max-width: 1023px) 84vw, 23vw",
  className = "",
}) {
  const [file, width, height, alt] = media[name];
  const srcSet = [400, 800, 1400]
    .filter((w) => w < width)
    .map((w) => `/img/w${w}/${file}.webp ${w}w`);
  srcSet.push(`/img/${file}.webp ${width}w`);
  return (
    <img
      src={`/img/${file}.webp`}
      srcSet={srcSet.join(", ")}
      width={width}
      height={height}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={"tw:block tw:w-full tw:bg-black/5 " + className}
    />
  );
}

function About() {
  const points = [
    "We source materials and components from trusted European manufacturers and check each selection against your specification.",
    "Our team coordinates local workshops and checks the detailing, assembly and finish of every piece.",
    "We schedule production, delivery and installation together to keep your project on time.",
  ];
  return (
    <section
      className={wrap + " " + grid + " tw:pt-[clamp(48px,3.8vw,104px)]"}
      aria-labelledby="intro-h"
    >
      <div className="tw:lg:col-span-2 tw:flex tw:flex-col">
        <p className={label + " " + muted}>About Calibro</p>
        <h2
          id="intro-h"
          className={title + " tw:my-[clamp(20px,1.55vw,42px)]!"}
        >
          Bespoke Furniture Partner for Architects,
          <br className="tw:hidden tw:lg:block" /> Designers &amp; Developers
          Across the UAE
        </h2>
        <div className="tw:max-w-[54ch] tw:grid tw:gap-3">
          <p>
            Calibro is a custom furniture partner for architects, interior
            designers, developers and private clients in the UAE and across the
            GCC. We manage pricing, approvals, production and delivery, with
            warranty terms agreed for each project.
          </p>
          <p>{workshopCopy}</p>
        </div>
        <ol className={three + " tw:mt-7! tw:gap-y-4 tw:sm:max-lg:grid-cols-3"}>
          {points.map((text, i) => (
            <li key={text} className={fine}>
              <NumberLabel index={i} />
              <p className="tw:mt-3!">{text}</p>
            </li>
          ))}
        </ol>
        <div className={links + " tw:mt-auto tw:pt-8"}>
          <More href="/about">About Calibro</More>
          <More href="#quote">Send your drawings</More>
        </div>
      </div>
      <figure className="tw:max-lg:max-w-[520px]">
        <Photo name="lounge" />
        <figcaption className={fine + " tw:mt-3"}>
          Sobha – The S Tower. Interior design FF+D Architects, furniture by
          Calibro.
          <span className={"tw:block tw:mt-1 " + muted}>
            Film 01 (hero), 30 seconds, silent: an illustrative brand film. The
            photographs on this site are of Calibro projects.
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

const projects = [
  [
    "/projects/il-primo-penthouse",
    "ilprimo-living-2560",
    2560,
    1706,
    "Living room of the Il Primo penthouse with bespoke modular sofas, lounge chairs and a glass coffee table by Calibro, the Downtown Dubai skyline behind floor-to-ceiling glass",
    "Il Primo Penthouse",
    "Downtown Dubai · Penthouse · 492 m²",
    "Interior design WEDO Interiors",
  ],
  [
    "/projects/grand-bleu-tower-1",
    "grandbleu-living-2560",
    2560,
    1706,
    "Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall and brass ring pendant",
    "Grand Bleu Tower 1",
    "Emaar Beachfront · Residence · 195 m²",
    "Interior design WEDO Interiors",
  ],
  [
    "/projects/study-house",
    "studyhouse-cinema-2560",
    2560,
    1706,
    "Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro",
    "Study House",
    "Al Khawaneej · Cinema room · 203.9 m²",
    "Interior design ISTO Architecture",
  ],
  [
    "/projects/sobha-s-tower",
    "sobha-lounge",
    1080,
    1440,
    "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs and a bronze-clad fireplace wall",
    "Sobha – The S Tower",
    "Dubai · Penthouse · 624 m²",
    "Interior design FF+D Architects",
  ],
  [
    "/projects/dubai-hills-fairways",
    "dubaihills-living",
    1080,
    1406,
    "Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall",
    "Dubai Hills Fairways",
    "Dubai Hills Estate · Villa · 1,502 m²",
    "Interior design Jadex Studio",
  ],
  [
    "/projects/private-office-vision-tower",
    "office-vision",
    1874,
    1312,
    "Executive lounge in a private office at Vision Tower with a bespoke curved sofa and tub chairs",
    "Private Office, Vision Tower",
    "Business Bay · Workplace · 2,185 m²",
    "Interior design BH Architects",
  ],
  [
    "/projects/so-uptown-tower",
    "souptown-reception",
    1080,
    1410,
    "Secondary reception at SO/ Uptown Tower with bespoke sofas, armchairs and tables by Calibro",
    "SO/ Uptown Tower",
    "Uptown Dubai · Hotel reception · 314.6 m²",
    "Furniture package Calibro",
  ],
  [
    "/projects/beauport-tower",
    "beauport-living",
    1080,
    1410,
    "Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro",
    "Beauport Tower",
    "Dubai Marina · Residence · 202.4 m²",
    "Interior design M-Studio",
  ],
];
function Projects() {
  return (
    <section
      className="tw:mt-[clamp(58px,5vw,130px)]"
      aria-labelledby="proj-h"
      data-strip=""
    >
      <div
        className={
          wrap + " tw:flex tw:justify-between tw:items-center tw:gap-3 tw:mb-5"
        }
      >
        <h2 id="proj-h" className={label}>
          Custom Furniture and FF&amp;E Projects in Dubai
        </h2>
        <div className="strip-nav tw:flex tw:gap-1.5">
          <button type="button" data-dir="prev" aria-label="Previous projects">
            ←
          </button>
          <button type="button" data-dir="next" aria-label="Next projects">
            →
          </button>
        </div>
      </div>
      <div
        className="strip tw:gap-[5px]!"
        role="region"
        tabIndex={0}
        aria-label="Eight projects in Dubai, scroll sideways"
      >
        {projects.map(
          ([href, file, width, height, alt, name, location, credit]) => {
            const sources = [400, 800, 1400]
              .filter((w) => w < width)
              .map((w) => `/img/w${w}/${file}.webp ${w}w`);
            sources.push(`/img/${file}.webp ${width}w`);
            return (
              <a
                key={href}
                href={href}
                className="tw:group tw:w-[84vw] tw:md:w-[48.15vw]"
              >
                <div className="tw:aspect-[1.51] tw:max-md:aspect-[4/3] tw:overflow-hidden tw:bg-black/5">
                  <img
                    className="tw:w-full tw:h-full! tw:object-cover tw:motion-safe:transition-opacity tw:group-hover:opacity-90"
                    src={`/img/${file}.webp`}
                    srcSet={sources.join(", ")}
                    sizes="(max-width: 767px) 84vw, 49vw"
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                    alt={alt}
                  />
                </div>
                <div className="tw:pt-4 tw:px-4 tw:grid tw:gap-0.5">
                  <h3 className={label}>{name}</h3>
                  <span className={label + " " + muted}>{location}</span>
                  <span className={label + " " + muted}>{credit}</span>
                </div>
              </a>
            );
          },
        )}
      </div>
      <div className={wrap + " tw:mt-[clamp(30px,3vw,76px)]"}>
        <More href="/projects">View all projects</More>
      </div>
    </section>
  );
}

const capabilities = [
  [
    "Bespoke furniture",
    "/bespoke-furniture",
    "Sofas, seating, tables, beds and casegoods made to your drawings, finishes and dimensions.",
  ],
  [
    "Joinery",
    "/joinery",
    "Wardrobes, wall panelling, vanities, media walls and reception desks, detailed to fit the interior architecture.",
  ],
  [
    "Contract FF&E",
    "/ffe",
    "We coordinate furniture, fixtures and equipment for architects, designers, developers and private clients.",
  ],
  [
    "Value engineering",
    "/value-engineering",
    "Material and construction alternatives that meet budget and programme without changing what the client sees.",
  ],
  [
    "Installation & aftercare",
    "/delivery-installation",
    "Delivery, installation and handover on site, then aftercare once the space is in use.",
  ],
];
function Capabilities() {
  return (
    <section
      className={
        section +
        " tw:bg-[#0f0f0f] tw:text-(--bone) tw:py-[clamp(64px,5.4vw,144px)]"
      }
      aria-labelledby="caps-h"
    >
      <Heading
        id="caps-h"
        eyebrow="Capabilities"
        note="We coordinate bespoke furniture, joinery, lighting, rugs and contract FF&E through trusted partners. One team takes responsibility from brief to installation."
      >
        Bespoke furniture, joinery and FF&amp;E services
      </Heading>
      <ol>
        {capabilities.map(([name, href, copy], i) => (
          <li
            key={name}
            className="tw:border-solid tw:border-0 tw:border-t tw:border-white/15"
          >
            <a
              className={
                grid +
                " tw:group tw:items-end tw:py-4 tw:max-lg:gap-y-3 tw:lg:min-h-[4.75vw]"
              }
              href={href}
            >
              <div className="tw:lg:col-span-2">
                <NumberLabel index={i} />
                <h3
                  className={
                    title +
                    " tw:transition-transform tw:motion-safe:group-hover:translate-x-2"
                  }
                >
                  {name}
                </h3>
              </div>
              <p className="tw:opacity-80">{copy}</p>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

const areas = [
  [
    "Downtown Dubai",
    "Il Primo Penthouse · 492 m²",
    "/projects/il-primo-penthouse",
  ],
  [
    "Business Bay",
    "Private Office, Vision Tower · 2,185 m²",
    "/projects/private-office-vision-tower",
  ],
  ["Dubai Marina", "Beauport Tower · 202.4 m²", "/projects/beauport-tower"],
  [
    "Emaar Beachfront",
    "Grand Bleu Tower 1 · 195 m²",
    "/projects/grand-bleu-tower-1",
  ],
  [
    "Dubai Hills Estate",
    "Dubai Hills Fairways · 1,502 m²",
    "/projects/dubai-hills-fairways",
  ],
  ["Uptown Dubai", "SO/ Uptown Tower · 314.6 m²", "/projects/so-uptown-tower"],
  ["Al Khawaneej", "Study House · 203.9 m²", "/projects/study-house"],
  ["Jebel Ali", "Custom swivel chairs for a head office", "#samples"],
  ["Rest of the UAE and GCC", "Ask about projects outside Dubai", "#quote"],
];
const reasons = [
  [
    "Single point of accountability",
    "One team manages your entire procurement journey, start to finish.",
  ],
  [
    "18+ years of expertise",
    "Deep experience in UAE customs, approvals and delivery standards.",
  ],
  [
    "Comprehensive aftercare",
    "We handle post-installation support and warranty enquiries directly.",
  ],
  ["Transparent pricing", "Clear quotations with no hidden charges."],
  [
    "Workshop quality checks",
    "We inspect each order against the approved drawings and samples.",
  ],
  ["Reliable timelines", "We coordinate each step from assembly to delivery."],
];
function ItemGrid({ items }) {
  return (
    <ol className={three}>
      {items.map(([name, text, href], i) => (
        <li key={name} className={rule + " tw:pt-3 tw:pb-6"}>
          <NumberLabel index={i} />
          <h3 className="tw:my-1! tw:text-[clamp(18px,1vw,26px)]! tw:leading-tight tw:tracking-[-0.025em]">
            {href ? (
              <a
                href={href}
                className="tw:hover:underline! tw:underline-offset-4"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
          <p className={fine + " " + muted + (href ? "" : " tw:max-w-[31ch]")}>
            {text}
          </p>
        </li>
      ))}
    </ol>
  );
}
function Areas() {
  return (
    <section className={section} aria-labelledby="areas-h">
      <Heading
        eyebrow="Where we work"
        id="areas-h"
        note="Our UAE partner workshops make each piece. We deliver and install across Dubai and the UAE. Explore some of the places where our furniture is already in use."
      >
        Custom Furniture Across Dubai and the UAE
      </Heading>
      <ItemGrid items={areas} />
    </section>
  );
}
function WhyCalibro() {
  return (
    <section className={section} aria-labelledby="spec-h">
      <Heading
        eyebrow="Why Calibro"
        id="spec-h"
        note="Trusted by professionals across Europe, the UAE and the wider GCC."
      >
        Why clients choose Calibro
      </Heading>
      <ItemGrid items={reasons} />
      <div
        className={
          rule +
          " tw:mt-8 tw:pt-7 tw:flex tw:flex-wrap tw:gap-7 tw:justify-between tw:items-start"
        }
      >
        <p className="tw:max-w-[58ch]">
          Calibro Furniture Trading FZE is a Dubai custom furniture and contract
          FF&amp;E company with over 18 years of team experience. We turn
          architects’ and interior designers’ drawings into finished pieces
          through shop drawings, sample approvals, production with partner
          workshops, installation and aftercare.
        </p>
        <div className={links + " tw:lg:w-[40%]"}>
          <More href="/for/interior-designers">Working with Calibro</More>
          <More href="/production">How production is controlled</More>
        </div>
      </div>
    </section>
  );
}
function PrivateClients() {
  return (
    <section className={section} aria-labelledby="private-h">
      <div
        className={
          rule +
          " tw:border-b! tw:py-[clamp(36px,2.7vw,76px)] tw:grid tw:gap-6 tw:lg:grid-cols-[53%_1fr] tw:items-end"
        }
      >
        <div>
          <p className={label}>Private clients</p>
          <h2 id="private-h" className={title}>
            Furniture for homes, villas and developments
          </h2>
        </div>
        <div>
          <p className="tw:max-w-[48ch] tw:mb-5!">
            No drawings? Send a photo, a sketch or a reference image on
            WhatsApp. We’ll advise on size, materials and finishes, prepare the
            drawings and arrange production with our partner workshops.
          </p>
          <a
            className={solid}
            href={
              whatsapp +
              "?text=Hello%20Calibro%2C%20I%20would%20like%20to%20share%20a%20photo."
            }
          >
            WhatsApp a photo
          </a>
        </div>
      </div>
    </section>
  );
}

function Facts({ items }) {
  return (
    <dl className="tw:mt-9!">
      {items.map(([key, value]) => (
        <div
          key={key}
          className={
            rule +
            " tw:flex tw:items-baseline tw:justify-between tw:gap-4 tw:py-2"
          }
        >
          <dt className={label + " " + muted}>{key}</dt>
          <dd className="tw:text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
function Sheet({ sample = false }) {
  const name = sample ? "sample" : "drawing";
  const full = "/img/" + media[name][0] + ".webp";
  return (
    <figure className={sample ? "tw:max-lg:max-w-[500px]" : "tw:lg:col-span-2"}>
      <a
        className="tw:block tw:border tw:border-solid tw:border-black/10 tw:p-[clamp(12px,1.1vw,30px)]"
        href={full}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Photo
          name={name}
          sizes={
            sample
              ? "(max-width: 1023px) 84vw, 22vw"
              : "(max-width: 1023px) 84vw, 52vw"
          }
        />
      </a>
      <figcaption
        className={
          fine + " tw:mt-3 tw:flex tw:flex-wrap tw:justify-between tw:gap-x-4"
        }
      >
        {sample
          ? "Material sample board, custom swivel chair for a Jebel Ali head office."
          : "Shop drawing ST35, bar stool, height adjustable between 750 and 950 mm, on Calibro’s drawing sheet."}
        <a
          className="tw:underline! tw:underline-offset-2"
          href={full}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the {sample ? "board" : "sheet"} at full size
        </a>
      </figcaption>
    </figure>
  );
}
function Drawings() {
  return (
    <section className={section} aria-labelledby="draw-h">
      <div className={grid}>
        <div className="tw:flex tw:flex-col">
          <p className={label + " " + muted}>From the drawing to the piece</p>
          <h2 className={title + " tw:my-7!"} id="draw-h">
            Shop drawings: every
            <br className="tw:hidden tw:xl:block" /> dimension settled on paper
            first
          </h2>
          <p>
            Each piece is drawn in plan, elevation and section on Calibro’s own
            sheet, with the finishes called out for approval. The designer signs
            the sheet before production starts, so what is made is what was
            drawn.
          </p>
          <Facts
            items={[
              ["Sheet", "A-23"],
              ["Scale", "1:10"],
              ["Issued", "9 November 2026"],
            ]}
          />
          <div className="tw:flex tw:flex-col tw:items-start tw:gap-2 tw:mt-auto tw:pt-8">
            <More href="/process">How we work</More>
            <More href="#quote">Send your drawings</More>
          </div>
        </div>
        <Sheet />
      </div>
      <div
        id="samples"
        className={grid + " tw:mt-[clamp(72px,11.6vw,300px)] tw:scroll-mt-24"}
      >
        <Sheet sample />
        <div className="tw:flex tw:flex-col tw:items-start tw:max-lg:-order-1">
          <p className={label + " " + muted}>Samples</p>
          <h3 className={title + " tw:my-7!"}>
            Approved in the
            <br /> hand, not on screen
          </h3>
          <p>
            Leather, fabric, veneer and metal samples are mounted on one board
            with the piece they belong to. The designer approves them before the
            first cut. The board travels with the order to the workshop so
            inspectors can compare it with the finished piece.
          </p>
          <div className="tw:w-full">
            <Facts
              items={[
                ["Piece", "Custom swivel chair"],
                ["Samples", "Three leathers, a fabric, a metal finish"],
                ["Each", "Numbered, with its finish code"],
              ]}
            />
          </div>
          <div className="tw:mt-auto tw:pt-8">
            <More href="#process">The six steps</More>
          </div>
        </div>
      </div>
    </section>
  );
}
function Production() {
  return (
    <section className={section + " " + grid} aria-labelledby="studio-h">
      <figure className="tw:max-lg:max-w-[520px]">
        <Photo name="workshop" />
        <figcaption className={fine + " tw:mt-3"}>
          Development section, partner workshop, Dubai.
          <span className={muted + " tw:block tw:mt-1"}>
            Photograph: Calibro
          </span>
        </figcaption>
      </figure>
      <div className="tw:lg:col-span-2 tw:flex tw:flex-col tw:max-lg:-order-1">
        <p className={label + " " + muted}>Production</p>
        <h2 id="studio-h" className={title + " tw:my-7!"}>
          Custom Furniture Manufacturing in Dubai
        </h2>
        <p className="tw:max-w-[54ch]">{workshopCopy}</p>
        <dl
          className={
            rule +
            " tw:pt-3 tw:mt-12! tw:grid tw:sm:grid-cols-2 tw:gap-x-(--gut) tw:gap-y-7 tw:lg:gap-y-12"
          }
        >
          {[
            [
              "Experience",
              "18+ years of expertise in UAE customs, approvals and delivery standards.",
            ],
            ["Studio", "47 Street, Jebel Ali Industrial Area, Dubai"],
            [
              "Production",
              "Audited UAE partner workshops, with inspections and sign-off on every order.",
            ],
            ["For", "Architects, interior designers and their clients"],
          ].map(([key, value]) => (
            <div key={key}>
              <dt className={label + " " + muted}>{key}</dt>
              <dd className="tw:mt-1!">{value}</dd>
            </div>
          ))}
        </dl>
        <div className={links + " tw:mt-auto tw:pt-9"}>
          <More href="/about">About Calibro</More>
          <More href="/production">How production is controlled</More>
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    "Drawings review",
    "We study your drawings, specification and BOQ, and raise questions before they become problems.",
  ],
  [
    "Shop drawings",
    "Every piece is detailed for production and returned to you for approval.",
  ],
  [
    "Samples and prototypes",
    "Finishes, fabrics and prototypes of critical pieces are signed off before production starts.",
  ],
  [
    "Production",
    "Made in audited UAE partner workshops, under Calibro's supervision.",
  ],
  [
    "Quality control",
    "Hold-point inspections against the approved drawings before anything leaves the workshop.",
  ],
  [
    "Installation",
    "Delivered, installed and handed over, with aftercare once the space is in use.",
  ],
];
function Process() {
  return (
    <section
      id="process"
      className={section + " tw:scroll-mt-24"}
      aria-labelledby="proc-h"
    >
      <Heading
        id="proc-h"
        eyebrow="The process"
        note="Nothing is made, and nothing is substituted, without the designer’s written approval."
      >
        How each custom piece is made: six steps, six sign-offs
      </Heading>
      <ol
        className={grid + " " + rule + " tw:sm:max-lg:grid-cols-2 tw:gap-y-0!"}
      >
        {steps.map(([name, text], i) => (
          <li
            key={name}
            className="tw:pb-9 tw:lg:pb-[3vw] tw:before:block tw:before:h-2 tw:before:w-px tw:before:bg-current tw:before:mb-3"
          >
            <NumberLabel index={i} />
            <h3 className={label + " tw:mt-6! tw:mb-2!"}>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <div
        className={
          rule + " tw:pt-4 tw:flex tw:justify-between tw:gap-4 tw:flex-wrap"
        }
      >
        <span className={fine + " " + muted}>
          Each step ends in a sign-off.
        </span>
        <More href="/process">The process in detail</More>
      </div>
    </section>
  );
}

const guides = [
  [
    "drawing",
    "Process",
    "Shop drawings: what a designer should check before signing",
    "The dimensions, finishes and tolerances worth a second look before a sheet is approved.",
    "/process#steps-h",
  ],
  [
    "upholstery",
    "Specification",
    "What to send for an accurate custom furniture quote in Dubai",
    "The drawings, schedules and references that let us price a project properly the first time.",
    "/for/interior-designers#send-h",
  ],
  [
    "bedroom",
    "Value engineering",
    "Bringing an FF&E package into budget without changing the design",
    "Where material and construction alternatives save money, and where they should not.",
    "/value-engineering",
  ],
];
function Insights() {
  return (
    <section className={section} aria-labelledby="insights-h">
      <Heading id="insights-h" eyebrow="Insights">
        Custom Furniture Guides and Insights
      </Heading>
      <div className={three + " tw:gap-y-9"}>
        {guides.map(([image, tag, name, text, href]) => (
          <article key={image}>
            <a href={href} className="tw:block tw:group">
              <div className="tw:overflow-hidden tw:aspect-[1.345]">
                <Photo
                  name={image}
                  sizes="(max-width: 639px) 84vw, (max-width: 1023px) 42vw, 27vw"
                  className="tw:h-full! tw:object-cover tw:object-top tw:motion-safe:transition-transform tw:duration-500 tw:motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <p className={label + " " + muted + " tw:mt-4!"}>{tag}</p>
              <h3 className="tw:text-[clamp(16px,0.88vw,23px)]! tw:tracking-[-0.025em] tw:leading-tight tw:my-2!">
                {name}
              </h3>
              <p className={fine + " " + muted}>{text}</p>
              <span
                className={
                  label +
                  " tw:inline-block tw:mt-3 tw:underline! tw:underline-offset-4"
                }
              >
                Read
              </span>
            </a>
          </article>
        ))}
      </div>
      <div className="tw:mt-9">
        <More href="/insights">View all articles</More>
      </div>
    </section>
  );
}

const addresses = [
  [
    "Studio",
    "Calibro, 47 Street, Jebel Ali Industrial Area, Dubai",
    "47 Street, Jebel Ali Industrial Area, Dubai",
  ],
  [
    "Office",
    "Bluebay Tower, Al Abraj Street, Business Bay, Dubai",
    "Bluebay Tower, Al Abraj Street, Dubai",
  ],
];
const studioEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7449433.170601661!2d48.65456428560672!3d24.262107568363962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f13d719553d29%3A0xaa29551a50af861!2sCalibro%20Custom%20Furniture%20Dubai!5e0!3m2!1sen!2sae!4v1798229390258!5m2!1sen!2sae";

function Visit() {
  const [location, setLocation] = useState(0);
  const [, address, destination] = addresses[location];
  const query = encodeURIComponent(destination);
  const map = "https://www.google.com/maps/search/?api=1&query=" + query;
  return (
    <section className={section} aria-labelledby="visit-h">
      <Heading
        id="visit-h"
        eyebrow="Visit us"
        note="See samples, finishes and pieces in progress before you sign anything. Book a time and we’ll have your drawings on the table."
      >
        Visit Us in Jebel Ali or Business Bay Office
      </Heading>
      <div className="tw:grid tw:gap-8 tw:lg:grid-cols-[40%_1fr] tw:lg:gap-[3.1vw]">
        <div>
          <dl className="tw:border-solid tw:border-0 tw:border-b tw:border-black/10">
            {[
              ...addresses.map(([key, value], index) => [
                key,
                <button
                  key={key}
                  type="button"
                  aria-controls="visit-map"
                  aria-pressed={location === index}
                  aria-label={`Show ${key} on map: ${value}`}
                  onClick={() => setLocation(index)}
                  className="tw:text-left tw:underline-offset-4 tw:aria-pressed:underline tw:hover:underline"
                >
                  {value}
                </button>,
              ]),
              ["Hours", "By appointment"],
              ["Phone", <a href={phone}>+971 58 604 5588</a>],
              ["WhatsApp", <a href={whatsapp}>Message us on WhatsApp</a>],
              ["Email", <a href="mailto:info@calibro.ae">info@calibro.ae</a>],
            ].map(([key, value]) => (
              <div
                key={key}
                className={
                  rule +
                  " tw:grid tw:grid-cols-[88px_1fr] tw:py-[10px] tw:items-baseline"
                }
              >
                <dt className={label + " " + muted}>{key}</dt>
                <dd
                  className={
                    fine + " tw:[&_a]:underline! tw:[&_a]:underline-offset-2"
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="tw:flex tw:flex-wrap tw:gap-2 tw:mt-6">
            <a
              className={solid}
              href={
                "https://www.google.com/maps/dir/?api=1&destination=" + query
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
            <a
              className={outline}
              href={
                whatsapp +
                "?text=" +
                encodeURIComponent(
                  "Hello Calibro, I’d like to book a visit to " + address + ".",
                )
              }
            >
              Book a visit
            </a>
          </div>
        </div>
        <div className="tw:min-w-0">
          <iframe
            id="visit-map"
            title={location === 0 ? "Calibro Custom Furniture Dubai — Jebel Ali studio" : "Bluebay Tower — Business Bay office"}
            src={location === 0 ? studioEmbed : `https://www.google.com/maps?q=${query}&output=embed`}
            width="600"
            height="450"
            className="tw:block tw:w-full tw:h-[clamp(280px,16.4vw,450px)] tw:border-0! tw:bg-[#ebeae7]"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <div
            className={
              fine + " tw:flex tw:justify-between tw:gap-3 tw:mt-2 tw:flex-wrap"
            }
          >
            <span>{destination}</span>
            <a
              href={map}
              target="_blank"
              rel="noopener noreferrer"
              className="tw:underline! tw:underline-offset-4"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const questions = [
  [
    "Does Calibro have its own factory?",
    "No. Calibro produces through audited partner workshops in the UAE, chosen for each project's materials and scale. Calibro owns the engineering, the shop drawings, quality control, delivery and installation, and stays your single point of responsibility.",
  ],
  [
    "Do you work from an interior designer's drawings?",
    "Yes. Most projects start from an architect's or interior designer's drawings and specification. Calibro details every piece in shop drawings and returns them for approval before anything is made.",
  ],
  [
    "What kinds of projects does Calibro deliver?",
    "Private residences, penthouses and villas, building receptions and workplaces in Dubai, including Il Primo, Sobha – The S Tower, Grand Bleu Tower 1, Dubai Hills Fairways and a 2,185 m² office at Vision Tower.",
  ],
  [
    "Can Calibro value-engineer a furniture specification?",
    "Yes. Calibro proposes material and construction alternatives that bring a package into budget or programme while protecting the design intent. Every change is submitted for the designer's written approval.",
  ],
  [
    "What should I send to get a quotation?",
    "Drawings, a specification or finishes schedule, and a BOQ if you have one. An early sketch is enough to start. Calibro replies with questions, an approach and a timeline.",
  ],
  [
    "How much does custom furniture cost in Dubai?",
    "Pricing depends on dimensions, materials, hardware, quantity and installation requirements. Share a drawing, photo or BOQ for an itemised quotation.",
  ],
  [
    "How long does it take?",
    "Lead time depends on sample approvals, material availability, the number of pieces and site access. We confirm a programme after reviewing your brief.",
  ],
  [
    "Do you work directly with homeowners?",
    "Yes. Send us a photograph, sketch or reference with approximate dimensions. We can help you select materials and prepare drawings.",
  ],
  [
    "Do you offer a warranty?",
    "Warranty coverage and duration are confirmed in your project contract. Contact Calibro for care guidance, adjustments and repairs.",
  ],
  [
    "Can you supply a full FF&E package for a hotel or office?",
    "Yes. We coordinate furniture, fixtures and equipment through specialist partners, from review of your specification and BOQ to installation and handover.",
  ],
  [
    "Where is Calibro based?",
    "Calibro's studio is on 47 Street, Jebel Ali Industrial Area, Dubai, by appointment. The company is Calibro Furniture Trading FZE, licensed in Ajman Free Zone (licence 53390).",
  ],
];
function FAQs() {
  return (
    <section
      className={section + " " + grid + " tw:lg:mt-[10.3vw]"}
      aria-labelledby="faq-h"
    >
      <h2 id="faq-h" className={label + " " + muted + " tw:pt-1"}>
        Custom Furniture in Dubai: FAQs
      </h2>
      <div className="tw:lg:col-span-2 tw:border-solid tw:border-0 tw:border-b tw:border-black/10">
        {questions.map(([q, a]) => (
          <details key={q} className={rule + " tw:group"}>
            <summary className="tw:flex tw:justify-between tw:gap-6 tw:cursor-pointer tw:py-[clamp(17px,1.04vw,26px)] tw:text-[clamp(16px,0.93vw,25px)] tw:tracking-[-0.02em] tw:list-none tw:[&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden="true"
                className="tw:shrink-0 tw:motion-safe:transition-transform tw:group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="tw:pb-6! tw:max-w-[68ch]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

const fieldStyle =
  "tw:w-full tw:min-w-0 tw:bg-transparent tw:rounded-none tw:border-0 tw:border-b tw:border-solid tw:border-black/60 tw:focus:border-black tw:py-2 tw:text-base! tw:lg:text-[14px]!";
function Field({ name, caption, type, required }) {
  return (
    <label className="tw:block tw:min-w-0">
      <span className={label + " " + muted}>{caption}</span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={type === "text" ? "name" : type}
        maxLength={type === "text" ? 120 : type === "tel" ? 60 : 200}
        className={fieldStyle}
      />
    </label>
  );
}

function QuoteForm() {
  // The site script serializes every named input. Send one project value.
  const [project, setProject] = useState("Home");
  const [fileError, setFileError] = useState("");
  function validateFiles(event) {
    const input = event.currentTarget;
    const files = Array.from(input.files);
    const problem =
      files.length > 10
        ? "Attach up to 10 files."
        : files.reduce((sum, file) => sum + file.size, 0) > 3 * 1024 * 1024
          ? "Attachments must total 3 MB or less."
          : files.some((file) => !/\.(pdf|dwg|jpe?g|png)$/i.test(file.name))
            ? "Choose PDF, DWG, JPG or PNG files."
            : "";
    input.setCustomValidity(problem);
    setFileError(problem);
  }
  return (
    <section
      className={
        section +
        " tw:scroll-mt-24 tw:grid tw:gap-10 tw:lg:grid-cols-[35%_1fr] tw:lg:gap-[3.7vw]"
      }
      id="quote"
      aria-labelledby="quote-h"
    >
      <div>
        <p className={label}>
          <span className={muted}>( 13 )</span> Start a project
        </p>
        <h2 id="quote-h" className={title + " tw:mt-1!"}>
          Get a quote for your project
        </h2>
        <p className="tw:mt-2! tw:max-w-[68ch]">
          Send drawings, a BOQ or an early sketch. A photo or a reference image
          is enough to start. We reply with questions, an approach and a
          timeline.
        </p>
        <p className={rule + " " + label + " " + muted + " tw:mt-3! tw:pt-3!"}>
          We reply within one business day.
        </p>
        <div className="tw:flex tw:flex-wrap tw:gap-2 tw:mt-6">
          <a href={phone} className={outline}>
            Call +971 58 604 5588
          </a>
          <a href={whatsapp} className={outline}>
            WhatsApp
          </a>
        </div>
      </div>
      <form
        className="tw:min-w-0 tw:grid tw:gap-5"
        data-enquiry=""
        method="post"
        action="/api/enquiry"
        onReset={() => {
          setProject("Home");
          setFileError("");
        }}
        data-sending="Sending…"
        data-sent="Thank you. We’ll reply by email within one business day."
        data-too-big="Attachments must total 3 MB or less."
        data-error="We couldn’t send your request. Please email info@calibro.ae or message us on WhatsApp."
      >
        <input
          type="text"
          name="website"
          hidden
          tabIndex={-1}
          autoComplete="off"
          aria-label="Leave blank"
        />
        <div className="tw:grid tw:sm:grid-cols-2 tw:gap-5">
          <Field name="name" caption="Name" type="text" required />
          <Field name="phone" caption="Phone or WhatsApp" type="tel" />
        </div>
        <Field name="email" caption="Email" type="email" required />
        <div role="group" aria-label="Project type">
          <p className={label + " " + muted}>Project type</p>
          <input type="hidden" name="project" value={project} />
          <div className="tw:flex tw:flex-wrap tw:gap-1.5 tw:mt-1">
            {["Home", "Villa", "Hotel", "Office", "Other"].map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={project === value}
                className={
                  action +
                  " tw:px-3! tw:aria-pressed:bg-[#111]! tw:aria-pressed:text-white! tw:aria-[pressed=false]:border-black/20! tw:hover:border-black!"
                }
                onClick={() => setProject(value)}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <label>
          <span className={label + " " + muted}>Message</span>
          <textarea
            rows={3}
            maxLength={6000}
            name="message"
            className={fieldStyle + " tw:block tw:resize-y"}
          />
        </label>
        <div className="tw:grid tw:gap-3 tw:items-start tw:lg:grid-cols-[1fr_1.5fr_1fr]">
          <label htmlFor="quote-files" className={label + " " + muted}>
            Drawings or a photo (optional)
          </label>
          <input
            type="file"
            id="quote-files"
            name="files"
            multiple
            accept=".pdf,.dwg,.jpg,.jpeg,.png"
            aria-describedby="file-note"
            onChange={validateFiles}
            className="tw:w-full tw:min-w-0 tw:border tw:border-dashed tw:border-black/20 tw:p-3 tw:text-[12px]! tw:file:px-3 tw:file:py-2 tw:file:border tw:file:border-solid tw:file:bg-transparent tw:file:uppercase tw:file:text-[10px] tw:file:cursor-pointer tw:file:mr-3"
          />
          <p id="file-note" className={fine}>
            PDF, DWG, JPG or PNG. Up to 10 files, 3 MB total.
          </p>
        </div>
        {fileError && <p role="alert">{fileError}</p>}
        <div>
          <button type="submit" className={solid + " tw:disabled:opacity-60"}>
            Send request
          </button>
          <p
            role="status"
            aria-live="polite"
            className="form-status tw:mt-3! tw:text-[12px]!"
          >
            We reply within one business day.
          </p>
        </div>
      </form>
    </section>
  );
}
