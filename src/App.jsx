import React, { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Home,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  Users,
  AlertTriangle,
  MapPin,
  Phone,
  Calendar,
  Eye,
  X,
  Check,
  ArrowRight,
  Info,
  Image as ImageIcon
} from 'lucide-react';

// Initialize Supabase Client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://lgqavtjvzckzxpxslpyy.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const ADMIN_EMAILS = ['truepitchdfw@gmail.com'];

// Complete 12-Step Field Technician Inspection Workflow with Visual Reference Diagrams
const INSPECTION_STEPS = [
  {
    id: 'mailbox',
    title: '1. Mailbox / Address Verification',
    category: 'Arrival & Front',
    minPhotos: 1,
    diagramType: 'mailbox',
    instruction: 'Take a clear photo of the mailbox or house numbers clearly showing the street address before walking the property.',
    checklist: ['Street numbers clearly legible', 'Good lighting, no glare']
  },
  {
    id: 'front_house',
    title: '2. Front of House Overview',
    category: 'Arrival & Front',
    minPhotos: 1,
    diagramType: 'front_house',
    instruction: 'Stand across the street or at the curb and capture the entire front elevation of the house from ground to roof ridge.',
    checklist: ['Full roofline visible', 'Front yard and driveway included']
  },
  {
    id: 'front_elevation',
    title: '3. Front Elevation & Window Seals',
    category: 'Ground Elevations',
    minPhotos: 2,
    diagramType: 'elevation_windows',
    instruction: 'Walk the front wall. Photograph window screens, trim, siding, and seals for hail hits or cracks.',
    checklist: ['Check window beading/seals', 'Check garage door & trim']
  },
  {
    id: 'right_elevation',
    title: '4. Right Elevation, Gutters & Downspouts',
    category: 'Ground Elevations',
    minPhotos: 2,
    diagramType: 'gutters_downspouts',
    instruction: 'Inspect the right side of the home. Photograph downspout dents, gutter aprons, siding, and window seals.',
    checklist: ['Photograph downspout dents at eye level', 'Check fascia and window screens']
  },
  {
    id: 'rear_elevation',
    title: '5. Rear Elevation & Patio/Fence',
    category: 'Ground Elevations',
    minPhotos: 2,
    diagramType: 'rear_elevation',
    instruction: 'Capture the full back elevation, rear windows, patio cover, and any damaged fencing or outdoor fixtures.',
    checklist: ['Full rear roofline', 'Rear window screens & trim']
  },
  {
    id: 'left_elevation',
    title: '6. Left Elevation & AC Condenser Unit',
    category: 'Ground Elevations',
    minPhotos: 2,
    diagramType: 'ac_unit',
    instruction: 'Inspect the left side wall and AC unit. Photograph any bent cooling fins on the AC condenser, plus gutters and siding.',
    checklist: ['Close-up of AC unit fins', 'Left wall siding & downspouts']
  },
  {
    id: 'roof_overview',
    title: '7. Roof Overview & Ridge Caps',
    category: 'Roof Surface',
    minPhotos: 2,
    diagramType: 'roof_overview',
    instruction: 'Safely access the roof. Take wide-angle shots showing the overall roof slopes, valleys, and ridge caps.',
    checklist: ['Capture front & rear slopes', 'Show ridge cap condition']
  },
  {
    id: 'soft_metals',
    title: '8. Roof Vents, Pipe Jacks & Soft Metals',
    category: 'Roof Surface',
    minPhotos: 2,
    diagramType: 'soft_metals',
    instruction: 'Photograph turtle vents, whirlybirds, chimney flashing, and plumbing pipe jacks to show hail spatter or dents.',
    checklist: ['Angle camera to catch dent shadows', 'Include rubber pipe boots']
  },
  {
    id: 'front_slope_test',
    title: '9. Front Slope 10x10 Test Square',
    category: 'Test Squares',
    minPhotos: 2,
    diagramType: 'test_square',
    instruction: 'Chalk a 10x10 ft square on the front slope. Circle hail hits and take one wide shot of the whole square plus one close-up.',
    checklist: ['10x10 chalk border visible', 'Clear count of circled hits']
  },
  {
    id: 'rear_slope_test',
    title: '10. Rear Slope 10x10 Test Square',
    category: 'Test Squares',
    minPhotos: 2,
    diagramType: 'test_square',
    instruction: 'Chalk a 10x10 ft square on the rear slope. Circle hail hits and capture both a full-square photo and close-up.',
    checklist: ['10x10 chalk border visible', 'Mark wind-creased shingles if present']
  },
  {
    id: 'pitch_gauge',
    title: '11. Roof Pitch Gauge / 24-Inch Bar',
    category: 'Measurements',
    minPhotos: 1,
    diagramType: 'pitch_bar',
    instruction: 'Place your pitch finder or 24-inch level bar flat on the main roof slope and photograph the pitch reading clearly.',
    checklist: ['Bar resting flat on shingle surface', 'Bubble/degree reading clearly visible']
  },
  {
    id: 'drip_edge_wrapup',
    title: '12. Drip Edge, Ice & Water & Final Notes',
    category: 'Measurements',
    minPhotos: 1,
    diagramType: 'drip_edge',
    instruction: 'Lift a shingle tab at the eave to verify drip edge, starter strip, and decking layers, then complete final inspection notes.',
    checklist: ['Show drip edge metal profile', 'Verify shingle layer count']
  }
];

// Built-in SVG Visual Reference Diagrams for Field Technicians
function StepGuideDiagram({ type }) {
  switch (type) {
    case 'mailbox':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <line x1="20" y1="125" x2="300" y2="125" stroke="#475569" strokeWidth="3" />
          <rect x="148" y="65" width="14" height="60" fill="#78350f" />
          <path d="M125 45 Q125 25 155 25 L195 25 Q210 25 210 45 L210 68 L125 68 Z" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
          <rect x="135" y="38" width="55" height="20" rx="3" fill="#0284c7" />
          <text x="162" y="52" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">1234</text>
          <rect x="20" y="15" width="95" height="36" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="1" />
          <text x="67" y="30" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">FRAME GUIDE</text>
          <text x="67" y="43" textAnchor="middle" fill="#e2e8f0" fontSize="8">Numbers in focus</text>
        </svg>
      );
    case 'front_house':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <line x1="15" y1="122" x2="305" y2="122" stroke="#22c55e" strokeWidth="2" />
          <polygon points="75,65 160,22 245,65" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
          <rect x="90" y="65" width="140" height="57" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
          <rect x="145" y="85" width="24" height="37" fill="#0f172a" stroke="#94a3b8" />
          <rect x="105" y="80" width="24" height="22" fill="#0284c7" opacity="0.6" />
          <rect x="188" y="80" width="28" height="42" fill="#475569" stroke="#94a3b8" />
          <path d="M55 20 L40 20 L40 120 L55 120" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
          <path d="M265 20 L280 20 L280 120 L265 120" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3,3" />
          <text x="160" y="14" textAnchor="middle" fill="#f59e0b" fontSize="9" fontWeight="bold">CAPTURE FULL RIDGE TO GROUND</text>
        </svg>
      );
    case 'elevation_windows':
    case 'rear_elevation':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <rect x="40" y="25" width="90" height="90" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <rect x="50" y="35" width="70" height="70" fill="#0284c7" opacity="0.35" stroke="#bae6fd" strokeWidth="1.5" />
          <line x1="85" y1="35" x2="85" y2="105" stroke="#bae6fd" strokeWidth="1.5" />
          <line x1="50" y1="70" x2="120" y2="70" stroke="#bae6fd" strokeWidth="1.5" />
          <circle cx="120" cy="42" r="10" fill="none" stroke="#ef4444" strokeWidth="2" />
          <line x1="130" y1="42" x2="165" y2="42" stroke="#ef4444" strokeWidth="1.5" />
          <text x="170" y="40" fill="#fca5a5" fontSize="9" fontWeight="bold">CHECK WINDOW SEALS</text>
          <text x="170" y="52" fill="#cbd5e1" fontSize="8">&amp; screen mesh tears</text>
          <text x="170" y="78" fill="#38bdf8" fontSize="9" fontWeight="bold">CHECK SIDING &amp; TRIM</text>
          <text x="170" y="90" fill="#cbd5e1" fontSize="8">Cracks or paint chips</text>
        </svg>
      );
    case 'gutters_downspouts':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <rect x="30" y="22" width="160" height="14" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="155" y="36" width="22" height="90" fill="#475569" stroke="#e2e8f0" strokeWidth="1.5" />
          <circle cx="166" cy="65" r="7" fill="#ef4444" opacity="0.4" stroke="#ef4444" strokeWidth="2" />
          <circle cx="163" cy="92" r="6" fill="#ef4444" opacity="0.4" stroke="#ef4444" strokeWidth="2" />
          <line x1="175" y1="65" x2="205" y2="55" stroke="#ef4444" strokeWidth="1.5" />
          <text x="208" y="55" fill="#fca5a5" fontSize="9" fontWeight="bold">DOWNSPOUT DENTS</text>
          <text x="208" y="68" fill="#cbd5e1" fontSize="8">Shoot at 45° angle</text>
          <text x="208" y="80" fill="#cbd5e1" fontSize="8">to show dent depth</text>
        </svg>
      );
    case 'ac_unit':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <rect x="45" y="30" width="95" height="85" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <line x1="55" y1="45" x2="130" y2="45" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="55" x2="130" y2="55" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="65" x2="130" y2="65" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="75" x2="130" y2="75" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="85" x2="130" y2="85" stroke="#64748b" strokeWidth="2" />
          <line x1="55" y1="95" x2="130" y2="95" stroke="#64748b" strokeWidth="2" />
          <circle cx="95" cy="70" r="16" fill="none" stroke="#f59e0b" strokeWidth="2" />
          <text x="160" y="55" fill="#fbbf24" fontSize="10" fontWeight="bold">AC CONDENSER FINS</text>
          <text x="160" y="72" fill="#e2e8f0" fontSize="8.5">Close-up of crushed or</text>
          <text x="160" y="84" fill="#e2e8f0" fontSize="8.5">hail-impacted aluminum fins</text>
        </svg>
      );
    case 'roof_overview':
    case 'soft_metals':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <polygon points="30,115 95,30 225,30 290,115" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <rect x="110" y="55" width="32" height="24" rx="2" fill="#475569" stroke="#f59e0b" strokeWidth="2" />
          <ellipse cx="195" cy="72" rx="14" ry="8" fill="#475569" stroke="#38bdf8" strokeWidth="2" />
          <rect x="191" y="52" width="8" height="20" fill="#94a3b8" />
          <text x="126" y="48" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="bold">BOX VENT</text>
          <text x="195" y="45" textAnchor="middle" fill="#38bdf8" fontSize="8" fontWeight="bold">PIPE JACK</text>
          <text x="160" y="130" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Capture hail dents on soft metal vents &amp; ridge</text>
        </svg>
      );
    case 'test_square':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <rect x="45" y="20" width="95" height="95" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6,4" />
          <circle cx="68" cy="42" r="5" fill="none" stroke="#facc15" strokeWidth="2" />
          <circle cx="110" cy="48" r="5" fill="none" stroke="#facc15" strokeWidth="2" />
          <circle cx="85" cy="68" r="5" fill="none" stroke="#facc15" strokeWidth="2" />
          <circle cx="118" cy="88" r="5" fill="none" stroke="#facc15" strokeWidth="2" />
          <circle cx="65" cy="95" r="5" fill="none" stroke="#facc15" strokeWidth="2" />
          <text x="92" y="130" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">10 FT x 10 FT CHALK SQUARE</text>
          <text x="160" y="48" fill="#facc15" fontSize="9.5" fontWeight="bold">CIRCLE HAIL HITS</text>
          <text x="160" y="65" fill="#e2e8f0" fontSize="8.5">1. Wide photo of whole box</text>
          <text x="160" y="80" fill="#e2e8f0" fontSize="8.5">2. Close-up of bruised granules</text>
        </svg>
      );
    case 'pitch_bar':
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <line x1="30" y1="115" x2="210" y2="35" stroke="#94a3b8" strokeWidth="4" />
          <rect x="75" y="68" width="95" height="12" transform="rotate(-24 75 68)" fill="#f59e0b" stroke="#ffffff" strokeWidth="1" />
          <circle cx="122" cy="54" r="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
          <text x="122" y="58" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">7/12</text>
          <text x="235" y="60" textAnchor="middle" fill="#fbbf24" fontSize="9.5" fontWeight="bold">24-INCH PITCH BAR</text>
          <text x="235" y="76" textAnchor="middle" fill="#e2e8f0" fontSize="8.5">Lay flat on slope &amp;</text>
          <text x="235" y="89" textAnchor="middle" fill="#e2e8f0" fontSize="8.5">show pitch gauge clearly</text>
        </svg>
      );
    case 'drip_edge':
    default:
      return (
        <svg viewBox="0 0 320 140" className="w-full h-36 bg-slate-900 rounded-lg border border-slate-700">
          <rect width="320" height="140" fill="#0f172a" />
          <line x1="40" y1="85" x2="170" y2="55" stroke="#64748b" strokeWidth="6" />
          <path d="M170 55 L182 55 L182 85" fill="none" stroke="#38bdf8" strokeWidth="3" />
          <path d="M135 62 Q155 35 180 42" fill="none" stroke="#f59e0b" strokeWidth="3" />
          <text x="215" y="45" fill="#fbbf24" fontSize="9" fontWeight="bold">LIFT EAVE SHINGLE</text>
          <text x="215" y="62" fill="#38bdf8" fontSize="9" fontWeight="bold">SHOW DRIP EDGE</text>
          <text x="215" y="78" fill="#cbd5e1" fontSize="8">&amp; starter strip presence</text>
        </svg>
      );
  }
}

export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Navigation View: 'inspector' | 'client' | 'admin'
  const [activeView, setActiveView] = useState('inspector');

  // Jobs / Inspections State
  const [inspections, setInspections] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [jobPhotos, setJobPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Step-by-Step Inspection Wizard State
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [inspectorNotes, setInspectorNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  // Client Request Form State
  const [clientForm, setClientForm] = useState({
    homeowner_name: '',
    property_address: '',
    phone: '',
    insurance_carrier: '',
    claim_number: '',
    notes: ''
  });
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  const fileInputRef = useRef(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        loadUserProfile(session.user);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        loadUserProfile(session.user);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function loadUserProfile(user) {
    try {
      const isHardcodedAdmin = ADMIN_EMAILS.includes((user.email || '').toLowerCase());
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      if (data) {
        const effectiveRole = isHardcodedAdmin ? 'admin' : (data.role || 'inspector');
        setProfile({ ...data, role: effectiveRole });
        setActiveView(effectiveRole === 'client' ? 'client' : 'inspector');
      } else {
        const fallbackRole = isHardcodedAdmin ? 'admin' : 'inspector';
        const newProfile = {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'User',
          role: fallbackRole
        };
        await supabase.from('profiles').upsert(newProfile);
        setProfile(newProfile);
        setActiveView(fallbackRole === 'client' ? 'client' : 'inspector');
      }
      await fetchInspections();
    } catch (err) {
      console.error('Profile load error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchInspections() {
    const { data, error } = await supabase
      .from('inspections')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setInspections(data);
    }
  }

  async function openJobWorkflow(job) {
    setSelectedJob(job);
    setInspectorNotes(job.inspector_notes || '');
    setCurrentStepIndex(0);
    await fetchJobPhotos(job.id);
  }

  async function fetchJobPhotos(inspectionId) {
    const { data, error } = await supabase
      .from('inspection_photos')
      .select('*')
      .eq('inspection_id', inspectionId)
      .order('created_at', { ascending: true });

    if (!error && data) {
      setJobPhotos(data);
    } else {
      setJobPhotos([]);
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    setAuthError('');
    setLoading(true);
    try {
      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } }
        });
        if (error) throw error;
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed');
      setLoading(false);
    }
  }

  async function handleClientSubmit(e) {
    e.preventDefault();
    if (!clientForm.property_address.trim()) return;
    setSubmittingRequest(true);
    setRequestSuccess(false);

    try {
      const payload = {
        homeowner_name: clientForm.homeowner_name || 'Homeowner',
        property_address: clientForm.property_address,
        address: clientForm.property_address,
        phone: clientForm.phone,
        insurance_carrier: clientForm.insurance_carrier,
        claim_number: clientForm.claim_number,
        notes: clientForm.notes,
        status: 'pending',
        created_by: session?.user?.id || null
      };

      const { error } = await supabase.from('inspections').insert([payload]);
      if (error) throw error;

      setClientForm({
        homeowner_name: '',
        property_address: '',
        phone: '',
        insurance_carrier: '',
        claim_number: '',
        notes: ''
      });
      setRequestSuccess(true);
      await fetchInspections();
    } catch (err) {
      alert('Error saving request: ' + err.message);
    } finally {
      setSubmittingRequest(false);
    }
  }

  async function handleStepPhotoUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length || !selectedJob) return;

    const currentStep = INSPECTION_STEPS[currentStepIndex];
    setUploading(true);

    try {
      for (const file of files) {
        const ext = file.name.split('.').pop() || 'jpg';
        const fileName = `${selectedJob.id}/${currentStep.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from('inspection-photos')
          .upload(fileName, file);

        let publicUrl = '';
        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from('inspection-photos')
            .getPublicUrl(fileName);
          publicUrl = urlData?.publicUrl || '';
        } else {
          // Fallback local preview URL if bucket permissions are restricted
          publicUrl = URL.createObjectURL(file);
        }

        const { error: dbError } = await supabase.from('inspection_photos').insert([
          {
            inspection_id: selectedJob.id,
            step_id: currentStep.id,
            category: currentStep.title,
            photo_url: publicUrl,
            uploaded_by: session?.user?.id || null
          }
        ]);

        if (dbError) {
          console.error('Photo DB record error:', dbError);
        }
      }

      await fetchJobPhotos(selectedJob.id);

      // Update job status to in_progress if still pending
      if (selectedJob.status === 'pending') {
        await supabase
          .from('inspections')
          .update({ status: 'in_progress' })
          .eq('id', selectedJob.id);
        setSelectedJob({ ...selectedJob, status: 'in_progress' });
        await fetchInspections();
      }
    } catch (err) {
      alert('Photo upload error: ' + err.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handleDeletePhoto(photoId) {
    await supabase.from('inspection_photos').delete().eq('id', photoId);
    if (selectedJob) {
      await fetchJobPhotos(selectedJob.id);
    }
  }

  async function handleSaveNotesAndComplete(markComplete = false) {
    if (!selectedJob) return;
    setSavingNotes(true);
    try {
      const updates = {
        inspector_notes: inspectorNotes,
        ...(markComplete ? { status: 'completed' } : {})
      };

      const { error } = await supabase
        .from('inspections')
        .update(updates)
        .eq('id', selectedJob.id);

      if (error) throw error;

      setSelectedJob({ ...selectedJob, ...updates });
      await fetchInspections();

      if (markComplete) {
        alert('Inspection marked as Completed!');
        setSelectedJob(null);
      }
    } catch (err) {
      alert('Could not save notes: ' + err.message);
    } finally {
      setSavingNotes(false);
    }
  }

  async function handleDeleteJob(jobId, e) {
    if (e) e.stopPropagation();
    if (!window.confirm('Delete this inspection job permanently?')) return;

    const { error } = await supabase.from('inspections').delete().eq('id', jobId);
    if (!error) {
      if (selectedJob?.id === jobId) setSelectedJob(null);
      await fetchInspections();
    } else {
      alert('Failed to delete job: ' + error.message);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 text-sm">Loading True Pitch...</p>
        </div>
      </div>
    );
  }

  // Login / Signup Screen
  if (!session) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center px-4 py-12">
        <div className="max-w-md w-full mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">True Pitch</h1>
              <p className="text-xs text-slate-400">Roof Inspection & Field Operations</p>
            </div>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/40 text-red-300 text-sm">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-500"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition"
            >
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
              className="text-xs text-amber-400 hover:underline"
            >
              {authMode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isAdmin = profile?.role === 'admin' || ADMIN_EMAILS.includes((session.user.email || '').toLowerCase());
  const currentStep = INSPECTION_STEPS[currentStepIndex];
  const stepPhotos = jobPhotos.filter((p) => p.step_id === currentStep?.id);

  // Calculate step completion counts
  const completedStepsCount = INSPECTION_STEPS.filter((step) =>
    jobPhotos.some((p) => p.step_id === step.id)
  ).length;

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-20">
      {/* Top Navigation Header */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-bold">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight">True Pitch</span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  {isAdmin ? 'ADMIN' : (profile?.role || 'INSPECTOR')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[160px] sm:max-w-xs">
                {session.user.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Role / Screen Switcher Tabs */}
        <div className="max-w-3xl mx-auto mt-3 grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setActiveView('inspector');
              setSelectedJob(null);
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              activeView === 'inspector'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Field Tech</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveView('client');
              setSelectedJob(null);
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              activeView === 'client'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>New Request</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveView('admin');
              setSelectedJob(null);
            }}
            className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
              activeView === 'admin'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>All Jobs ({inspections.length})</span>
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-5">
        {/* ========================================================= */}
        {/* VIEW 1: CLIENT / NEW INSPECTION REQUEST FORM              */}
        {/* ========================================================= */}
        {activeView === 'client' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <h2 className="text-lg font-bold mb-1">Submit Inspection Request</h2>
            <p className="text-xs text-slate-400 mb-5">
              Enter property details below to dispatch a field technician.
            </p>

            {requestSuccess && (
              <div className="mb-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm flex items-center justify-between">
                <span>Inspection request saved! It is now live in the Field Tech queue.</span>
                <button
                  type="button"
                  onClick={() => setActiveView('inspector')}
                  className="px-3 py-1 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs"
                >
                  Open Queue
                </button>
              </div>
            )}

            <form onSubmit={handleClientSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Property Address *
                </label>
                <input
                  type="text"
                  required
                  value={clientForm.property_address}
                  onChange={(e) => setClientForm({ ...clientForm, property_address: e.target.value })}
                  placeholder="123 Main St, Godley, TX 76044"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Homeowner Name
                  </label>
                  <input
                    type="text"
                    value={clientForm.homeowner_name}
                    onChange={(e) => setClientForm({ ...clientForm, homeowner_name: e.target.value })}
                    placeholder="Jane Smith"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={clientForm.phone}
                    onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                    placeholder="(817) 555-0199"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Insurance Carrier (Optional)
                  </label>
                  <input
                    type="text"
                    value={clientForm.insurance_carrier}
                    onChange={(e) => setClientForm({ ...clientForm, insurance_carrier: e.target.value })}
                    placeholder="State Farm, Allstate, etc."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Claim Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={clientForm.claim_number}
                    onChange={(e) => setClientForm({ ...clientForm, claim_number: e.target.value })}
                    placeholder="CLM-987654"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Access / Gate Code / Notes
                </label>
                <textarea
                  rows={3}
                  value={clientForm.notes}
                  onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })}
                  placeholder="Gate code, dog in backyard, storm date, etc."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingRequest}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm transition"
              >
                {submittingRequest ? 'Saving Request...' : 'Submit Inspection Request'}
              </button>
            </form>
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: FIELD TECHNICIAN STEP-BY-STEP WORKFLOW            */}
        {/* ========================================================= */}
        {activeView === 'inspector' && !selectedJob && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Field Inspection Queue</h2>
                <p className="text-xs text-slate-400">
                  Tap any property address to launch the 12-step visual photo guide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('client')}
                className="px-3 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Job</span>
              </button>
            </div>

            {inspections.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
                <p className="text-slate-300 font-medium mb-2">No inspection jobs yet</p>
                <p className="text-xs text-slate-400 mb-4">
                  Create a new inspection request to start the step-by-step field guide.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('client')}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
                >
                  Create First Job
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {inspections.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => openJobWorkflow(job)}
                    className="bg-slate-900 hover:bg-slate-800/80 border border-slate-800 rounded-2xl p-4 cursor-pointer transition flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            job.status === 'completed'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : job.status === 'in_progress'
                              ? 'bg-amber-500/20 text-amber-400'
                              : 'bg-sky-500/20 text-sky-400'
                          }`}
                        >
                          {job.status || 'pending'}
                        </span>
                        <span className="text-xs text-slate-400 truncate">
                          {job.homeowner_name || 'Homeowner'}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white truncate">
                        {job.property_address || job.address}
                      </h3>
                      {job.notes && (
                        <p className="text-xs text-slate-400 truncate mt-1">{job.notes}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteJob(job.id, e)}
                          className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                          title="Delete Job"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* ACTIVE 12-STEP VISUAL INSPECTION WIZARD                   */}
        {/* ========================================================= */}
        {activeView === 'inspector' && selectedJob && (
          <div className="space-y-4">
            {/* Job Top Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="flex items-center gap-1 text-xs font-semibold text-amber-400 hover:underline"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to Job List</span>
                </button>
                <span className="text-xs font-semibold text-slate-400">
                  {completedStepsCount} / {INSPECTION_STEPS.length} Steps with Photos
                </span>
              </div>

              <h2 className="font-bold text-base text-white">
                {selectedJob.property_address || selectedJob.address}
              </h2>
              <p className="text-xs text-slate-400">
                {selectedJob.homeowner_name} {selectedJob.phone ? `• ${selectedJob.phone}` : ''}
              </p>

              {/* Horizontal Scrollable Step Pill Strip (Tap ANY step directly!) */}
              <div className="mt-4 flex gap-1.5 overflow-x-auto pb-2">
                {INSPECTION_STEPS.map((step, idx) => {
                  const hasPhotos = jobPhotos.some((p) => p.step_id === step.id);
                  const isCurrent = idx === currentStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setCurrentStepIndex(idx)}
                      className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border transition flex items-center gap-1.5 ${
                        isCurrent
                          ? 'bg-amber-500 text-slate-950 border-amber-400'
                          : hasPhotos
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <span>Step {idx + 1}</span>
                      {hasPhotos && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Current Step Visual Guide & Camera Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {currentStep.category} • Step {currentStepIndex + 1} of {INSPECTION_STEPS.length}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                  {stepPhotos.length} / {currentStep.minPhotos} Required Photos
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{currentStep.title}</h3>

              {/* Visual Reference Diagram */}
              <div>
                <p className="text-[11px] font-semibold text-slate-400 uppercase mb-1.5">
                  Visual Reference Guide
                </p>
                <StepGuideDiagram type={currentStep.diagramType} />
              </div>

              {/* Plain-English Instructions & Checklist */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <p className="text-sm text-slate-200 leading-relaxed">{currentStep.instruction}</p>
                <div className="pt-1 space-y-1">
                  {currentStep.checklist.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photo Capture / Multi-Upload Button */}
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  capture="environment"
                  onChange={handleStepPhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <Camera className="w-5 h-5" />
                  <span>
                    {uploading
                      ? 'Uploading Photos...'
                      : `Take / Upload Photo for Step ${currentStepIndex + 1}`}
                  </span>
                </button>
              </div>

              {/* Uploaded Photos for This Step */}
              {stepPhotos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                  {stepPhotos.map((photo) => (
                    <div
                      key={photo.id}
                      className="relative group rounded-xl overflow-hidden border border-slate-700 aspect-square bg-slate-950"
                    >
                      <img
                        src={photo.photo_url}
                        alt={currentStep.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleDeletePhoto(photo.id)}
                        className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-slate-950/80 text-red-400 hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Previous / Next Step Navigation Buttons */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentStepIndex === 0}
                  onClick={() => setCurrentStepIndex((prev) => Math.max(0, prev - 1))}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white font-semibold text-sm flex items-center justify-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Step</span>
                </button>

                {currentStepIndex < INSPECTION_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentStepIndex((prev) => Math.min(INSPECTION_STEPS.length - 1, prev + 1))
                    }
                    className="flex-1 py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-1.5"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSaveNotesAndComplete(true)}
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Finish Inspection</span>
                  </button>
                )}
              </div>
            </div>

            {/* Field Findings & Completion Notes */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <label className="block text-xs font-bold uppercase text-slate-400">
                Technician Roof & Hail Findings Notes
              </label>
              <textarea
                rows={3}
                value={inspectorNotes}
                onChange={(e) => setInspectorNotes(e.target.value)}
                placeholder="Record hail hits per square, shingle type (3-tab vs architectural), drip edge, and recommended scope..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={savingNotes}
                  onClick={() => handleSaveNotesAndComplete(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
                >
                  {savingNotes ? 'Saving...' : 'Save Notes'}
                </button>
                <button
                  type="button"
                  disabled={savingNotes}
                  onClick={() => handleSaveNotesAndComplete(true)}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950"
                >
                  Mark Job Complete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 3: ALL JOBS / ADMIN MANAGEMENT & DELETE              */}
        {/* ========================================================= */}
        {activeView === 'admin' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">All Inspection Jobs</h2>
                <p className="text-xs text-slate-400">
                  Manage active requests, open reports, or delete jobs.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {inspections.map((job) => (
                <div
                  key={job.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div
                    onClick={() => {
                      setActiveView('inspector');
                      openJobWorkflow(job);
                    }}
                    className="min-w-0 flex-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-amber-400">
                        {job.status || 'pending'}
                      </span>
                      <span className="text-xs text-slate-400">{job.homeowner_name}</span>
                    </div>
                    <h3 className="font-bold text-sm text-white truncate">
                      {job.property_address || job.address}
                    </h3>
                    {job.inspector_notes && (
                      <p className="text-xs text-slate-400 truncate mt-1">
                        Notes: {job.inspector_notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView('inspector');
                        openJobWorkflow(job);
                      }}
                      className="px-3 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
                    >
                      Open
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteJob(job.id, e)}
                      className="p-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-400"
                      title="Delete Job"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
