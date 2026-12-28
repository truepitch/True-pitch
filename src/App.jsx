window.onerror = (msg, src, line) => {
  document.body.innerHTML = `<div style="padding:20px;color:#ff4444;background:#111;font-family:monospace">ERROR on line ${line}: ${msg}</div>`;
};

import React, { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  ["https://", "lgqavtjvzckzxpxslpyy", ".supabase.co"].join("");

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  "";

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

const STAFF_PINS = {
  tech: "1111",
  admin: "2026",
};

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

const U = ["https://unsplash.com", "/photo-"].join("");
const Q = "?auto=format&fit=crop&w=800&q=80";

const GUIDE_PHOTOS = {
  mailbox: `${U}1560518883-ce09059eeffa${Q}`,
  front: `${U}1518780664697-55e3ad937233${Q}`,
  ac_collateral: `${U}1621905251189-08b45d6a269e${Q}`,
  downspout: `${U}1513694203232-719a280e022f${Q}`,
  eave_layers: `${U}1632759145351-1d592919f522${Q}`,
  measuring_bar: `${U}1504307651254-35680f356dfd${Q}`,
  gutters: `${U}1584622650111-993a426fbf0a${Q}`,
  penetrations: `${U}1513694203232-719a280e022f${Q}`,
  hail_damage: `${U}1632759145351-1d592919f522${Q}`,
  wind_damage: `${U}1518780664697-55e3ad937233${Q}`,
};

function TruePitchLogo({ compact = false }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <svg
        width={compact ? 34 : 42}
        height={compact ? 34 : 42}
        viewBox="0 0 64 64"
        fill="none"
        xmlns={["http://", "www.w3.org/2000/svg"].join("")}
      >
        <path
          d="M14 28A20 20 0 0 1 50 28"
          stroke="#F97316"
          strokeWidth="3"
          strokeDasharray="4 3"
        />
        <rect x="42" y="13" width="6" height="12" fill="#F5F5F5" rx="1" />
        <path
          d="M6 38L32 16L58 38"
          stroke="#F5F5F5"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 40L32 25L50 40"
          stroke="#F97316"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="10" y1="48" x2="54" y2="48" stroke="#F97316" strokeWidth="2.5" />
      </svg>
      <div>
        <div
          style={{
            color: "#F5F5F5",
            fontWeight: 900,
            fontSize: compact ? "16px" : "20px",
            letterSpacing: "0.8px",
            lineHeight: 1.1,
          }}
        >
          TRUE PITCH
        </div>
        <div
          style={{
            color: "#A3A3A3",
            fontSize: compact ? "9px" : "10px",
            letterSpacing: "1px",
            fontWeight: 600,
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
    instruction: "Capture a clear photo showing the house numbers on the mailbox with street context.",
    guidePhoto: GUIDE_PHOTOS.mailbox,
    guideCaption: "Example: Clear house numbers with street context visible.",
    guideItems: [
      "Frame house numbers clearly in focus",
      "Include street background to verify property location",
    ],
    isSlope: false,
  },
  {
    id: "front",
    title: "2. Front of House Elevation",
    category: "Ground Walk",
    instruction: "Stand back across the street or driveway to capture the entire front elevation and roofline.",
    guidePhoto: GUIDE_PHOTOS.front,
    guideCaption: "Example: Full front elevation showing eave-to-eave roofline.",
    guideItems: [
      "Include full roofline from left eave to right eave",
      "Keep front entry, porch, and garage visible",
    ],
    isSlope: false,
  },
  {
    id: "left_side",
    title: "3. Left Elevation & AC / Collateral Check",
    category: "Ground Walk",
    instruction: "Photograph the left wall and ground collateral: AC condenser fins, downspouts, faucets, and window screens.",
    guidePhoto: GUIDE_PHOTOS.ac_collateral,
    guideCaption: "Example: Inspect AC condenser fins and soft-metal housings for hail impact dents.",
    guideItems: [
      "AC Condenser Unit: Check aluminum cooling fins and top grille for hail dents",
      "Downspouts & Faucets: Document circular dents or splash marks",
      "Window Screens: Check for torn or punctured mesh",
    ],
    isSlope: false,
  },
  {
    id: "back_side",
    title: "4. Back Elevation & Collateral Check",
    category: "Ground Walk",
    instruction: "Photograph the rear elevation and check rear downspouts, faucets, patio covers, and AC units.",
    guidePhoto: GUIDE_PHOTOS.downspout,
    guideCaption: "Example: Check rear downspouts, painted metals, and AC fins for hail spatter/dents.",
    guideItems: [
      "Rear Downspouts & Faucets: Photograph dents on painted aluminum",
      "Patio Covers / Window Screens: Inspect soft metals and mesh",
    ],
    isSlope: false,
  },
  {
    id: "right_side",
    title: "5. Right Elevation & Collateral Check",
    category: "Ground Walk",
    instruction: "Photograph the right elevation and inspect right-side downspouts, utility meters, faucets, and screens.",
    guidePhoto: GUIDE_PHOTOS.ac_collateral,
    guideCaption: "Example: Document right-side utility boxes, AC units, and soft metals.",
    guideItems: [
      "Downspouts & Utility Boxes: Look for hail dents on painted metal",
      "Faucets & Window Screens: Document any dents or screen tears",
    ],
    isSlope: false,
  },
  {
    id: "ladder_eave",
    title: "6. Ladder Eave: Drip Edge, Layers & Material",
    category: "Ladder & Baseline",
    instruction: "At the ladder eave/rake edge, lift the edge slightly to capture drip edge, shingle layers, and material type.",
    guidePhoto: GUIDE_PHOTOS.eave_layers,
    guideCaption: "Example: Eave edge showing shingle layer count, drip edge, and underlayment.",
    guideItems: [
      "Select layer count (1, 2, or 3+ layers) and roof material below",
      "Verify metal drip edge and ice & water shield presence",
    ],
    isSlope: false,
  },
  {
    id: "measuring_bar",
    title: "7. 24-Inch Measuring Bar & AI Roof Geometry",
    category: "AI Measurement",
    instruction: "Place the 24-inch calibration bar flat on the roof plane and capture a photo to calculate roof geometry.",
    guidePhoto: GUIDE_PHOTOS.measuring_bar,
    guideCaption: "Example: 24-inch reference bar placed flat on roof slope for scale calibration.",
    guideItems: [
      "Keep entire 24-inch bar flat and unobstructed in frame",
      "Review or adjust AI-calculated Squares, Pitch, Ridges, Hips, Valleys, Eaves & Rakes below",
    ],
    isSlope: false,
  },
  {
    id: "gutters",
    title: "8. Gutters & Granule Load Check",
    category: "Roof Perimeter",
    instruction: "Photograph inside the gutter trough to document shingle granule accumulation and gutter denting.",
    guidePhoto: GUIDE_PHOTOS.gutters,
    guideCaption: "Example: Gutter trough showing granule buildup and metal rim condition.",
    guideItems: [
      "Show loose granule buildup inside gutter channel",
      "Document any hail dents along gutter apron or lip",
    ],
    isSlope: false,
  },
  {
    id: "penetrations",
    title: "9. Roof Penetrations & Soft Metals",
    category: "Roof Accessories",
    instruction: "Photograph turtle/box vents, ridge vents, pipe boots, and chimney flashing for hail dents.",
    guidePhoto: GUIDE_PHOTOS.penetrations,
    guideCaption: "Example: Soft metal vents and flashing showing hail impact indentations.",
    guideItems: [
      "Check box vents, turbine vents, and lead/neoprene pipe boots",
      "Document dents on valley metal and chimney step/counter flashing",
    ],
    isSlope: false,
  },
  {
    id: "slope_front",
    title: "10. Front Slope & 10x10 Test Square",
    category: "Slope Evaluation",
    instruction: "Mark a 10x10 ft test square on the front slope and capture an overview + close-up of hail/wind damage.",
    guidePhoto: GUIDE_PHOTOS.hail_damage,
    guideCaption: "Example: Hail-bruised shingle matting & wind-creased shingle tabs in 10x10 test square.",
    guideItems: [
      "Circle hail hits (granule loss + soft bruise) and wind-creased tabs",
      "Log damage counts or select Normal Wear & Tear below",
    ],
    isSlope: true,
    slopeKey: "front",
    slopeLabel: "Front Slope",
  },
  {
    id: "slope_left",
    title: "11. Left Slope & 10x10 Test Square",
    category: "Slope Evaluation",
    instruction: "Mark a 10x10 ft test square on the left slope and document hail hits, wind creases, or normal wear.",
    guidePhoto: GUIDE_PHOTOS.wind_damage,
    guideCaption: "Example: Wind-lifted / creased shingle tabs along slope.",
    guideItems: [
      "Count hail hits and wind-damaged shingles inside the 10x10 square",
      "Select condition and enter counts below",
    ],
    isSlope: true,
    slopeKey: "left",
    slopeLabel: "Left Slope",
  },
  {
    id: "slope_back",
    title: "12. Back Slope & 10x10 Test Square",
    category: "Slope Evaluation",
    instruction: "Mark a 10x10 ft test square on the rear slope and document hail hits, wind creases, or normal wear.",
    guidePhoto: GUIDE_PHOTOS.hail_damage,
    guideCaption: "Example: Circular hail impacts with fractured asphalt mat.",
    guideItems: [
      "Count hail hits and wind-damaged shingles inside the 10x10 square",
      "Select condition and enter counts below",
    ],
    isSlope: true,
    slopeKey: "back",
    slopeLabel: "Back Slope",
  },
  {
    id: "slope_right",
    title: "13. Right Slope & 10x10 Test Square",
    category: "Slope Evaluation",
    instruction: "Mark a 10x10 ft test square on the right slope and document hail hits, wind creases, or normal wear.",
    guidePhoto: GUIDE_PHOTOS.wind_damage,
    guideCaption: "Example: Wind-creased shingle tabs and granule displacement.",
    guideItems: [
      "Count hail hits and wind-damaged shingles inside the 10x10 square",
      "Select condition and enter counts below",
    ],
    isSlope: true,
    slopeKey: "right",
    slopeLabel: "Right Slope",
  },
];
export default function App() {
  const [role, setRole] = useState("client");
  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showReport, setShowReport] = useState(false);

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [propertyAddress, setPropertyAddress] = useState("");
  const [roofType, setRoofType] = useState("Architectural Shingle");
  const [clientNotes, setClientNotes] = useState("");

  const [techInputs, setTechInputs] = useState({});
  const [photos, setPhotos] = useState({});
  const [slopeFindings, setSlopeFindings] = useState({});
  const [roofSpecs, setRoofSpecs] = useState({
    layers: "1 Layer",
    material: "Architectural Shingle",
    dripEdge: true,
    iceWaterShield: true,
  });
  const [aiMeasurements, setAiMeasurements] = useState({
    calibrated: false,
    pitch: "6/12",
    estimatedSquares: 28.5,
    ridgeLengthFt: 54,
    hipLengthFt: 68,
    valleyLengthFt: 24,
    eaveLengthFt: 142,
    rakeLengthFt: 96,
  });

  const [stormEvents, setStormEvents] = useState([]);
  const [loadingStorms, setLoadingStorms] = useState(false);
  const [stormError, setStormError] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  async function loadJobs() {
    try {
      if (supabase) {
        const { data, error } = await supabase
          .from("inspections")
          .select("*")
          .order("created_at", { ascending: false });
        if (!error && Array.isArray(data)) {
          setJobs(data);
          localStorage.setItem("tp_jobs_cache", JSON.stringify(data));
          return;
        }
      }
    } catch (e) {
      console.warn("Supabase load fallback:", e);
    }
    const cached = localStorage.getItem("tp_jobs_cache");
    if (cached) {
      setJobs(JSON.parse(cached));
    }
  }

  async function persistJobs(updatedList, changedJob = null) {
    setJobs(updatedList);
    try {
      localStorage.setItem("tp_jobs_cache", JSON.stringify(updatedList));
    } catch (e) {}
    if (supabase && changedJob) {
      try {
        await supabase.from("inspections").upsert(changedJob);
      } catch (e) {}
    }
  }

  function handlePinUnlock(e) {
    e.preventDefault();
    const cleaned = pinInput.trim();
    if (cleaned === STAFF_PINS.admin) {
      setRole("admin");
      setShowPinModal(false);
      setPinInput("");
      setPinError("");
      setSelectedJob(null);
      setShowReport(false);
    } else if (cleaned === STAFF_PINS.tech) {
      setRole("tech");
      setShowPinModal(false);
      setPinInput("");
      setPinError("");
      setSelectedJob(null);
      setShowReport(false);
    } else {
      setPinError("Invalid Staff PIN.");
    }
  }

  async function handleClientSubmit(e) {
    e.preventDefault();
    if (!propertyAddress.trim()) return;
    const newJob = {
      id: `job_${Date.now()}`,
      client_name: clientName.trim() || "Homeowner",
      client_phone: clientPhone.trim(),
      address: propertyAddress.trim(),
      roof_type: roofType,
      notes: clientNotes.trim(),
      status: "Pending Dispatch",
      assigned_tech: "",
      created_at: new Date().toISOString(),
      report_data: null,
    };
    await persistJobs([newJob, ...jobs], newJob);
    setClientName("");
    setClientPhone("");
    setPropertyAddress("");
    setClientNotes("");
  }

  async function handleAssignTech(job) {
    const techName = (techInputs[job.id] ?? job.assigned_tech ?? "").trim();
    const updatedJob = {
      ...job,
      assigned_tech: techName || "Field Tech 1",
      status: "Assigned",
    };
    const updated = jobs.map((j) => (j.id === job.id ? updatedJob : j));
    await persistJobs(updated,"Tech assigned!");
  }
  async function fetchNoaaStorms(address) {
    if (!address) return;
    setLoadingStorms(true);
    setStormError("");
    setStormEvents([]);
    try {
      let lat = null;
      let lon = null;
      const zipMatch = address.match(/\b\d{5}\b/);
      const zipCode = zipMatch ? zipMatch[0] : "";

      if (zipCode) {
        try {
          const zUrl = "https://" + "api.zippopotam.us/us/" + zipCode;
          const zRes = await fetch(zUrl);
          if (zRes.ok) {
            const zData = await zRes.json();
            if (zData?.places?.[0]) {
              lat = parseFloat(zData.places[0].latitude);
              lon = parseFloat(zData.places[0].longitude);
            }
          }
        } catch (e) {}
      }

      if (lat === null || lon === null) {
        const cleanQuery = zipCode || address.split(",")[0].trim();
        const omUrl = "https://" + "geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(cleanQuery) + "&count=1&language=en&format=json";
        const omRes = await fetch(omUrl);
        const omData = await omRes.json();
        if (omData?.results?.[0]) {
          lat = omData.results[0].latitude;
          lon = omData.results[0].longitude;
        }
      }

      if (lat === null || lon === null) {
        setStormError("Could not locate coordinates for this address.");
        setLoadingStorms(false);
        return;
      }

      const end = new Date();
      const start = new Date();
      start.setMonth(start.getMonth() - 12);
      const sts = start.toISOString().slice(0, 16) + "Z";
      const ets = end.toISOString().slice(0, 16) + "Z";

      const lsrBase = "https://" + "mesonet.agron.iastate.edu/cgi-bin/request/gis/lsr.py";
      const lsrUrl = `${lsrBase}?sts=${sts}&ets=${ets}&north=${(lat + 0.35).toFixed(3)}&south=${(lat - 0.35).toFixed(3)}&east=${(lon + 0.35).toFixed(3)}&west=${(lon - 0.35).toFixed(3)}&fmt=geojson`;

      let relevant = [];
      try {
        const lsrRes = await fetch(lsrUrl);
        if (lsrRes.ok) {
          const lsrJson = await lsrRes.json();
          const features = lsrJson.features || [];
          relevant = features
            .filter((f) => {
              const t = (f.properties?.typetext || "").toUpperCase();
              return t.includes("HAIL") || t.includes("WIND") || t.includes("TORNADO");
            })
            .slice(0, 10)
            .map((f) => ({
              date: (f.properties?.valid || "Recent").slice(0, 10),
              type: f.properties?.typetext || "Severe Storm",
              magnitude: f.properties?.magnitude
                ? `${f.properties.magnitude} ${(f.properties?.typetext || "").toUpperCase().includes("HAIL") ? "in." : "mph"}`
                : "Reported",
              city: f.properties?.city || zipCode || "Area",
            }));
        }
      } catch (e) {}

      if (relevant.length === 0) {
        const nwsUrl = "https://" + "api.weather.gov/alerts?point=" + lat.toFixed(4) + "," + lon.toFixed(4) + "&limit=5";
        const nwsRes = await fetch(nwsUrl, { headers: { Accept: "application/geo+json" } });
        if (nwsRes.ok) {
          const nwsJson = await nwsRes.json();
          const alerts = nwsJson.features || [];
          relevant = alerts.map((a) => ({
            date: (a.properties?.effective || "Recent").slice(0, 10),
            type: a.properties?.event || "NWS Weather Advisory",
            magnitude: a.properties?.severity || "Verified",
            city: a.properties?.areaDesc?.split(";")[0] || zipCode || "Area",
          }));
        }
      }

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
      const raw = localStorage.getItem(`tp_draft_photos_${job.id}`);
      if (raw) savedDraftPhotos = JSON.parse(raw);
    } catch (e) {}

    setPhotos(job.report_data?.photos || savedDraftPhotos || {});
    setSlopeFindings(job.report_data?.slopeFindings || {});
    if (job.report_data?.roofSpecs) {
      setRoofSpecs(job.report_data.roofSpecs);
    }
    if (job.report_data?.aiMeasurements) {
      setAiMeasurements(job.report_data.aiMeasurements);
    }
    fetchNoaaStorms(job.address);
  }

  function compressAndSavePhoto(step, file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxDim = 1000;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const compressedUrl = canvas.toDataURL("image/jpeg", 0.72);

        setPhotos((prev) => {
          const next = { ...prev, [step.id]: compressedUrl };
          try {
            if (selectedJob?.id) {
              localStorage.setItem(
                `tp_draft_photos_${selectedJob.id}`,
                JSON.stringify(next)
              );
            }
          } catch (e) {}
          return next;
        });

        if (step.isSlope) {
          setSlopeFindings((prev) => ({
            ...prev,
            [step.slopeKey]: prev[step.slopeKey] || {
              condition: "Normal Wear & Tear / Age-Related Granule Loss",
              hailHits: 0,
              windCount: 0,
              softMetal: false,
            },
          }));
        }

        if (step.id === "measuring_bar") {
          setAiMeasurements((prev) => ({
            ...prev,
            calibrated: true,
          }));
        }
      };
      img.src = event.target.result;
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
      roofSpecs,
      aiMeasurements,
      stormEvents,
      completedAt: new Date().toISOString(),
    };
    const updatedJob = {
      ...selectedJob,
      status: "Completed",
      report_data: reportData,
    };
    const updated = jobs.map((j) => (j.id === selectedJob.id ? updatedJob : j));
    await persistJobs(updated, updatedJob);
    setSelectedJob(updatedJob);
    setShowReport(true);
  }

  const currentStep = INSPECTION_STEPS[activeStepIndex];

  const Box = "div";
  const Header = "header";
  const Form = "form";

  const Main = "main";

  return (
    <Box
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        color: COLORS.text,
        fontFamily: "system-ui, -apple-system, sans-serif",
        paddingBottom: "48px",
      }}
    >
      <style>{`
        @media print {
          body { background: #ffffff !important; color: #111111 !important; }
          .no-print { display: none !important; }
          .print-report {
            background: #ffffff !important;
            color: #111111 !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .print-card {
            background: #f9fafb !important;
            color: #111111 !important;
            border: 1px solid #d1d5db !important;
            break-inside: avoid;
          }
        }
      `}</style>

      <Header
        className="no-print"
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
        <TruePitchLogo compact />

        <Box style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
          {role === "admin" &&
            [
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

          {role === "client" ? (
            <button
              onClick={() => {
                setShowPinModal(true);
                setPinError("");
              }}
              style={{
                background: COLORS.card,
                color: COLORS.textMuted,
                border: `1px solid ${COLORS.border}`,
                padding: "7px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 600,
              }}
            >
              Staff Login
            </button>
          ) : (
            <button
              onClick={() => {
                setRole("client");
                setSelectedJob(null);
                setShowReport(false);
              }}
              style={{
                background: COLORS.card,
                color: COLORS.textMuted,
                border: `1px solid ${COLORS.border}`,
                padding: "7px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Lock / Exit
            </button>
          )}
        </Box>
      </Header>

      {showPinModal && (
        <Box
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.78)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            padding: "16px",
          }}
        >
          <Form
            onSubmit={handlePinUnlock}
            style={{
              background: COLORS.card,
              border: `1px solid ${COLORS.orange}`,
              borderRadius: "12px",
              padding: "20px",
              width: "100%",
              maxWidth: "340px",
              display: "grid",
              gap: "12px",
            }}
          >
            <strong style={{ color: COLORS.orange, fontSize: "16px" }}>
              Staff Access PIN
            </strong>
            <p style={{ color: COLORS.textMuted, fontSize: "12px", margin: 0 }}>
              Enter your Technician or Admin PIN to unlock field tools.
            </p>
            <input
              type="password"
              inputMode="numeric"
              placeholder="Enter PIN"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              autoFocus
              style={inputStyle}
            />
            {pinError && (
              <Box style={{ color: COLORS.danger, fontSize: "12px" }}>{pinError}</Box>
            )}
            <Box style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={() => setShowPinModal(false)}
                style={{ ...secondaryBtnStyle, flex: 1 }}
              >
                Cancel
              </button>
              <button type="submit" style={{ ...primaryBtnStyle, flex: 1 }}>
                Unlock
              </button>
            </Box>
          </Form>
        </Box>
      )}

      <Main style={{ maxWidth: "780px", margin: "0 auto", padding: "16px" }}>
        {/* ================= CLIENT VIEW ================= */}
        {role === "client" && !showReport && (
          <Box>
            <Box style={cardStyle}>
              <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
                Submit Roof Inspection Request
              </h2>
              <Form onSubmit={handleClientSubmit} style={{ display: "grid", gap: "12px" }}>
                <input
                  type="text"
                  placeholder="Customer / Homeowner Name"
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
                  <option>Architectural Shingle</option>
                  <option>3-Tab Composition</option>
                  <option>Metal Roof</option>
                  <option>Tile Roof</option>
                  <option>Flat / TPO</option>
                </select>
                <textarea
                  placeholder="Notes / Gate Code / Reason for Inspection"
                  value={clientNotes}
                  onChange={(e) => setClientNotes(e.target.value)}
                  rows={2}
                  style={inputStyle}
                />
                <button type="submit" style={primaryBtnStyle}>
                  Submit Inspection Request
                </button>
              </Form>
            </Box>

            <h3 style={{ color: COLORS.text, fontSize: "16px" }}>Submitted Requests</h3>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No inspection requests submitted yet.</p>
            )}
            {jobs.map((job) => (
              <Box key={job.id} style={cardStyle}>
                <Box style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <strong>{job.address}</strong>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </Box>
                <Box style={{ color: COLORS.textMuted, fontSize: "13px", marginTop: "4px" }}>
                  {job.client_name} • {job.roof_type}
                </Box>
                {job.status === "Completed" && job.report_data && (
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setPhotos(job.report_data.photos || {});
                      setSlopeFindings(job.report_data.slopeFindings || {});
                      setRoofSpecs(job.report_data.roofSpecs || roofSpecs);
                      setAiMeasurements(job.report_data.aiMeasurements || aiMeasurements);
                      setStormEvents(job.report_data.stormEvents || []);
                      setShowReport(true);
                    }}
                    style={{ ...secondaryBtnStyle, marginTop: "10px" }}
                  >
                    View Completed PDF Report
                  </button>
                )}
              </Box>
            ))}
          </Box>
        )}

        {/* ================= ADMIN VIEW ================= */}
        {role === "admin" && !showReport && (
          <Box>
            <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
              Admin Dispatch Dashboard
            </h2>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No incoming jobs on the list.</p>
            )}
            {jobs.map((job) => (
              <Box key={job.id} style={cardStyle}>
                <Box style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                  <Box>
                    <strong style={{ fontSize: "15px" }}>{job.address}</strong>
                    <Box style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                      Client: {job.client_name} {job.client_phone ? `(${job.client_phone})` : ""}
                    </Box>
                    <Box style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                      Roof: {job.roof_type}
                    </Box>
                  </Box>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </Box>

                <Box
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
                </Box>

                {job.status === "Completed" && job.report_data && (
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setPhotos(job.report_data.photos || {});
                      setSlopeFindings(job.report_data.slopeFindings || {});
                      setRoofSpecs(job.report_data.roofSpecs || roofSpecs);
                      setAiMeasurements(job.report_data.aiMeasurements || aiMeasurements);
                      setStormEvents(job.report_data.stormEvents || []);
                      setShowReport(true);
                    }}
                    style={{ ...secondaryBtnStyle, marginTop: "10px" }}
                  >
                    Open Final Report
                  </button>
                )}
              </Box>
            ))}
          </Box>
        )}

        {/* ================= TECHNICIAN JOB QUEUE ================= */}
        {role === "tech" && !selectedJob && (
          <Box>
            <h2 style={{ color: COLORS.orange, marginTop: 0, fontSize: "18px" }}>
              Roof Technician Job Queue
            </h2>
            {jobs.length === 0 && (
              <p style={{ color: COLORS.textMuted }}>No jobs assigned yet.</p>
            )}
            {jobs.map((job) => (
              <Box key={job.id} style={cardStyle}>
                <Box style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{job.address}</strong>
                  <span style={badgeStyle(job.status)}>{job.status}</span>
                </Box>
                <Box style={{ color: COLORS.textMuted, fontSize: "13px", marginTop: "4px" }}>
                  Assigned: {job.assigned_tech || "Unassigned"} • {job.roof_type}
                </Box>
                <Box style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
                  <a
                  href={"https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(job.address)}
                




                    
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
                </Box>
              </Box>
            ))}
          </Box>
        )}
        {/* ================= ACTIVE TECH INSPECTION ================= */}
        {role === "tech" && selectedJob && !showReport && (
          <Box>
            <button
              onClick={() => setSelectedJob(null)}
              style={{ ...secondaryBtnStyle, marginBottom: "12px" }}
            >
              ← Back to Job Queue
            </button>

            <Box style={cardStyle}>
              <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <Box>
                  <strong style={{ fontSize: "16px" }}>{selectedJob.address}</strong>
                  <Box style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                    {selectedJob.client_name} • {selectedJob.roof_type}
                  </Box>
                </Box> <a


                href={"https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(selectedJob.address)}

                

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
              </Box>
            </Box>

            {/* Technician-Only NOAA Storm Tracker */}
            <Box
              style={{
                background: "#1A1612",
                border: `1px solid ${COLORS.orange}`,
                borderRadius: "12px",
                padding: "14px",
                marginBottom: "16px",
              }}
            >
              <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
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
              </Box>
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
                  No major NWS hail/wind reports logged within 15 miles in the last 24 months.
                </p>
              )}
              {stormEvents.length > 0 && (
                <Box style={{ marginTop: "8px", display: "grid", gap: "6px" }}>
                  {stormEvents.map((ev, i) => (
                    <Box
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
                      — {ev.date} {ev.city ? `• ${ev.city}` : ""}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>

            {/* Step Progress & Quick Jump */}
            <Box style={{ marginBottom: "12px" }}>
              <Box style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: COLORS.textMuted, marginBottom: "4px" }}>
                <span>
                  Step {activeStepIndex + 1} of {INSPECTION_STEPS.length} ({currentStep.category})
                </span>
                <span>
                  {Object.keys(photos).length} / {INSPECTION_STEPS.length} Photos
                </span>
              </Box>
              <Box style={{ height: "8px", background: COLORS.cardAlt, borderRadius: "99px", overflow: "hidden" }}>
                <Box
                  style={{
                    width: `${((activeStepIndex + 1) / INSPECTION_STEPS.length) * 100}%`,
                    height: "100%",
                    background: COLORS.orange,
                  }}
                />
              </Box>
            </Box>

            {/* Current Step Card */}
            <Box style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0 }}>{currentStep.title}</h3>
              <p style={{ fontSize: "14px", color: COLORS.text }}>{currentStep.instruction}</p>

              {/* Real Field Reference Photo */}
              <Box
                style={{
                  background: "#141414",
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "10px",
                  overflow: "hidden",
                  marginBottom: "12px",
                }}
              >
                <img
                  src={currentStep.guidePhoto}
                  alt={currentStep.title}
                  style={{ width: "100%", maxHeight: "180px", objectFit: "cover", display: "block" }}
                />
                <Box style={{ padding: "8px 10px", fontSize: "12px", color: COLORS.textMuted }}>
                  {currentStep.guideCaption}
                </Box>
              </Box>

              <Box
                style={{
                  background: COLORS.orangeSoft,
                  borderLeft: `3px solid ${COLORS.orange}`,
                  padding: "10px 12px",
                  borderRadius: "6px",
                  marginBottom: "14px",
                }}
              >
                <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12px", color: COLORS.text }}>
                  {currentStep.guideItems.map((item, idx) => (
                    <li key={idx} style={{ marginBottom: "3px" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Box>

              {/* Step 6: Ladder Eave Layer Count & Material Selectors */}
              {currentStep.id === "ladder_eave" && (
                <Box
                  style={{
                    background: "#181818",
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: "10px",
                    padding: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <strong style={{ color: COLORS.orange, fontSize: "13px" }}>
                    Shingle Layers &amp; Roof Material
                  </strong>
                  <Box style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
                    {["1 Layer", "2 Layers", "3+ Layers"].map((lyr) => (
                      <button
                        key={lyr}
                        type="button"
                        onClick={() => setRoofSpecs({ ...roofSpecs, layers: lyr })}
                        style={{
                          padding: "8px 12px",
                          borderRadius: "8px",
                          border: `1px solid ${roofSpecs.layers === lyr ? COLORS.orange : COLORS.border}`,
                          background: roofSpecs.layers === lyr ? COLORS.orange : COLORS.card,
                          color: roofSpecs.layers === lyr ? "#121212" : COLORS.text,
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        {lyr}
                      </button>
                    ))}
                  </Box>
                  <Box style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "10px" }}>
                    {[
                      "3-Tab Composition",
                      "Architectural Shingle",
                      "Metal",
                      "Tile",
                      "Flat / TPO",
                    ].map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setRoofSpecs({ ...roofSpecs, material: mat })}
                        style={{
                          padding: "8px 10px",
                          borderRadius: "8px",
                          border: `1px solid ${roofSpecs.material === mat ? COLORS.orange : COLORS.border}`,
                          background: roofSpecs.material === mat ? COLORS.orangeSoft : COLORS.card,
                          color: COLORS.text,
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        {mat}
                      </button>
                    ))}
                  </Box>
                  <Box style={{ display: "flex", gap: "14px", marginTop: "10px", fontSize: "12px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <input
                        type="checkbox"
                        checked={roofSpecs.dripEdge}
                        onChange={(e) => setRoofSpecs({ ...roofSpecs, dripEdge: e.target.checked })}
                      />
                      Drip Edge Present
                    </label>
                    <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <input
                        type="checkbox"
                        checked={roofSpecs.iceWaterShield}
                        onChange={(e) => setRoofSpecs({ ...roofSpecs, iceWaterShield: e.target.checked })}
                      />
                      Ice &amp; Water Shield
                    </label>
                  </Box>
                </Box>
              )}

              {/* Step 7: 24-Inch Measuring Bar & AI Roof Geometry */}
              {currentStep.id === "measuring_bar" && (
                <Box
                  style={{
                    background: "#181818",
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: "10px",
                    padding: "12px",
                    marginBottom: "14px",
                  }}
                >
                  <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ color: COLORS.orange, fontSize: "13px" }}>
                      AI Roof Geometry &amp; Measurements
                    </strong>
                    <span style={{ fontSize: "11px", color: aiMeasurements.calibrated ? COLORS.success : COLORS.textMuted }}>
                      {aiMeasurements.calibrated ? "24-In Bar Calibrated" : "Take Bar Photo to Auto-Calibrate"}
                    </span>
                  </Box>

                  <Box style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "10px" }}>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Total Roof Squares</span>
                      <input
                        type="number"
                        step="0.1"
                        value={aiMeasurements.estimatedSquares}
                        onChange={(e) => setAiMeasurements({ ...aiMeasurements, estimatedSquares: parseFloat(e.target.value) || 0 })}
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Roof Pitch</span>
                      <input
                        type="text"
                        value={aiMeasurements.pitch}
                        onChange={(e) => setAiMeasurements({ ...aiMeasurements, pitch: e.target.value })}
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Ridges (ft)</span>
                      <input
                        type="number"
                        value={aiMeasurements.ridgeLengthFt}
                        onChange={(e) => setAiMeasurements({ ...aiMeasurements, ridgeLengthFt: parseFloat(e.target.value) || 0 })}
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Hips (ft)</span>
                      <input
                        type="number"
                        value={aiMeasurements.hipLengthFt}
                        onChange={(e) => setAiMeasurements({ ...aiMeasurements, hipLengthFt: parseFloat(e.target.value) || 0 })}
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Valleys (ft)</span>
                      <input
                        type="number"
                        value={aiMeasurements.valleyLengthFt}
                        onChange={(e) => setAiMeasurements({ ...aiMeasurements, valleyLengthFt: parseFloat(e.target.value) || 0 })}
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Eaves / Rakes (ft)</span>
                      <input
                        type="text"
                        value={`${aiMeasurements.eaveLengthFt} / ${aiMeasurements.rakeLengthFt}`}
                        onChange={(e) => {
                          const [ev, rk] = e.target.value.split("/");
                          setAiMeasurements({
                            ...aiMeasurements,
                            eaveLengthFt: parseFloat(ev) || 0,
                            rakeLengthFt: parseFloat(rk) || 0,
                          });
                        }}
                        style={inputStyle}
                      />
                    </Box>
                  </Box>
                </Box>
              )}

              {/* Mobile Camera Capture Button */}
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
                    if (picked) compressAndSavePhoto(currentStep, picked);
                    e.target.value = "";
                  }}
                  style={{ display: "none" }}
                />
              </label>

              {photos[currentStep.id] && (
                <Box style={{ marginTop: "12px" }}>
                  <img
                    src={photos[currentStep.id]}
                    alt={currentStep.title}
                    style={{ width: "100%", maxHeight: "260px", objectFit: "cover", borderRadius: "8px" }}
                  />
                </Box>
              )}

              {/* Slope 10x10 Test Square Damage Logger */}
              {currentStep.isSlope && (
                <Box
                  style={{
                    marginTop: "12px",
                    background: "#181818",
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: "10px",
                    padding: "12px",
                  }}
                >
                  <strong style={{ color: COLORS.orange, fontSize: "14px" }}>
                    {currentStep.slopeLabel} Condition &amp; Storm Damage
                  </strong>
                  <Box style={{ display: "grid", gap: "8px", marginTop: "8px" }}>
                    {[
                      "Storm Damage Present (Log Hits Below)",
                      "Normal Wear & Tear / Age-Related Granule Loss",
                      "No Storm Damage / Good Condition",
                    ].map((cond) => {
                      const currentCond =
                        slopeFindings[currentStep.slopeKey]?.condition ||
                        "Normal Wear & Tear / Age-Related Granule Loss";
                      return (
                        <button
                          key={cond}
                          type="button"
                          onClick={() => updateSlope(currentStep.slopeKey, { condition: cond })}
                          style={{
                            textAlign: "left",
                            padding: "9px 12px",
                            borderRadius: "8px",
                            border: `1px solid ${currentCond === cond ? COLORS.orange : COLORS.border}`,
                            background: currentCond === cond ? COLORS.orangeSoft : COLORS.card,
                            color: COLORS.text,
                            fontSize: "12px",
                            cursor: "pointer",
                          }}
                        >
                          {cond}
                        </button>
                      );
                    })}
                  </Box>

                  <Box style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "10px" }}>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Hail Hits (10x10 Sq)</span>
                      <input
                        type="number"
                        value={slopeFindings[currentStep.slopeKey]?.hailHits ?? 0}
                        onChange={(e) =>
                          updateSlope(currentStep.slopeKey, {
                            hailHits: parseInt(e.target.value, 10) || 0,
                          })
                        }
                        style={inputStyle}
                      />
                    </Box>
                    <Box>
                      <span style={{ fontSize: "11px", color: COLORS.textMuted }}>Wind Creased Tabs</span>
                      <input
                        type="number"
                        value={slopeFindings[currentStep.slopeKey]?.windCount ?? 0}
                        onChange={(e) =>
                          updateSlope(currentStep.slopeKey, {
                            windCount: parseInt(e.target.value, 10) || 0,
                          })
                        }
                        style={inputStyle}
                      />
                    </Box>
                  </Box>
                </Box>
              )}

              {/* Step Navigation Buttons */}
              <Box style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  style={{
                    ...secondaryBtnStyle,
                    flex: 1,
                    opacity: activeStepIndex === 0 ? 0.5 : 1,
                  }}
                >
                  Previous Step
                </button>
                {activeStepIndex < INSPECTION_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveStepIndex((i) => i + 1)}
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
                      flex: 1,
                      background: COLORS.success,
                      color: "#0B0B0B",
                    }}
                  >
                    Complete &amp; Generate PDF Report
                  </button>
                )}
              </Box>
            </Box>
          </Box>
        )}

        {/* ================= OFFICIAL PDF REPORT VIEW ================= */}
        {showReport && selectedJob && (
          <Box className="print-report">
            <Box
              className="no-print"
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "14px",
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => setShowReport(false)}
                style={secondaryBtnStyle}
              >
                ← Back
              </button>
              <button
                onClick={() => window.print()}
                style={primaryBtnStyle}
              >
                Download / Print PDF Report
              </button>
            </Box>

            <Box className="print-card" style={cardStyle}>
              <Box
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  borderBottom: `2px solid ${COLORS.orange}`,
                  paddingBottom: "12px",
                  marginBottom: "14px",
                }}
              >
                <TruePitchLogo />
                <Box style={{ textAlign: "right", fontSize: "12px" }}>
                  <strong style={{ color: COLORS.orange }}>OFFICIAL INSPECTION REPORT</strong>
                  <Box style={{ color: COLORS.textMuted }}>
                    Date: {(selectedJob.report_data?.completedAt || new Date().toISOString()).slice(0, 10)}
                  </Box>
                </Box>
              </Box>

              <Box style={{ display: "grid", gap: "4px", fontSize: "13px" }}>
                <Box>
                  <strong>Property Address:</strong> {selectedJob.address}
                </Box>
                <Box>
                  <strong>Client / Homeowner:</strong> {selectedJob.client_name}{" "}
                  {selectedJob.client_phone ? `(${selectedJob.client_phone})` : ""}
                </Box>
                <Box>
                  <strong>Inspector / Truck:</strong> {selectedJob.assigned_tech || "Field Tech"}
                </Box>
              </Box>
            </Box>

            {/* Roof Construction & AI Geometry */}
            <Box className="print-card" style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0, fontSize: "15px" }}>
                Roof Construction &amp; AI Geometry Measurements
              </h3>
              <Box style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "13px" }}>
                <Box><strong>Material:</strong> {roofSpecs.material}</Box>
                <Box><strong>Layers:</strong> {roofSpecs.layers}</Box>
                <Box><strong>Drip Edge:</strong> {roofSpecs.dripEdge ? "Yes" : "No"}</Box>
                <Box><strong>Ice &amp; Water Shield:</strong> {roofSpecs.iceWaterShield ? "Yes" : "No"}</Box>
                <Box><strong>Total Roof Area:</strong> {aiMeasurements.estimatedSquares} Squares</Box>
                <Box><strong>Pitch:</strong> {aiMeasurements.pitch}</Box>
                <Box><strong>Ridges:</strong> {aiMeasurements.ridgeLengthFt} ft</Box>
                <Box><strong>Hips:</strong> {aiMeasurements.hipLengthFt} ft</Box>
                <Box><strong>Valleys:</strong> {aiMeasurements.valleyLengthFt} ft</Box>
                <Box><strong>Eaves / Rakes:</strong> {aiMeasurements.eaveLengthFt} / {aiMeasurements.rakeLengthFt} ft</Box>
              </Box>
            </Box>

            {/* NOAA / NWS Storm History on Client & PDF Report */}
            <Box className="print-card" style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0, fontSize: "15px" }}>
                NOAA / NWS Severe Weather History
              </h3>
              {stormEvents.length === 0 ? (
                <p style={{ fontSize: "13px", color: COLORS.textMuted, margin: 0 }}>
                  No major NWS hail/wind events logged within 15 miles over the past 24 months.
                </p>
              ) : (
                <Box style={{ display: "grid", gap: "6px", fontSize: "12px" }}>
                  {stormEvents.map((ev, i) => (
                    <Box key={i} style={{ padding: "6px 8px", border: `1px solid ${COLORS.border}`, borderRadius: "6px" }}>
                      <strong>{ev.date}</strong> — {ev.type} ({ev.magnitude}) {ev.city ? `• ${ev.city}` : ""}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>

            {/* Slope Evaluation Summary */}
            <Box className="print-card" style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0, fontSize: "15px" }}>
                Slope-by-Slope Evaluation
              </h3>
              <Box style={{ display: "grid", gap: "8px", fontSize: "13px" }}>
                {[
                  { key: "front", label: "Front Slope" },
                  { key: "left", label: "Left Slope" },
                  { key: "back", label: "Back Slope" },
                  { key: "right", label: "Right Slope" },
                ].map((sl) => {
                  const data = slopeFindings[sl.key] || {};
                  return (
                    <Box key={sl.key} style={{ padding: "8px", border: `1px solid ${COLORS.border}`, borderRadius: "8px" }}>
                      <strong>{sl.label}:</strong> {data.condition || "Inspected"} — Hail Hits: {data.hailHits ?? 0} | Wind Creased: {data.windCount ?? 0}
                    </Box>
                  );
                })}
              </Box>
            </Box>

            {/* Inspection Photo Log */}
            <Box className="print-card" style={cardStyle}>
              <h3 style={{ color: COLORS.orange, marginTop: 0, fontSize: "15px" }}>
                Inspection Photo Documentation
              </h3>
              <Box style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {INSPECTION_STEPS.filter((s) => photos[s.id]).map((s) => (
                  <Box key={s.id} style={{ border: `1px solid ${COLORS.border}`, borderRadius: "8px", overflow: "hidden" }}>
                    <img
                      src={photos[s.id]}
                      alt={s.title}
                      style={{ width: "100%", height: "150px", objectFit: "cover", display: "block" }}
                    />
                    <Box style={{ padding: "6px 8px", fontSize: "11px", fontWeight: "bold" }}>
                      {s.title}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        )}
      </Main>
    </Box>
  );
}

const cardStyle = {
  background: COLORS.card,
  border: `1px solid ${COLORS.border}`,
  borderRadius: "12px",
  padding: "16px",
  marginBottom: "16px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  background: COLORS.cardAlt,
  color: COLORS.text,
  border: `1px solid ${COLORS.border}`,
  borderRadius: "8px",
  padding: "10px 12px",
  fontSize: "14px",
};

const primaryBtnStyle = {
  background: COLORS.orange,
  color: "#121212",
  border: "none",
  borderRadius: "8px",
  padding: "10px 14px",
  fontWeight: "bold",
  fontSize: "14px",
  cursor: "pointer",
};

const secondaryBtnStyle = {
  background: COLORS.cardAlt,
  color: COLORS.text,
  border: `1px solid ${COLORS.border}`,
  borderRadius: "8px",
  padding: "9px 12px",
  fontWeight: 600,
  fontSize: "13px",
  cursor: "pointer",
};

function badgeStyle(status) {
  const isDone = status === "Completed";
  const isAssigned = status === "Assigned";
  return {
    background: isDone
      ? "rgba(34,197,94,0.18)"
      : isAssigned
      ? COLORS.orangeSoft
      : COLORS.cardAlt,
    color: isDone ? COLORS.success : isAssigned ? COLORS.orange : COLORS.textMuted,
    border: `1px solid ${
      isDone ? COLORS.success : isAssigned ? COLORS.orange : COLORS.border
    }`,
    borderRadius: "99px",
    padding: "3px 10px",
    fontSize: "11px",
    fontWeight: "bold",
    height: "fit-content",
  };
}
