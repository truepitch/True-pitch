import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Camera, Printer, LogOut, Plus, Navigation,
  FileText, ArrowRight, ArrowLeft, CheckCircle2,
  AlertTriangle, Shield, Trash2, UserCheck, Eye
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
    .bg-\\[\\#172B4D\\], .bg-blue-600 { background-color: #F97316 !important; color: #0B1120 !important; font-weight: 700 !important; }
    .text-\\[\\#172B4D\\] { color: #F97316 !important; }
    input, select, textarea { background-color: #0F172A !important; color: #FFFFFF !important; border-color: #475569 !important; }
  `;
  document.head.appendChild(s);
}
function TruePitchLogo() {
  return h('div', { className: 'flex items-center gap-2.5' },
    h('div', { className: 'w-8 h-8 rounded-lg bg-orange-500 text-slate-950 font-black flex items-center justify-center text-sm' }, 'TP'),
    h('div', null,
      h('div', { className: 'font-extrabold text-base tracking-wide text-white leading-none' }, 'TRUE PITCH'),
      h('div', { className: 'text-[9px] tracking-widest text-orange-400 font-bold mt-0.5' }, 'ROOF INSPECTION')
    )
  );
}

const STAGES = ['Request Received', 'Confirmed & Scheduled', 'Tech On-Site', 'Report Ready'];

const TECH_STEPS = [
  {
    key: 'mailbox',
    title: 'Step 1: Mailbox & Street Address',
    compass: '',
    desc: 'Capture curbside mailbox or porch/plaque house numbers to verify property identity.',
    checklist: ['Curbside mailbox numbers', 'Porch / plaque house numbers'],
    exampleLabel: 'Verify clear street numbers before starting inspection',
    exampleImg: '/examples/mailbox.jpg',
    alwaysRequired: true
  },
  {
    key: 'front_gutters',
    title: 'Step 2: Front Elevation, Gutters & Downspouts',
    compass: 'Front',
    desc: 'Inspect full front elevation, gutter aprons, downspout dents, and shingle granule buildup in troughs.',
    checklist: ['Full front elevation overview', 'Gutter lip & downspout hail dings', 'Shingle granule buildup inside trough'],
    exampleLabel: 'Moderate Damage Example: Hail dings on aluminum downspout & gutter lip',
    exampleImg: '/examples/gutter-damage.jpg',
    alwaysRequired: false
  },
  {
    key: 'right_windows',
    title: 'Step 3: Right / North Elevation & Window Seals',
    compass: 'North / Right',
    desc: 'Inspect siding, window screens, vinyl glazing beads, and aluminum window wraps.',
    checklist: ['Full right/north wall overview', 'Torn window screens / chipped glazing beads', 'Dented aluminum window wraps'],
    exampleLabel: 'Moderate Damage Example: Chipped vinyl window bead & screen mesh tears',
    exampleImg: '/examples/window-seal.jpg',
    alwaysRequired: false
  },
  {
    key: 'rear_ac',
    title: 'Step 4: Rear / East Elevation & AC Condenser',
    compass: 'East / Rear',
    desc: 'Inspect rear wall, AC condenser cooling fins, utility meter boxes, and patio covers.',
    checklist: ['Full rear/east wall overview', 'AC condenser cooling fins (include ruler/scale if bent)', 'Electric & gas meter box dents'],
    exampleLabel: 'Moderate Damage Example: Hail-bent aluminum AC condenser cooling fins',
    exampleImg: '/examples/ac-damage.jpg',
    alwaysRequired: false
  },
  {
    key: 'left_garage',
    title: 'Step 5: Left / West Elevation, Garage & Fence',
    compass: 'West / Left',
    desc: 'Inspect left wall, metal garage door panels, soffit/fascia, and fence hail spatter marks.',
    checklist: ['Full left/west wall overview', 'Metal garage door panel dents', 'Hail spatter marks on oxidized fence/siding'],
    exampleLabel: 'Moderate Damage Example: Subtle hail dents on garage panel & spatter marks',
    exampleImg: '/examples/garage-spatter.jpg',
    alwaysRequired: false
  },
  {
    key: 'satellite_edges',
    title: 'Step 6: Top-Down Satellite Roof & Perimeter Edges',
    compass: 'Overhead',
    desc: 'Capture aerial roof layout plus drip edge (eaves/rakes), starter course, and shingle layers.',
    checklist: ['Top-down satellite roof screenshot', 'Drip edge on eaves & rakes', 'Shingle layer count (1 vs. 2 layers) & starter course'],
    exampleLabel: 'Tap Satellite Roof View below, screenshot overhead roof, then upload',
    exampleImg: '/examples/satellite-roof.jpg',
    showSatellite: true,
    alwaysRequired: true
  },
  {
    key: 'slopes_ne',
    title: 'Step 7: North & East Slopes (10x10 Test Squares)',
    compass: 'North / East',
    desc: 'Chalk 10x10 test squares; mark hail bruises (dot/slash) and wind-creased/lifted tabs (W).',
    checklist: ['North slope 10x10 chalked test square', 'East slope 10x10 chalked test square', 'Close-up of bruised mat / creased tabs'],
    exampleLabel: 'Moderate Damage Example: Hail bruise with displaced granules & wind crease',
    exampleImg: '/examples/shingle-damage.jpg',
    alwaysRequired: false
  },
  {
    key: 'slopes_sw',
    title: 'Step 8: South & West Slopes (10x10 Test Squares)',
    compass: 'South / West',
    desc: 'Chalk 10x10 test squares on south/west slopes and check roof decking for soft/spongy spots.',
    checklist: ['South slope 10x10 chalked test square', 'West slope 10x10 chalked test square', 'Granule loss, lifted tabs, or soft decking'],
    exampleLabel: 'Moderate Damage Example: Fractured fiberglass mat & lifted shingle tabs',
    exampleImg: '/examples/shingle-sw.jpg',
    alwaysRequired: false
  },
  {
    key: 'ridges_valleys',
    title: 'Step 9: Ridges, Hips & Valleys',
    compass: 'Ridge / Valley',
    desc: 'Inspect hollow ridge/hip caps for hail fractures and open/closed valleys for dents or wear.',
    checklist: ['Ridge cap & hip cap hail bruises', 'Open valley metal dents or punctures', 'Closed-cut valley shingle wear / debris'],
    exampleLabel: 'Moderate Damage Example: Hail fractures on hollow ridge cap & valley metal',
    exampleImg: '/examples/ridge-valley.jpg',
    alwaysRequired: false
  },
  {
    key: 'cricket_flashing',
    title: 'Step 10: Chimney Cricket, Step & Kick-Out Flashing',
    compass: 'Flashing',
    desc: 'Inspect chimney saddle/cricket, counter-flashing mortar/seals, wall step flashing & kick-out flashing.',
    checklist: ['Chimney cricket / saddle & crown seals', 'Step flashing & counter-flashing reglet', 'Kick-out flashing at gutter termination'],
    exampleLabel: 'Moderate Damage Example: Chimney cricket seal separation & lifted step flashing',
    exampleImg: '/examples/cricket-flashing.jpg',
    alwaysRequired: false
  },
  {
    key: 'skylights',
    title: 'Step 11: Skylights & Perimeter Seals',
    compass: 'Skylights',
    desc: 'Inspect skylight rubber gaskets, aluminum frame dents, step flashing kits, and dome/glass.',
    checklist: ['Perimeter rubber seal / gasket condition', 'Aluminum frame hail dents', 'Dome/glass cracks or moisture signs'],
    exampleLabel: 'Moderate Damage Example: Cracked skylight rubber gasket & dented frame',
    exampleImg: '/examples/skylight-seal.jpg',
    alwaysRequired: false
  },
  {
    key: 'penetrations_vents',
    title: 'Step 12: Pipe Boots, Ridge/Box Vents & Exhaust Caps',
    compass: 'Penetrations',
    desc: 'Inspect and count plumbing pipe boots, box/turbine vents, ridge vents, B-vents & satellite dishes.',
    checklist: ['Plumbing pipe boots (note 1.5", 2", 3", 4" sizes)', 'Box/turtle vents, turbines & ridge vent baffles', 'Furnace B-vents, storm collars & satellite mounts'],
    exampleLabel: 'Moderate Damage Example: Split neoprene pipe boot collar & dented box vent',
    exampleImg: '/examples/pipe-boot-vent.jpg',
    alwaysRequired: false
  }
];

const STRIKE_PRESETS = [
  'None (Retail / Maintenance)',
  '0.75" (Penny)',
  '1.00" (Quarter)',
  '1.25" (Half Dollar)',
  '1.50" (Ping Pong)',
  '1.75" (Golf Ball)',
  '2.00" (Hen Egg)'
];
 export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authMode, setAuthMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [jobs, setJobs] = useState([]);
  const [teamUsers, setTeamUsers] = useState([]);
  const [showNewJob, setShowNewJob] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const [newHomeowner, setNewHomeowner] = useState('');
  const [newNotes, setNewNotes] = useState('');
  const [submittingJob, setSubmittingJob] = useState(false);

  const [activeJob, setActiveJob] = useState(null);
  const [viewMode, setViewMode] = useState('queue');
  const [currentStep, setCurrentStep] = useState(0);
  const [stepStatuses, setStepStatuses] = useState({});
  const [jobPhotos, setJobPhotos] = useState([]);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [sqFt, setSqFt] = useState('');
  const [pitch, setPitch] = useState('');
  const [waste, setWaste] = useState('');
  const [ridgeLf, setRidgeLf] = useState('');
  const [hipLf, setHipLf] = useState('');
  const [valleyLf, setValleyLf] = useState('');
  const [eaveLf, setEaveLf] = useState('');
  const [rakeLf, setRakeLf] = useState('');
  const [stepFlashingLf, setStepFlashingLf] = useState('');
  const [pipeBootsCount, setPipeBootsCount] = useState('');
  const [ventsCount, setVentsCount] = useState('');
  const [skylightsCount, setSkylightsCount] = useState('');
  const [chimneyFlashingCount, setChimneyFlashingCount] = useState('');
  const [shingleLayers, setShingleLayers] = useState('1');
  const [strikePreset, setStrikePreset] = useState('');
  const [customStrike, setCustomStrike] = useState('');
  const [inspectorNotes, setInspectorNotes] = useState('');
  const [savingReport, setSavingReport] = useState(false);

  const clearAllSessionData = () => {
    setProfile(null);
    setJobs([]);
    setTeamUsers([]);
    resetActiveJobState();
  };

  const resetActiveJobState = () => {
    setActiveJob(null);
    setViewMode('queue');
    setCurrentStep(0);
    setStepStatuses({});
    setJobPhotos([]);
    setPendingFiles([]);
    setSqFt('');
    setPitch('');
    setWaste('');
    setRidgeLf('');
    setHipLf('');
    setValleyLf('');
    setEaveLf('');
    setRakeLf('');
    setStepFlashingLf('');
    setPipeBootsCount('');
    setVentsCount('');
    setSkylightsCount('');
    setChimneyFlashingCount('');
    setShingleLayers('1');
    setStrikePreset('');
    setCustomStrike('');
    setInspectorNotes('');
  };

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const s = data?.session || null;
      setSession(s);
      if (s?.user) {
        loadUserAndJobs(s.user.id);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (s?.user) {
        loadUserAndJobs(s.user.id);
      } else {
        clearAllSessionData();
      }
    });

    return () => listener?.subscription?.unsubscribe();
  }, []);

  async function loadUserAndJobs(userId) {
    if (!supabase || !userId) return;
    const { data: prof } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    setProfile(prof || { id: userId, role: 'client', full_name: email });

    if (prof?.role === 'revoked') {
      setJobs([]);
      setTeamUsers([]);
      return;
    }

    let query = supabase
      .from('inspections')
      .select('*')
      .order('created_at', { ascending: false });

    if (prof?.role === 'client') {
      query = query.eq('client_id', userId);
    }

    const { data: jobList } = await query;
    setJobs(jobList || []);

    if (prof?.role === 'admin') {
      const { data: usersList } = await supabase
        .from('profiles')
        .select('*')
        .order('full_name', { ascending: true });
      setTeamUsers(usersList || []);
    } else {
      setTeamUsers([]);
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);
    setAuthError('');
    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password
        });
        if (error) throw error;
        if (data?.user) {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            email: email.trim(),
            full_name: fullName.trim() || email.trim(),
            company_name: companyName.trim(),
            role: 'client'
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });
        if (error) throw error;
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSignOut() {
    clearAllSessionData();
    if (supabase) await supabase.auth.signOut();
  }

  async function handleUpdateUserRole(targetUserId, newRole) {
    if (!supabase || profile?.role !== 'admin') return;
    await supabase.from('profiles').update({ role: newRole }).eq('id', targetUserId);
    loadUserAndJobs(session.user.id);
  }

  async function handleCreateJob(e) {
    e.preventDefault();
    if (!supabase || !newAddress.trim()) return;
    setSubmittingJob(true);
    try {
      const { error } = await supabase.from('inspections').insert({
        client_id: session.user.id,
        property_address: newAddress.trim(),
        homeowner_name: newHomeowner.trim(),
        notes: newNotes.trim(),
        stage: 'Request Received'
      });
      if (error) throw error;
      setNewAddress('');
      setNewHomeowner('');
      setNewNotes('');
      setShowNewJob(false);
      await loadUserAndJobs(session.user.id);
    } catch (err) {
      alert('Could not create request: ' + err.message);
    } finally {
      setSubmittingJob(false);
    }
  }

  async function openJob(job, targetMode = 'inspect') {
    resetActiveJobState();
    if (!supabase || !job?.id) return;

    const { data: freshJob } = await supabase
      .from('inspections')
      .select('*')
      .eq('id', job.id)
      .single();

    const currentJob = freshJob || job;
    setActiveJob(currentJob);
    setViewMode(targetMode);

    if (currentJob.measurements && typeof currentJob.measurements === 'object') {
      const m = currentJob.measurements;
      setSqFt(m.sqFt || '');
      setPitch(m.pitch || '');
      setWaste(m.waste || '');
      setRidgeLf(m.ridgeLf || '');
      setHipLf(m.hipLf || '');
      setValleyLf(m.valleyLf || '');
      setEaveLf(m.eaveLf || '');
      setRakeLf(m.rakeLf || '');
      setStepFlashingLf(m.stepFlashingLf || '');
      setPipeBootsCount(m.pipeBootsCount || '');
      setVentsCount(m.ventsCount || '');
      setSkylightsCount(m.skylightsCount || '');
      setChimneyFlashingCount(m.chimneyFlashingCount || '');
      setShingleLayers(m.shingleLayers || '1');
      setStrikePreset(m.strikePreset || '');
      setCustomStrike(m.customStrike || '');
      setInspectorNotes(m.inspectorNotes || '');
      if (m.stepStatuses) setStepStatuses(m.stepStatuses);
    }

    const { data: photos } = await supabase
      .from('inspection_photos')
      .select('*')
      .eq('inspection_id', currentJob.id)
      .order('created_at', { ascending: true });

    setJobPhotos(photos || []);
  }
   async function handleSaveStepAndNext(statusLabel = 'Damage Documented') {
    if (!supabase || !activeJob?.id) return;
    const step = TECH_STEPS[currentStep];
    setUploading(true);
    try {
      for (let i = 0; i < pendingFiles.length; i++) {
        const file = pendingFiles[i];
        const ext = file.name.split('.').pop() || 'jpg';
        const filePath = `${activeJob.id}/${step.key}_${Date.now()}_${i}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from('inspection-photos')
          .upload(filePath, file, { upsert: true });
        if (upErr) throw upErr;

        const { data: pubData } = supabase.storage
          .from('inspection-photos')
          .getPublicUrl(filePath);

        const { error: dbErr } = await supabase.from('inspection_photos').insert({
          inspection_id: activeJob.id,
          step_key: step.key,
          step_title: step.title,
          photo_url: pubData.publicUrl
        });
        if (dbErr) throw dbErr;
      }

      const updatedStatuses = { ...stepStatuses, [step.key]: statusLabel };
      setStepStatuses(updatedStatuses);
      setPendingFiles([]);

      const { data: refreshedPhotos } = await supabase
        .from('inspection_photos')
        .select('*')
        .eq('inspection_id', activeJob.id)
        .order('created_at', { ascending: true });
      setJobPhotos(refreshedPhotos || []);

      await supabase
        .from('inspections')
        .update({
          stage: 'Tech On-Site',
          measurements: {
            ...(activeJob.measurements || {}),
            stepStatuses: updatedStatuses,
            inspectedBy: profile?.full_name || session?.user?.email || 'Field Tech'
          }
        })
        .eq('id', activeJob.id);

      if (currentStep < TECH_STEPS.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        setViewMode('measure');
      }
    } catch (err) {
      alert('Photo upload error: ' + err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSkipStepNoDamage() {
    const step = TECH_STEPS[currentStep];
    const updatedStatuses = { ...stepStatuses, [step.key]: 'No Damage / N/A' };
    setStepStatuses(updatedStatuses);
    setPendingFiles([]);

    if (supabase && activeJob?.id) {
      await supabase
        .from('inspections')
        .update({
          stage: 'Tech On-Site',
          measurements: {
            ...(activeJob.measurements || {}),
            stepStatuses: updatedStatuses,
            inspectedBy: profile?.full_name || session?.user?.email || 'Field Tech'
          }
        })
        .eq('id', activeJob.id);
    }

    if (currentStep < TECH_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setViewMode('measure');
    }
  }

  function calcPitchMultiplier(pVal) {
    const p = parseFloat(pVal);
    if (isNaN(p) || p < 0) return 1;
    return Math.sqrt(1 + Math.pow(p / 12, 2));
  }

  const parsedSqFt = parseFloat(sqFt) || 0;
  const parsedWaste = parseFloat(waste) || 0;
  const pitchMult = calcPitchMultiplier(pitch);
  const trueRoofSqFt = Math.round(parsedSqFt * pitchMult);
  const totalWithWasteSqFt = Math.round(trueRoofSqFt * (1 + parsedWaste / 100));
  const totalSquares = (totalWithWasteSqFt / 100).toFixed(2);

  async function handleFinalizeReport(e) {
    e.preventDefault();
    if (!supabase || !activeJob?.id) return;
    setSavingReport(true);
    try {
      const payload = {
        sqFt,
        pitch,
        waste,
        trueRoofSqFt,
        totalWithWasteSqFt,
        totalSquares,
        ridgeLf,
        hipLf,
        valleyLf,
        eaveLf,
        rakeLf,
        stepFlashingLf,
        pipeBootsCount,
        ventsCount,
        skylightsCount,
        chimneyFlashingCount,
        shingleLayers,
        strikePreset,
        customStrike,
        inspectorNotes,
        stepStatuses,
        inspectedBy: profile?.full_name || session?.user?.email || 'Field Tech',
        completedAt: new Date().toISOString()
      };

      const { error } = await supabase
        .from('inspections')
        .update({
          stage: 'Report Ready',
          measurements: payload
        })
        .eq('id', activeJob.id);

      if (error) throw error;
      await loadUserAndJobs(session.user.id);
      setActiveJob({ ...activeJob, stage: 'Report Ready', measurements: payload });
      setViewMode('report');
    } catch (err) {
      alert('Could not save report: ' + err.message);
    } finally {
      setSavingReport(false);
    }
  }

  const isStaff = profile?.role === 'admin' || profile?.role === 'inspector';
  const isAdmin = profile?.role === 'admin';

  if (!supabase) {
    return h('div', { className: 'min-h-screen flex items-center justify-center p-6 text-center' },
      h('div', { className: 'bg-white p-6 rounded-xl border max-w-md' },
        h('h2', { className: 'text-xl font-bold text-orange-400 mb-2' }, 'Configuration Missing'),
        h('p', { className: 'text-sm text-slate-300' }, 'Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in Vercel.')
      )
    );
  }

  if (!session) {
    return h('div', { className: 'min-h-screen flex items-center justify-center p-4' },
      h('div', { className: 'bg-white w-full max-w-md p-6 rounded-2xl border shadow-xl' },
        h('div', { className: 'text-center mb-6' },
          h('div', { className: 'text-2xl font-extrabold tracking-wide text-white' }, 'TRUE PITCH'),
          h('div', { className: 'text-xs tracking-widest text-orange-400 font-semibold mt-1' }, 'ROOF INSPECTION & MEASUREMENT')
        ),
        h('div', { className: 'grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900 border border-slate-700 mb-5' },
          h('button', {
            type: 'button',
            onClick: () => { setAuthMode('signin'); setAuthError(''); },
            className: `py-2.5 rounded-lg text-sm font-bold transition ${authMode === 'signin' ? 'bg-orange-500 text-slate-950' : 'text-slate-300'}`
          }, 'Sign In'),
          h('button', {
            type: 'button',
            onClick: () => { setAuthMode('signup'); setAuthError(''); },
            className: `py-2.5 rounded-lg text-sm font-bold transition ${authMode === 'signup' ? 'bg-orange-500 text-slate-950' : 'text-slate-300'}`
          }, 'Create Account')
        ),
        authError && h('div', { className: 'mb-4 p-3 rounded-lg bg-red-950 border border-red-700 text-red-200 text-xs' }, authError),
        h('form', { onSubmit: handleAuth, className: 'space-y-4' },
          authMode === 'signup' && h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Full Name'),
            h('input', {
              type: 'text',
              required: true,
              value: fullName,
              onChange: (e) => setFullName(e.target.value),
              placeholder: 'John Doe',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          authMode === 'signup' && h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Company Name (Optional)'),
            h('input', {
              type: 'text',
              value: companyName,
              onChange: (e) => setCompanyName(e.target.value),
              placeholder: 'Roofing / Adjusting Company',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Email Address'),
            h('input', {
              type: 'email',
              required: true,
              value: email,
              onChange: (e) => setEmail(e.target.value),
              placeholder: 'you@company.com',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Password'),
            h('input', {
              type: 'password',
              required: true,
              value: password,
              onChange: (e) => setPassword(e.target.value),
              placeholder: '••••••••',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          h('button', {
            type: 'submit',
            disabled: authLoading,
            className: 'w-full py-3 rounded-lg bg-orange-500 text-slate-950 font-extrabold text-sm tracking-wide'
          }, authLoading ? 'Please wait...' : (authMode === 'signin' ? 'Sign In to Portal' : 'Create Account'))
        )
      )
    );
  }

  if (profile?.role === 'revoked') {
    return h('div', { className: 'min-h-screen flex items-center justify-center p-6' },
      h('div', { className: 'bg-white max-w-md w-full p-6 rounded-2xl border border-red-700 text-center space-y-4' },
        h(Shield, { className: 'w-12 h-12 text-red-500 mx-auto' }),
        h('h2', { className: 'text-xl font-bold text-white' }, 'Portal Access Revoked'),
        h('p', { className: 'text-sm text-slate-300' }, 'Your technician or client access has been deactivated by True Pitch Administration.'),
        h('button', {
          onClick: handleSignOut,
          className: 'w-full py-2.5 rounded-lg bg-slate-800 border border-slate-600 text-white font-semibold text-sm'
        }, 'Sign Out')
      )
    );
  }

   const currentStepObj = TECH_STEPS[currentStep] || TECH_STEPS[0];
  const currentStepPhotos = jobPhotos.filter((p) => p.step_key === currentStepObj.key);
  const satUrl = activeJob
  ? ['https:/', ['maps', 'google', 'com'].join('.'), '?q='].join('/') + encodeURIComponent(activeJob.property_address) + '&t=k&z=20'





    : '#';

  return h('div', { className: 'min-h-screen pb-12' },
    h('header', { className: 'bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-20 print:hidden' },
      h(TruePitchLogo),
      h('div', { className: 'flex items-center gap-3' },
        h('div', { className: 'text-right hidden sm:block' },
          h('div', { className: 'text-xs font-bold text-white' }, profile?.full_name || session.user.email),
          h('div', { className: 'text-[10px] font-bold uppercase tracking-wider text-orange-400' }, profile?.role || 'client')
        ),
        h('button', {
          onClick: handleSignOut,
          className: 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs font-semibold text-slate-200'
        }, h(LogOut, { className: 'w-3.5 h-3.5' }), 'Sign Out')
      )
    ),

    h('main', { className: 'max-w-3xl mx-auto p-4 space-y-6' },

      viewMode === 'queue' && h('div', { className: 'space-y-6' },
        h('div', { className: 'flex flex-wrap items-center justify-between gap-3' },
          h('div', null,
            h('h1', { className: 'text-xl font-extrabold text-white' }, isStaff ? 'Field Inspection Queue' : 'My Roof Inspections'),
            h('p', { className: 'text-xs text-slate-400' }, 'Tap any address below to open GPS navigation before starting.')
          ),
          h('button', {
            onClick: () => setShowNewJob(!showNewJob),
            className: 'flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500 text-slate-950 font-extrabold text-xs'
          }, h(Plus, { className: 'w-4 h-4' }), showNewJob ? 'Close Form' : 'New Inspection Request')
        ),

        showNewJob && h('form', { onSubmit: handleCreateJob, className: 'bg-white p-5 rounded-2xl border space-y-4' },
          h('h2', { className: 'text-sm font-bold text-orange-400 uppercase tracking-wider' }, 'Request Property Inspection'),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Property Street Address *'),
            h('input', {
              type: 'text',
              required: true,
              value: newAddress,
              onChange: (e) => setNewAddress(e.target.value),
              placeholder: '123 Main St, City, TX 76044',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Homeowner / Contact Name'),
            h('input', {
              type: 'text',
              value: newHomeowner,
              onChange: (e) => setNewHomeowner(e.target.value),
              placeholder: 'Homeowner Name',
              className: 'w-full px-3 py-2.5 rounded-lg border text-sm'
            })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Storm Date / Gate Code / Notes'),
            h('textarea', {
              rows: 2,
              value: newNotes,
              onChange: (e) => setNewNotes(e.target.value),
              placeholder: 'Optional notes for field technician...',
              className: 'w-full px-3 py-2 rounded-lg border text-sm'
            })
          ),
          h('button', {
            type: 'submit',
            disabled: submittingJob,
            className: 'w-full py-3 rounded-xl bg-orange-500 text-slate-950 font-extrabold text-sm'
          }, submittingJob ? 'Submitting...' : 'Submit Inspection Request')
        ),

        jobs.length === 0
          ? h('div', { className: 'bg-white p-8 rounded-2xl border text-center text-sm text-slate-400' }, 'No inspections in queue yet.')
          

              jobs.map((job) => {
              const gpsUrl = ['https:/', ['maps', 'google', 'com'].join('.'), '?q='].join('/') + encodeURIComponent(job.property_address);

                return h('div', { key: job.id, className: 'bg-white p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4' },
                  h('div', { className: 'space-y-1' },
                    h('div', { className: 'flex items-center gap-2 flex-wrap' },
                      h('span', { className: 'px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-orange-400 border border-slate-700' }, job.stage || 'Request Received'),
                      job.homeowner_name && h('span', { className: 'text-xs text-slate-400' }, `• ${job.homeowner_name}`)
                    ),
                    h('a', {
                      href: gpsUrl,
                      target: '_blank',
                      rel: 'noopener noreferrer',
                      className: 'inline-flex items-center gap-1.5 text-base font-extrabold text-orange-400 underline'
                    }, h(Navigation, { className: 'w-4 h-4 shrink-0' }), job.property_address),
                    job.notes && h('p', { className: 'text-xs text-slate-400' }, job.notes),
                    job.measurements?.inspectedBy && h('p', { className: 'text-[11px] text-slate-500' }, `Tech: ${job.measurements.inspectedBy}`)
                  ),
                  h('div', { className: 'flex items-center gap-2 shrink-0' },
                    isStaff && h('button', {
                      onClick: () => openJob(job, 'inspect'),
                      className: 'px-4 py-2.5 rounded-xl bg-orange-500 text-slate-950 font-extrabold text-xs'
                    }, job.stage === 'Report Ready' ? 'Re-Inspect' : 'Start Inspection'),
                    job.stage === 'Report Ready' && h('button', {
                      onClick: () => openJob(job, 'report'),
                      className: 'flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs'
                    }, h(FileText, { className: 'w-3.5 h-3.5' }), 'View Report')
                  )
                );
              })
            ),

        isAdmin && teamUsers.length > 0 && h('div', { className: 'bg-white p-5 rounded-2xl border space-y-3 mt-8' },
          h('div', { className: 'flex items-center justify-between' },
            h('h2', { className: 'text-sm font-extrabold uppercase tracking-wider text-orange-400' }, 'Admin: Manage Technicians & Access'),
            h('span', { className: 'text-[11px] text-slate-400' }, `${teamUsers.length} Accounts`)
          ),
          h('div', { className: 'divide-y divide-slate-800' },
            teamUsers.map((u) => h('div', { key: u.id, className: 'py-3 flex flex-wrap items-center justify-between gap-2' },
              h('div', null,
                h('div', { className: 'text-sm font-bold text-white' }, u.full_name || u.email),
                h('div', { className: 'text-xs text-slate-400' }, `${u.email || ''} • Role: `,
                  h('span', { className: `font-bold uppercase ${u.role === 'revoked' ? 'text-red-400' : 'text-orange-400'}` }, u.role || 'client')
                )
              ),
              u.id !== session.user.id && h('div', { className: 'flex items-center gap-2' },
                u.role !== 'inspector' && u.role !== 'admin' && h('button', {
                  onClick: () => handleUpdateUserRole(u.id, 'inspector'),
                  className: 'flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold'
                }, h(UserCheck, { className: 'w-3.5 h-3.5' }), 'Approve Tech'),
                u.role !== 'revoked' && h('button', {
                  onClick: () => handleUpdateUserRole(u.id, 'revoked'),
                  className: 'flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold'
                }, h(Trash2, { className: 'w-3.5 h-3.5' }), 'Revoke Access')
              )
            ))
          )
        )
      ),

      viewMode === 'inspect' && activeJob && h('div', { className: 'space-y-4' },
        h('div', { className: 'flex items-center justify-between' },
          h('button', {
            onClick: () => resetActiveJobState(),
            className: 'flex items-center gap-1 text-xs font-bold text-slate-300'
          }, h(ArrowLeft, { className: 'w-4 h-4' }), 'Back to Queue'),
          h('span', { className: 'text-xs font-extrabold text-orange-400' }, `Step ${currentStep + 1} of ${TECH_STEPS.length}`)
        ),

        h('div', { className: 'w-full bg-slate-800 h-2 rounded-full overflow-hidden' },
          h('div', {
            className: 'bg-orange-500 h-full transition-all',
            style: { width: `${((currentStep + 1) / TECH_STEPS.length) * 100}%` }
          })
        ),

        h('div', { className: 'bg-white p-5 rounded-2xl border space-y-4 shadow-lg' },
          h('div', { className: 'border-b border-slate-700 pb-3' },
            h('div', { className: 'text-[11px] font-bold uppercase tracking-wider text-orange-400' }, activeJob.property_address),
            h('h2', { className: 'text-lg font-extrabold text-white mt-0.5' }, currentStepObj.title),
            h('p', { className: 'text-xs text-slate-300 mt-1' }, currentStepObj.desc)
          ),

          h('div', { className: 'bg-slate-900/90 border border-slate-700 rounded-xl p-3 space-y-2' },
            h('div', { className: 'text-[11px] font-bold text-orange-400 uppercase tracking-wider flex items-center gap-1.5' },
              h(Eye, { className: 'w-3.5 h-3.5' }), 'What to Look For & Capture:'
            ),
            h('ul', { className: 'text-xs text-slate-300 list-disc pl-5 space-y-1' },
              currentStepObj.checklist.map((item, idx) => h('li', { key: idx }, item))
            ),
            h('div', { className: 'pt-2' },
              h('img', {
                src: currentStepObj.exampleImg,
                alt: currentStepObj.exampleLabel,
                onError: (e) => { e.currentTarget.style.display = 'none'; },
                className: 'w-full max-h-44 object-cover rounded-lg border border-slate-700 mb-1.5'
              }),
              h('div', { className: 'text-[11px] text-amber-300 font-medium' }, currentStepObj.exampleLabel)
            )
          ),

          currentStepObj.showSatellite && h('a', {
            href: satUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'w-full py-3 rounded-xl bg-sky-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2'
          }, h(Navigation, { className: 'w-4 h-4' }), 'Open Top-Down Satellite Roof View (Screenshot & Upload)'),

          h('div', { className: 'space-y-3 pt-1' },
            h('label', { className: 'w-full py-3.5 px-4 rounded-xl border-2 border-dashed border-orange-500 bg-slate-900 text-center cursor-pointer flex flex-col items-center justify-center gap-1' },
              h(Camera, { className: 'w-6 h-6 text-orange-400' }),
              h('span', { className: 'text-sm font-extrabold text-white' }, 'Take Photos / Add From Camera'),
              h('span', { className: 'text-[11px] text-slate-400' }, 'You can add multiple photos before tapping Save & Next Step'),
              h('input', {
                type: 'file',
                accept: 'image/*',
                multiple: true,
                onChange: (e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length > 0) setPendingFiles((prev) => [...prev, ...files]);
                },
                className: 'hidden'
              })
            ),

            pendingFiles.length > 0 && h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-orange-500/40 space-y-2' },
              h('div', { className: 'text-xs font-bold text-orange-400' }, `${pendingFiles.length} New Photo(s) Ready to Save:`),
              h('div', { className: 'grid grid-cols-3 gap-2' },
                pendingFiles.map((f, idx) => h('div', { key: idx, className: 'relative' },
                  h('img', {
                    src: URL.createObjectURL(f),
                    alt: 'Preview',
                    className: 'w-full h-20 object-cover rounded-lg border border-slate-700'
                  }),
                  h('button', {
                    type: 'button',
                    onClick: () => setPendingFiles(pendingFiles.filter((_, i) => i !== idx)),
                    className: 'absolute top-1 right-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded'
                  }, 'X')
                ))
              )
            ),

            currentStepPhotos.length > 0 && h('div', { className: 'space-y-1.5' },
              h('div', { className: 'text-xs font-bold text-emerald-400' }, `Saved Photos for This Step (${currentStepPhotos.length}):`),
              h('div', { className: 'grid grid-cols-3 gap-2' },
                currentStepPhotos.map((p) => h('img', {
                  key: p.id,
                  src: p.photo_url,
                  alt: p.step_title,
                  className: 'w-full h-20 object-cover rounded-lg border border-emerald-600/50'
                }))
              )
            )
          ),

          h('div', { className: 'pt-3 border-t border-slate-700 space-y-2.5' },
            h('button', {
              type: 'button',
              disabled: uploading || (pendingFiles.length === 0 && currentStepPhotos.length === 0),
              onClick: () => handleSaveStepAndNext('Damage / Photos Documented'),
              className: 'w-full py-3.5 rounded-xl bg-orange-500 disabled:opacity-40 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2'
            }, uploading ? 'Saving Photos...' : (currentStep === TECH_STEPS.length - 1 ? 'Save & Go to Roof Measurements' : 'Save Photos & Next Step'), h(ArrowRight, { className: 'w-4 h-4' })),

            !currentStepObj.alwaysRequired && h('button', {
              type: 'button',
              disabled: uploading,
              onClick: handleSkipStepNoDamage,
              className: 'w-full py-3 rounded-xl bg-slate-800 border border-slate-600 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5'
            }, h(CheckCircle2, { className: 'w-4 h-4 text-emerald-400' }), 'No Damage / Not Present on House — Next Step'),

            currentStep > 0 && h('button', {
              type: 'button',
              disabled: uploading,
              onClick: () => { setPendingFiles([]); setCurrentStep(currentStep - 1); },
              className: 'w-full py-2 text-xs font-bold text-slate-400 flex items-center justify-center gap-1'
            }, h(ArrowLeft, { className: 'w-3.5 h-3.5' }), 'Previous Step')
          )
        )
      ),

      viewMode === 'measure' && activeJob && h('form', { onSubmit: handleFinalizeReport, className: 'bg-white p-5 rounded-2xl border space-y-5' },
        h('div', { className: 'flex items-center justify-between border-b border-slate-700 pb-3' },
          h('div', null,
            h('div', { className: 'text-xs font-bold text-orange-400 uppercase' }, 'Final Step: Roof & Linear Measurements'),
            h('h2', { className: 'text-lg font-extrabold text-white' }, activeJob.property_address)
          ),
          h('button', {
            type: 'button',
            onClick: () => { setCurrentStep(TECH_STEPS.length - 1); setViewMode('inspect'); },
            className: 'text-xs font-bold text-slate-300 underline'
          }, '← Back to Photos')
        ),

        h('div', { className: 'grid grid-cols-2 sm:grid-cols-3 gap-3' },
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Footprint Sq Ft *'),
            h('input', { type: 'number', required: true, value: sqFt, onChange: (e) => setSqFt(e.target.value), placeholder: 'Enter Sq Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Roof Pitch (/12) *'),
            h('input', { type: 'number', step: '0.5', required: true, value: pitch, onChange: (e) => setPitch(e.target.value), placeholder: 'e.g. 6', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Waste % *'),
            h('input', { type: 'number', required: true, value: waste, onChange: (e) => setWaste(e.target.value), placeholder: 'e.g. 10', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Ridge Length (LF)'),
            h('input', { type: 'number', value: ridgeLf, onChange: (e) => setRidgeLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Hip Length (LF)'),
            h('input', { type: 'number', value: hipLf, onChange: (e) => setHipLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Valley Length (LF)'),
            h('input', { type: 'number', value: valleyLf, onChange: (e) => setValleyLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Eave Length (LF)'),
            h('input', { type: 'number', value: eaveLf, onChange: (e) => setEaveLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Rake Length (LF)'),
            h('input', { type: 'number', value: rakeLf, onChange: (e) => setRakeLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Step Flashing (LF)'),
            h('input', { type: 'number', value: stepFlashingLf, onChange: (e) => setStepFlashingLf(e.target.value), placeholder: 'Linear Ft', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Pipe Boots (Qty)'),
            h('input', { type: 'number', value: pipeBootsCount, onChange: (e) => setPipeBootsCount(e.target.value), placeholder: '0', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Box/Turbine Vents'),
            h('input', { type: 'number', value: ventsCount, onChange: (e) => setVentsCount(e.target.value), placeholder: '0', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Skylights / Chimneys'),
               h('input', { type: 'text', value: skylightsCount, onChange: (e) => setSkylightsCount(e.target.value), placeholder: 'e.g. 1 Sky, 1 Chim', className: 'w-full px-3 py-2 rounded-lg border text-sm' })
          )
        ),

        h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3' },
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Shingle Layers'),
            h('select', { value: shingleLayers, onChange: (e) => setShingleLayers(e.target.value), className: 'w-full px-3 py-2 rounded-lg border text-sm' },
              h('option', { value: '1' }, '1 Layer'),
              h('option', { value: '2' }, '2 Layers'),
              h('option', { value: '3+' }, '3+ Layers')
            )
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Hail / Storm Finding'),
            h('select', { value: strikePreset, onChange: (e) => setStrikePreset(e.target.value), className: 'w-full px-3 py-2 rounded-lg border text-sm' },
              h('option', { value: '' }, 'Select Finding / Strike Size...'),
              STRIKE_PRESETS.map((sp) => h('option', { key: sp, value: sp }, sp))
            )
          )
        ),

        h('div', null,
          h('label', { className: 'block text-xs font-semibold text-slate-300 mb-1' }, 'Inspector Field Notes (Crickets, Flashing, Code Items)'),
          h('textarea', {
            rows: 3,
            value: inspectorNotes,
            onChange: (e) => setInspectorNotes(e.target.value),
            placeholder: 'Note chimney cricket condition, pipe boot sizes, drip edge presence, or test square hit counts...',
            className: 'w-full px-3 py-2 rounded-lg border text-sm'
          })
        ),

        parsedSqFt > 0 && h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-orange-500/40 flex justify-between text-xs font-bold' },
          h('span', null, `True Area: ${trueRoofSqFt} sq ft`),
          h('span', { className: 'text-orange-400' }, `Order Total: ${totalSquares} Squares (${totalWithWasteSqFt} sq ft)`)
        ),

        h('button', {
          type: 'submit',
          disabled: savingReport,
          className: 'w-full py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm'
        }, savingReport ? 'Generating Report...' : 'Finalize Calculations & Generate Report')
      ),

      viewMode === 'report' && activeJob && h('div', { className: 'bg-white p-6 rounded-2xl border space-y-6' },
        h('div', { className: 'flex items-center justify-between border-b border-slate-700 pb-4 print:hidden' },
          h('button', { onClick: () => resetActiveJobState(), className: 'text-xs font-bold text-slate-300' }, '← Back to Queue'),
          h('button', {
            onClick: () => window.print(),
            className: 'flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 text-slate-950 font-extrabold text-xs'
          }, h(Printer, { className: 'w-4 h-4' }), 'Print / Save PDF')
        ),

        h('div', { className: 'flex flex-wrap justify-between items-start gap-4 border-b border-slate-700 pb-4' },
          h('div', null,
            h('div', { className: 'text-xs font-extrabold text-orange-400 uppercase tracking-wider' }, 'TRUE PITCH INSPECTION & MEASUREMENT REPORT'),
            h('h1', { className: 'text-xl font-extrabold text-white mt-1' }, activeJob.property_address),
            activeJob.homeowner_name && h('p', { className: 'text-xs text-slate-400' }, `Homeowner: ${activeJob.homeowner_name}`),
            activeJob.measurements?.inspectedBy && h('p', { className: 'text-xs text-slate-400' }, `Inspector: ${activeJob.measurements.inspectedBy}`)
          ),
          h('div', { className: 'text-right' },
            h('div', { className: 'text-2xl font-extrabold text-orange-400' }, `${activeJob.measurements?.totalSquares || '0.00'} SQ`),
            h('div', { className: 'text-xs text-slate-400' }, `Pitch: ${activeJob.measurements?.pitch || '-'}/12 • Waste: ${activeJob.measurements?.waste || '0'}%`)
          )
        ),

        h('div', { className: 'grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs' },
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Ridge / Hip'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.ridgeLf || 0} LF / ${activeJob.measurements?.hipLf || 0} LF`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Valleys'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.valleyLf || 0} LF`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Eaves / Rakes'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.eaveLf || 0} LF / ${activeJob.measurements?.rakeLf || 0} LF`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Step Flashing'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.stepFlashingLf || 0} LF`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Pipe Boots / Vents'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.pipeBootsCount || 0} Boots / ${activeJob.measurements?.ventsCount || 0} Vents`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Skylights / Chimneys'), h('div', { className: 'font-bold text-white mt-0.5' }, activeJob.measurements?.skylightsCount || 'None noted')),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Shingle Layers'), h('div', { className: 'font-bold text-white mt-0.5' }, `${activeJob.measurements?.shingleLayers || '1'} Layer`)),
          h('div', { className: 'p-3 rounded-xl bg-slate-900 border border-slate-800' }, h('div', { className: 'text-slate-400' }, 'Storm Finding'), h('div', { className: 'font-bold text-orange-400 mt-0.5' }, activeJob.measurements?.strikePreset || 'Not specified'))
        ),

        activeJob.measurements?.inspectorNotes && h('div', { className: 'p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs' },
          h('div', { className: 'font-bold text-orange-400 mb-1' }, 'Inspector Field Notes'),
          h('p', { className: 'text-slate-200 whitespace-pre-line' }, activeJob.measurements.inspectorNotes)
        ),

        h('div', { className: 'space-y-2' },
          h('h3', { className: 'text-xs font-extrabold uppercase tracking-wider text-orange-400' }, '12-Point Inspection Checklist Summary'),
          h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs' },
            TECH_STEPS.map((st) => {
              const status = activeJob.measurements?.stepStatuses?.[st.key] || 'Pending';
              return h('div', { key: st.key, className: 'p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-2' },
                h('span', { className: 'text-slate-200 font-medium truncate' }, st.title),
                h('span', { className: `text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${status.includes('Damage') ? 'bg-orange-500/20 text-orange-300' : 'bg-slate-800 text-slate-400'}` }, status)
              );
            })
          )
        ),

        jobPhotos.length > 0 && h('div', { className: 'space-y-3' },
          h('h3', { className: 'text-xs font-extrabold uppercase tracking-wider text-orange-400' }, `Photographic Evidence (${jobPhotos.length} Photos)`),
          h('div', { className: 'grid grid-cols-2 sm:grid-cols-3 gap-3' },
            jobPhotos.map((photo) => h('div', { key: photo.id, className: 'rounded-xl overflow-hidden border border-slate-700 bg-slate-900' },
              h('img', { src: photo.photo_url, alt: photo.step_title, className: 'w-full h-36 object-cover' }),
              h('div', { className: 'p-2 text-[11px] font-semibold text-slate-200' }, photo.step_title)
            ))
          )
        )
      )
    )
  );
}
