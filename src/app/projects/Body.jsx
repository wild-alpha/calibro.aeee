export default function Body() {
  return (
    <>
      <section
        className={"wrap tw:px-(--m) sec tw:py-(--sec)"}
        style={{ paddingTop: "var(--blk)" }}
        aria-labelledby={"list-h"}
      >
        <h2 className={"sr"} id={"list-h"}>
          {"All projects"}
        </h2>
        <div className={"chapters"}>
          <a className={"chapter"} href={"/projects/il-primo-penthouse"}>
            <div className={"ph"} style={{ maxWidth: "2560px" }}>
              <img
                src={"/img/ilprimo-living-2560.webp"}
                srcSet={
                  "/img/w400/ilprimo-living-2560.webp 400w, /img/w800/ilprimo-living-2560.webp 800w, /img/w1400/ilprimo-living-2560.webp 1400w, /img/ilprimo-living-2560.webp 2560w"
                }
                sizes={"(max-width: 760px) 100vw, 82vw"}
                width={"2560"}
                height={"1706"}
                fetchPriority={"high"}
                decoding={"async"}
                alt={
                  "Living room of the Il Primo penthouse in Downtown Dubai with bespoke modular sofas, lounge chairs and a glass coffee table by Calibro"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 01 )"}</span>
              <h3>{"Il Primo Penthouse"}</h3>
              <div className={"r lbl"}>
                <span>{"Downtown Dubai · Penthouse · 492 m²"}</span>
                <span className={"credit"}>
                  {"Interior design WEDO Interiors · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
          <a
            className={"chapter half right"}
            href={"/projects/grand-bleu-tower-1"}
          >
            <div className={"ph"} style={{ maxWidth: "2000px" }}>
              <img
                src={"/img/grandbleu-living.webp"}
                srcSet={
                  "/img/w400/grandbleu-living.webp 400w, /img/w800/grandbleu-living.webp 800w, /img/w1400/grandbleu-living.webp 1400w, /img/grandbleu-living.webp 2000w"
                }
                sizes={"(max-width: 760px) 100vw, 47vw"}
                width={"2000"}
                height={"1334"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of a Grand Bleu Tower 1 residence with a bespoke white sofa, marble-clad media wall and brass ring pendant"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 02 )"}</span>
              <h3>{"Grand Bleu Tower 1"}</h3>
              <div className={"r lbl"}>
                <span>{"Emaar Beachfront · Residence · 195 m²"}</span>
                <span className={"credit"}>
                  {
                    "Interior design WEDO Interiors · Furniture and joinery Calibro"
                  }
                </span>
              </div>
            </div>
          </a>
          <a className={"chapter half"} href={"/projects/study-house"}>
            <div className={"ph"} style={{ maxWidth: "1600px" }}>
              <img
                src={"/img/studyhouse-cinema.webp"}
                srcSet={
                  "/img/w400/studyhouse-cinema.webp 400w, /img/w800/studyhouse-cinema.webp 800w, /img/w1400/studyhouse-cinema.webp 1400w, /img/studyhouse-cinema.webp 1600w"
                }
                sizes={"(max-width: 760px) 100vw, 47vw"}
                width={"1600"}
                height={"1066"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Private cinema at Study House, Al Khawaneej, with two tiers of bespoke reclining sofas by Calibro"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 03 )"}</span>
              <h3>{"Study House"}</h3>
              <div className={"r lbl"}>
                <span>{"Al Khawaneej · Cinema room · 203.9 m²"}</span>
                <span className={"credit"}>
                  {"Interior design ISTO Architecture · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
          <a
            className={"chapter portrait right"}
            href={"/projects/sobha-s-tower"}
          >
            <div className={"ph"} style={{ maxWidth: "1080px" }}>
              <img
                src={"/img/sobha-lounge.webp"}
                srcSet={
                  "/img/w400/sobha-lounge.webp 400w, /img/w800/sobha-lounge.webp 800w, /img/sobha-lounge.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"
                }
                width={"1080"}
                height={"1440"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Lounge corner of the Sobha – The S Tower penthouse with bespoke sculptural armchairs and a bronze-clad fireplace wall"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 04 )"}</span>
              <h3>{"Sobha – The S Tower"}</h3>
              <div className={"r lbl"}>
                <span>{"Dubai · Penthouse · 624 m²"}</span>
                <span className={"credit"}>
                  {"Interior design FF+D Architects · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
          <a
            className={"chapter portrait"}
            href={"/projects/dubai-hills-fairways"}
          >
            <div className={"ph"} style={{ maxWidth: "1080px" }}>
              <img
                src={"/img/dubaihills-living.webp"}
                srcSet={
                  "/img/w400/dubaihills-living.webp 400w, /img/w800/dubaihills-living.webp 800w, /img/dubaihills-living.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"
                }
                width={"1080"}
                height={"1406"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Double-height living room of a villa at Dubai Hills Fairways with bespoke sofas and a marble feature wall"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 05 )"}</span>
              <h3>{"Dubai Hills Fairways"}</h3>
              <div className={"r lbl"}>
                <span>{"Dubai Hills Estate · Villa · 1,502 m²"}</span>
                <span className={"credit"}>
                  {"Interior design Jadex Studio · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
          <a
            className={"chapter right"}
            href={"/projects/private-office-vision-tower"}
          >
            <div className={"ph"} style={{ maxWidth: "1874px" }}>
              <img
                src={"/img/office-vision.webp"}
                srcSet={
                  "/img/w400/office-vision.webp 400w, /img/w800/office-vision.webp 800w, /img/w1400/office-vision.webp 1400w, /img/office-vision.webp 1874w"
                }
                sizes={"(max-width: 760px) 100vw, 82vw"}
                width={"1874"}
                height={"1312"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Executive lounge in a private office at Vision Tower with a bespoke curved sofa and tub chairs"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 06 )"}</span>
              <h3>{"Private Office, Vision Tower"}</h3>
              <div className={"r lbl"}>
                <span>{"Business Bay · Workplace · 2,185 m²"}</span>
                <span className={"credit"}>
                  {"Interior design BH Architects · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
          <a className={"chapter portrait"} href={"/projects/so-uptown-tower"}>
            <div className={"ph"} style={{ maxWidth: "1080px" }}>
              <img
                src={"/img/souptown-reception.webp"}
                srcSet={
                  "/img/w400/souptown-reception.webp 400w, /img/w800/souptown-reception.webp 800w, /img/souptown-reception.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Secondary reception at SO/ Uptown Tower with bespoke sofas, armchairs and tables by Calibro"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 07 )"}</span>
              <h3>{"SO/ Uptown Tower"}</h3>
              <div className={"r lbl"}>
                <span>{"Uptown Dubai · Hotel reception · 314.6 m²"}</span>
                <span className={"credit"}>{"Furniture package Calibro"}</span>
              </div>
            </div>
          </a>
          <a
            className={"chapter portrait right"}
            href={"/projects/beauport-tower"}
          >
            <div className={"ph"} style={{ maxWidth: "1080px" }}>
              <img
                src={"/img/beauport-living.webp"}
                srcSet={
                  "/img/w400/beauport-living.webp 400w, /img/w800/beauport-living.webp 800w, /img/beauport-living.webp 1080w"
                }
                sizes={
                  "(max-width: 760px) 100vw, (max-width: 1100px) 66vw, 33vw"
                }
                width={"1080"}
                height={"1410"}
                loading={"lazy"}
                decoding={"async"}
                alt={
                  "Living room of a Beauport Tower residence in Dubai Marina with bespoke furniture by Calibro"
                }
              />
            </div>
            <div className={"cap num tw:tabular-nums"}>
              <span className={"n idx"}>{"( 08 )"}</span>
              <h3>{"Beauport Tower"}</h3>
              <div className={"r lbl"}>
                <span>{"Dubai Marina · Residence · 202.4 m²"}</span>
                <span className={"credit"}>
                  {"Interior design M-Studio · Furniture Calibro"}
                </span>
              </div>
            </div>
          </a>
        </div>
        <div className={"more"}>
          <span className={"small muted tw:text-(color:--fg-3)"}>
            {
              "Each project is credited to its designer. Calibro's role on every project is engineering, production and installation of the furniture."
            }
          </span>
          <a className={"link"} href={"/process"}>
            {"How a project runs"}
          </a>
        </div>
      </section>
    </>
  );
}
