import React from "react";
import ReactPDF, {
  Document, Page, View, Text, StyleSheet,
} from "@react-pdf/renderer";
import path from "path";
import { fileURLToPath } from "url";
import { EXPERIENCE } from "../content/experience";
import { ABOUT_FULL, ABOUT_SHORT, EDUCATION, LANGUAGES, ME } from "../content/profile";
import { SKILLS } from "../content/skills";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, "../public/cv");

// ─── Palette ─────────────────────────────────────────────────────────────────
const C = {
  accent:    "#b3262c",
  accentFaint:"#fbe9e4",
  onDark:    "#ffd23f",
  dark:      "#14213d",
  mutedText: "#5b6275",
  bodyText:  "#14213d",
  lightBg:   "#eef1f6",
  white:     "#ffffff",
  border:    "#d5dae4",
};

// ─── Shared styles ─────────────────────────────────────────────────────────────
const shared = StyleSheet.create({
  page: { fontFamily: "Helvetica", fontSize: 9, color: C.bodyText, backgroundColor: C.white },
  sectionTitle: { fontSize: 8, fontFamily: "Helvetica-Bold", letterSpacing: 1.2, textTransform: "uppercase", color: C.accent, marginBottom: 5, marginTop: 12 },
  divider: { borderBottomWidth: 0.5, borderBottomColor: C.border, marginBottom: 6 },
});

// ─── SHORT CV (1 page, two-column, designed) ───────────────────────────────────
const shortStyles = StyleSheet.create({
  page: { ...shared.page, flexDirection: "row" },
  sidebar: { width: "33%", backgroundColor: C.dark, padding: 22, flexDirection: "column", gap: 0 },
  main: { width: "67%", backgroundColor: C.white, padding: 24, flexDirection: "column" },

  // Sidebar
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#e5383b", alignItems: "center", justifyContent: "center", marginBottom: 10, alignSelf: "center" },
  avatarText: { color: C.white, fontSize: 20, fontFamily: "Helvetica-Bold" },
  sidebarName: { color: C.white, fontSize: 14, fontFamily: "Helvetica-Bold", textAlign: "center", marginBottom: 2 },
  sidebarTitle: { color: C.onDark, fontSize: 8.5, textAlign: "center", letterSpacing: 0.5, marginBottom: 16 },
  sidebarSectionTitle: { color: C.onDark, fontSize: 7, fontFamily: "Helvetica-Bold", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 5, marginTop: 12 },
  sidebarText: { color: "#d3d9e6", fontSize: 7.5, lineHeight: 1.5, marginBottom: 2 },
  sidebarLink: { color: "#d3d9e6", fontSize: 7, lineHeight: 1.5, marginBottom: 2 },
  chip: { backgroundColor: "#27395f", borderRadius: 3, paddingHorizontal: 5, paddingVertical: 2, marginBottom: 3, marginRight: 3 },
  chipText: { color: "#d3d9e6", fontSize: 6.5 },
  chipsRow: { flexDirection: "row", flexWrap: "wrap" },

  // Main
  mainName: { color: C.bodyText, fontSize: 20, fontFamily: "Helvetica-Bold", marginBottom: 2 },
  mainTitle: { color: C.accent, fontSize: 10, letterSpacing: 0.5, marginBottom: 10 },
  sectionTitle: { ...shared.sectionTitle },
  divider: { ...shared.divider },

  // Experience
  expHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 2 },
  expCompany: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.bodyText },
  expRole: { color: C.accent, fontSize: 7.5, marginBottom: 3 },
  expMeta: { color: C.mutedText, fontSize: 7, textAlign: "right" },
  bullet: { color: C.bodyText, fontSize: 7.5, lineHeight: 1.5, marginBottom: 1.5, paddingLeft: 8 },
  expBlock: { marginBottom: 10 },
  aboutText: { fontSize: 8, color: C.bodyText, lineHeight: 1.6, marginBottom: 10 },
  early: { marginBottom: 7 },
  earlyHead: { flexDirection: "row", justifyContent: "space-between" },
});

const SidebarSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View>
    <Text style={shortStyles.sidebarSectionTitle}>{title}</Text>
    {children}
  </View>
);

const SkillChips = ({ skills }: { skills: string[] }) => (
  <View style={shortStyles.chipsRow}>
    {skills.map((s) => (
      <View key={s} style={shortStyles.chip}>
        <Text style={shortStyles.chipText}>{s}</Text>
      </View>
    ))}
  </View>
);

const ShortCV = () => (
  <Document title="Fernando Pérez — Short CV" author="Fernando Pérez">
    <Page size="A4" style={shortStyles.page}>
      {/* ── Sidebar ── */}
      <View style={shortStyles.sidebar}>
        <View style={shortStyles.avatar}>
          <Text style={shortStyles.avatarText}>{ME.initials}</Text>
        </View>
        <Text style={shortStyles.sidebarName}>{ME.name}</Text>
        <Text style={shortStyles.sidebarTitle}>{ME.title}</Text>

        <SidebarSection title="Contact">
          <Text style={shortStyles.sidebarText}>{ME.location}</Text>
          <Text style={shortStyles.sidebarText}>{ME.email}</Text>
          <Text style={shortStyles.sidebarLink}>{ME.linkedin}</Text>
          <Text style={shortStyles.sidebarLink}>{ME.github}</Text>
        </SidebarSection>

        <SidebarSection title="Core Skills">
          <SkillChips skills={["Kotlin", "Android SDK", "Jetpack Compose", "Coroutines & Flow", "Hilt / Dagger", "Room", "Retrofit", "Ktor", "RxJava"]} />
        </SidebarSection>

        <SidebarSection title="Architecture">
          <SkillChips skills={["Clean Architecture", "MVI", "MVP", "MVVM", "TDD"]} />
        </SidebarSection>

        <SidebarSection title="CI/CD & Tools">
          <SkillChips skills={["Git", "GitHub Actions", "GitLab CI", "CircleCI", "Gradle", "Firebase", "Bugsnag"]} />
        </SidebarSection>

        <SidebarSection title="AI">
          <SkillChips skills={["Claude", "GitHub Copilot", "Codex", "MCP Development"]} />
        </SidebarSection>

        <SidebarSection title="Education">
          <Text style={shortStyles.sidebarText}>{EDUCATION.degree}</Text>
          <Text style={shortStyles.sidebarLink}>{EDUCATION.school}</Text>
          <Text style={shortStyles.sidebarLink}>{EDUCATION.period}</Text>
        </SidebarSection>

        <SidebarSection title="Languages">
          {LANGUAGES.map((l) => (
            <Text key={l.lang} style={shortStyles.sidebarText}>{l.lang} — {l.level}</Text>
          ))}
        </SidebarSection>
      </View>

      {/* ── Main ── */}
      <View style={shortStyles.main}>
        <Text style={shortStyles.mainName}>{ME.name}</Text>
        <Text style={shortStyles.mainTitle}>{ME.title.toUpperCase()}</Text>

        <Text style={shortStyles.sectionTitle}>About Me</Text>
        <View style={shortStyles.divider} />
        <Text style={shortStyles.aboutText}>{ABOUT_SHORT}</Text>

        <Text style={shortStyles.sectionTitle}>Recent Experience</Text>
        <View style={shortStyles.divider} />

        {EXPERIENCE.slice(0, 4).map((e) => (
          <View key={e.company} style={shortStyles.expBlock}>
            <View style={shortStyles.expHeader}>
              <View>
                <Text style={shortStyles.expCompany}>{e.company}</Text>
                <Text style={shortStyles.expRole}>{e.role.replaceAll("→", "to")}</Text>
              </View>
              <View>
                <Text style={shortStyles.expMeta}>{e.period}</Text>
                <Text style={shortStyles.expMeta}>{e.location}</Text>
              </View>
            </View>
            {e.bullets.slice(0, 2).map((b, i) => (
              <Text key={i} style={shortStyles.bullet}>• {b}</Text>
            ))}
          </View>
        ))}

        <Text style={shortStyles.sectionTitle}>Earlier Experience</Text>
        <View style={shortStyles.divider} />
        {EXPERIENCE.slice(4).map((e) => (
          <View key={e.company} style={shortStyles.early}>
            <View style={shortStyles.earlyHead}>
              <Text style={shortStyles.expCompany}>{e.company}</Text>
              <Text style={shortStyles.expMeta}>{e.period}</Text>
            </View>
            <Text style={shortStyles.expRole}>{e.role.replaceAll("→", "to")}</Text>
            <Text style={shortStyles.bullet}>• {e.bullets[0]}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

// ─── FULL CV (multi-page, same design) ────────────────────────────────────────
const fullStyles = StyleSheet.create({
  page: { ...shared.page, padding: 36 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 18, paddingBottom: 14, borderBottomWidth: 1.5, borderBottomColor: C.accent },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: C.accent, alignItems: "center", justifyContent: "center", marginRight: 16 },
  avatarText: { color: C.white, fontSize: 18, fontFamily: "Helvetica-Bold" },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 20, fontFamily: "Helvetica-Bold", color: C.bodyText, marginBottom: 2 },
  headerTitle: { fontSize: 9, color: C.accent, letterSpacing: 0.5, marginBottom: 4 },
  headerContact: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  headerContactItem: { fontSize: 7, color: C.mutedText },

  sectionTitle: { ...shared.sectionTitle },
  divider: { ...shared.divider },

  cols: { flexDirection: "row", gap: 20 },
  leftCol: { width: "62%" },
  rightCol: { width: "35%" },

  expBlock: { marginBottom: 11 },
  expHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 2 },
  expCompany: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.bodyText },
  expRole: { color: C.accent, fontSize: 8, marginBottom: 3 },
  expMeta: { color: C.mutedText, fontSize: 7, textAlign: "right" },
  bullet: { color: C.bodyText, fontSize: 7.5, lineHeight: 1.55, marginBottom: 1.5, paddingLeft: 7 },
  aboutText: { fontSize: 8, color: C.bodyText, lineHeight: 1.65, marginBottom: 12 },

  skillGroup: { marginBottom: 8 },
  skillGroupTitle: { fontSize: 7.5, fontFamily: "Helvetica-Bold", color: C.bodyText, marginBottom: 3 },
  chip: { backgroundColor: C.accentFaint, borderRadius: 3, paddingHorizontal: 4, paddingVertical: 1.5, marginBottom: 2.5, marginRight: 2 },
  chipText: { color: C.accent, fontSize: 6.5 },
  chipsRow: { flexDirection: "row", flexWrap: "wrap" },

  eduBlock: { marginBottom: 6 },
  eduDegree: { fontSize: 8, fontFamily: "Helvetica-Bold", color: C.bodyText },
  eduSchool: { fontSize: 7.5, color: C.accent },
  eduPeriod: { fontSize: 7, color: C.mutedText },
  langItem: { fontSize: 8, color: C.bodyText, marginBottom: 2 },
  tagChip: { backgroundColor: C.lightBg, borderRadius: 3, paddingHorizontal: 4, paddingVertical: 1.5, marginRight: 2, marginBottom: 2 },
  tagText: { color: C.mutedText, fontSize: 6.5 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 2 },
});

const FullCV = () => (
  <Document title="Fernando Pérez — Full CV" author="Fernando Pérez">
    <Page size="A4" style={fullStyles.page}>
      {/* Header */}
      <View style={fullStyles.header}>
        <View style={fullStyles.avatar}>
          <Text style={fullStyles.avatarText}>{ME.initials}</Text>
        </View>
        <View style={fullStyles.headerInfo}>
          <Text style={fullStyles.headerName}>{ME.name}</Text>
          <Text style={fullStyles.headerTitle}>{ME.title.toUpperCase()}</Text>
          <View style={fullStyles.headerContact}>
            <Text style={fullStyles.headerContactItem}>{ME.location}</Text>
            <Text style={fullStyles.headerContactItem}>{ME.email}</Text>
            <Text style={fullStyles.headerContactItem}>{ME.linkedin}</Text>
            <Text style={fullStyles.headerContactItem}>{ME.github}</Text>
          </View>
        </View>
      </View>

      {/* About */}
      <Text style={fullStyles.sectionTitle}>Profile</Text>
      <View style={fullStyles.divider} />
      <Text style={fullStyles.aboutText}>{ABOUT_FULL}</Text>

      {/* Two-col layout */}
      <View style={fullStyles.cols}>
        {/* Left: Experience */}
        <View style={fullStyles.leftCol}>
          <Text style={fullStyles.sectionTitle}>Experience</Text>
          <View style={fullStyles.divider} />

          {EXPERIENCE.slice(0, 5).map((e) => (
            <View key={e.company} style={fullStyles.expBlock}>
              <View style={fullStyles.expHeader}>
                <View>
                  <Text style={fullStyles.expCompany}>{e.company}</Text>
                  <Text style={fullStyles.expRole}>{e.role.replaceAll("→", "to")}</Text>
                </View>
                <View>
                  <Text style={fullStyles.expMeta}>{e.period}</Text>
                  <Text style={fullStyles.expMeta}>{e.location}</Text>
                </View>
              </View>
              {e.bullets.map((b, i) => (
                <Text key={i} style={fullStyles.bullet}>• {b}</Text>
              ))}
              <View style={fullStyles.tagsRow}>
                {e.tags.map((t) => (
                  <View key={t} style={fullStyles.tagChip}>
                    <Text style={fullStyles.tagText}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Right: Skills, Education, Languages */}
        <View style={fullStyles.rightCol}>
          <Text style={fullStyles.sectionTitle}>Core Skills</Text>
          <View style={fullStyles.divider} />

          {[
            { label: "Android & Mobile", skills: SKILLS.core.cv },
            { label: "Architecture", skills: SKILLS.arch.cv },
            { label: "Testing", skills: SKILLS.test.cv },
            { label: "CI/CD & DevOps", skills: SKILLS.cicd.cv },
            { label: "AI & Productivity", skills: SKILLS.ai.cv },
          ].map(({ label, skills }) => (
            <View key={label} style={fullStyles.skillGroup}>
              <Text style={fullStyles.skillGroupTitle}>{label}</Text>
              <View style={fullStyles.chipsRow}>
                {skills.map((s) => (
                  <View key={s} style={fullStyles.chip}>
                    <Text style={fullStyles.chipText}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}

          <Text style={[fullStyles.sectionTitle, { marginTop: 10 }]}>Education</Text>
          <View style={fullStyles.divider} />
          <View style={fullStyles.eduBlock}>
            <Text style={fullStyles.eduDegree}>{EDUCATION.degree}</Text>
            <Text style={fullStyles.eduSchool}>{EDUCATION.school}</Text>
            <Text style={fullStyles.eduPeriod}>{EDUCATION.period}</Text>
          </View>

          <Text style={[fullStyles.sectionTitle, { marginTop: 8 }]}>Languages</Text>
          <View style={fullStyles.divider} />
          {LANGUAGES.map((l) => (
            <Text key={l.lang} style={fullStyles.langItem}>{l.lang} — <Text style={{ color: C.mutedText }}>{l.level}</Text></Text>
          ))}

          <Text style={[fullStyles.sectionTitle, { marginTop: 8 }]}>Earlier Stack</Text>
          <View style={fullStyles.divider} />
          <View style={fullStyles.chipsRow}>
            {SKILLS.earlier.cv.map((s) => (
              <View key={s} style={fullStyles.chip}>
                <Text style={fullStyles.chipText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </Page>

    {/* Page 2: remaining experience */}
    <Page size="A4" style={fullStyles.page}>
      <View style={fullStyles.header}>
        <View style={fullStyles.avatar}>
          <Text style={fullStyles.avatarText}>{ME.initials}</Text>
        </View>
        <View style={fullStyles.headerInfo}>
          <Text style={fullStyles.headerName}>{ME.name}</Text>
          <Text style={fullStyles.headerTitle}>CONTINUED — FULL WORK HISTORY</Text>
        </View>
      </View>

      <Text style={fullStyles.sectionTitle}>Earlier Experience (2007 — 2018)</Text>
      <View style={fullStyles.divider} />

      {EXPERIENCE.slice(5).map((e) => (
        <View key={e.company} style={fullStyles.expBlock}>
          <View style={fullStyles.expHeader}>
            <View>
              <Text style={fullStyles.expCompany}>{e.company}</Text>
              <Text style={fullStyles.expRole}>{e.role.replaceAll("→", "to")}</Text>
            </View>
            <View>
              <Text style={fullStyles.expMeta}>{e.period}</Text>
              <Text style={fullStyles.expMeta}>{e.location}</Text>
            </View>
          </View>
          {e.bullets.map((b, i) => (
            <Text key={i} style={fullStyles.bullet}>• {b}</Text>
          ))}
          <View style={fullStyles.tagsRow}>
            {e.tags.map((t) => (
              <View key={t} style={fullStyles.tagChip}>
                <Text style={fullStyles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}

      <Text style={[fullStyles.sectionTitle, { marginTop: 14 }]}>Tools & Collaboration</Text>
      <View style={fullStyles.divider} />
      <View style={fullStyles.chipsRow}>
        {SKILLS.tools.cv.map((s) => (
          <View key={s} style={fullStyles.chip}>
            <Text style={fullStyles.chipText}>{s}</Text>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

// ─── ATS CV (plain, single column) ────────────────────────────────────────────
const atsStyles = StyleSheet.create({
  page: { ...shared.page, padding: 45, color: "#1a1a1a" },
  name: { fontSize: 18, fontFamily: "Helvetica-Bold", marginBottom: 3 },
  title: { fontSize: 10, marginBottom: 4 },
  contact: { fontSize: 8.5, marginBottom: 16, lineHeight: 1.6 },
  sectionTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", textTransform: "uppercase", letterSpacing: 0.8, marginTop: 14, marginBottom: 3 },
  divider: { borderBottomWidth: 0.75, borderBottomColor: "#333", marginBottom: 7 },
  body: { fontSize: 8.5, lineHeight: 1.65, marginBottom: 10 },
  expCompany: { fontSize: 9, fontFamily: "Helvetica-Bold", marginBottom: 1 },
  expRole: { fontSize: 8.5, marginBottom: 1 },
  expMeta: { fontSize: 8, color: "#555", marginBottom: 4 },
  bullet: { fontSize: 8.5, lineHeight: 1.6, marginBottom: 2, paddingLeft: 10 },
  expBlock: { marginBottom: 11 },
  skillLine: { fontSize: 8.5, lineHeight: 1.6, marginBottom: 3 },
  eduDegree: { fontSize: 9, fontFamily: "Helvetica-Bold" },
  eduSchool: { fontSize: 8.5 },
  eduPeriod: { fontSize: 8, color: "#555" },
});

const AtsSection = ({ title }: { title: string }) => (
  <View>
    <Text style={atsStyles.sectionTitle}>{title}</Text>
    <View style={atsStyles.divider} />
  </View>
);

const ATSCV = () => (
  <Document title="Fernando Pérez — ATS CV" author="Fernando Pérez">
    <Page size="A4" style={atsStyles.page}>
      <Text style={atsStyles.name}>{ME.name}</Text>
      <Text style={atsStyles.title}>{ME.title}</Text>
      <Text style={atsStyles.contact}>
        {ME.email} | {ME.location}{"\n"}{ME.linkedin} | {ME.github}
      </Text>

      <AtsSection title="Professional Summary" />
      <Text style={atsStyles.body}>{ABOUT_FULL}</Text>

      <AtsSection title="Work Experience" />
      {EXPERIENCE.map((e) => (
        <View key={e.company} style={atsStyles.expBlock}>
          <Text style={atsStyles.expCompany}>{e.company}</Text>
          <Text style={atsStyles.expRole}>{e.role.replaceAll("→", "to")}</Text>
          <Text style={atsStyles.expMeta}>{e.period} | {e.location}</Text>
          {e.bullets.map((b, i) => (
            <Text key={i} style={atsStyles.bullet}>- {b}</Text>
          ))}
          <Text style={atsStyles.expMeta}>Technologies: {e.tags.join(", ")}</Text>
        </View>
      ))}

      <AtsSection title="Technical Skills" />
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>Android & Mobile: </Text>{SKILLS.core.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>Architecture & Practices: </Text>{SKILLS.arch.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>Testing: </Text>{SKILLS.test.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>CI/CD & Infrastructure: </Text>{SKILLS.cicd.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>Tools & Collaboration: </Text>{SKILLS.tools.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>AI & Productivity: </Text>{SKILLS.ai.cv.join(", ")}</Text>
      <Text style={atsStyles.skillLine}><Text style={{ fontFamily: "Helvetica-Bold" }}>Earlier Stack: </Text>{SKILLS.earlier.cv.join(", ")}</Text>

      <AtsSection title="Education" />
      <Text style={atsStyles.eduDegree}>{EDUCATION.degree}</Text>
      <Text style={atsStyles.eduSchool}>{EDUCATION.school}</Text>
      <Text style={atsStyles.eduPeriod}>{EDUCATION.period}</Text>

      <AtsSection title="Languages" />
      {LANGUAGES.map((l) => (
        <Text key={l.lang} style={atsStyles.skillLine}>{l.lang}: {l.level}</Text>
      ))}
    </Page>
  </Document>
);

// ─── Generate ──────────────────────────────────────────────────────────────────
async function main() {
  console.log("Generating CVs...");

  await ReactPDF.renderToFile(<ShortCV />, `${OUT}/fernando-perez-short.pdf`);
  console.log("✓ Short CV");

  await ReactPDF.renderToFile(<FullCV />, `${OUT}/fernando-perez-full.pdf`);
  console.log("✓ Full CV");

  await ReactPDF.renderToFile(<ATSCV />, `${OUT}/fernando-perez-ats.pdf`);
  console.log("✓ ATS CV");

  console.log("Done! → public/cv/");
}

main().catch((e) => { console.error(e); process.exit(1); });
