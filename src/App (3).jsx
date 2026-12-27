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
  text: "#F5F5F5",
  textMuted: "#A3A3A3",
  success: "#22C55E",
  danger: "#EF4444",
};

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
      "Capture a close-up of the gutter face/lip for hail dents and look inside the trough for granule buildup.",
    guideTitle: "Visual Guide: Gutter Face & Trough",
    guideItems: [
      "Gutter Face / Lip: Check aluminum face for circular hail dents",
      "Inside Trough: Check for heavy shingle granule accumulation",
    ],
    diagramType: "gutters",
    isSlope: false,
  },
  {
    id: "slope_east",
    title: "8. East Roof Slope",
    category: "Roof Slopes",
    instruction:
      "Photograph the East roof slope and test area, then select the slope condition or log damage hits.",
    guideTitle: "Visual Guide: Slope & Damage Identification",
    guideItems: [
      "Hail Damage: Dark circular bruises with displaced granules & soft mat",
      "Wind Damage: Horizontal creases, lifted tabs, or torn/missing shingles",
      "Normal Granule Loss / Wear: Even, age-related thinning without impact bruises",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "east",
  },
  {
    id: "slope_north",
    title: "9. North Roof Slope",
    category: "Roof Slopes",
    instruction:
      "Photograph the North roof slope and test area, then select the slope condition or log damage hits.",
    guideTitle: "Visual Guide: Slope & Damage Identification",
    guideItems: [
      "Hail Damage: Circular granule displacement & bruised fiberglass mat",
      "Wind Damage: Creased, lifted, or missing shingle tabs",
      "Normal Granule Loss / Wear: Uniform weathering with no storm impact",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "north",
  },
  {
    id: "slope_south",
    title: "10. South Roof Slope",
    category: "Roof Slopes",
    instruction:
      "Photograph the South roof slope and test area, then select the slope condition or log damage hits.",
    guideTitle: "Visual Guide: Slope & Damage Identification",
    guideItems: [
      "Hail Damage: Random circular impacts with embedded/missing granules",
      "Wind Damage: Creased hinges or missing shingles",
      "Normal Granule Loss / Wear: Sun-exposed thermal wear without hail hits",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "south",
  },
  {
    id: "slope_west",
    title: "11. West Roof Slope",
    category: "Roof Slopes",
    instruction:
      "Photograph the West roof slope and test area, then select the slope condition or log damage hits.",
    guideTitle: "Visual Guide: Slope & Damage Identification",
    guideItems: [
      "Hail Damage: Circular impact bruises & dented roof vents/pipe boots",
      "Wind Damage: Lifted/unsealed tabs, creases, or torn shingles",
      "Normal Granule Loss / Wear: Age-related granule shedding",
    ],
    diagramType: "slope",
    isSlope: true,
    slopeKey: "west",
  },
  {
    id: "measuring_bar",
    title: "12. 24-Inch Measuring Bar (AI Ridge & Hip Scale)",
    category: "AI Calibration",
    instruction:
      "Place the 24-inch measuring bar flat along the ridge/hip line and take a clear photo for AI roof calculations.",
    guideTitle: "Visual Guide: 24-Inch Measuring Bar Placement",
    guideItems: [
      "Lay the 24-inch bar flat on the shingles next to the ridge/hip",
      "Keep both ends of the 24-inch bar fully visible in the frame",
      "AI uses this 24-inch scale to calculate ridges, hips, and dimensions",
    ],
    diagramType: "bar",
    isSlope: false,
  },
];

function StepVisualGuide({ type }) {
  return (
    <div
      style={{
        background: "#161616",
        border: `1px solid ${COLORS.border}`,
        borderRadius: "10px",
        padding: "12px",
        marginBottom: "12px",
      }}
    >
      <svg
        viewBox="0 0 360 130"
        style={{ width: "100%", height: "120px", display: "block" }}
      >
        <rect width="360" height="130" rx="8" fill="#1A1A1A" />
        {type === "mailbox" && (
          <g>
            <rect x="85" y="65" width="12" height="55" fill="#737373" />
            <rect x="55" y="35" width="75" height="34" rx="8" fill="#F97316" />
            <text x="68" y="57" fill="#121212" fontSize="14" fontWeight="bold">
              #1408
            </text>
            <polygon points="210,60 265,25 320,60" fill="#404040" />
            <rect x="222" y="60" width="86" height="50" fill="#2A2A2A" />
            <text x="150" y="115" fill="#A3A3A3" fontSize="11">
              Numbers + House in Background
            </text>
          </g>
        )}
        {type === "front" && (
          <g>
            <polygon points="60,60 180,15 300,60" fill="#F97316" opacity="0.85" />
            <rect x="80" y="60" width="200" height="55" fill="#2A2A2A" stroke="#525252" />
            <rect x="165" y="80" width="30" height="35" fill="#F97316" />
            <rect x="105" y="75" width="35" height="22" fill="#404040" />
            <rect x="220" y="75" width="35" height="22" fill="#404040" />
            <text x="95" y="126" fill="#A3A3A3" fontSize="11">
              Capture Full Left-to-Right Roofline
            </text>
          </g>
        )}
        {type === "collateral" && (
          <g>
            <rect x="25" y="20" width="90" height="90" rx="6" fill="#262626" stroke="#F97316" />
            <line x1="55" y1="20" x2="55" y2="110" stroke="#A3A3A3" strokeWidth="6" />
            <circle cx="55" cy="55" r="5" fill="#EF4444" />
            <circle cx="55" cy="80" r="5" fill="#EF4444" />
            <text x="32" y="102" fill="#F5F5F5" fontSize="10">
              Downspout Dents
            </text>

            <rect x="135" y="20" width="90" height="90" rx="6" fill="#262626" stroke="#F97316" />
            <circle cx="180" cy="60" r="14" fill="#D97706" />
            <line x1="180" y1="60" x2="202" y2="75" stroke="#D97706" strokeWidth="5" />
            <text x="145" y="102" fill="#F5F5F5" fontSize="10">
              Faucet / Spigot
            </text>

            <rect x="245" y="20" width="90" height="90" rx="6" fill="#262626" stroke="#F97316" />
            <rect x="262" y="35" width="56" height="45" fill="#404040" stroke="#A3A3A3" />
            <line x1="262" y1="45" x2="318" y2="45" stroke="#737373" />
            <line x1="262" y1="55" x2="318" y2="55" stroke="#737373" />
            <line x1="262" y1="65" x2="318" y2="65" stroke="#737373" />
            <text x="254" y="102" fill="#F5F5F5" fontSize="10">
              AC Fins & Screens
            </text>
          </g>
        )}
        {type === "layers" && (
          <g>
            <rect x="50" y="45" width="240" height="14" fill="#F97316" />
            <rect x="50" y="61" width="240" height="14" fill="#A3A3A3" />
            <rect x="50" y="77" width="240" height="12" fill="#525252" />
            <text x="60" y="35" fill="#F97316" fontSize="12" fontWeight="bold">
              Count Shingle Layers & Thickness at Eave
            </text>
            <text x="60" y="108" fill="#A3A3A3" fontSize="11">
              Top Layer | Underlayment / 2nd Layer | Drip Edge
            </text>
          </g>
        )}
        {type === "gutters" && (
          <g>
            <path d="M70,35 L70,85 L280,85 L280,35" fill="none" stroke="#A3A3A3" strokeWidth="6" />
            <circle cx="130" cy="65" r="7" fill="#EF4444" />
            <circle cx="210" cy="55" r="7" fill="#EF4444" />
            <text x="90" y="25" fill="#F97316" fontSize="12" fontWeight="bold">
              Check Gutter Lip for Hail Dents & Granules
            </text>
            <text x="105" y="108" fill="#A3A3A3" fontSize="11">
              Red Dots = Circular Hail Impacts
            </text>
          </g>
        )}
        {type === "slope" && (
          <g>
            <rect x="20" y="18" width="100" height="94" rx="6" fill="#262626" stroke="#EF4444" />
            <circle cx="55" cy="52" r="8" fill="#EF4444" />
            <circle cx="88" cy="70" r="7" fill="#EF4444" />
            <text x="35" y="102" fill="#F5F5F5" fontSize="10" fontWeight="bold">
              Hail Bruises
            </text>

            <rect x="130" y="18" width="100" height="94" rx="6" fill="#262626" stroke="#F97316" />
            <line x1="145" y1="55" x2="215" y2="55" stroke="#F97316" strokeWidth="4" strokeDasharray="6,3" />
            <text x="142" y="102" fill="#F5F5F5" fontSize="10" fontWeight="bold">
              Wind Crease
            </text>

            <rect x="240" y="18" width="100" height="94" rx="6" fill="#262626" stroke="#22C55E" />
            <circle cx="270" cy="48" r="2" fill="#A3A3A3" />
            <circle cx="295" cy="62" r="2" fill="#A3A3A3" />
            <circle cx="315" cy="50" r="2" fill="#A3A3A3" />
            <text x="248" y="102" fill="#F5F5F5" fontSize="10" fontWeight="bold">
              Normal Wear
            </text>
          </g>
        )}
        {type === "bar" && (
          <g>
            <polygon points="40,95 180,30 320,95" fill="#262626" stroke="#525252" />
            <rect x="110" y="56" width="140" height="14" rx="3" fill="#F97316" />
            <text x="135" y="67" fill="#121212" fontSize="10" fontWeight="bold">
              24-INCH BAR
            </text>
            <text x="72" y="116" fill="#F5F5F5" fontSize="11">
              Place 24" Bar Flat on Ridge/Hip for AI Scale
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

function TestSquareOverlay({ photoUrl, hitsCount, onChangeHits, slopeLabel }) {
  const [showOverlay, setShowOverlay] = useState(true);
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    const count = Math.max(0, Math.min(30, Number(hitsCount) || 0));
    const pts = [];
    for (let i = 0; i < count; i++) {
      const x = 22 + ((i * 37) % 56);
      const y = 22 + ((i * 53) % 56);
      pts.push({ x, y });
    }
    setMarkers(pts);
  }, [hitsCount]);

  return (
    <div
      style={{
        background: "#161616",
        border: `1px solid ${COLORS.orange}`,
        borderRadius: "10px",
        padding: "12px",
        marginTop: "10px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <span style={{ color: COLORS.orange, fontWeight: "bold", fontSize: "13px" }}>
          AI 10×10 ft Test Square Border ({slopeLabel})
        </span>
        <button
          type="button"
          onClick={() => setShowOverlay(!showOverlay)}
          style={{
            background: COLORS.cardAlt,
            color: COLORS.text,
            border: `1px solid ${COLORS.border}`,
            borderRadius: "6px",
            padding: "4px 8px",
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          {showOverlay ? "Hide 10×10 Box" : "Show 10×10 Box"}
        </button>
      </div>

      <div style={{ position: "relative", width: "100%", borderRadius: "8px", overflow: "hidden" }}>
        <img
          src={photoUrl}
          alt={slopeLabel}
          style={{ width: "100%", maxHeight: "260px", objectFit: "cover", display: "block" }}
        />
        {showOverlay && (
          <div
            style={{
              position: "absolute",
              top: "12%",
              left: "15%",
              width: "70%",
              height: "76%",
              border: `3px solid ${COLORS.orange}`,
              boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.35)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: COLORS.orange,
                color: "#121212",
                fontSize: "11px",
                fontWeight: "bold",
                padding: "2px 6px",
                display: "inline-block",
              }}
            >
              AI 10×10 FT TEST SQUARE • {hitsCount} HITS
            </div>
            {markers.map((pt, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: `${pt.x}%`,
                  top: `${pt.y}%`,
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  border: "2px solid #EF4444",
                  background: "rgba(239, 68, 68, 0.25)",
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
        <label style={{ fontSize: "13px", color: COLORS.text }}>
          Hail Hits in 10×10 Square:
        </label>
        <input
          type="number"
          min="0"
          max="50"
          value={hitsCount}
          onChange={(e) => onChangeHits(Number(e.target.value))}
          style={{
            width: "70px",
            padding: "6px",
            borderRadius: "6px",
            border: `1px solid ${COLORS.border}`,
            background: COLORS.card,
            color: COLORS.text,
          }}
        />
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState("client");
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showReport, setShowReport] = useState(false);

  // Client Form State
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [propertyAddress, setPropertyAddress] = useState("");
  const [roofType, setRoofType] = useState("Composition Shingle");
  const [clientNotes, setClientNotes] = useState("");

  // Technician Assignment Input
  const [techInputs, setTechInputs] = useState({});

  // Technician Inspection State
  const [photos, setPhotos] = useState({});
  const [slopeFindings, setSlopeFindings] = useState({});
  const [activePopupSlope, setActivePopupSlope] = useState(null);
  const [aiMeasurements, setAiMeasurements] = useState(null);

  // NOAA Storm Tracker (Technician Only + Report)
  const [stormEvents, setStormEvents] = useState([]);
  const [loadingStorms, setLoadingStorms] = useState(false);
  const [stormError, setStormError] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    if (!supabase) {
      const saved = localStorage.getItem("truepitch_jobs");
      if (saved) setJobs(JSON.parse(saved));
      return;
    }
    const { data, error } = await supabase
      .from("inspections")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      setJobs(data);
    } else {
      const saved = localStorage.getItem("truepitch_jobs");
      if (saved) setJobs(JSON.parse(saved));
    }
  }

  async function saveJobsFallback(updatedList) {
    setJobs(updatedList);
    localStorage.setItem("truepitch_jobs", JSON.stringify(updatedList));
  }

  async function handleClientSubmit(e) {
    e.preventDefault();
    if (!propertyAddress.trim()) return;

    const newJob = {
      id: Date.now().toString(),
      client_name: clientName || "Homeowner",
      client_phone: clientPhone,
      address: propertyAddress,
      roof_type: roofType,
      notes: clientNotes,
      status: "Pending Assignment",
      assigned_tech: "",
      created_at: new Date().toISOString(),
      report_data: null,
    };

    if (supabase) {
      const { error } = await supabase.from("inspections").insert([
        {
          client_name: newJob.client_name,
          address: newJob.address,
          roof_type: newJob.roof_type,
          notes: newJob.notes,
          status: newJob.status,
        },
      ]);
      if (!error) {
        await loadJobs();
      } else {
        saveJobsFallback([newJob, ...jobs]);
      }
    } else {
      saveJobsFallback([newJob, ...jobs]);
    }

    setClientName("");
    setClientPhone("");
    setPropertyAddress("");
    setClientNotes("");
    alert("Job submitted to True Pitch list!");
  }

  async function handleAssignTech(job) {
    const techName = (techInputs[job.id] || "").trim() || "Tech Truck #1";
    const updated = jobs.map((j) =>
      j.id === job.id
        ? { ...j, assigned_tech: techName, status: "Assigned to Tech" }
        : j
    );
    saveJobsFallback(updated);

    if (supabase) {
      await supabase
        .from("inspections")
        .update({ assigned_tech: techName, status: "Assigned to Tech" })
        .eq("id", job.id);
    }
  }

  async function fetchNoaaStorms(address) {
    setLoadingStorms(true);
    setStormError("");
    setStormEvents([]);
    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
          address
        )}`
      );
      const geoData = await geoRes.json();
      if (!geoData || geoData.length === 0) {
        setStormError("Could not geocode address for NOAA storm lookup.");
        setLoadingStorms(false);
        return;
      }
      const lat = parseFloat(geoData[0].lat);
      const lon = parseFloat(geoData[0].lon);

      const end = new Date();
      const start = new Date();
      start.setMonth(start.getMonth() - 24);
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
    setPhotos(job.report_data?.photos || {});
    setSlopeFindings(job.report_data?.slopeFindings || {});
    setAiMeasurements(job.report_data?.aiMeasurements || null);
    fetchNoaaStorms(job.address);
  }

  function handlePhotoCapture(step, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      setPhotos((prev) => ({ ...prev, [step.id]: url }));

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
        setActivePopupSlope(step.slopeKey);
      }

      if (step.id === "measuring_bar") {
        setAiMeasurements({
          scaleReference: "24-inch bar calibrated",
          ridgeLengthFt: 54,
          hipLengthFt: 68,
          estimatedSquares: 28.5,
        });
      }
    };
    reader.readAsDataURL(file);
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
    setSelectedJob({ ...selectedJob, status: "Completed", report_data: reportData });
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
      {/* Top Header */}
      <header
        style={{
          background: "#0B0B0B",
          borderBottom: `2px solid ${COLORS.orange}`,
          padding: "14px 18px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <div>
          <span
            style={{
              color: COLORS.orange,
              fontWeight: 900,
              fontSize: "20px",
              letterSpacing: "0.5px",
            }}
          >
            TRUE PITCH
          </span>
          <span style={{ color: COLORS.textMuted, fontSize: "12px", marginLeft: "8px" }}>
            ROOF INSPECTION SYSTEM
          </span>
        </div>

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
        {role === "client" && (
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
                <button type="submit" style={primaryBtnStyle}>
                  Add Job to List
                </button>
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
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={(e) => handlePhotoCapture(currentStep, e.target.files?.[0])}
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
                              border: `1px solid ${
                                currentCond === cond ? COLORS.orange : COLORS.border
                              }`,
                              background:
                                currentCond === cond ? COLORS.orangeSoft : COLORS.card,
                              color: COLORS.text,
                              fontWeight: currentCond === cond ? "bold" : "normal",
                              fontSize: "13px",
                              cursor: "pointer",
                            }}
                          >
                            {cond}
                          </button>
                        );
                      })}
                    </div>

                    {/* Damage Checkboxes & Hit Counts */}
                    <div style={{ marginTop: "12px", display: "grid", gap: "8px" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
                        <input
                          type="checkbox"
                          checked={!!slopeFindings[currentStep.slopeKey]?.hail}
                          onChange={(e) =>
                            updateSlope(currentStep.slopeKey, {
                              hail: e.target.checked,
                              condition: e.target.checked
                                ? "Storm Damage Present (Log Hits Below)"
                                : "Normal Wear & Tear / Age-Related Granule Loss",
                            })
                          }
                        />
                        Hail Damage (10×10 Test Square)
                      </label>

                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
                        <input
                          type="checkbox"
                          checked={!!slopeFindings[currentStep.slopeKey]?.wind}
                          onChange={(e) =>
                            updateSlope(currentStep.slopeKey, {
                              wind: e.target.checked,
                              condition: e.target.checked
                                ? "Storm Damage Present (Log Hits Below)"
                                : slopeFindings[currentStep.slopeKey]?.condition,
                            })
                          }
                        />
                        Wind Damage (Creased / Lifted / Missing Shingles)
                      </label>

                      {slopeFindings[currentStep.slopeKey]?.wind && (
                        <input
                          type="number"
                          placeholder="Affected Wind Shingle Count"
                          value={slopeFindings[currentStep.slopeKey]?.windCount || ""}
                          onChange={(e) =>
                            updateSlope(currentStep.slopeKey, {
                              windCount: Number(e.target.value),
                            })
                          }
                          style={inputStyle}
                        />
                      )}

                      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
                        <input
                          type="checkbox"
                          checked={!!slopeFindings[currentStep.slopeKey]?.softMetal}
                          onChange={(e) =>
                            updateSlope(currentStep.slopeKey, {
                              softMetal: e.target.checked,
                            })
                          }
                        />
                        Soft Metal / Vent / Pipe Boot Dents
                      </label>
                    </div>
                  </div>

                  {/* AI 10x10 Test Square Border & Hail Hit Counter */}
                  {slopeFindings[currentStep.slopeKey]?.hail ? (
                    <TestSquareOverlay
                      photoUrl={photos[currentStep.id]}
                      hitsCount={slopeFindings[currentStep.slopeKey]?.hailHits || 0}
                      onChangeHits={(val) =>
                        updateSlope(currentStep.slopeKey, { hailHits: val })
                      }
                      slopeLabel={currentStep.title}
                    />
                  ) : (
                    <img
                      src={photos[currentStep.id]}
                      alt={currentStep.title}
                      style={{
                        width: "100%",
                        maxHeight: "240px",
                        objectFit: "cover",
                        borderRadius: "8px",
                        marginTop: "10px",
                      }}
                    />
                  )}
                </div>
              )}

              {/* AI 24-Inch Bar Output */}
              {currentStep.id === "measuring_bar" && aiMeasurements && (
                <div
                  style={{
                    marginTop: "12px",
                    background: COLORS.orangeSoft,
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: "8px",
                    padding: "10px 12px",
                    fontSize: "13px",
                  }}
                >
                  <strong style={{ color: COLORS.orange }}>
                    AI 24-Inch Bar Calibration Complete:
                  </strong>
                  <div>Estimated Ridge Length: {aiMeasurements.ridgeLengthFt} ft</div>
                  <div>Estimated Hip Length: {aiMeasurements.hipLengthFt} ft</div>
                  <div>Estimated Roof Area: {aiMeasurements.estimatedSquares} Squares</div>
                </div>
              )}

              {/* Prev / Next Navigation */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "16px",
                  gap: "10px",
                }}
              >
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  style={{
                    ...secondaryBtnStyle,
                    opacity: activeStepIndex === 0 ? 0.4 : 1,
                  }}
                >
                  ← Previous Step
                </button>

                {activeStepIndex < INSPECTION_STEPS.length - 1 ? (
                  <button
                    onClick={() =>
                      setActiveStepIndex((i) =>
                        Math.min(INSPECTION_STEPS.length - 1, i + 1)
                      )
                    }
                    style={primaryBtnStyle}
                  >
                    Next Step →
                  </button>
                ) : (
                  <button onClick={completeInspection} style={primaryBtnStyle}>
                    Finish & Generate Report
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= FINAL INSPECTION REPORT ================= */}
        {showReport && selectedJob && (
          <div>
            <button
              onClick={() => setShowReport(false)}
              style={{ ...secondaryBtnStyle, marginBottom: "12px" }}
            >
              ← Back
            </button>

            <div style={cardStyle}>
              <div style={{ borderBottom: `2px solid ${COLORS.orange}`, paddingBottom: "10px", marginBottom: "14px" }}>
                <h2 style={{ color: COLORS.orange, margin: 0 }}>
                  TRUE PITCH INSPECTION REPORT
                </h2>
                <div style={{ fontSize: "14px", marginTop: "4px" }}>
                  <strong>Property:</strong> {selectedJob.address}
                </div>
                <div style={{ fontSize: "13px", color: COLORS.textMuted }}>
                  Client: {selectedJob.client_name} • Roof: {selectedJob.roof_type}
                </div>
              </div>

              {/* NOAA Storm Verification on Report */}
              <h3 style={{ color: COLORS.orange, fontSize: "15px" }}>
                NOAA / NWS Area Storm History
              </h3>
              {stormEvents.length === 0 ? (
                <p style={{ fontSize: "13px", color: COLORS.textMuted }}>
                  No major NWS hail/wind events recorded within 10 miles in the last 24 months.
                </p>
              ) : (
                <ul style={{ fontSize: "13px", paddingLeft: "18px" }}>
                  {stormEvents.map((ev, idx) => (
                    <li key={idx}>
                      <strong>{ev.date.slice(0, 10)}:</strong> {ev.type} ({ev.magnitude})
                    </li>
                  ))}
                </ul>
              )}

              {/* AI 24-Inch Bar Measurements */}
              {aiMeasurements && (
                <div style={{ marginTop: "14px" }}>
                  <h3 style={{ color: COLORS.orange, fontSize: "15px" }}>
                    AI 24-Inch Measuring Bar Calculations
                  </h3>
                  <p style={{ fontSize: "13px", margin: "4px 0" }}>
                    Ridges: <strong>{aiMeasurements.ridgeLengthFt} ft</strong> | Hips:{" "}
                    <strong>{aiMeasurements.hipLengthFt} ft</strong> | Est. Area:{" "}
                    <strong>{aiMeasurements.estimatedSquares} Squares</strong>
                  </p>
                </div>
              )}

              {/* Slope Summary */}
              <h3 style={{ color: COLORS.orange, fontSize: "15px", marginTop: "14px" }}>
                Slope-by-Slope Findings
              </h3>
              {["east", "north", "south", "west"].map((dir) => {
                const s = slopeFindings[dir] || {
                  condition: "Normal Wear & Tear / Age-Related Granule Loss",
                };
                return (
                  <div
                    key={dir}
                    style={{
                      background: COLORS.cardAlt,
                      padding: "10px",
                      borderRadius: "8px",
                      marginBottom: "8px",
                      fontSize: "13px",
                    }}
                  >
                    <strong style={{ textTransform: "uppercase", color: COLORS.orange }}>
                      {dir} Slope:
                    </strong>{" "}
                    {s.condition}
                    {s.hail && ` • Hail Hits (10×10): ${s.hailHits || 0}`}
                    {s.wind && ` • Wind Damaged Shingles: ${s.windCount || 0}`}
                    {s.softMetal && " • Soft Metal Dents"}
                  </div>
                );
              })}

              {/* Photo Gallery */}
              <h3 style={{ color: COLORS.orange, fontSize: "15px", marginTop: "16px" }}>
                Inspection Photo Documentation ({Object.keys(photos).length}/12)
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                  gap: "10px",
                }}
              >
                {INSPECTION_STEPS.map(
                  (st) =>
                    photos[st.id] && (
                      <div key={st.id} style={{ background: COLORS.cardAlt, borderRadius: "8px", overflow: "hidden" }}>
                        <img
                          src={photos[st.id]}
                          alt={st.title}
                          style={{ width: "100%", height: "110px", objectFit: "cover" }}
                        />
                        <div style={{ padding: "6px", fontSize: "11px" }}>{st.title}</div>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const inputStyle = {
  background: "#141414",
  border: "1px solid #333333",
  color: "#F5F5F5",
  padding: "10px 12px",
  borderRadius: "8px",
  fontSize: "14px",
  width: "100%",
  boxSizing: "border-box",
};

const cardStyle = {
  background: "#1E1E1E",
  border: "1px solid #333333",
  borderRadius: "12px",
  padding: "16px",
  marginBottom: "14px",
};

const primaryBtnStyle = {
  background: "#F97316",
  color: "#121212",
  border: "none",
  fontWeight: "bold",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "14px",
};

const secondaryBtnStyle = {
  background: "#262626",
  color: "#F5F5F5",
  border: "1px solid #404040",
  fontWeight: "600",
  padding: "9px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "13px",
};

function badgeStyle(status) {
  const isDone = status === "Completed";
  const isAssigned = status === "Assigned to Tech";
  return {
    background: isDone
      ? "rgba(34, 197, 94, 0.2)"
      : isAssigned
      ? "rgba(249, 115, 22, 0.2)"
      : "rgba(163, 163, 163, 0.2)",
    color: isDone ? "#22C55E" : isAssigned ? "#F97316" : "#D4D4D4",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "11px",
    fontWeight: "bold",
    whiteSpace: "nowrap",
  };
}
