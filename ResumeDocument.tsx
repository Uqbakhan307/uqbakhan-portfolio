import type { CSSProperties } from "react";
import { getTemplate } from "@/lib/templates";
import type { ResumeData, SectionKey } from "@/lib/resume-types";

const A4_W = 794; // px at 96dpi
const A4_H = 1123;

const Html = ({ html, style }: { html: string; style?: CSSProperties }) => (
  <div className="rte-content" style={style} dangerouslySetInnerHTML={{ __html: html }} />
);

const isEmpty = (html: string) => !html || !html.replace(/<[^>]*>/g, "").trim();

export function ResumeDocument({ data, id }: { data: ResumeData; id?: string }) {
  const t = getTemplate(data.design.template);
  const d = data.design;
  const accent = d.accent;
  const fontFamily = t.serif && d.fontFamily === "Inter" ? "Merriweather" : d.fontFamily;

  const page: CSSProperties = {
    width: A4_W,
    minHeight: A4_H,
    background: d.background,
    color: d.textColor,
    fontFamily: `"${fontFamily}", sans-serif`,
    fontSize: d.bodySize,
    lineHeight: d.lineHeight,
    letterSpacing: `${d.letterSpacing}px`,
  };

  const headingStyle: CSSProperties = {
    color: d.headingColor,
    fontSize: d.headingSize * 0.62,
    fontWeight: 700,
    textTransform: t.uppercaseHeadings ? "uppercase" : "none",
    letterSpacing: t.uppercaseHeadings ? "0.09em" : "0.01em",
    marginBottom: 6,
  };

  const dividerStyle: CSSProperties =
    d.divider === "none"
      ? { display: "none" }
      : {
          borderBottom: `1px ${d.divider} ${d.dividerColor}`,
          marginBottom: 8,
        };

  const photoRadius =
    data.personal.photoShape === "circle"
      ? "9999px"
      : data.personal.photoShape === "rounded"
        ? "14px"
        : "0px";

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <div>
      <div style={headingStyle}>{children}</div>
      <div style={dividerStyle} />
    </div>
  );

  const contacts = [
    data.personal.email,
    data.personal.phone,
    data.personal.location,
    data.personal.website,
    data.personal.linkedin,
    data.personal.github,
  ].filter(Boolean);

  const Skills = () => {
    if (!data.skills.length) return null;
    if (d.skillStyle === "tags")
      return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {data.skills.map((s) => (
            <span
              key={s.id}
              style={{
                background: `${accent}22`,
                color: d.headingColor,
                padding: "3px 9px",
                borderRadius: d.radius,
                fontSize: d.bodySize * 0.95,
              }}
            >
              {s.name}
            </span>
          ))}
        </div>
      );
    if (d.skillStyle === "bars")
      return (
        <div style={{ display: "grid", gap: 6 }}>
          {data.skills.map((s) => (
            <div key={s.id}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{s.name}</span>
              </div>
              <div style={{ height: 4, background: `${accent}25`, borderRadius: 99, marginTop: 3 }}>
                <div
                  style={{
                    width: `${(s.level / 5) * 100}%`,
                    height: "100%",
                    background: accent,
                    borderRadius: 99,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      );
    if (d.skillStyle === "dots")
      return (
        <div style={{ display: "grid", gap: 5 }}>
          {data.skills.map((s) => (
            <div key={s.id} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span>{s.name}</span>
              <span style={{ display: "flex", gap: 3 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 99,
                      background: i <= s.level ? accent : `${accent}33`,
                      display: "inline-block",
                    }}
                  />
                ))}
              </span>
            </div>
          ))}
        </div>
      );
    if (d.skillStyle === "levels")
      return (
        <div style={{ display: "grid", gap: 3 }}>
          {data.skills.map((s) => (
            <div key={s.id} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{s.name}</span>
              <span style={{ color: accent }}>
                {["Beginner", "Basic", "Intermediate", "Advanced", "Expert"][s.level - 1]}
              </span>
            </div>
          ))}
        </div>
      );
    return <div>{data.skills.map((s) => s.name).join(" · ")}</div>;
  };

  const sectionBody: Record<SectionKey, () => React.ReactNode> = {
    summary: () => (isEmpty(data.summary) ? null : <Html html={data.summary} />),
    experience: () =>
      data.experience.length ? (
        <div style={{ display: "grid", gap: 10 }}>
          {data.experience.map((e) => (
            <div key={e.id}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <strong style={{ color: d.headingColor }}>{e.role || "Job Title"}</strong>
                <span style={{ color: accent, whiteSpace: "nowrap" }}>
                  {e.start}
                  {(e.start || e.current || e.end) && " – "}
                  {e.current ? "Present" : e.end}
                </span>
              </div>
              <div style={{ fontStyle: "italic", opacity: 0.85 }}>
                {[e.company, e.location].filter(Boolean).join(" · ")}
              </div>
              {!isEmpty(e.description) && <Html html={e.description} style={{ marginTop: 3 }} />}
            </div>
          ))}
        </div>
      ) : null,
    education: () =>
      data.education.length ? (
        <div style={{ display: "grid", gap: 8 }}>
          {data.education.map((e) => (
            <div key={e.id}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <strong style={{ color: d.headingColor }}>{e.degree || "Degree"}</strong>
                <span style={{ color: accent, whiteSpace: "nowrap" }}>
                  {[e.start, e.end].filter(Boolean).join(" – ")}
                </span>
              </div>
              <div style={{ fontStyle: "italic", opacity: 0.85 }}>
                {[e.institution, e.location, e.grade].filter(Boolean).join(" · ")}
              </div>
              {!isEmpty(e.description) && <Html html={e.description} style={{ marginTop: 3 }} />}
            </div>
          ))}
        </div>
      ) : null,
    skills: () => <Skills />,
    projects: () =>
      data.projects.length ? (
        <div style={{ display: "grid", gap: 8 }}>
          {data.projects.map((p) => (
            <div key={p.id}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <strong style={{ color: d.headingColor }}>{p.name}</strong>
                <span style={{ color: accent }}>{p.url}</span>
              </div>
              {!isEmpty(p.description) && <Html html={p.description} />}
              {p.tech && <div style={{ opacity: 0.8 }}>Tech: {p.tech}</div>}
              {p.github && <div style={{ color: accent }}>{p.github}</div>}
            </div>
          ))}
        </div>
      ) : null,
    certifications: () =>
      data.certifications.length ? (
        <div style={{ display: "grid", gap: 6 }}>
          {data.certifications.map((c) => (
            <div key={c.id} style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <span>
                <strong style={{ color: d.headingColor }}>{c.name}</strong>
                {c.organization ? ` — ${c.organization}` : ""}
                {c.credentialId ? ` (ID: ${c.credentialId})` : ""}
              </span>
              <span style={{ color: accent, whiteSpace: "nowrap" }}>
                {[c.issued, c.expiry].filter(Boolean).join(" – ")}
              </span>
            </div>
          ))}
        </div>
      ) : null,
    languages: () =>
      data.languages.length ? (
        <div style={{ display: "grid", gap: 4 }}>
          {data.languages.map((l) => (
            <div key={l.id} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{l.name}</span>
              <span style={{ color: accent }}>{l.proficiency}</span>
            </div>
          ))}
        </div>
      ) : null,
    awards: () =>
      data.awards.length ? (
        <div style={{ display: "grid", gap: 6 }}>
          {data.awards.map((a) => (
            <div key={a.id}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <strong style={{ color: d.headingColor }}>{a.name}</strong>
                <span style={{ color: accent }}>{a.date}</span>
              </div>
              {a.organization && <div style={{ fontStyle: "italic", opacity: 0.85 }}>{a.organization}</div>}
              {!isEmpty(a.description) && <Html html={a.description} />}
            </div>
          ))}
        </div>
      ) : null,
    interests: () =>
      data.interests.length ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {data.interests.map((i) => (
            <span
              key={i.id}
              style={{
                border: `1px solid ${accent}55`,
                borderRadius: d.radius,
                padding: "2px 8px",
              }}
            >
              {i.name}
            </span>
          ))}
        </div>
      ) : null,
    references: () =>
      data.referencesOnRequest ? (
        <div style={{ fontStyle: "italic" }}>References available upon request.</div>
      ) : data.references.length ? (
        <div style={{ display: "grid", gap: 6 }}>
          {data.references.map((r) => (
            <div key={r.id}>
              <strong style={{ color: d.headingColor }}>{r.name}</strong>
              <div style={{ opacity: 0.85 }}>
                {[r.title, r.company].filter(Boolean).join(", ")}
              </div>
              <div style={{ color: accent }}>{[r.email, r.phone].filter(Boolean).join(" · ")}</div>
            </div>
          ))}
        </div>
      ) : null,
  };

  const sidebarKeys: SectionKey[] = ["skills", "languages", "interests", "certifications"];
  const useSidebar = t.layout === "sidebar-left" || t.layout === "sidebar-right";

  const visible = data.sections.filter((s) => s.visible);
  const renderSections = (keys: SectionKey[]) =>
    visible
      .filter((s) => keys.includes(s.key))
      .map((s) => {
        const body = sectionBody[s.key]();
        if (!body) return null;
        return (
          <section key={s.key} style={{ marginBottom: d.sectionSpacing }}>
            <SectionTitle>{s.label}</SectionTitle>
            {body}
          </section>
        );
      });

  const Photo = ({ size }: { size: number }) =>
    data.personal.photo ? (
      <img
        src={data.personal.photo}
        alt={data.personal.fullName || "Profile photo"}
        style={{
          width: size,
          height: size,
          objectFit: "cover",
          borderRadius: photoRadius,
          border: `2px solid ${accent}55`,
        }}
      />
    ) : null;

  const Header = ({ centered = false, onBand = false }: { centered?: boolean; onBand?: boolean }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        justifyContent: centered ? "center" : "flex-start",
        flexDirection: centered ? "column" : "row",
        textAlign: centered ? "center" : "left",
      }}
    >
      {!useSidebar && <Photo size={centered ? 92 : 78} />}
      <div>
        <div
          style={{
            fontSize: d.headingSize * 1.55,
            lineHeight: 1.1,
            fontWeight: 700,
            color: onBand ? d.background : d.headingColor,
            letterSpacing: "-0.01em",
          }}
        >
          {data.personal.fullName || "Your Name"}
        </div>
        {data.personal.title && (
          <div
            style={{
              fontSize: d.bodySize * 1.2,
              color: onBand ? d.background : accent,
              opacity: onBand ? 0.9 : 1,
              marginTop: 2,
              letterSpacing: "0.05em",
            }}
          >
            {data.personal.title}
          </div>
        )}
        {!useSidebar && (
          <div
            style={{
              marginTop: 6,
              display: "flex",
              flexWrap: "wrap",
              gap: "3px 12px",
              justifyContent: centered ? "center" : "flex-start",
              color: onBand ? d.background : d.textColor,
              opacity: onBand ? 0.92 : 0.9,
              fontSize: d.bodySize * 0.95,
            }}
          >
            {contacts.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div id={id} style={page} className="resume-page">
      {t.layout === "header-band" && (
        <div style={{ background: d.headingColor, padding: `${d.margin * 0.6}px ${d.margin}px` }}>
          <Header onBand />
        </div>
      )}
      {useSidebar ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              t.layout === "sidebar-left"
                ? `${d.columnWidth}% 1fr`
                : `1fr ${d.columnWidth}%`,
            minHeight: A4_H,
          }}
        >
          <aside
            style={{
              background: `${accent}14`,
              padding: d.margin * 0.7,
              order: t.layout === "sidebar-left" ? 0 : 1,
            }}
          >
            <div style={{ display: "grid", gap: 10, justifyItems: "center", textAlign: "center" }}>
              <Photo size={96} />
              <div style={{ fontSize: d.headingSize * 1.05, fontWeight: 700, color: d.headingColor }}>
                {data.personal.fullName || "Your Name"}
              </div>
              <div style={{ color: accent }}>{data.personal.title}</div>
            </div>
            <div style={{ marginTop: 16 }}>
              <SectionTitle>Contact</SectionTitle>
              <div style={{ display: "grid", gap: 3, wordBreak: "break-word" }}>
                {contacts.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
            <div style={{ marginTop: 16 }}>{renderSections(sidebarKeys)}</div>
          </aside>
          <main style={{ padding: d.margin * 0.8 }}>
            {renderSections(
              visible.map((s) => s.key).filter((k) => !sidebarKeys.includes(k)),
            )}
          </main>
        </div>
      ) : (
        <div style={{ padding: d.margin }}>
          {t.layout !== "header-band" && (
            <div style={{ marginBottom: d.sectionSpacing }}>
              <Header centered={t.id === "elegant-serif" || t.id === "professional-classic"} />
              <div style={{ ...dividerStyle, marginTop: 10 }} />
            </div>
          )}
          {renderSections(visible.map((s) => s.key))}
        </div>
      )}
    </div>
  );
}

export const A4_SIZE = { width: A4_W, height: A4_H };
