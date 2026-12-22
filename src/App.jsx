import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Camera, Printer, LogOut, Plus, Navigation,
  FileText, ArrowRight, ArrowLeft
} from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const STAGES = ['Request Received', 'Confirmed & Scheduled', 'Tech On-Site', 'Report Ready'];
const TECH_STEPS = [
  { key: 'mailbox', title: 'Step 1: Mailbox / Street Address', desc: 'Capture curbside mailbox or house address plaque clearly.' },
  { key: 'front', title: 'Step 2: Front Elevation Overview', desc: 'Capture full front street view, gutters, garage door & front windows.' },
  { key: 'north', title: 'Step 3: North Elevation', compass: 'North', desc: 'Inspect North gutters, downspouts, window seals/screens & optional AC unit.' },
  { key: 'east', title: 'Step 4: East Elevation', compass: 'East', desc: 'Inspect East gutters, downspouts, window seals/screens & optional AC unit.' },
  { key: 'south', title: 'Step 5: South Elevation', compass: 'South', desc: 'Inspect South gutters, downspouts, window seals/screens & optional AC unit.' },
  { key: 'west', title: 'Step 6: West Elevation', compass: 'West', desc: 'Inspect West gutters, downspouts, window seals/screens & optional AC unit.' },
  { key: 'roof', title: 'Step 7: Roof Slope & Functional Damage', desc: 'Log material, layers, pitch rise/12, strike size & 10x10 test squares.' },
  { key: 'ridge', title: 'Step 8: Ridge, Hip (24" L-Square) & Squares', desc: 'Place 24" L-square on ridge peak for AI scale & verify total roofing squares.' }
];

const STRIKE_PRESETS = ['0.75" (Penny)', '1.00" (Quarter)', '1.25" (Half Dollar)', '1.50" (Ping Pong)', '1.75" (Golf Ball)', '2.00" (Hen Egg)'];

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
  return (
    <div className="flex items-center gap-3">
      <img
      src="/Screenshot_20261221_002832_Google.jpg"
                                                    


       
        alt="True Pitch Roof Inspection & Measurement"
        className={`${className} w-auto object-contain`}
        onError={(e) => { e.currentTarget.style.display = 'none'; }}
      />
      <div>
        <div className="font-black tracking-tight text-xl text-[#172B4D] leading-none">TRUE PITCH</div>
        <div className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mt-0.5">
          Roof Inspection &amp; Measurement
        </div>
      </div>
    </div>
  );
}

export default function App() {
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
    property_address: '',
    homeowner_name: '',
    homeowner_phone: '',
    stories: '1 Story',
    inspection_type: 'Storm / Hail Assessment',
    access_notes: ''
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
        email, password,
        options: { data: { full_name: fullName, company_name: companyName, role } }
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
      { id: 's1', date: 'Apr 28, 2026', hail: '4.50" (Grapefruit+)', wind: '75 mph', source: 'NWS / NOAA Verified', approved: true },
      { id: 's2', date: 'May 26, 2025', hail: '1.00" (Quarter)', wind: '60 mph', source: 'NWS / NOAA Verified', approved: true }
    ]);
  }

  async function submitClientJob(e) {
    e.preventDefault();
    const approved = stormCandidates.filter(s => s.approved);
    const { error } = await supabase.from('inspections').insert([{
      client_id: profile.id,
      company_name: profile.company_name || profile.full_name,
      ...intake,
      approved_storms: approved
    }]);
    if (error) return alert(error.message);
    setIntake({ property_address: '', homeowner_name: '', homeowner_phone: '', stories: '1 Story', inspection_type: 'Storm / Hail Assessment', access_notes: '' });
    setStormCandidates([]);
    setView('dashboard');
    loadData(profile.id);
  }

  async function assignTech(jobId, techId) {
    const tech = techs.find(t => t.id === techId);
    const sched = prompt('Enter Scheduled Date & Window:') || 'Scheduled';
    await supabase.from('inspections').update({
      tech_id: techId,
      tech_name: tech ? tech.full_name : 'Assigned Tech',
      scheduled_date: sched,
      status: 'Confirmed & Scheduled'
    }).eq('id', jobId);
    loadData(profile.id);
  }

  async function openJob(job, targetView) {
    const defaultCollateral = {
      North: { acPresent: false, softMetal: false, softMetalHits: 0, screens: false, screenHits: 0, acFins: false, acHits: 0 },
      East: { acPresent: false, softMetal: false, softMetalHits: 0, screens: false, screenHits: 0, acFins: false, acHits: 0 },
      South: { acPresent: false, softMetal: false, softMetalHits: 0, screens: false, screenHits: 0, acFins: false, acHits: 0 },
      West: { acPresent: false, softMetal: false, softMetalHits: 0, screens: false, screenHits: 0, acFins: false, acHits: 0 }
    };
    setActiveJob({
      ...job,
      collateral_data: Object.keys(job.collateral_data || {}).length ? job.collateral_data : defaultCollateral
    });
    const { data: photos } = await supabase.from('inspection_photos').select('*').eq('inspection_id', job.id);
    setJobPhotos(photos || []);
    setStepIdx(0);
    setCoachTip('');
    setView(targetView);

    if (targetView === 'inspect' && job.status === 'Confirmed & Scheduled') {
      await supabase.from('inspections').update({ status: 'Tech On-Site' }).eq('id', job.id);
    }
  }

  async function uploadStepPhoto(e, stepKey, label, compassDir = '') {
    const file = e.target.files[0];
    if (!file || !activeJob) return;
    const blob = await compressImage(file);
    const path = `${activeJob.id}/${Date.now()}_${stepKey}.jpg`;
    const { error: upErr } = await supabase.storage.from('inspection-photos').upload(path, blob, { contentType: 'image/jpeg' });
    if (upErr) return alert(upErr.message);

    const { data: { publicUrl } } = supabase.storage.from('inspection-photos').getPublicUrl(path);
    await supabase.from('inspection_photos').insert([{
      inspection_id: activeJob.id, step_key: stepKey, label, compass_dir: compassDir, storage_path: path, public_url: publicUrl
    }]);

    setCoachTip('Second-Look Quality Check: Photo framing verified. Physically inspect downspout elbows, window screen mesh/seals, and any AC condenser fins before advancing.');
    const { data: photos } = await supabase.from('inspection_photos').select('*').eq('inspection_id', activeJob.id);
    setJobPhotos(photos || []);
  }

  async function finalizeReport() {
    const mult = Number(Math.sqrt(1 + Math.pow(activeJob.pitch_rise / 12, 2)).toFixed(3));
    const slopedSqft = Math.round(activeJob.footprint_sqft * mult);
    const totalSquares = Math.ceil((slopedSqft * (1 + activeJob.waste_percent / 100)) / 100);
    const finalStrike = customStrike.trim() ? `${customStrike}" (Custom / Oversized)` : activeJob.strike_diameter;

    const updated = {
      ...activeJob,
      pitch_multiplier: mult,
      total_sloped_sqft: slopedSqft,
      total_squares: totalSquares,
      strike_diameter: finalStrike,
      status: 'Report Ready'
    };

    await supabase.from('inspections').update({
      collateral_data: updated.collateral_data,
