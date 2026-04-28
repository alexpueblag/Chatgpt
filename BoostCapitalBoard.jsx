import React, { useEffect, useMemo, useState } from "react";

function Btn({ children, onClick, variant = "primary", className = "", type = "button" }) {
  const base =
    "inline-flex items-center justify-center border px-5 py-3 text-sm font-bold tracking-tight transition focus:outline-none focus:ring-2 focus:ring-[#8b3f3f]/30";
  const styles =
    variant === "outline"
      ? "border-black bg-[#f7f4ee] text-black hover:bg-white"
      : "border-[#8b3f3f] bg-[#8b3f3f] text-white hover:bg-[#6f3030]";

  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </button>
  );
}

function TextInput({ value, onChange, className = "", placeholder = "", type = "text" }) {
  return (
    <input
      type={type}
      value={value || ""}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full border border-black/20 bg-[#fbfaf7] px-4 py-3 text-sm text-black outline-none transition focus:border-[#8b3f3f] focus:ring-2 focus:ring-[#8b3f3f]/20 ${className}`}
    />
  );
}

function TextAreaInput({ value, onChange, className = "", placeholder = "" }) {
  return (
    <textarea
      value={value || ""}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full border border-black/20 bg-[#fbfaf7] px-4 py-3 text-sm text-black outline-none transition focus:border-[#8b3f3f] focus:ring-2 focus:ring-[#8b3f3f]/20 ${className}`}
    />
  );
}

function CardBox({ children, className = "" }) {
  return (
    <div className={`border border-black bg-[#fbfaf7] shadow-[8px_8px_0_rgba(0,0,0,0.08)] ${className}`}>
      {children}
    </div>
  );
}

function Icon({ name, className = "" }) {
  const icons = {
    arrowLeft: "←",
    chart: "▥",
    briefcase: "▣",
    building: "▤",
    calendar: "◷",
    check: "☑",
    chevron: "›",
    circle: "●",
    download: "⇩",
    dollar: "$",
    factory: "▦",
    file: "▧",
    hotel: "▥",
    landmark: "▰",
    layers: "▣",
    link: "↗",
    map: "⌖",
    pencil: "✎",
    percent: "%",
    presentation: "▭",
    refresh: "↻",
    shield: "✓",
    square: "☐",
    upload: "⇧",
    users: "◉",
  };

  return <span className={`inline-flex items-center justify-center leading-none ${className}`}>{icons[name] || "•"}</span>;
}

const TYPE_OPTIONS = [
  { value: "industrial", label: "Industrial", icon: "factory" },
  { value: "mixed", label: "Uso mixto", icon: "layers" },
  { value: "hospitality", label: "Hospitality", icon: "hotel" },
];

const COLOR_OPTIONS = [
  {
    value: "slate",
    label: "Negro editorial",
    card: "from-black via-[#151515] to-[#252525]",
    pill: "bg-[#f7f4ee] text-black",
    accent: "bg-black",
    border: "border-black",
    soft: "bg-[#f7f4ee]",
    dot: "text-black",
  },
  {
    value: "blue",
    label: "Azul petróleo",
    card: "from-[#0b1f27] via-[#12313a] to-[#1b4650]",
    pill: "bg-[#e8efef] text-[#12313a]",
    accent: "bg-[#12313a]",
    border: "border-[#12313a]",
    soft: "bg-[#eef3f2]",
    dot: "text-[#12313a]",
  },
  {
    value: "emerald",
    label: "Verde olivo",
    card: "from-[#1d2a20] via-[#2e3f31] to-[#4d6048]",
    pill: "bg-[#edf1e7] text-[#2e3f31]",
    accent: "bg-[#2e3f31]",
    border: "border-[#2e3f31]",
    soft: "bg-[#f1f3ed]",
    dot: "text-[#2e3f31]",
  },
  {
    value: "amber",
    label: "Terracota YoDesarrollo",
    card: "from-[#512323] via-[#743535] to-[#9a4a45]",
    pill: "bg-[#f3e8e4] text-[#743535]",
    accent: "bg-[#8b3f3f]",
    border: "border-[#8b3f3f]",
    soft: "bg-[#f8efeb]",
    dot: "text-[#8b3f3f]",
  },
  {
    value: "violet",
    label: "Uva oscuro",
    card: "from-[#211728] via-[#38263f] to-[#5a3b5e]",
    pill: "bg-[#efe8f1] text-[#38263f]",
    accent: "bg-[#38263f]",
    border: "border-[#38263f]",
    soft: "bg-[#f5eff6]",
    dot: "text-[#38263f]",
  },
  {
    value: "rose",
    label: "Vino sobrio",
    card: "from-[#321517] via-[#5a2529] to-[#7d3638]",
    pill: "bg-[#f2e6e6] text-[#5a2529]",
    accent: "bg-[#5a2529]",
    border: "border-[#5a2529]",
    soft: "bg-[#f7eeee]",
    dot: "text-[#5a2529]",
  },
  {
    value: "cyan",
    label: "Aqua arquitectura",
    card: "from-[#0b3338] via-[#15545b] to-[#24747c]",
    pill: "bg-[#e5f1f2] text-[#15545b]",
    accent: "bg-[#15545b]",
    border: "border-[#15545b]",
    soft: "bg-[#eef7f7]",
    dot: "text-[#15545b]",
  },
  {
    value: "stone",
    label: "Arena piedra",
    card: "from-[#3a332b] via-[#5a5044] to-[#817363]",
    pill: "bg-[#eee9e1] text-[#5a5044]",
    accent: "bg-[#5a5044]",
    border: "border-[#5a5044]",
    soft: "bg-[#f4f1eb]",
    dot: "text-[#5a5044]",
  },
];

const TYPE_BY_VALUE = Object.fromEntries(TYPE_OPTIONS.map((item) => [item.value, item]));
const COLOR_BY_VALUE = Object.fromEntries(COLOR_OPTIONS.map((item) => [item.value, item]));

const BASE_HEADER = {
  title: "Boost Capital × Yodesarrollo",
  subtitle: "Carga tu JSON en modo edición para llenar automáticamente el board.",
};

const BLANK_PROJECT = {
  name: "Proyecto por cargar",
  subtitle: "Pendiente de información",
  type: "mixed",
  color: "slate",
  location: "—",
  stage: "Pendiente",
  askAmount: "—",
  targetIRR: "—",
  timeline: "—",
  summary: "Carga el JSON para llenar esta información.",
  investmentThesis: "—",
  useOfFunds: "—",
  ticket: "—",
  structure: "—",
  returnModel: "—",
  entryStage: "—",
  exitStrategy: "—",
  marketNotes: "—",
  keyRisks: "—",
  mitigants: "—",
  sponsor: "Yodesarrollo",
  sponsorRole: "—",
  briefLabel: "Brief del proyecto",
  briefLink: "",
  deckLabel: "Presentación",
  deckLink: "",
};

const INITIAL_PROJECTS = [1, 2, 3, 4].map((number) => ({
  ...BLANK_PROJECT,
  id: `proj-${number}`,
  name: `Proyecto ${number}`,
}));

const FIELD_LABELS = {
  location: "Ubicación",
  stage: "Etapa",
  askAmount: "Monto buscado",
  targetIRR: "IRR meta",
  timeline: "Plazo estimado",
  ticket: "Ticket / requerimiento",
  structure: "Estructura",
  returnModel: "Retorno",
  summary: "Resumen ejecutivo",
  investmentThesis: "Tesis de inversión",
  useOfFunds: "Uso de fondos",
  marketNotes: "Notas de mercado",
  entryStage: "Entrada",
  exitStrategy: "Estrategia de salida",
  sponsor: "Sponsor",
  sponsorRole: "Rol de sponsor",
  keyRisks: "Riesgos clave",
  mitigants: "Mitigantes",
};

function Field({ editMode, label, value, onChange, placeholder, multiline = false, type = "text" }) {
  return (
    <div className="space-y-2">
      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b3f3f]">{label}</div>
      {editMode ? (
        multiline ? (
          <TextAreaInput value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-h-[92px]" />
        ) : (
          <TextInput type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
        )
      ) : (
        <div className="min-h-[44px] border border-black/15 bg-[#f7f4ee] px-4 py-3 text-sm text-black">
          {value || <span className="text-black/40">—</span>}
        </div>
      )}
    </div>
  );
}

function MetricPill({ icon, label, value }) {
  return (
    <div className="border border-white/15 bg-white/10 px-3.5 py-3 backdrop-blur-sm">
      <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
        <Icon name={icon} className="h-3.5 w-3.5 text-[13px]" />
        {label}
      </div>
      <div className="font-serif text-[17px] font-bold tracking-tight text-white">{value || "—"}</div>
    </div>
  );
}

function InvestmentBadge({ icon, label, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 px-4 py-2 text-sm font-bold ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center bg-white/20 ring-1 ring-white/25 backdrop-blur-sm">
        <Icon name={icon} className="h-5 w-5 text-[18px]" />
      </div>
      <span>{label}</span>
    </div>
  );
}

function SummaryStat({ label, value, subtext, icon }) {
  return (
    <div className="border border-black bg-[#fbfaf7] p-5 shadow-[6px_6px_0_rgba(0,0,0,0.08)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8b3f3f]">{label}</div>
        <div className="flex h-10 w-10 items-center justify-center bg-black text-white">
          <Icon name={icon} className="h-4 w-4 text-[16px]" />
        </div>
      </div>
      <div className="font-serif text-3xl font-bold tracking-tight text-black">{value}</div>
      <div className="mt-1 text-sm text-black/60">{subtext}</div>
    </div>
  );
}

function SectionBlock({ title, children }) {
  return (
    <div className="space-y-4 border border-black bg-[#fbfaf7] p-5">
      <div className="flex items-center gap-3 border-b border-black pb-3">
        <div className="h-2.5 w-2.5 bg-[#8b3f3f]" />
        <h3 className="font-serif text-base font-bold uppercase tracking-[0.08em] text-black">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function NativeSelect({ label, value, options, onChange }) {
  return (
    <div className="space-y-2">
      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b3f3f]">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-black/30 bg-[#fbfaf7] px-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-[#8b3f3f]/20"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ProjectFields({ project, editMode, updateProject, fields, multiline = false }) {
  return fields.map((field) => (
    <Field
      key={field}
      editMode={editMode}
      label={FIELD_LABELS[field] || field}
      value={project[field] || ""}
      onChange={(value) => updateProject(project.id, field, value)}
      multiline={multiline}
    />
  ));
}

function QuickRead({ project }) {
  const rows = [
    { icon: "landmark", label: "Estructura", value: project.structure },
    { icon: "dollar", label: "Monto", value: project.askAmount },
    { icon: "percent", label: "IRR", value: project.targetIRR },
    { icon: "calendar", label: "Horizonte", value: project.timeline },
    { icon: "briefcase", label: "Etapa", value: project.stage },
    { icon: "users", label: "Sponsor", value: project.sponsor },
    { icon: "chart", label: "Salida", value: project.exitStrategy },
    { icon: "map", label: "Ubicación", value: project.location },
  ];

  return (
    <div className="grid gap-3">
      {rows.map((item) => (
        <div key={item.label} className="flex items-center justify-between border border-black/15 bg-[#f7f4ee] px-4 py-3">
          <div className="flex items-center gap-3 text-sm font-medium text-black/65">
            <Icon name={item.icon} className="h-4 w-4" />
            {item.label}
          </div>
          <div className="max-w-[58%] text-right text-sm font-bold text-black">{item.value || "—"}</div>
        </div>
      ))}
    </div>
  );
}

function DocumentCard({ editMode, color, icon, label, sublabel, link, openText, labelField, linkField, selectedProject, updateProject }) {
  const loaded = isLoaded(link);

  return (
    <div className={`border p-4 ${color.border} ${color.soft}`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="border border-black/20 bg-white p-2">
            <Icon name={icon} className="h-5 w-5 text-black" />
          </div>
          <div>
            <div className="text-sm font-bold text-black">{label}</div>
            <div className="text-xs text-black/55">{sublabel}</div>
          </div>
        </div>
        <div
          className={`border px-2.5 py-1 text-[10px] font-bold ${
            loaded ? "bg-[#f3e8e4] text-[#743535] border-[#8b3f3f]" : "bg-[#f7f4ee] text-black/55 border-black/25"
          }`}
        >
          {loaded ? "Cargado" : "Pendiente"}
        </div>
      </div>

      {editMode ? (
        <div className="space-y-3">
          <TextInput value={selectedProject[labelField]} onChange={(e) => updateProject(selectedProject.id, labelField, e.target.value)} placeholder="Nombre del documento" />
          <TextInput value={selectedProject[linkField]} onChange={(e) => updateProject(selectedProject.id, linkField, e.target.value)} placeholder="Pega el link" />
        </div>
      ) : loaded ? (
        <a href={link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-black underline underline-offset-4">
          <Icon name="link" className="h-4 w-4" />
          {openText}
        </a>
      ) : (
        <div className="text-sm text-black/60">Sin enlace cargado</div>
      )}
    </div>
  );
}

function normalizeImportedProjects(importedProjects, fallbackProjects) {
  const safeProjects = Array.isArray(importedProjects) ? importedProjects : [];
  const sourceProjects = safeProjects.length > 0 ? safeProjects : fallbackProjects;

  return sourceProjects.map((projectRaw, index) => {
    const fallbackProject = fallbackProjects[index] || {
      ...BLANK_PROJECT,
      id: `proj-${index + 1}`,
    };
    const imported = projectRaw && typeof projectRaw === "object" ? projectRaw : {};
    const validType = TYPE_BY_VALUE[imported.type] ? imported.type : fallbackProject.type;
    const validColor = COLOR_BY_VALUE[imported.color] ? imported.color : fallbackProject.color;

    return {
      ...fallbackProject,
      ...imported,
      id: imported.id || fallbackProject.id || `proj-${index + 1}`,
      type: validType,
      color: validColor,
    };
  });
}

function parseMoney(value) {
  const clean = String(value || "").replace(/[^0-9.]/g, "");
  const number = Number.parseFloat(clean);
  return Number.isFinite(number) ? number : 0;
}

function parsePercent(value) {
  const clean = String(value || "").replace(/[^0-9.]/g, "");
  const number = Number.parseFloat(clean);
  return Number.isFinite(number) ? number : 0;
}

function stageTone(stage) {
  const lower = String(stage || "").toLowerCase();
  if (lower.includes("prefact")) return "bg-[#efe8f1] text-[#38263f] border-[#38263f]";
  if (lower.includes("análisis") || lower.includes("analisis")) return "bg-[#e8efef] text-[#12313a] border-[#12313a]";
  if (lower.includes("estruct")) return "bg-[#f3e8e4] text-[#743535] border-[#8b3f3f]";
  if (lower.includes("pipeline")) return "bg-[#eee9e1] text-[#5a5044] border-[#5a5044]";
  return "bg-[#f7f4ee] text-black border-black";
}

function isLoaded(value) {
  return String(value || "").trim().length > 0;
}

function validateBoardData(data) {
  return Boolean(data && typeof data === "object" && data.header && Array.isArray(data.projects));
}

function parseBoardJsonInput(rawText) {
  const text = String(rawText || "")
    .replace(/^\uFEFF/, "")
    .trim();
  if (!text) throw new Error("EMPTY_JSON");

  try {
    return JSON.parse(text);
  } catch (firstError) {
    const withoutFences = text
      .replace(/^```(?:json)?/i, "")
      .replace(/```$/i, "")
      .trim();

    try {
      return JSON.parse(withoutFences);
    } catch (secondError) {
      const start = withoutFences.indexOf("{");
      const end = withoutFences.lastIndexOf("}");
      if (start >= 0 && end > start) {
        const extractedJson = withoutFences.slice(start, end + 1).trim();
        return JSON.parse(extractedJson);
      }
      throw firstError;
    }
  }
}

function runSelfTests() {
  console.assert(parseMoney("$ 28.0 M MXN") === 28, "parseMoney should parse MXN millions");
  console.assert(parseMoney("$45 M MXN") === 45, "parseMoney should parse compact money strings");
  console.assert(parsePercent("22%") === 22, "parsePercent should parse percent strings");
  console.assert(validateBoardData({ header: BASE_HEADER, projects: INITIAL_PROJECTS }), "valid board data should pass");
  console.assert(!validateBoardData({ header: BASE_HEADER, projects: {} }), "invalid board data should fail");
  console.assert(parseBoardJsonInput('{"header":{"title":"A"},"projects":[]}').header.title === "A", "plain JSON should parse");
  console.assert(parseBoardJsonInput('```json\n{"header":{"title":"B"},"projects":[]}\n```').header.title === "B", "fenced JSON should parse");
  console.assert(parseBoardJsonInput('Texto antes {"header":{"title":"C"},"projects":[]} texto después').header.title === "C", "embedded JSON should parse");
}

if (typeof window !== "undefined") {
  runSelfTests();
}

export default function BoostCapitalBoard() {
  const [editMode, setEditMode] = useState(false);
  const [selectedId, setSelectedId] = useState(INITIAL_PROJECTS[0].id);
  const [view, setView] = useState("main");
  const [header, setHeader] = useState(BASE_HEADER);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [jsonEditor, setJsonEditor] = useState("");
  const [jsonStatus, setJsonStatus] = useState("");
  const [jsonDirty, setJsonDirty] = useState(false);

  const selectedProject = useMemo(() => {
    return projects.find((project) => project.id === selectedId) || projects[0] || INITIAL_PROJECTS[0];
  }, [projects, selectedId]);

  const portfolioSummary = useMemo(() => {
    const total = projects.reduce((sum, project) => sum + parseMoney(project.askAmount), 0);
    const avgIRR = projects.length ? projects.reduce((sum, project) => sum + parsePercent(project.targetIRR), 0) / projects.length : 0;
    const loadedDocs = projects.reduce((sum, project) => sum + (isLoaded(project.briefLink) ? 1 : 0) + (isLoaded(project.deckLink) ? 1 : 0), 0);

    return {
      total: `$ ${total.toFixed(1)} M MXN`,
      avgIRR: `${avgIRR.toFixed(1)}%`,
      loadedDocs,
    };
  }, [projects]);

  const exportedJson = useMemo(() => {
    return JSON.stringify(
      {
        schema: "boost-capital-board/v1",
        exportedAt: new Date().toISOString(),
        header,
        projects,
      },
      null,
      2
    );
  }, [header, projects]);

  useEffect(() => {
    if (!jsonDirty) {
      setJsonEditor(exportedJson);
    }
  }, [exportedJson, jsonDirty]);

  const updateProject = (id, field, value) => {
    setProjects((prev) => prev.map((project) => (project.id === id ? { ...project, [field]: value } : project)));
  };

  const handleImportJson = () => {
    try {
      const parsed = parseBoardJsonInput(jsonEditor);
      if (!validateBoardData(parsed)) {
        setJsonStatus("JSON válido, pero no tiene estructura de tablero.");
        return;
      }

      const nextHeader = {
        title: parsed.header?.title || BASE_HEADER.title,
        subtitle: parsed.header?.subtitle || BASE_HEADER.subtitle,
      };
      const nextProjects = normalizeImportedProjects(parsed.projects, INITIAL_PROJECTS);

      setHeader(nextHeader);
      setProjects(nextProjects);
      setSelectedId(nextProjects[0]?.id || INITIAL_PROJECTS[0].id);
      setView("main");
      setJsonDirty(false);
      setJsonStatus("JSON cargado correctamente.");
    } catch (error) {
      setJsonStatus(`JSON inválido: ${error?.message || "revísalo antes de importarlo."}`);
    }
  };

  const handleDownloadJson = () => {
    if (typeof window === "undefined") return;
    const blob = new Blob([jsonEditor], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "boost-capital-board.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setJsonStatus("JSON descargado.");
  };

  const handleResetBase = () => {
    setHeader(BASE_HEADER);
    setProjects(INITIAL_PROJECTS);
    setSelectedId(INITIAL_PROJECTS[0].id);
    setView("main");
    setJsonDirty(false);
    setJsonStatus("Base vacía restaurada.");
  };

  const selectedColor = COLOR_BY_VALUE[selectedProject.color] || COLOR_OPTIONS[0];
  const selectedIconName = TYPE_BY_VALUE[selectedProject.type]?.icon || "building";

  return (
    <div className="min-h-screen bg-[#f7f4ee] p-6 text-black md:p-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="overflow-hidden border border-black bg-[#fbfaf7] shadow-[10px_10px_0_rgba(0,0,0,0.08)]">
          <div className="grid gap-6 p-6 md:grid-cols-[1.35fr_260px] md:p-8">
            <div className="space-y-4">
              <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8b3f3f]">YODESARROLLO · INVESTMENT BOARD</div>
              {editMode ? (
                <div className="space-y-3">
                  <TextInput value={header.title} onChange={(e) => setHeader((prev) => ({ ...prev, title: e.target.value }))} className="h-14 font-serif text-3xl font-bold md:text-5xl" />
                  <TextAreaInput value={header.subtitle} onChange={(e) => setHeader((prev) => ({ ...prev, subtitle: e.target.value }))} className="min-h-[90px] text-sm text-black/70" />
                </div>
              ) : (
                <>
                  <h1 className="max-w-3xl font-serif text-4xl font-bold tracking-tight text-black md:text-6xl">{header.title}</h1>
                  <p className="max-w-3xl border-l-4 border-[#8b3f3f] pl-4 text-sm font-medium leading-6 text-black/70 md:text-base">{header.subtitle}</p>
                </>
              )}
            </div>

            <div className="flex items-end justify-start md:justify-end">
              <button type="button" onClick={() => setEditMode((value) => !value)} className="group flex w-full items-center justify-between border border-black bg-[#f7f4ee] px-5 py-4 text-left transition hover:bg-white">
                <div>
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b3f3f]">Modo</div>
                  <div className="flex items-center gap-2 text-sm font-bold text-black">
                    {editMode ? <Icon name="pencil" className="h-4 w-4" /> : <Icon name="check" className="h-4 w-4" />}
                    {editMode ? "Modo edición" : "Modo presentación"}
                  </div>
                </div>
                <Icon name={editMode ? "check" : "square"} className="h-6 w-6 text-black" />
              </button>
            </div>
          </div>
        </div>

        {view === "main" ? (
          <MainView
            projects={projects}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            setView={setView}
            portfolioSummary={portfolioSummary}
            editMode={editMode}
            jsonEditor={jsonEditor}
            setJsonEditor={setJsonEditor}
            jsonStatus={jsonStatus}
            setJsonStatus={setJsonStatus}
            handleDownloadJson={handleDownloadJson}
            handleResetBase={handleResetBase}
            handleImportJson={handleImportJson}
            setJsonDirty={setJsonDirty}
          />
        ) : (
          <DetailView selectedProject={selectedProject} selectedColor={selectedColor} selectedIconName={selectedIconName} editMode={editMode} updateProject={updateProject} setView={setView} />
        )}
      </div>
    </div>
  );
}

function MainView({ projects, selectedId, setSelectedId, setView, portfolioSummary, editMode, jsonEditor, setJsonEditor, jsonStatus, setJsonStatus, handleDownloadJson, handleResetBase, handleImportJson, setJsonDirty }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 border-y border-black py-5 md:grid-cols-4">
        <SummaryStat label="Pipeline" value={portfolioSummary.total} subtext="Monto total aproximado" icon="dollar" />
        <SummaryStat label="Proyectos" value={`${projects.length}`} subtext="Oportunidades activas" icon="briefcase" />
        <SummaryStat label="IRR promedio" value={portfolioSummary.avgIRR} subtext="Promedio simple" icon="percent" />
        <SummaryStat label="Documentos" value={`${portfolioSummary.loadedDocs}/8`} subtext="Briefs y decks cargados" icon="shield" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project) => {
          const typeMeta = TYPE_BY_VALUE[project.type] || TYPE_OPTIONS[0];
          const colorMeta = COLOR_BY_VALUE[project.color] || COLOR_OPTIONS[0];
          const isActive = selectedId === project.id;

          return (
            <button
              key={project.id}
              type="button"
              onClick={() => {
                setSelectedId(project.id);
                setView("detail");
                if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`group relative block w-full overflow-hidden border bg-[#fbfaf7] text-left shadow-[8px_8px_0_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_rgba(0,0,0,0.14)] ${
                isActive ? "border-[#8b3f3f] ring-2 ring-[#8b3f3f]/20" : "border-black"
              }`}
            >
              <div className={`h-1.5 w-full ${colorMeta.accent}`} />
              <div className={`relative bg-gradient-to-br ${colorMeta.card} p-6`}>
                <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/25 pb-4">
                  <InvestmentBadge icon={typeMeta.icon} label={typeMeta.label} className={`${colorMeta.pill} shadow-sm`} />
                  <div className="flex h-11 w-11 items-center justify-center bg-white/10 ring-1 ring-white/15 backdrop-blur-sm transition group-hover:translate-x-0.5">
                    <Icon name="chevron" className="h-5 w-5 text-[24px] text-white/80" />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-serif text-[26px] font-bold tracking-tight text-white">{project.name}</div>
                    <div className={`shrink-0 border px-2.5 py-1 text-[10px] font-bold ${stageTone(project.stage)}`}>{project.stage || "Etapa"}</div>
                  </div>
                  <div className="text-sm font-medium text-white/72">{project.subtitle}</div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <MetricPill icon="dollar" label="Ticket" value={project.askAmount} />
                  <MetricPill icon="percent" label="IRR meta" value={project.targetIRR} />
                  <MetricPill icon="calendar" label="Plazo" value={project.timeline} />
                  <MetricPill icon="landmark" label="Estructura" value={project.structure} />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border border-white/15 bg-white/10 px-3 py-2 text-xs text-white/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="file" className="h-3.5 w-3.5" />
                    Brief {isLoaded(project.briefLink) ? "cargado" : "pendiente"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="presentation" className="h-3.5 w-3.5" />
                    Deck {isLoaded(project.deckLink) ? "cargado" : "pendiente"}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="border border-black bg-[#fbfaf7] px-6 py-10 text-center shadow-[6px_6px_0_rgba(0,0,0,0.08)]">
        <div className="mx-auto max-w-2xl space-y-3">
          <div className="text-sm font-bold uppercase tracking-[0.22em] text-[#8b3f3f]">Vista principal</div>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-black md:text-4xl">Selecciona un desarrollo para abrir su subpantalla</h2>
          <p className="text-sm font-medium leading-6 text-black/70 md:text-base">Cada tarjeta abre una vista independiente. Para revisar otro desarrollo, vuelve al dashboard principal.</p>
        </div>
      </div>

      {editMode && (
        <div className="border border-black bg-[#fbfaf7] p-6 shadow-[8px_8px_0_rgba(0,0,0,0.08)]">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b3f3f]">JSON de respaldo</div>
              <h3 className="font-serif text-2xl font-bold tracking-tight text-black">Exportar e ingresar datos del tablero</h3>
              <p className="mt-1 text-sm font-medium text-black/65">Copia, descarga o pega un JSON para reconstruir el tablero completo con títulos, textos, tipos, colores y links.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Btn
                variant="outline"
                onClick={() => {
                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                    navigator.clipboard.writeText(jsonEditor);
                    setJsonStatus("JSON copiado al portapapeles.");
                  } else {
                    setJsonStatus("No se pudo acceder al portapapeles.");
                  }
                }}
              >
                <Icon name="file" className="mr-2 h-4 w-4" />
                Copiar
              </Btn>
              <Btn
                variant="outline"
                onClick={async () => {
                  if (typeof navigator !== "undefined" && navigator.clipboard?.readText) {
                    const text = await navigator.clipboard.readText();
                    setJsonEditor(text);
                    setJsonDirty(true);
                    setJsonStatus("JSON pegado desde el portapapeles. Ahora da clic en Ingresar datos.");
                  } else {
                    setJsonStatus("No se pudo leer el portapapeles. Pégalo manualmente con Ctrl+V / Cmd+V.");
                  }
                }}
              >
                <Icon name="upload" className="mr-2 h-4 w-4" />
                Pegar
              </Btn>
              <Btn variant="outline" onClick={handleDownloadJson}>
                <Icon name="download" className="mr-2 h-4 w-4" />
                Descargar
              </Btn>
              <Btn variant="outline" onClick={handleResetBase}>
                <Icon name="refresh" className="mr-2 h-4 w-4" />
                Base
              </Btn>
              <Btn onClick={handleImportJson}>
                <Icon name="upload" className="mr-2 h-4 w-4" />
                Ingresar datos
              </Btn>
            </div>
          </div>
          <TextAreaInput
            value={jsonEditor}
            onChange={(e) => {
              setJsonEditor(e.target.value);
              setJsonDirty(true);
              setJsonStatus("");
            }}
            className="min-h-[340px] bg-black font-mono text-[12px] leading-6 text-[#f7f4ee]"
          />
          <div className="mt-3 flex items-center justify-between gap-3 text-sm">
            <div className="text-black/60">
              Formato esperado: <span className="font-medium">header</span>, <span className="font-medium">projects</span>, <span className="font-medium">schema</span> y fecha de exportación.
            </div>
            <div className={`font-medium ${jsonStatus.includes("inválido") ? "text-red-600" : "text-black"}`}>{jsonStatus || ""}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailView({ selectedProject, selectedColor, selectedIconName, editMode, updateProject, setView }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border border-black bg-[#fbfaf7] px-5 py-4 shadow-[6px_6px_0_rgba(0,0,0,0.08)]">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8b3f3f]">Subdashboard</div>
          <div className="font-serif text-xl font-bold tracking-tight text-black">{selectedProject.name}</div>
        </div>
        <Btn
          variant="outline"
          onClick={() => {
            setView("main");
            if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Icon name="arrowLeft" className="mr-2 h-4 w-4" />
          Volver al dashboard principal
        </Btn>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <CardBox className="overflow-hidden">
          <div className={`h-1.5 w-full ${selectedColor.accent}`} />
          <div className="border-b border-black p-6 pb-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className={`inline-flex items-center gap-3 px-4 py-2 text-sm font-bold ${selectedColor.pill}`}>
                    <div className="flex h-10 w-10 items-center justify-center bg-white/90 shadow-sm ring-1 ring-black/20">
                      <Icon name={selectedIconName} className="h-5 w-5" />
                    </div>
                    {TYPE_BY_VALUE[selectedProject.type]?.label || "Tipo"}
                  </div>
                  <div className={`border px-3 py-1.5 text-xs font-bold ${stageTone(selectedProject.stage)}`}>{selectedProject.stage || "Etapa"}</div>
                </div>
                {editMode ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    <TextInput value={selectedProject.name} onChange={(e) => updateProject(selectedProject.id, "name", e.target.value)} className="h-12 font-serif text-xl font-bold" />
                    <TextInput value={selectedProject.subtitle} onChange={(e) => updateProject(selectedProject.id, "subtitle", e.target.value)} className="h-12" />
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-4xl font-bold tracking-tight text-black">{selectedProject.name}</h2>
                    <div className="text-sm font-medium text-black/65">{selectedProject.subtitle}</div>
                  </>
                )}
              </div>

              {editMode && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <NativeSelect label="Tipo de inversión" value={selectedProject.type} options={TYPE_OPTIONS} onChange={(value) => updateProject(selectedProject.id, "type", value)} />
                  <NativeSelect label="Color de tarjeta" value={selectedProject.color} options={COLOR_OPTIONS} onChange={(value) => updateProject(selectedProject.id, "color", value)} />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6 p-6 md:p-8">
            <SectionBlock title="A. Snapshot financiero">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <ProjectFields project={selectedProject} editMode={editMode} updateProject={updateProject} fields={["location", "stage", "askAmount", "targetIRR", "timeline", "ticket", "structure", "returnModel"]} />
              </div>
            </SectionBlock>
            <SectionBlock title="B. Tesis del proyecto">
              <div className="grid gap-4 md:grid-cols-2">
                <ProjectFields project={selectedProject} editMode={editMode} updateProject={updateProject} fields={["summary", "investmentThesis", "useOfFunds", "marketNotes"]} multiline />
              </div>
            </SectionBlock>
            <SectionBlock title="C. Riesgos, salida y sponsor">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <ProjectFields project={selectedProject} editMode={editMode} updateProject={updateProject} fields={["entryStage", "exitStrategy", "sponsor", "sponsorRole"]} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <ProjectFields project={selectedProject} editMode={editMode} updateProject={updateProject} fields={["keyRisks", "mitigants"]} multiline />
              </div>
            </SectionBlock>
          </div>
        </CardBox>

        <div className="space-y-6">
          <CardBox>
            <div className="p-6">
              <h3 className="font-serif text-xl font-bold tracking-tight text-black">D. Documentos</h3>
            </div>
            <div className="space-y-4 p-6 pt-0">
              <DocumentCard editMode={editMode} color={selectedColor} icon="file" label={selectedProject.briefLabel || "Brief"} sublabel="Documento de referencia" link={selectedProject.briefLink} openText="Abrir brief" labelField="briefLabel" linkField="briefLink" selectedProject={selectedProject} updateProject={updateProject} />
              <DocumentCard editMode={editMode} color={selectedColor} icon="presentation" label={selectedProject.deckLabel || "Presentación"} sublabel="Deck del proyecto" link={selectedProject.deckLink} openText="Abrir presentación" labelField="deckLabel" linkField="deckLink" selectedProject={selectedProject} updateProject={updateProject} />
            </div>
          </CardBox>
          <CardBox>
            <div className="p-6">
              <h3 className="font-serif text-xl font-bold tracking-tight text-black">Lectura rápida del proyecto</h3>
            </div>
            <div className="p-6 pt-0">
              <QuickRead project={selectedProject} />
            </div>
          </CardBox>
        </div>
      </div>
    </div>
  );
}
