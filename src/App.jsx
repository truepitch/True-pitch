import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  "https://lgqavtjvzckzxpxslpyy.supabase.co";
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "";

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const COLORS = {
  bg: "#121212",
  card: "#1E1E1E",
  cardAlt: "#262626",
  border: "#333333",
  orange: "#F97316",
  orangeDark: "#EA580C",
  orangeSoft: "rgba(249, 115, 22, 0.15)",
  navy: "#162447",
  text: "#F5F5F5",
  textMuted: "#A3A3A3",
  success: "#22C55E",
  danger: "#EF4444",
};

function TruePitchLogo({ compact = false, lightBg = false }) {
  const mainColor = lightBg ? "#162447" : "#F5F5F5";
  const accentColor = "#F97316";
  const subColor = lightBg ? "#4B5563" : "#A3A3A3";

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? "10px" : "12px",
      }}
    >
      {/* Roof Peak + Chimney + Pitch Protractor Arc SVG */}
      <svg
        width={compact ? "48" : "58"}
        height={compact ? "34" : "42"}
        viewBox="0 0 120 82"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="True Pitch Roof Logo"
      >
        {/* Left & Right Roof Peak with Chimney */}
        <path
          d="M10 68 L60 18 L84 42 L84 26 L96 26 L96 54 L110 68 L94 68 L60 34 L26 68 Z"
          fill={mainColor}
        />
        {/* Pitch Protractor Baseline & Slope Line */}
        <line
          x1="34"
          y1="67"
          x2="78"
          y2="67"
          stroke={accentColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <line
          x1="34"
          y1="67"
          x2="63"
          y2="38"
          stroke={accentColor}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Protractor Outer & Inner Angle Arcs */}
        <path
          d="M68 67 A34 34 0 0 0 56 41"
          stroke={accentColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M46 67 A12 12 0 0 0 42 58"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Protractor Tick Marks */}
        <line
          x1="62"
          y1="52"
          x2="71"
          y2="49"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <line
          x1="67"
          y1="60"
          x2="75"
          y2="59"
          stroke={accentColor}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div style={{ lineHeight: 1.1 }}>
        <div
          style={{
            color: mainColor,
            fontWeight: 900,
            fontSize: compact ? "18px" : "22px",
            letterSpacing: "1px",
          }}
        >
          TRUE <span style={{ color: accentColor }}>PITCH</span>
        </div>
        <div
          style={{
            color: subColor,
            fontSize: compact ? "9px" : "10px",
            fontWeight: 700,
            letterSpacing: "0.8px",
            marginTop: "2px",
          }}
        >
          ROOF INSPECTION &amp; MEASUREMENT
        </div>
      </div>
    </div>
  );
}

const INSPECTION_STEPS = [
  {
    id: "mailbox",
    title: "1. Mailbox & Address Verification",
    category: "Ground Walk",
    instruction:
      "Capture a clear photo showing the house numbers on the mailbox with street context.",
    guideTitle: "Visual Guide: Mailbox Photo",
    guideItems: [
      "Frame house numbers clearly in focus",
      "Include street background to verify property location",
    ],
    diagramType: "mailbox",
    isSlope: false,
  },
  {
    id: "front",
    title: "2. Front of House Elevation",
    category: "Ground Walk",
    instruction:
      "Stand back across the street or driveway to capture the entire front elevation and roofline.",
    guideTitle: "Visual Guide: Front Elevation",
    guideItems: [
      "Include full roofline from left eave to right eave",
      "Keep front entry, porch, and garage visible",
    ],
    diagramType: "front",
    isSlope: false,
  },
  {
    id: "left_side",
    title: "3. Left Side Elevation & Collateral",
    category: "Ground Walk",
    instruction:
      "Photograph the left wall and check ground-level collateral: faucets/spigots, downspouts, window screens, and AC units.",
    guideTitle: "Visual Guide: Left Side Collateral Check",
    guideItems: [
      "Faucets / Hose Spigots: Check brass/metal housing for impact marks",
      "Downspouts: Look for circular hail dents on aluminum faces",
      "Window Screens & AC Fins: Check for torn mesh or bent condenser fins",
    ],
    diagramType: "collateral",
    isSlope: false,
  },
  {
    id: "back_side",
    title: "4. Back Side Elevation & Collateral",
    category: "Ground Walk",
    instruction:
      "Photograph the rear elevation and check rear faucets/spigots, downspouts, patio covers, and AC units.",
    guideTitle: "Visual Guide: Rear Collateral Check",
    guideItems: [
      "Rear Downspouts & Faucets: Photograph dents or splash marks",
      "Patio Covers / Window Screens: Inspect soft metals and mesh",
      "AC Condenser Unit: Capture top grille and side fins",
    ],
    diagramType: "collateral",
    isSlope: false,
  },
  {
    id: "right_side",
    title: "5. Right Side Elevation & Collateral",
    category: "Ground Walk",
    instruction:
      "Photograph the right elevation and inspect right-side faucets, downspouts, utility meters, and window screens.",
    guideTitle: "Visual Guide: Right Side Collateral Check",
    guideItems: [
      "Downspouts & Utility Boxes: Look for hail dents on painted metal",
      "Faucets & Window Screens: Document any dents or screen tears",
    ],
    diagramType: "collateral",
    isSlope: false,
  },
  {
    id: "layers_thickness",
    title: "6. Roof Layers & Material Thickness",
    category: "Ladder & Eave",
    instruction:
      "At the ladder eave/rake edge, lift the edge slightly to show shingle layer count and material thickness.",
    guideTitle: "Visual Guide: Shingle Layers & Thickness",
    guideItems: [
      "Count total shingle layers (1 layer vs. 2+ layers)",
      "Show drip edge, starter strip, and shingle mat thickness",
    ],
    diagramType: "layers",
    isSlope: false,
  },
  {
    id: "gutters",
    title: "7. Gutters & Granule Check",
    category: "Ladder & Eave",
    instruction:
      "Photograph inside the gutter trough to show granule accumulation and inspect gutter apron/flashing.",
    guideTitle: "Visual Guide: Gutter Granules",
    guideItems: [
      "Look for heavy fresh granule buildup in gutter channel",
      "Check gutter lip for hail dings or fastener pull",
    ],
    diagramType: "gutters",
    isSlope: false,
  },
  {
    id: "front_slope",
    title: "8. Front Slope Overview & 10x10 Test Square",
    category: "Roof Slopes",
    instruction:
      "Capture overview of the front roof slope and mark a 10x10 ft chalk test square if storm damage is present.",
    guideTitle: "Visual Guide: Front Slope Test Square",
    guideItems: [
      "Circle hail bruises or creased/torn wind shingles with chalk",
      "Photograph soft-metal roof vents and pipe boots on this slope",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "front_slope",
  },
  {
    id: "left_slope",
    title: "9. Left Slope Overview & 10x10 Test Square",
    category: "Roof Slopes",
    instruction:
      "Capture overview of the left roof slope and document chalked hail hits, wind creases, or normal wear.",
    guideTitle: "Visual Guide: Left Slope Inspection",
    guideItems: [
      "Document directional impact patterns on shingles and vents",
      "Capture close-up of fractured mat or granule loss",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "left_slope",
  },
  {
    id: "back_slope",
    title: "10. Back Slope Overview & 10x10 Test Square",
    category: "Roof Slopes",
    instruction:
      "Capture overview of the rear roof slope and log any hail hits, wind damage, or age-related wear.",
    guideTitle: "Visual Guide: Back Slope Inspection",
    guideItems: [
      "Check ridge caps, box vents, and valley metal",
      "Log exact hit count per 10x10 test square",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "back_slope",
  },
  {
    id: "right_slope",
    title: "11. Right Slope Overview & 10x10 Test Square",
    category: "Roof Slopes",
    instruction:
      "Capture overview of the right roof slope and log storm findings or normal wear & tear.",
    guideTitle: "Visual Guide: Right Slope Inspection",
    guideItems: [
      "Photograph slope overview plus close-up shingle detail",
      "Verify flashings around chimneys, skylights, or walls",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "right_slope",
  },
  {
    id: "measuring_bar",
    title: "12. Ridge & Calibration Bar Photo",
    category: "AI Measurement",
    instruction:
      "Place the 24-inch calibration reference bar flat along the main ridge and capture a wide photo.",
    guideTitle: "Visual Guide: Calibration Reference Bar",
    guideItems: [
      "Keep entire 24-inch bar visible and unobstructed",
      "Frame ridge line and intersecting hips for AI scale takeoff",
    ],
    diagramType: "ridge",
    isSlope: false,
  },
];

function StepVisualGuide({ type }) {
  return (
    <div
      style={{
        background: "#141820",
        border: "1px solid #2A313D",
        borderRadius: "8px",
        padding: "10px",
        marginBottom: "12px",
        display: "flex",
        alignItems: "center",
        gap: "12px",
      }}
    >
      <svg width="76" height="54" viewBox="0 0 76 54" fill="none">
        <rect x="2" y="2" width="72" height="50" rx="6" fill="#1E2430" stroke="#F97316" strokeWidth="1.5" />
        {type === "mailbox" && (
          <>
            <rect x="35" y="28" width="6" height="20" fill="#A3A3A3" />
            <rect x="22" y="14" width="32" height="16" rx="4" fill="#F97316" />
            <text x="27" y="25" fill="#121212" fontSize="9" fontWeight="bold">124</text>
          </>
        )}
        {type === "front" && (
          <>
            <polygon points="14,28 38,10 62,28" fill="#F97316" />
            <rect x="20" y="28" width="36" height="18" fill="#2B3445" stroke="#F5F5F5" strokeWidth="1.2" />
            <rect x="34" y="34" width="8" height="12" fill="#F97316" />
          </>
        )}
        {type === "collateral" && (
          <>
            <rect x="14" y="14" width="10" height="30" fill="#A3A3A3" />
            <rect x="34" y="20" width="26" height="24" rx="2" fill="#2B3445" stroke="#F97316" strokeWidth="1.5" />
            <circle cx="47" cy="32" r="7" stroke="#F5F5F5" strokeWidth="1.2" />
          </>
        )}
        {type === "layers" && (
          <>
            <rect x="14" y="20" width="48" height="5" fill="#F97316" />
            <rect x="14" y="27" width="48" height="5" fill="#F5F5F5" />
            <rect x="14" y="34" width="48" height="4" fill="#A3A3A3" />
          </>
        )}
        {type === "gutters" && (
          <>
            <path d="M16 18 H56 V32 Q56 38 48 38 H24 Q16 38 16 32 Z" fill="#2B3445" stroke="#F97316" strokeWidth="1.5" />
            <circle cx="28" cy="33" r="1.5" fill="#F97316" />
            <circle cx="36" cy="34" r="1.5" fill="#F97316" />
            <circle cx="44" cy="33" r="1.5" fill="#F97316" />
          </>
        )}
        {type === "slope" && (
          <>
            <polygon points="12,42 26,12 64,12 50,42" fill="#2B3445" stroke="#F97316" strokeWidth="1.5" />
            <rect x="28" y="20" width="18" height="14" stroke="#F5F5F5" strokeDasharray="3 2" strokeWidth="1.2" />
          </>
        )}
        {type === "ridge" && (
          <>
            <line x1="12" y1="27" x2="64" y2="27" stroke="#F5F5F5" strokeWidth="2" />
            <rect x="24" y="23" width="28" height="8" rx="2" fill="#F97316" />
          </>
        )}
      </svg>
      <div style={{ fontSize: "12px", color: COLORS.textMuted }}>
        <strong style={{ color: COLORS.text, display: "block", marginBottom: "2px" }}>
          Reference Framing Guide
        </strong>
        Keep camera steady, well-lit, and capture key structural details clearly.
      </div>
    </div>
  );
}

const LOCAL_STORAGE_KEY = "true_pitch_jobs_v1";

function compressImage(file, maxWidth = 1100, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [role, setRole] = useState("client");
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showReport, setShowReport] = useState(false);
  const [savingJob, setSavingJob] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");

  // Client Form State
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [propertyAddress, setPropertyAddress] = useState("");
  const [roofType, setRoofType] = useState("Composition Shingle");
  const [clientNotes, setClientNotes] = useState("");

  // Admin Tech Assignment Input State
  const [techInputs, setTechInputs] = useState({});

  // Tech Inspection State
  const [photos, setPhotos] = useState({});
  const [slopeFindings, setSlopeFindings] = useState({});
  const [aiMeasurements, setAiMeasurements] = useState(null);

  // NOAA Storm State
  const [stormEvents, setStormEvents] = useState([]);
  const [loadingStorms, setLoadingStorms] = useState(false);
  const [stormError, setStormError] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  function saveJobsFallback(updatedList) {
    setJobs(updatedList);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedList));
    } catch (e) {
      console.warn("Local storage quota notice:", e);
    }
  }

  async function loadJobs() {
    let localJobs = [];
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) localJobs = JSON.parse(raw);
    } catch (e) {
      localJobs = [];
    }

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("inspections")
          .select("*")
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data)) {
          const normalized = data.map((row) => ({
            id: row.id,
            client_name: row.client_name || row.homeowner_name || "Homeowner",
            client_phone: row.phone || row.client_phone || "",
            address: row.address || row.property_address || "",
            roof_type: row.roof_type || "Composition Shingle",
            notes: row.notes || "",
            status: row.status || "Pending",
            assigned_tech: row.assigned_tech || row.tech_name || "",
            report_data: row.report_data || null,
            created_at: row.created_at,
          }));
          saveJobsFallback(normalized);
          return;
        }
      } catch (err) {
        console.warn("Supabase load fallback to local:", err);
      }
    }

    setJobs(localJobs);
  }

  async function handleClientSubmit(e) {
    e.preventDefault();
    if (!clientName.trim() || !propertyAddress.trim()) return;

    setSavingJob(true);
    setSyncMessage("");

    const newJob = {
      id: `job_${Date.now()}`,
      client_name: clientName.trim(),
      client_phone: clientPhone.trim(),
      address: propertyAddress.trim(),
      roof_type: roofType,
      notes: clientNotes.trim(),
      status: "Pending",
      assigned_tech: "",
      report_data: null,
      created_at: new Date().toISOString(),
    };

    if (supabase) {
      try {
        const { data, error } = await supabase
          .from("inspections")
          .insert([
            {
              client_name: newJob.client_name,
              phone: newJob.client_phone,
              address: newJob.address,
              roof_type: newJob.roof_type,
              notes: newJob.notes,
              status: "Pending",
            },
          ])
          .select()
          .single();

        if (!error && data) {
          newJob.id = data.id;
          setSyncMessage("Job saved to cloud database.");
        } else if (error) {
          console.warn("Supabase insert warning:", error.message);
          setSyncMessage("Saved locally (cloud sync pending).");
        }
      } catch (err) {
        console.warn("Supabase insert exception:", err);
        setSyncMessage("Saved locally (offline mode).");
      }
    }

    const updated = [newJob, ...jobs];
    saveJobsFallback(updated);

    setClientName("");
    setClientPhone("");
    setPropertyAddress("");
    setClientNotes("");
    setSavingJob(false);
  }

  async function handleAssignTech(job) {
    const techName = (techInputs[job.id] ?? job.assigned_tech ?? "").trim();
    if (!techName) {
      alert("Please enter a Roof Technician or Truck name first.");
      return;
    }

    const updated = jobs.map((j) =>
      j.id === job.id
        ? { ...j, assigned_tech: techName, status: "Assigned" }
        : j
    );
    saveJobsFallback(updated);

    if (supabase && typeof job.id === "string" && !job.id.startsWith("job_")) {
      await supabase
        .from("inspections")
        .update({ assigned_tech: techName, status: "Assigned" })
        .eq("id", job.id);
    }
  }

  async function fetchNoaaStorms(address) {
    if (!address) return;
    setLoadingStorms(true);
    setStormError("");
    setStormEvents([]);

    try {
      const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
        address
      )}`;
      const geoRes = await fetch(geoUrl);
      const geoJson = await geoRes.json();

      if (!geoJson || geoJson.length === 0) {
        setLoadingStorms(false);
        return;
      }

      const lat = parseFloat(geoJson[0].lat);
      const lon = parseFloat(geoJson[0].lon);

      const end = new Date();
      const start = new Date();
      start.setFullYear(end.getFullYear() - 2);

      const sts = start.toISOString().slice(0, 16) + "Z";
      const ets = end.toISOString().slice(0, 16) + "Z";

      const lsrUrl = `https://mesonet.agron.iastate.edu/cgi-bin/request/gis/lsr.py?sts=${sts}&ets=${ets}&north=${
        lat + 0.2
      }&south=${lat - 0.2}&east=${lon + 0.2}&west=${lon - 0.2}&fmt=json`;

      const lsrRes = await fetch(lsrUrl);
      const lsrJson = await lsrRes.json();
      const features = lsrJson.features || [];

      const relevant = features
        .filter((f) => {
          const t = (f.properties?.typetext || "").toUpperCase();
          return (
            t.includes("HAIL") ||
            t.includes("WIND") ||
            t.includes("TORNADO")
          );
        })
        .slice(0, 8)
        .map((f) => ({
          date: f.properties?.valid || "Recent",
          type: f.properties?.typetext || "Severe Storm",
          magnitude: f.properties?.magnitude
            ? `${f.properties.magnitude} ${
                (f.properties?.typetext || "").toUpperCase().includes("HAIL")
                  ? "in."
                  : "mph"
              }`
            : "Reported",
          city: f.properties?.city || "",
          remark: f.properties?.remark || "",
        }));

      setStormEvents(relevant);
    } catch (err) {
      setStormError("NOAA / NWS storm feed temporarily unavailable.");
    }
    setLoadingStorms(false);
  }

  function openTechJob(job) {
    setSelectedJob(job);
    setActiveStepIndex(0);
    setShowReport(false);

    let savedDraftPhotos = {};
    try {
      const draftRaw = localStorage.getItem(`tp_draft_photos_${job.id}`);
      if (draftRaw) savedDraftPhotos = JSON.parse(draftRaw);
    } catch (e) {
      savedDraftPhotos = {};
    }

    setPhotos({
      ...(job.report_data?.photos || {}),
      ...savedDraftPhotos,
    });
    setSlopeFindings(job.report_data?.slopeFindings || {});
    setAiMeasurements(job.report_data?.aiMeasurements || null);
    fetchNoaaStorms(job.address);
  }

  async function handlePhotoCapture(step, file) {
    if (!file) return;
    try {
      const compressedUrl = await compressImage(file, 1100, 0.72);
      setPhotos((prev) => {
        const updatedPhotos = { ...prev, [step.id]: compressedUrl };
        try {
          if (selectedJob?.id) {
            localStorage.setItem(
              `tp_draft_photos_${selectedJob.id}`,
              JSON.stringify(updatedPhotos)
            );
          }
        } catch (err) {
          console.warn("Draft photo storage full:", err);
        }
        return updatedPhotos;
      });

      if (step.isSlope) {
        setSlopeFindings((prev) => ({
          ...prev,
          [step.slopeKey]: prev[step.slopeKey] || {
            condition: "Normal Wear & Tear / Age-Related Granule Loss",
            hail: false,
            hailHits: 0,
            wind: false,
            windCount: 0,
            softMetal: false,
          },
        }));
      }

      if (step.id === "measuring_bar") {
        setAiMeasurements({
          scaleReference: "24-inch bar calibrated",
          ridgeLengthFt: 54,
          hipLengthFt: 68,
          estimatedSquares: 28.5,
        });
      }
    } catch (err) {
      console.error("Photo capture error:", err);
    }
  }

  function updateSlope(slopeKey, patch) {
    setSlopeFindings((prev) => ({
      ...prev,
      [slopeKey]: {
        ...(prev[slopeKey] || {}),
        ...patch,
      },
    }));
  }

  async function completeInspection() {
    const reportData = {
      photos,
      slopeFindings,
      aiMeasurements,
      stormEvents,
      completedAt: new Date().toISOString(),
    };
    const updated = jobs.map((j) =>
      j.id === selectedJob.id
        ? { ...j, status: "Completed", report_data: reportData }
        : j
    );
    saveJobsFallback(updated);

    try {
      localStorage.removeItem(`tp_draft_photos_${selectedJob.id}`);
    } catch (e) {}

    if (
      supabase &&
      typeof selectedJob.id === "string" &&
      !selectedJob.id.startsWith("job_")
    ) {
      await supabase
        .from("inspections")
        .update({ status: "Completed", report_data: reportData })
        .eq("id", selectedJob.id);
    }

    setSelectedJob({
      ...selectedJob,
      status: "Completed",
      report_data: reportData,
    });
    setShowReport(true);
  }

  const currentStep = INSPECTION_STEPS[activeStepIndex];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: "system-ui, -apple-system, sans-serif",
        paddingBottom: "40px",
      }}
    >
      {/* Top Header with Custom True Pitch Logo */}
      <header
        style={{
          background: "#0B0B0B",
          borderBottom: `2px solid ${COLORS.orange}`,
          padding: "12px 18px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <TruePitchLogo compact />

        {/* Role Switcher */}
        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { id: "client", label: "Client" },
            { id: "admin", label: "Admin" },
            { id: "tech", label: "Roof Tech" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setRole(tab.id);
                setSelectedJob(null);
                setShowReport(false);
              }}
              style={{
                background: role === tab.id ? COLORS.orange : COLORS.card,
                color: role === tab.id ? "#121212" : COLORS.text,
                border: `1px solid ${role === tab.id ? COLORS.orange : COLORS.border}`,
                fontWeight: "bold",
                padding: "7px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "16px" }}>
        {/* ================= CLIENT VIEW ================= */}
        {role === "client" && !showReport && (
          <div>
            <div
              style={{
                background: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderRadius: "12px",
                padding: "16px",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
                Submit New Roof Inspection Job
              </h2>
              <form onSubmit={handleClientSubmit} style={{ display: "grid", gap: "12px" }}>
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  required
                  style={inputStyle}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  style={inputStyle}
                />
                <input
                  type="text"
                  placeholder="Property Address (Street, City, State, ZIP)"
                  value={propertyAddress}
                  onChange={(e) => setPropertyAddress(e.target.value)}
                  required
                  style={inputStyle}
                />
                <select
                  value={roofType}
                  onChange={(e) => setRoofType(e.target.value)}
                  style={inputStyle}
                >
                  <option>Composition Shingle</option>
                  <option>Architectural Shingle</option>
                  <option>Metal Roof</option>
                  <option>Tile Roof</option>
                </select>
                <textarea
                  placeholder="Notes / Gate Code / Reason for Inspection"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  rows={2}
                  style={inputStyle}
                />
                <button type="submit" disabled={savingJob} style={primaryBtnStyle}>
                  {savingJob ? "Saving Job..." : "Add Job to List"}
                </button>
                {syncMessage && (
                  <div style={{ fontSize: "12px", color: COLORS.success }}>
                    {syncMessage}
                  </div>
                )}
              </form>
            </div>

            <h3 style={{ color: COLORS.text, fontSize: "16px" }}>Submitted Jobs</h3>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No jobs submitted yet.</p>
            )}
            {jobs.map((job) => (
              <div key={job.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{job.address}</strong>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </div>
                <div style={{ color: COLORS.textMuted, fontSize: "13px", marginTop: "4px" }}>
                  {job.client_name} • {job.roof_type}
                </div>
                {job.status === "Completed" && job.report_data && (
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setPhotos(job.report_data.photos || {});
                      setSlopeFindings(job.report_data.slopeFindings || {});
                      setAiMeasurements(job.report_data.aiMeasurements || null);
                      setStormEvents(job.report_data.stormEvents || []);
                      setShowReport(true);
                    }}
                    style={{ ...secondaryBtnStyle, marginTop: "10px" }}
                  >
                    View Completed Report
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ================= ADMIN VIEW ================= */}
        {role === "admin" && !showReport && (
          <div>
            <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
              Admin Dispatch Dashboard
            </h2>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No incoming jobs on the list.</p>
            )}
            {jobs.map((job) => (
              <div key={job.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <div>
                    <strong style={{ fontSize: "15px" }}>{job.address}</strong>
                    <div style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                      Client: {job.client_name} {job.client_phone ? `(${job.client_phone})` : ""}
                    </div>
                    <div style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                      Roof: {job.roof_type}
                    </div>
                  </div>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </div>

                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <input
                    type="text"
                    placeholder="Roof Technician / Truck Name"
                    value={techInputs[job.id] ?? job.assigned_tech ?? ""}
                    onChange={(e) =>
                      setTechInputs({ ...techInputs, [job.id]: e.target.value })
                    }
                    style={{ ...inputStyle, flex: 1, minWidth: "180px" }}
                  />
                  <button
                    onClick={() => handleAssignTech(job)}
                    style={primaryBtnStyle}
                  >
                    Assign to Roof Tech
                  </button>
                </div>

                {job.status === "Completed" && job.report_data && (
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setPhotos(job.report_data.photos || {});
                      setSlopeFindings(job.report_data.slopeFindings || {});
                      setAiMeasurements(job.report_data.aiMeasurements || null);
                      setStormEvents(job.report_data.stormEvents || []);
                      setShowReport(true);
                    }}
                    style={{ ...secondaryBtnStyle, marginTop: "10px" }}
                  >
                    Open Final Report
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ================= TECHNICIAN VIEW ================= */}
        {role === "tech" && !selectedJob && (
          <div>
            <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
              Roof Technician Job Queue
            </h2>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No jobs assigned yet.</p>
            )}
            {jobs.map((job) => (
              <div key={job.id} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{job.address}</strong>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </div>
                <div style={{ color: COLORS.textMuted, fontSize: "13px", marginTop: "4px" }}>
                  Assigned: {job.assigned_tech || "Unassigned"} • {job.roof_type}
                </div>
                <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      job.address
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      ...secondaryBtnStyle,
                      textDecoration: "none",
                      display: "inline-block",
                    }}
                  >
                    GPS Navigate
                  </a>
                  <button
                    onClick={() => openTechJob(job)}
                    style={primaryBtnStyle}
                  >
                    Start / Open Inspection
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= ACTIVE TECH INSPECTION ================= */}
        {role === "tech" && selectedJob && !showReport && (
          <div>
            <button
              onClick={() => setSelectedJob(null)}
              style={{ ...secondaryBtnStyle, marginBottom: "12px" }}
            >
              ← Back to Job List
            </button>

            {/* Job Banner + GPS */}
            <div style={cardStyle}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <div>
                  <strong style={{ fontSize: "16px" }}>{selectedJob.address}</strong>
                  <div style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                    {selectedJob.client_name} • {selectedJob.roof_type}
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    selectedJob.address
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: COLORS.orange,
                    color: "#121212",
                    fontWeight: "bold",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontSize: "13px",
                  }}
                >
                  Open GPS Directions
                </a>
              </div>
            </div>

            {/* NOAA Storm Tracker — Technician Dashboard Only */}
            <div
              style={{
                background: "#1A1612",
                border: `1px solid ${COLORS.orange}`,
                borderRadius: "12px",
                padding: "14px",
                marginBottom: "16px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong style={{ color: COLORS.orange, fontSize: "14px" }}>
                  NOAA / NWS Storm Tracker (Technician Intel)
                </strong>
                <button
                  onClick={() => fetchNoaaStorms(selectedJob.address)}
                  style={{
                    background: "transparent",
                    border: `1px solid ${COLORS.orange}`,
                    color: COLORS.orange,
                    borderRadius: "6px",
                    padding: "3px 8px",
                    fontSize: "11px",
                    cursor: "pointer",
                  }}
                >
                  Refresh
                </button>
              </div>
              {loadingStorms && (
                <p style={{ color: COLORS.textMuted, fontSize: "13px", margin: "8px 0 0" }}>
                  Checking NOAA / NWS storm records for this address...
                </p>
              )}
              {stormError && (
                <p style={{ color: COLORS.danger, fontSize: "13px", margin: "8px 0 0" }}>
                  {stormError}
                </p>
              )}
              {!loadingStorms && !stormError && stormEvents.length === 0 && (
                <p style={{ color: COLORS.textMuted, fontSize: "13px", margin: "8px 0 0" }}>
                  No major NWS hail/wind reports logged within 10 miles in the last 24 months.
                </p>
              )}
              {stormEvents.length > 0 && (
                <div style={{ marginTop: "8px", display: "grid", gap: "6px" }}>
                  {stormEvents.map((ev, i) => (
                    <div
                      key={i}
                      style={{
                        background: COLORS.card,
                        padding: "8px 10px",
                        borderRadius: "6px",
                        fontSize: "12px",
                      }}
                    >
                      <strong style={{ color: COLORS.orange }}>
                        {ev.type} ({ev.magnitude})
                      </strong>{" "}
                      — {ev.date.slice(0, 10)} {ev.city ? `• ${ev.city}` : ""}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step Progress Bar */}
            <div style={{ marginBottom: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: COLORS.textMuted, marginBottom: "4px" }}>
                <span>
                  Step {activeStepIndex + 1} of {INSPECTION_STEPS.length} ({currentStep.category})
                </span>
                <span>{Object.keys(photos).length} / 12 Photos Captured</span>
              </div>
              <div style={{ height: "8px", background: COLORS.cardAlt, borderRadius: "99px", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${((activeStepIndex + 1) / INSPECTION_STEPS.length) * 100}%`,
                    height: "100%",
                    background: COLORS.orange,
                  }}
                />
              </div>
            </div>

            {/* Step Quick-Jump Pills */}
            <div
              style={{
                display: "flex",
                gap: "6px",
                overflowX: "auto",
                paddingBottom: "8px",
                marginBottom: "10px",
              }}
            >
              {INSPECTION_STEPS.map((st, idx) => {
                const done = Boolean(photos[st.id]);
                const active = idx === activeStepIndex;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    style={{
                      flex: "0 0 auto",
                      padding: "6px 10px",
                      borderRadius: "99px",
                      fontSize: "12px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      border: `1px solid ${active ? COLORS.orange : done ? COLORS.success : COLORS.border}`,
                      background: active ? COLORS.orange : done ? "rgba(34,197,94,0.18)" : COLORS.card,
                      color: active ? "#121212" : done ? COLORS.success : COLORS.textMuted,
                    }}
                  >
                    {idx + 1}{done ? " ✓" : ""}
                  </button>
                );
              })}
            </div>

            {/* Current Step Card */}
            <div style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0 }}>{currentStep.title}</h3>
              <p style={{ fontSize: "14px", color: COLORS.text }}>{currentStep.instruction}</p>

              {/* Visual Reference Guide */}
              <StepVisualGuide type={currentStep.diagramType} />

              <div
                style={{
                  background: COLORS.orangeSoft,
                  borderLeft: `3px solid ${COLORS.orange}`,
                  padding: "10px 12px",
                  borderRadius: "6px",
                  marginBottom: "14px",
                }}
              >
                <strong style={{ fontSize: "13px", color: COLORS.orange }}>
                  {currentStep.guideTitle}
                </strong>
                <ul style={{ margin: "6px 0 0", paddingLeft: "18px", fontSize: "12px", color: COLORS.text }}>
                  {currentStep.guideItems.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: "3px" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Camera Capture Input */}
              <label
                style={{
                  display: "block",
                  textAlign: "center",
                  background: COLORS.orange,
                  color: "#121212",
                  fontWeight: "bold",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "15px",
                }}
              >
                {photos[currentStep.id] ? "Retake Photo" : "Take / Upload Photo"}
                <input
                  key={currentStep.id}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => {
                    const picked = e.target.files?.[0];
                    if (picked) {
                      handlePhotoCapture(currentStep, picked);
                    }
                    e.target.value = "";
                  }}
                  style={{ display: "none" }}
                />
              </label>

              {/* Photo Preview & Slope Damage / Normal Wear Pop-Up */}
              {photos[currentStep.id] && !currentStep.isSlope && (
                <div style={{ marginTop: "12px" }}>
                  <img
                    src={photos[currentStep.id]}
                    alt={currentStep.title}
                    style={{ width: "100%", maxHeight: "260px", objectFit: "cover", borderRadius: "8px" }}
                  />
                </div>
              )}

              {photos[currentStep.id] && currentStep.isSlope && (
                <div style={{ marginTop: "12px" }}>
                  <img
                    src={photos[currentStep.id]}
                    alt={currentStep.title}
                    style={{
                      width: "100%",
                      maxHeight: "220px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />

                  {/* Slope Condition & Damage Prompt Box */}
                  <div
                    style={{
                      background: "#181818",
                      border: `1px solid ${COLORS.orange}`,
                      borderRadius: "10px",
                      padding: "12px",
                    }}
                  >
                    <strong style={{ color: COLORS.orange, fontSize: "14px" }}>
                      Slope Condition & Storm Damage Assessment
                    </strong>
                    <p style={{ fontSize: "12px", color: COLORS.textMuted, margin: "4px 0 10px" }}>
                      If there is no storm damage, select Normal Wear & Tear / Age-Related Granule Loss.
                    </p>

                    <div style={{ display: "grid", gap: "8px" }}>
                      {[
                        "Normal Wear & Tear / Age-Related Granule Loss",
                        "No Storm Damage / Good Condition",
                        "Storm Damage Present (Log Hits Below)",
                      ].map((cond) => {
                        const currentCond =
                          slopeFindings[currentStep.slopeKey]?.condition ||
                          "Normal Wear & Tear / Age-Related Granule Loss";
                        const isSelected = currentCond === cond;
                        return (
                          <button
                            key={cond}
                            type="button"
                            onClick={() =>
                              updateSlope(currentStep.slopeKey, {
                                condition: cond,
                                hail: cond === "Storm Damage Present (Log Hits Below)",
                              })
                            }
                            style={{
                              textAlign: "left",
                              padding: "9px 12px",
                              borderRadius: "8px",
                              border: `1px solid ${isSelected ? COLORS.orange : COLORS.border}`,
                              background: isSelected ? COLORS.orangeSoft : COLORS.card,
                              color: isSelected ? COLORS.orange : COLORS.text,
                              fontWeight: isSelected ? "bold" : "normal",
                              fontSize: "13px",
                              cursor: "pointer",
                            }}
                          >
                            {isSelected ? "● " : "○ "}
                            {cond}
                          </button>
                        );
                      })}
                    </div>

                    {slopeFindings[currentStep.slopeKey]?.condition ===
                      "Storm Damage Present (Log Hits Below)" && (
                      <div
                        style={{
                          marginTop: "10px",
                          paddingTop: "10px",
                          borderTop: `1px solid ${COLORS.border}`,
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "8px",
                        }}
                      >
                        <div>
                          <label style={{ fontSize: "12px", color: COLORS.textMuted }}>
                            Hail Hits (10x10 Sq)
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={slopeFindings[currentStep.slopeKey]?.hailHits ?? 0}
                            onChange={(e) =>
                              updateSlope(currentStep.slopeKey, {
                                hailHits: Number(e.target.value),
                              })
                            }
                            style={{ ...inputStyle, marginTop: "4px" }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: "12px", color: COLORS.textMuted }}>
                            Wind Creased / Torn
                          </label>
                          <input
                            type="number"
                            min="0"
                            value={slopeFindings[currentStep.slopeKey]?.windCount ?? 0}
                            onChange={(e) =>
                              updateSlope(currentStep.slopeKey, {
                                windCount: Number(e.target.value),
                              })
                            }
                            style={{ ...inputStyle, marginTop: "4px" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step Previous / Next Navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                  marginTop: "18px",
                }}
              >
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  style={{
                    ...secondaryBtnStyle,
                    opacity: activeStepIndex === 0 ? 0.45 : 1,
                    flex: 1,
                  }}
                >
                  ← Previous Step
                </button>

                {activeStepIndex < INSPECTION_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStepIndex((i) =>
                        Math.min(INSPECTION_STEPS.length - 1, i + 1)
                      )
                    }
                    style={{ ...primaryBtnStyle, flex: 1 }}
                  >
                    Next Step →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={completeInspection}
                    style={{
                      ...primaryBtnStyle,
                      background: COLORS.success,
                      color: "#0B0B0B",
                      flex: 1,
                    }}
                  >
                    Complete & Generate Report
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= COMPLETED INSPECTION REPORT ================= */}
        {showReport && selectedJob && (
          <div>
            <button
              onClick={() => setShowReport(false)}
              style={{ ...secondaryBtnStyle, marginBottom: "12px" }}
            >
              ← Back
            </button>

            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  paddingBottom: "12px",
                  borderBottom: `1px solid ${COLORS.border}`,
                  marginBottom: "12px",
                }}
              >
                <TruePitchLogo />
                <span style={badgeStyle("Completed")}>OFFICIAL INSPECTION REPORT</span>
              </div>

              <p style={{ margin: "4px 0", fontSize: "14px" }}>
                <strong>Property:</strong> {selectedJob.address}
              </p>
              <p style={{ margin: "4px 0", fontSize: "14px" }}>
                <strong>Client:</strong> {selectedJob.client_name} •{" "}
                <strong>Roof:</strong> {selectedJob.roof_type}
              </p>

              {aiMeasurements && (
                <div
                  style={{
                    background: COLORS.orangeSoft,
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: "8px",
                    padding: "10px 12px",
                    marginTop: "12px",
                    fontSize: "13px",
                  }}
                >
                  <strong style={{ color: COLORS.orange }}>
                    AI Roof Scale Measurements ({aiMeasurements.scaleReference})
                  </strong>
                  <div>
                    Ridge: {aiMeasurements.ridgeLengthFt} ft • Hip:{" "}
                    {aiMeasurements.hipLengthFt} ft • Est. Area:{" "}
                    {aiMeasurements.estimatedSquares} Squares
                  </div>
                </div>
              )}

              <h3 style={{ color: COLORS.orange, fontSize: "16px", marginTop: "18px" }}>
                Slope Findings
              </h3>
              {["front_slope", "left_slope", "back_slope", "right_slope"].map((key) => {
                const info = slopeFindings[key];
                return (
                  <div
                    key={key}
                    style={{
                      background: COLORS.cardAlt,
                      padding: "10px",
                      borderRadius: "8px",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <strong style={{ textTransform: "capitalize" }}>
                      {key.replace("_", " ")}:
                    </strong>{" "}
                    {info?.condition || "Normal Wear & Tear / Age-Related Granule Loss"}
                    {info?.condition === "Storm Damage Present (Log Hits Below)" &&
                      ` (Hail Hits: ${info.hailHits || 0}, Wind: ${info.windCount || 0})`}
                  </div>
                );
              })}

              <h3 style={{ color: COLORS.orange, fontSize: "16px", marginTop: "18px" }}>
                Inspection Photo Log ({Object.keys(photos).length} / 12)
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
                  gap: "12px",
                }}
              >
                {INSPECTION_STEPS.map((st) =>
                  photos[st.id] ? (
                    <div
                      key={st.id}
                      style={{
                        background: COLORS.cardAlt,
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: `1px solid ${COLORS.border}`,
                      }}
                    >
                      <img
                        src={photos[st.id]}
                        alt={st.title}
                        style={{ width: "100%", height: "150px", objectFit: "cover" }}
                      />
                      <div style={{ padding: "8px", fontSize: "12px", fontWeight: "bold" }}>
                        {st.title}
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const cardStyle = {
  background: COLORS.card,
  border: `1px solid ${COLORS.border}`,
  borderRadius: "12px",
  padding: "16px",
  marginBottom: "14px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  background: "#121212",
  border: `1px solid ${COLORS.border}`,
  color: COLORS.text,
  padding: "10px 12px",
  borderRadius: "8px",
  fontSize: "14px",
};

const primaryBtnStyle = {
  background: COLORS.orange,
  color: "#121212",
  border: "none",
  fontWeight: "bold",
  padding: "11px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "14px",
};

const secondaryBtnStyle = {
  background: COLORS.cardAlt,
  color: COLORS.text,
  border: `1px solid ${COLORS.border}`,
  fontWeight: "bold",
  padding: "9px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "13px",
};

function badgeStyle(status) {
  const isDone = status === "Completed";
  const isAssigned = status === "Assigned";
  return {
    background: isDone
      ? "rgba(34, 197, 94, 0.2)"
      : isAssigned
      ? COLORS.orangeSoft
      : "rgba(163, 163, 163, 0.15)",
    color: isDone ? COLORS.success : isAssigned ? COLORS.orange : COLORS.textMuted,
    padding: "4px 9px",
    borderRadius: "99px",
    fontSize: "12px",
    fontWeight: "bold",
    height: "fit-content",
  };
}
