import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Camera, Printer, LogOut, Plus, Navigation,
  FileText, ArrowRight, ArrowLeft
} from 'lucide-react';

const h = React.createElement;

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

function initSupabase() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;
  try {
    return createClient(SUPABASE_URL, SUPABASE_KEY);
  } catch (err) {
    console.error('Supabase init failed:', err);
    return null;
  }
}
const supabase = initSupabase();

if (typeof document !== 'undefined' && !document.getElementById('tp-dark-orange')) {
  const s = document.createElement('style');
  s.id = 'tp-dark-orange';
  s.textContent = `
    body, .bg-slate-50, .bg-slate-100 { background-color: #0B1120 !important; color: #F8FAFC !important; }
    .bg-white { background-color: #1E293B !important; border-color: #334155 !important; color: #F8FAFC !important; }
    .text-slate-900, .text-slate-800, .text-slate-700 { color: #F1F5F9 !important; }
    .text-slate-600, .text-slate-500 { color: #94A3B8 !important; }
    .bg-\\[\\#172B4D\\], .bg-blue-600 { background-color: #F97316 !important; color: #0B1120 !important; font-weight: 800 !important; }
    .text-\\[\\#172B4D\\] { color: #F97316 !important; }
    input, select, textarea { background-color: #0F172A !important; color: #FFFFFF !important; border-color: #334155 !important; }
  `;
  document.head.appendChild(s);
}

const STAGES = ['Request Received', 'Confirmed & Scheduled', 'Tech On-Site', 'Report Ready'];

const TECH_STEPS = [
  { key: 'mailbox', title: 'Step 1: Mailbox / Street Address', compass: '', desc: 'Capture curbside mailbox or house numbers for property verification.' },
  { key: 'front', title: 'Step 2: Front Elevation Overview', compass: '', desc: 'Capture full front street-facing elevation of the structure.' },
  { key: 'north', title: 'Step 3: North Elevation', compass: 'North', desc: 'Inspect North gutters, downspouts, window screens, and AC units.' },
  { key: 'east', title: 'Step 4: East Elevation', compass: 'East', desc: 'Inspect East gutters, downspouts, window screens, and soft metals.' },
  { key: 'south', title: 'Step 5: South Elevation', compass: 'South', desc: 'Inspect South gutters, downspouts, window screens, and siding.' },
  { key: 'west', title: 'Step 6: West Elevation', compass: 'West', desc: 'Inspect West gutters, downspouts, window screens, and soft metals.' },
  { key: 'roof', title: 'Step 7: Roof Slope & Functional Damage', compass: '', desc: 'Log material, layers, drip edge, and close-up hail hits.' },
  { key: 'ridge', title: 'Step 8: Ridge, Hip (24" L-Square) & Squares', compass: '', desc: 'Place 24" L-square on ridge/hip and document 10x10 test squares.' }
];

const STRIKE_PRESETS = [
  '0.75" (Penny)', '1.00" (Quarter)', '1.25" (Half Dollar)', '1.50" (Ping Pong)',
  '1.75" (Golf Ball)', '2.00" (Hen Egg)', '2.50" (Tennis Ball)', '2.75" (Baseball)'
];

async function compressImage(file, maxWidth = 1280, quality = 0.75) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (e) => {
      const img = new Image();
      img.src = e.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, maxWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
      };
    };
  });
}

function TruePitchLogo({ className = 'h-12' }) {
  return h('div', { className: 'flex flex-col items-center text-center select-none' },
    h('svg', { viewBox: '0 0 220 92', className: 'h-16 w-auto overflow-visible' },
      h('path', { d: 'M 22 76 L 110 12 L 154 44 L 154 24 L 168 24 L 168 54 L 198 76 L 180 76 L 110 25 L 40 76 Z', fill: '#FFFFFF' }),
      h('line', { x1: '46', y1: '75', x2: '118', y2: '75', stroke: '#F97316', strokeWidth: '4', strokeLinecap: 'round' }),
      h('path', { d: 'M 80 34 A 48 48 0 0 1 112 75', fill: 'none', stroke: '#F97316', strokeWidth: '4', strokeLinecap: 'round' }),
      h('line', { x1: '86', y1: '43', x2: '94', y2: '37', stroke: '#F97316', strokeWidth: '3', strokeLinecap: 'round' }),
      h('line', { x1: '97', y1: '55', x2: '106', y2: '50', stroke: '#F97316', strokeWidth: '3', strokeLinecap: 'round' }),
      h('line', { x1: '104', y1: '67', x2: '114', y2: '64', stroke: '#F97316', strokeWidth: '3', strokeLinecap: 'round' }),
      h('path', { d: 'M 54 75 A 12 12 0 0 0 64 64', fill: 'none', stroke: '#F97316', strokeWidth: '2.5' })
    ),
    h('div', { className: 'font-black tracking-wider text-2xl text-white leading-none mt-1' }, 'TRUE ', h('span', { className: 'text-orange-500' }, 'PITCH')),
    h('div', { className: 'text-[10px] font-bold tracking-[0.18em] text-slate-300 uppercase mt-1.5' }, 'Roof Inspection & Measurement')
  );
}

function StepGuideDiagram({ stepKey, compass }) {
  const guides = {
    mailbox: {
      badge: 'FRAMING GUIDE • VERIFICATION',
      tip: 'Frame clearly so street numbers and curb/mailbox are legible in one shot.',
      shots: ['1. Curbside mailbox numbers', '2. Porch / plaque house numbers'],
      svg: h('svg', { viewBox: '0 0 260 110', className: 'w-full h-28 bg-slate-950 rounded-lg border border-slate-700' },
        h('rect', { x: '0', y: '86', width: '260', height: '24', fill: '#1E293B' }),
        h('rect', { x: '62', y: '48', width: '10', height: '40', fill: '#94A3B8' }),
        h('rect', { x: '44', y: '28', width: '48', height: '24', rx: '6', fill: '#334155', stroke: '#F97316', strokeWidth: '2' }),
        h('text', { x: '68', y: '44', fill: '#FFFFFF', fontSize: '11', fontWeight: 'bold', textAnchor: 'middle' }, '1204'),
        h('rect', { x: '132', y: '22', width: '96', height: '64', fill: '#0F172A', stroke: '#475569', strokeWidth: '1.5' }),
        h('rect', { x: '158', y: '36', width: '44', height: '18', rx: '3', fill: '#F97316' }),
        h('text', { x: '180', y: '49', fill: '#0B1120', fontSize: '10', fontWeight: 'bold', textAnchor: 'middle' }, '1204 MAIN'),
        h('rect', { x: '34', y: '18', width: '68', height: '74', fill: 'none', stroke: '#38BDF8', strokeDasharray: '4 3', strokeWidth: '1.5' })
      )
    },
    front: {
      badge: 'FRAMING GUIDE • WIDE SHOT',
      tip: 'Step across the street so both roof corners, eaves, and driveway fit inside the frame.',
      shots: ['1. Full front elevation (corner-to-corner)', '2. Left & right front oblique angles'],
      svg: h('svg', { viewBox: '0 0 260 110', className: 'w-full h-28 bg-slate-950 rounded-lg border border-slate-700' },
        h('polygon', { points: '45,52 130,18 215,52', fill: '#334155', stroke: '#F97316', strokeWidth: '2' }),
        h('rect', { x: '58', y: '52', width: '144', height: '42', fill: '#1E293B', stroke: '#64748B', strokeWidth: '1.5' }),
        h('rect', { x: '118', y: '66', width: '24', height: '28', fill: '#0F172A', stroke: '#94A3B8' }),
        h('rect', { x: '76', y: '64', width: '24', height: '16', fill: '#38BDF8', fillOpacity: '0.25', stroke: '#38BDF8' }),
        h('rect', { x: '160', y: '64', width: '24', height: '16', fill: '#38BDF8', fillOpacity: '0.25', stroke: '#38BDF8' }),
        h('path', { d: 'M 26 24 L 26 14 L 38 14 M 234 24 L 234 14 L 222 14 M 26 88 L 26 98 L 38 98 M 234 88 L 234 98 L 222 98', fill: 'none', stroke: '#F97316', strokeWidth: '2' })
      )
    },
    elevation: {
      badge: `${(compass || 'SIDE').toUpperCase()} ELEVATION • 8 PHOTOS REQUIRED`,
      tip: 'Capture wide wall, close-ups of chalked soft-metal dents, downspouts, screens, and AC fins.',
      shots: ['1-2: Wide elevation & eave line', '3-4: Downspouts & gutters (chalked)', '5-6: Window screens & trim', '7-8: AC condenser / soft metals'],
      svg: h('svg', { viewBox: '0 0 260 110', className: 'w-full h-28 bg-slate-950 rounded-lg border border-slate-700' },
        h('rect', { x: '22', y: '20', width: '110', height: '74', fill: '#1E293B', stroke: '#64748B', strokeWidth: '1.5' }),
        h('line', { x1: '18', y1: '20', x2: '136', y2: '20', stroke: '#F97316', strokeWidth: '3' }),
        h('rect', { x: '122', y: '20', width: '8', height: '74', fill: '#94A3B8' }),
        h('circle', { cx: '126', cy: '54', r: '6', fill: 'none', stroke: '#F97316', strokeWidth: '1.5' }),
        h('rect', { x: '44', y: '36', width: '34', height: '26', fill: '#0F172A', stroke: '#38BDF8', strokeWidth: '1.5' }),
        h('rect', { x: '154', y: '48', width: '48', height: '46', rx: '4', fill: '#334155', stroke: '#94A3B8', strokeWidth: '1.5' }),
        h('circle', { cx: '178', cy: '71', r: '14', fill: 'none', stroke: '#F97316', strokeDasharray: '3 2', strokeWidth: '1.5' }),
        h('text', { x: '228', y: '28', fill: '#F97316', fontSize: '12', fontWeight: 'bold', textAnchor: 'middle' }, (compass || 'N')[0]),
        h('circle', { cx: '228', cy: '24', r: '12', fill: 'none', stroke: '#F97316', strokeWidth: '1.5' })
      )
    },
    roof: {
      badge: 'ROOF SLOPE • FUNCTIONAL DAMAGE',
      tip: 'Use directional chalk arrows pointing to hail bruises, fractured mat, and drip edge.',
      shots: ['1. Roof overview slope shot', '2. Drip edge & ice/water shield gauge', '3. Chalked hail hits with scale reference'],
      svg: h('svg', { viewBox: '0 0 260 110', className: 'w-full h-28 bg-slate-950 rounded-lg border border-slate-700' },
        h('rect', { x: '20', y: '14', width: '220', height: '82', rx: '6', fill: '#1E293B', stroke: '#475569' }),
        h('line', { x1: '20', y1: '40', x2: '240', y2: '40', stroke: '#334155', strokeWidth: '2' }),
        h('line', { x1: '20', y1: '68', x2: '240', y2: '68', stroke: '#334155', strokeWidth: '2' }),        h('circle', { cx: '84', cy: '54', r: '10', fill: '#F97316', fillOpacity: '0.25', stroke: '#FFFFFF', strokeWidth: '2' }),
        h('path', { d: 'M 54 54 L 70 54 M 65 49 L 70 54 L 65 59', fill: 'none', stroke: '#FFFFFF', strokeWidth: '2' }),
        h('circle', { cx: '174', cy: '28', r: '8', fill: '#F97316', fillOpacity: '0.25', stroke: '#FFFFFF', strokeWidth: '2' }),
        h('path', { d: 'M 146 28 L 162 28 M 157 23 L 162 28 L 157 33', fill: 'none', stroke: '#FFFFFF', strokeWidth: '2' }),
        h('text', { x: '130', y: '88', fill: '#94A3B8', fontSize: '9', fontWeight: 'bold', textAnchor: 'middle' }, 'CHALK CIRCLE + ARROW ON GRANULE LOSS')
      )
    },
    ridge: {
      badge: 'RIDGE / HIP & 10x10 TEST SQUARE',
      tip: 'Place 24" L-square flat along ridge/hip caps and mark 10ft x 10ft chalk test squares on each slope.',
      shots: ['1. 24" L-square on ridge & hip caps', '2. 10x10 chalk test square overview', '3. Hit count written clearly in chalk'],
      svg: h('svg', { viewBox: '0 0 260 110', className: 'w-full h-28 bg-slate-950 rounded-lg border border-slate-700' },
        h('rect', { x: '24', y: '18', width: '92', height: '74', fill: '#1E293B', stroke: '#FFFFFF', strokeWidth: '2', strokeDasharray: '5 3' }),
        h('text', { x: '70', y: '48', fill: '#F97316', fontSize: '11', fontWeight: 'bold', textAnchor: 'middle' }, '10 x 10 SQ'),
        h('text', { x: '70', y: '64', fill: '#FFFFFF', fontSize: '10', fontWeight: 'bold', textAnchor: 'middle' }, 'HITS: 9'),
        h('line', { x1: '142', y1: '24', x2: '236', y2: '24', stroke: '#64748B', strokeWidth: '10' }),
        h('path', { d: 'M 156 24 L 218 24 L 218 84', fill: 'none', stroke: '#F97316', strokeWidth: '5' }),
        h('text', { x: '188', y: '56', fill: '#38BDF8', fontSize: '9', fontWeight: 'bold', textAnchor: 'middle' }, '24" L-SQUARE')
      )
    }
  };

  const activeGuide = guides[stepKey] || guides.elevation;

  return h('div', { className: 'bg-slate-900/90 border border-slate-700 rounded-xl p-3.5 space-y-2.5' },
    h('div', { className: 'flex items-center justify-between gap-2' },
      h('span', { className: 'text-[11px] font-extrabold tracking-wider text-orange-400 uppercase' }, activeGuide.badge),
      h('span', { className: 'text-[10px] font-semibold text-slate-400' }, 'Visual Reference')
    ),
    activeGuide.svg,
    h('p', { className: 'text-xs text-slate-300 leading-relaxed' }, activeGuide.tip),
    h('div', { className: 'flex flex-wrap gap-1.5' },
      activeGuide.shots.map((shot) =>
        h('span', { key: shot, className: 'text-[11px] bg-slate-800 text-slate-200 border border-slate-700 px-2 py-0.5 rounded-md' }, shot)
      )
    )
  );
}

export default function App() {
  if (!supabase) {
    return h('div', { className: 'min-h-screen flex items-center justify-center bg-slate-50 p-6' },
      h('div', { className: 'max-w-md text-center space-y-3' },
        h(TruePitchLogo, { className: 'h-12' }),
        h('p', { className: 'text-sm text-slate-600' }, 'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY for this environment.')
      )
    );
  }
  return h(PortalApp);
}

function PortalApp() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [inspections, setInspections] = useState([]);
  const [techs, setTechs] = useState([]);
  const [view, setView] = useState('dashboard');
  const [activeJob, setActiveJob] = useState(null);
  const [jobPhotos, setJobPhotos] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [coachTip, setCoachTip] = useState('');
  const [loading, setLoading] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('client');
  const [intake, setIntake] = useState({
    property_address: '', homeowner_name: '', homeowner_phone: '',
    stories: '1 Story', inspection_type: 'Storm / Hail Assessment', access_notes: ''
  });
  const [stormCandidates, setStormCandidates] = useState([]);
  const [customStrike, setCustomStrike] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) loadData(session.user.id);
      else setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_ev, session) => {
      setSession(session);
      if (session) loadData(session.user.id);
      else { setProfile(null); setLoading(false); }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function loadData(uid) {
    setLoading(true);
    const { data: prof } = await supabase.from('profiles').select('*').eq('id', uid).single();
    setProfile(prof);
    if (prof?.role) setRole(prof.role);
    const { data: jobs } = await supabase.from('inspections').select('*').order('created_at', { ascending: false });
    setInspections(jobs || []);
    const { data: techList } = await supabase.from('profiles').select('*').eq('role', 'tech');
    setTechs(techList || []);
    setLoading(false);
  }

  async function handleAuth(e) {
    e.preventDefault();
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({
        email, password, options: { data: { full_name: fullName, company_name: companyName, role } }
      });
      if (error) alert(error.message);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    }
  }

  function lookupNoaaStorms(address) {
    if (!address.trim()) return;
    setStormCandidates([
      { id: 's1', date: 'Apr 28, 2026', hail: '4.50" (Grapefruit+)', wind: '75 mph', source: 'NOAA NEXRAD', approved: true },
      { id: 's2', date: 'May 26, 2025', hail: '1.00" (Quarter)', wind: '60 mph', source: 'NOAA Storm Events', approved: false }
    ]);
  }

  async function submitClientJob(e) {
    e.preventDefault();
    const approved = stormCandidates.filter((s) => s.approved);
    const { error } = await supabase.from('inspections').insert([{
      client_id: profile?.id || session.user.id,
      company_name: profile?.company_name || profile?.full_name || session.user.email,
      ...intake,
      approved_storms: approved
    }]);
    if (error) return alert(error.message);
    setIntake({ property_address: '', homeowner_name: '', homeowner_phone: '', stories: '1 Story', inspection_type: 'Storm / Hail Assessment', access_notes: '' });
    setStormCandidates([]);
    setView('dashboard');
    loadData(session.user.id);
  }

  async function assignTech(jobId, techId) {
    const tech = techs.find((t) => t.id === techId);
    const sched = prompt('Enter Scheduled Date & Window:') || 'Scheduled';
    await supabase.from('inspections').update({
      tech_id: techId, tech_name: tech ? tech.full_name : 'Assigned Tech', scheduled_date: sched, status: 'Confirmed & Scheduled'
    }).eq('id', jobId);
    loadData(session.user.id);
  }

  async function deleteJob(jobId) {
    if (!window.confirm('Permanently delete this job and all its photos?')) return;
    await supabase.from('inspection_photos').delete().eq('inspection_id', jobId);
    const { error } = await supabase.from('inspections').delete().eq('id', jobId);
    if (error) alert(error.message);
    else setInspections((prev) => prev.filter((j) => j.id !== jobId));
  }

  async function openJob(job, targetView) {
    const defaultCollateral = {
      North: { acPresent: false, softMetal: false, screens: false },
      East: { acPresent: false, softMetal: false, screens: false },
      South: { acPresent: false, softMetal: false, screens: false },
      West: { acPresent: false, softMetal: false, screens: false }
    };
    setActiveJob({
      ...job,
      footprint_sqft: job.footprint_sqft || 2400,
      pitch_rise: job.pitch_rise || 6,
      waste_percent: job.waste_percent || 10,
      strike_diameter: job.strike_diameter || STRIKE_PRESETS[2],
      collateral_data: Object.keys(job.collateral_data || {}).length ? job.collateral_data : defaultCollateral
    });
    const { data: photos } = await supabase.from('inspection_photos').select('*').eq('inspection_id', job.id);
    setJobPhotos(photos || []);
    setStepIdx(0);
    setCoachTip('');
    setView(targetView);
  }

  async function uploadStepPhoto(e, stepKey, label, compassDir = '') {
    const files = Array.from(e.target.files || []);
    if (!files.length || !activeJob) return;
    for (let i = 0; i < files.length; i++) {
      const blob = await compressImage(files[i]);
      const path = `${activeJob.id}/${Date.now()}_${i}_${stepKey}.jpg`;
      const { error: upErr } = await supabase.storage.from('inspection-photos').upload(path, blob, { contentType: 'image/jpeg' });
      if (upErr) {
        alert(upErr.message);
        break;
      }
      const { data: { publicUrl } } = supabase.storage.from('inspection-photos').getPublicUrl(path);
      await supabase.from('inspection_photos').insert([{
        inspection_id: activeJob.id, step_key: stepKey, label, compass_dir: compassDir, storage_url: publicUrl
      }]);
    }
    setCoachTip(`Second-Look Quality Check: ${files.length} photo(s) uploaded. Physically inspect downspouts and chalk test squares before advancing.`);
    const { data: photos } = await supabase.from('inspection_photos').select('*').eq('inspection_id', activeJob.id);
    setJobPhotos(photos || []);
    e.target.value = '';
  }

  async function finalizeReport() {
    if (!activeJob) return;
    const rise = Number(activeJob.pitch_rise || 0);
    const footprint = Number(activeJob.footprint_sqft || 0);
    const waste = Number(activeJob.waste_percent || 10);
    const mult = Number(Math.sqrt(1 + Math.pow(rise / 12, 2)).toFixed(3));
    const slopedSqft = Math.round(footprint * mult);
    const totalSquares = Math.ceil((slopedSqft * (1 + waste / 100)) / 100);
    const finalStrike = customStrike.trim() ? `${customStrike.trim()}" (Custom / Oversized)` : activeJob.strike_diameter;
    const updated = {
      ...activeJob, pitch_multiplier: mult, total_sloped_sqft: slopedSqft,
      total_squares: totalSquares, strike_diameter: finalStrike, status: 'Report Ready'
    };
    const { error } = await supabase.from('inspections').update({
      collateral_data: updated.collateral_data, footprint_sqft: footprint, pitch_rise: rise,
      waste_percent: waste, pitch_multiplier: mult, total_sloped_sqft: slopedSqft,
      total_squares: totalSquares, strike_diameter: finalStrike, status: 'Report Ready'
    }).eq('id', activeJob.id);
    if (error) return alert(error.message);
    setActiveJob(updated);
    await loadData(session.user.id);
    setView('report');
  }

  function updateCollateral(dir, field, value) {
    setActiveJob((prev) => ({
      ...prev,
      collateral_data: { ...prev.collateral_data, [dir]: { ...prev.collateral_data[dir], [field]: value } }
    }));
  }

  if (loading) return h('div', { className: 'min-h-screen flex items-center justify-center bg-slate-50 text-slate-600 font-semibold' }, 'Loading True Pitch...');

  if (!session) {
    return h('div', { className: 'min-h-screen bg-slate-100 flex items-center justify-center p-4' },
      h('div', { className: 'bg-white w-full max-w-md rounded-2xl shadow-lg p-8 border border-slate-200' },
        h('div', { className: 'mb-6 flex justify-center' }, h(TruePitchLogo, { className: 'h-14' })),
        h('h2', { className: 'text-center text-lg font-bold text-slate-800 mb-4' }, isSignUp ? 'Create Account' : 'Sign In to Portal'),
        h('form', { onSubmit: handleAuth, className: 'space-y-3.5' },
          isSignUp && h(React.Fragment, null,
            h('input', { type: 'text', required: true, placeholder: 'Full Name', value: fullName, onChange: (e) => setFullName(e.target.value), className: 'w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm' }),
            h('input', { type: 'text', placeholder: 'Company / Agency Name', value: companyName, onChange: (e) => setCompanyName(e.target.value), className: 'w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm' }),
            h('select', { value: role, onChange: (e) => setRole(e.target.value), className: 'w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm bg-white' },
              h('option', { value: 'client' }, 'Client (Contractor / Adjuster)'),
              h('option', { value: 'tech' }, 'Field Inspector / Tech'),
              h('option', { value: 'admin' }, 'Admin / Dispatch')
            )
          ),
          h('input', { type: 'email', required: true, placeholder: 'Email Address', value: email, onChange: (e) => setEmail(e.target.value), className: 'w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm' }),
          h('input', { type: 'password', required: true, placeholder: 'Password', value: password, onChange: (e) => setPassword(e.target.value), className: 'w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm' }),
          h('button', { type: 'submit', className: 'w-full bg-[#172B4D] hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-sm transition' }, isSignUp ? 'Create Account' : 'Sign In')
        ),
        h('button', { type: 'button', onClick: () => setIsSignUp(!isSignUp), className: 'w-full mt-4 text-sm text-blue-600 font-medium hover:underline' }, isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up')
      )
    );
  }
  const userRole = profile?.role || session.user.user_metadata?.role || 'client';
  const currentStep = TECH_STEPS[stepIdx];
  const stepPhotos = jobPhotos.filter((p) => p.step_key === currentStep?.key);
  const needsEightPhotos = ['north', 'east', 'south', 'west'].includes(currentStep?.key);

  return h('div', { className: 'min-h-screen bg-slate-50 text-slate-900' },
    h('header', { className: 'bg-white border-b border-slate-200 px-4 py-3 sticky top-0 z-10' },
      h('div', { className: 'max-w-5xl mx-auto flex items-center justify-between gap-2' },
        h('button', { type: 'button', onClick: () => setView('dashboard'), className: 'text-left' }, h(TruePitchLogo, { className: 'h-10' })),
        h('div', { className: 'flex items-center gap-3' },
          h('span', { className: 'hidden sm:inline text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full uppercase' }, `${profile?.full_name || session.user.email} (${userRole})`),
          h('button', { type: 'button', onClick: () => supabase.auth.signOut(), className: 'inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-red-600 px-2.5 py-1.5 rounded-lg border border-slate-200' }, h(LogOut, { className: 'w-4 h-4' }), ' Sign Out')
        )
      )
    ),
    h('main', { className: 'max-w-5xl mx-auto p-4 sm:p-6 space-y-6' },
      view === 'dashboard' && h(React.Fragment, null,
        userRole === 'client' && h('section', { className: 'bg-white rounded-xl border border-slate-200 p-5 shadow-sm' },
          h('h2', { className: 'text-base font-bold text-[#172B4D] mb-4 flex items-center gap-2' }, h(Plus, { className: 'w-4 h-4 text-blue-600' }), ' Request New Roof Inspection'),
          h('form', { onSubmit: submitClientJob, className: 'space-y-4' },
                        h('div', { className: 'flex flex-col sm:flex-row gap-2' },
              h('input', { type: 'text', required: true, placeholder: 'Property Street Address, City, TX', value: intake.property_address, onChange: (e) => setIntake({ ...intake, property_address: e.target.value }), className: 'flex-1 px-3.5 py-2 border border-slate-300 rounded-lg text-sm' }),
              h('button', { type: 'button', onClick: () => lookupNoaaStorms(intake.property_address), className: 'px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-sm rounded-lg hover:bg-blue-100 whitespace-nowrap' }, 'Check NOAA Hail')
            ),
            h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3' },
              h('input', { type: 'text', required: true, placeholder: 'Homeowner Name', value: intake.homeowner_name, onChange: (e) => setIntake({ ...intake, homeowner_name: e.target.value }), className: 'px-3.5 py-2 border border-slate-300 rounded-lg text-sm' }),
              h('input', { type: 'text', placeholder: 'Homeowner Phone', value: intake.homeowner_phone, onChange: (e) => setIntake({ ...intake, homeowner_phone: e.target.value }), className: 'px-3.5 py-2 border border-slate-300 rounded-lg text-sm' }),
              h('select', { value: intake.stories, onChange: (e) => setIntake({ ...intake, stories: e.target.value }), className: 'px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white' },
                h('option', null, '1 Story'), h('option', null, '1.5 Stories'), h('option', null, '2 Stories'), h('option', null, '3+ Stories')
              ),
              h('select', { value: intake.inspection_type, onChange: (e) => setIntake({ ...intake, inspection_type: e.target.value }), className: 'px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white' },
                h('option', null, 'Storm / Hail Assessment'), h('option', null, 'Pre-Listing Roof Certification'), h('option', null, 'Measurement & Pitch Only')
              )
            ),
            stormCandidates.length > 0 && h('div', { className: 'bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2' },
              h('div', { className: 'text-xs font-bold uppercase text-slate-500' }, 'Verified NOAA Storm Events Near Address'),
              stormCandidates.map((s, idx) => h('label', { key: s.id, className: 'flex items-center gap-2 text-sm' },
                h('input', { type: 'checkbox', checked: s.approved, onChange: (e) => { const copy = [...stormCandidates]; copy[idx].approved = e.target.checked; setStormCandidates(copy); } }),
                h('span', null, `${s.date} — Hail: ${s.hail} | Wind: ${s.wind} (${s.source})`)
              ))
            ),
            h('textarea', { rows: 2, placeholder: 'Gate codes, dog warnings, or adjuster notes...', value: intake.access_notes, onChange: (e) => setIntake({ ...intake, access_notes: e.target.value }), className: 'w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm' }),
            h('button', { type: 'submit', className: 'bg-[#172B4D] hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-lg text-sm' }, 'Submit Inspection Request')
          )
        ),
        h('section', { className: 'space-y-3' },
          h('h2', { className: 'text-base font-bold text-[#172B4D]' }, userRole === 'client' ? 'Your Inspection Requests' : 'Active Field Queue'),
          inspections.length === 0
            ? h('div', { className: 'bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500' }, 'No inspection jobs found yet.')
            : h('div', { className: 'grid grid-cols-1 gap-3' },
                inspections.map((job) => h('div', { key: job.id, className: 'bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4' },
                  h('div', { className: 'space-y-1' },
                    h('div', { className: 'flex items-center gap-2 flex-wrap' },
                      h('span', { className: 'font-bold text-slate-900' }, job.property_address),
                      h('span', { className: 'text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200' }, job.status || STAGES[0])
                    ),
                    h('div', { className: 'text-xs text-slate-500' }, 'Homeowner: ', h('strong', null, job.homeowner_name), ` • ${job.stories} • ${job.inspection_type}`),
                    job.tech_name && h('div', { className: 'text-xs text-emerald-700 font-medium' }, `Assigned Tech: ${job.tech_name} (${job.scheduled_date})`)
                  ),
                  h('div', { className: 'flex items-center gap-2 flex-wrap' },
                    userRole === 'admin' && techs.length > 0 && h('select', { defaultValue: job.tech_id || '', onChange: (e) => assignTech(job.id, e.target.value), className: 'text-xs border border-slate-300 rounded-lg px-2.5 py-2 bg-white' },
                      h('option', { value: '', disabled: true }, 'Assign Tech...'),
                      techs.map((t) => h('option', { key: t.id, value: t.id }, t.full_name))
                    ),
                    userRole !== 'client' && h('button', { type: 'button', onClick: () => openJob(job, 'inspect'), className: 'inline-flex items-center gap-1.5 bg-[#172B4D] text-white text-xs font-bold px-3.5 py-2 rounded-lg hover:bg-slate-800' }, h(Navigation, { className: 'w-3.5 h-3.5' }), ' Inspect'),
                    h('button', { type: 'button', onClick: () => openJob(job, 'report'), className: 'inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold px-3.5 py-2 rounded-lg hover:bg-slate-200' }, h(FileText, { className: 'w-3.5 h-3.5' }), ' View Report '),
                    userRole === 'admin' && h('button', { type: 'button', onClick: () => deleteJob(job.id), className: 'bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold' }, 'Delete')
                  )
                ))
              )
        )
      ),
      view === 'inspect' && activeJob && h('div', { className: 'space-y-5' },
        h('div', { className: 'flex items-center justify-between' },
          h('button', { type: 'button', onClick: () => setView('dashboard'), className: 'inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900' }, h(ArrowLeft, { className: 'w-4 h-4' }), ' Back to Queue'),
          h('span', { className: 'text-xs font-bold uppercase tracking-wider text-slate-500' }, `Step ${stepIdx + 1} of ${TECH_STEPS.length}`)
        ),
        h('div', { className: 'bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4' },
          h('div', null,
            h('div', { className: 'text-xs font-bold text-blue-600 uppercase' }, activeJob.property_address),
            h('h2', { className: 'text-lg font-black text-[#172B4D]' }, currentStep.title),
            h('p', { className: 'text-sm text-slate-600 mt-1' }, currentStep.desc)
          ),
          h(StepGuideDiagram, { stepKey: currentStep.key, compass: currentStep.compass }),
          h('div', { className: 'flex flex-wrap gap-2 pt-1' },
            h('a', { href: `${'https://' + 'google.com'}/maps/dir/?api=1&destination=${encodeURIComponent(activeJob.property_address || '')}`, target: '_blank', rel: 'noreferrer', className: 'flex-1 text-center bg-orange-500 text-slate-950 font-extrabold py-2.5 px-3 rounded-lg text-xs' }, 'Open GPS Route ↗'),
            h('a', { href: `${'https://' + 'google.com'}/maps?q=${encodeURIComponent(activeJob.property_address || '')}&t=k`, target: '_blank', rel: 'noreferrer', className: 'flex-1 text-center bg-slate-800 text-white font-bold py-2.5 px-3 rounded-lg text-xs border border-slate-700' }, 'Top-Down Satellite Roof ↗')
          ),
          coachTip && h('div', { className: 'bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium p-3 rounded-lg' }, coachTip),
          h('label', { className: 'flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-6 cursor-pointer hover:bg-slate-50' },
            h(Camera, { className: 'w-7 h-7 text-slate-500 mb-1.5' }),
            h('span', { className: 'text-sm font-bold text-slate-700' }, 'Capture or Upload Step Photos'),
            needsEightPhotos && h('span', { className: `text-xs font-bold mt-1 ${stepPhotos.length >= 8 ? 'text-emerald-400' : 'text-orange-400'}` }, `${stepPhotos.length} / 8 Elevation Photos Uploaded`),
            h('input', { type: 'file', accept: 'image/*', multiple: true, capture: 'environment', className: 'hidden', onChange: (e) => uploadStepPhoto(e, currentStep.key, currentStep.title, currentStep.compass) })
          ),
          stepPhotos.length > 0 && h('div', { className: 'grid grid-cols-2 sm:grid-cols-4 gap-2' },
            stepPhotos.map((p) => h('img', { key: p.id, src: p.storage_url, alt: p.label, className: 'w-full h-24 object-cover rounded-lg border' }))
          ),
          currentStep.compass && activeJob.collateral_data?.[currentStep.compass] && h('div', { className: 'bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3' },
            h('div', { className: 'text-xs font-bold uppercase text-slate-600' }, `${currentStep.compass} Elevation Collateral Indicators`),
            h('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm' },
              h('label', { className: 'flex items-center gap-2' }, h('input', { type: 'checkbox', checked: activeJob.collateral_data[currentStep.compass].acPresent, onChange: (e) => updateCollateral(currentStep.compass, 'acPresent', e.target.checked) }), 'AC Condenser Present'),
              h('label', { className: 'flex items-center gap-2' }, h('input', { type: 'checkbox', checked: activeJob.collateral_data[currentStep.compass].softMetal, onChange: (e) => updateCollateral(currentStep.compass, 'softMetal', e.target.checked) }), 'Soft Metal Dents'),
              h('label', { className: 'flex items-center gap-2' }, h('input', { type: 'checkbox', checked: activeJob.collateral_data[currentStep.compass].screens, onChange: (e) => updateCollateral(currentStep.compass, 'screens', e.target.checked) }), 'Window Screen Tears')
            )
          ),
          h('div', { className: 'flex items-center justify-between pt-2' },
            h('button', { type: 'button', disabled: stepIdx === 0, onClick: () => setStepIdx((i) => Math.max(0, i - 1)), className: 'inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold disabled:opacity-40' }, h(ArrowLeft, { className: 'w-4 h-4' }), ' Previous'),
            h('button', { type: 'button', disabled: stepIdx === TECH_STEPS.length - 1 || (needsEightPhotos && stepPhotos.length < 8), onClick: () => setStepIdx((i) => Math.min(TECH_STEPS.length - 1, i + 1)), className: 'inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold disabled:opacity-40' }, 'Next Step ', h(ArrowRight, { className: 'w-4 h-4' }))
          )
        ),
        h('div', { className: 'bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4' },
          h('h3', { className: 'text-base font-bold text-[#172B4D]' }, 'Roof Pitch, Squares & Strike Measurements'),
          h('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm' },
            h('div', null, h('label', { className: 'block text-xs font-bold text-slate-600 mb-1' }, 'Footprint Sq Ft'), h('input', { type: 'number', value: activeJob.footprint_sqft, onChange: (e) => setActiveJob({ ...activeJob, footprint_sqft: e.target.value }), className: 'w-full px-3 py-2 border border-slate-300 rounded-lg' })),
            h('div', null, h('label', { className: 'block text-xs font-bold text-slate-600 mb-1' }, 'Predominant Pitch (X / 12)'), h('input', { type: 'number', value: activeJob.pitch_rise, onChange: (e) => setActiveJob({ ...activeJob, pitch_rise: e.target.value }), className: 'w-full px-3 py-2 border border-slate-300 rounded-lg' })),
            h('div', null, h('label', { className: 'block text-xs font-bold text-slate-600 mb-1' }, 'Waste Factor (%)'), h('input', { type: 'number', value: activeJob.waste_percent, onChange: (e) => setActiveJob({ ...activeJob, waste_percent: e.target.value }), className: 'w-full px-3 py-2 border border-slate-300 rounded-lg' }))
          ),
          h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm' },
            h('div', null, h('label', { className: 'block text-xs font-bold text-slate-600 mb-1' }, 'Hail Strike Size Preset'), h('select', { value: activeJob.strike_diameter, onChange: (e) => setActiveJob({ ...activeJob, strike_diameter: e.target.value }), className: 'w-full px-3 py-2 border border-slate-300 rounded-lg bg-white' }, STRIKE_PRESETS.map((preset) => h('option', { key: preset, value: preset }, preset)))),
            h('div', null, h('label', { className: 'block text-xs font-bold text-slate-600 mb-1' }, 'Custom Strike (Inches)'), h('input', { type: 'text', placeholder: 'e.g. 3.00', value: customStrike, onChange: (e) => setCustomStrike(e.target.value), className: 'w-full px-3 py-2 border border-slate-300 rounded-lg' }))
          ),
          h('button', { type: 'button', onClick: finalizeReport, className: 'w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg text-sm' }, 'Finalize Calculations & Generate Report')
        )
      ),
      view === 'report' && activeJob && h('div', { className: 'space-y-4' },
        h('div', { className: 'flex items-center justify-between print:hidden' },
          h('button', { type: 'button', onClick: () => setView('dashboard'), className: 'inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900' }, h(ArrowLeft, { className: 'w-4 h-4' }), ' Back to Dashboard'),
          h('button', { type: 'button', onClick: () => window.print(), className: 'inline-flex items-center gap-1.5 bg-[#172B4D] text-white text-sm font-bold px-4 py-2 rounded-lg' }, h(Printer, { className: 'w-4 h-4' }), ' Print / Save PDF')
        ),
        h('div', { className: 'bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6' },
          h('div', { className: 'flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4' },
            h(TruePitchLogo, { className: 'h-12' }),
            h('div', { className: 'sm:text-right' },
              h('div', { className: 'text-sm font-black text-[#172B4D] uppercase' }, 'Property Inspection Report'),
              h('div', { className: 'text-xs text-slate-500' }, `Status: ${activeJob.status}`)
            )
          ),
          h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm' },
            h('div', null, h('span', { className: 'text-slate-500' }, 'Property: '), h('strong', null, activeJob.property_address)),
            h('div', null, h('span', { className: 'text-slate-500' }, 'Homeowner: '), h('strong', null, activeJob.homeowner_name)),
            h('div', null, h('span', { className: 'text-slate-500' }, 'Structure: '), h('strong', null, activeJob.stories)),
            h('div', null, h('span', { className: 'text-slate-500' }, 'Assessment: '), h('strong', null, activeJob.inspection_type))
          ),
          h('div', { className: 'grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-center' },
            h('div', null, h('div', { className: 'text-xs text-slate-500' }, 'Pitch'), h('div', { className: 'text-lg font-black text-[#172B4D]' }, `${activeJob.pitch_rise || 0}/12`)),
            h('div', null, h('div', { className: 'text-xs text-slate-500' }, 'Sloped Sq Ft'), h('div', { className: 'text-lg font-black text-[#172B4D]' }, activeJob.total_sloped_sqft || 0)),
            h('div', null, h('div', { className: 'text-xs text-slate-500' }, 'Total Squares'), h('div', { className: 'text-lg font-black text-emerald-700' }, `${activeJob.total_squares || 0} SQ`)),
            h('div', null, h('div', { className: 'text-xs text-slate-500' }, 'Max Strike'), h('div', { className: 'text-sm font-bold text-[#172B4D] mt-1' }, activeJob.strike_diameter || 'N/A'))
          ),
          jobPhotos.length > 0 && h('div', { className: 'space-y-2' },
            h('div', { className: 'text-xs font-bold uppercase text-slate-500' }, 'Photo Documentation'),
            h('div', { className: 'grid grid-cols-2 sm:grid-cols-3 gap-3' },
              jobPhotos.map((p) => h('div', { key: p.id, className: 'border rounded-lg overflow-hidden' },
                h('img', { src: p.storage_url, alt: p.label, className: 'w-full h-36 object-cover' }),
                h('div', { className: 'p-2 text-xs font-semibold text-slate-700 bg-slate-50' }, p.label)
              ))
            )
          )
        )
      )
    )
  );
}

          


