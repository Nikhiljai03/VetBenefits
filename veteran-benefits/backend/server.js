// ============================================================
// VETERAN BENEFITS ELIGIBILITY API — server.js
// Stack: Node.js + Express + sql.js (pure JS, no native build)
// ============================================================

const express   = require('express');
const cors      = require('cors');
const { v4: uuidv4 } = require('uuid');
const initSqlJs = require('sql.js');
const path      = require('path');
const fs        = require('fs');
const crypto    = require('crypto');

const app     = express();
const PORT    = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'veteran_benefits.db');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/build')));

// ── DB helpers ───────────────────────────────────────────────
let db;

function saveDB() {
  try {
    const data = db.export();
    fs.writeFileSync(DB_PATH, Buffer.from(data));
  } catch(e) { console.error('saveDB error:', e.message); }
}

// Execute a single SQL statement safely
function exec1(sql) {
  try { db.run(sql); } catch(e) { /* ignore DDL "already exists" */ }
}

// Query → array of plain objects
function qAll(sql, params) {
  try {
    const r = params ? db.exec(sql, params) : db.exec(sql);
    if (!r || !r.length) return [];
    return r[0].values.map(row => {
      const obj = {};
      r[0].columns.forEach((c, i) => { obj[c] = row[i]; });
      return obj;
    });
  } catch(e) { console.error('qAll:', e.message, '|', sql.slice(0,60)); return []; }
}

function qOne(sql, params) { return qAll(sql, params)[0] || null; }

function run(sql, params) {
  try { db.run(sql, params); saveDB(); }
  catch(e) { console.error('run:', e.message); throw e; }
}

// ── Schema (run each statement individually) ─────────────────
function createSchema() {
  const ddl = [
    `CREATE TABLE IF NOT EXISTS schemes (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
      authority TEXT, description TEXT NOT NULL, amount_info TEXT,
      governing_rule TEXT, application_url TEXT, is_active INTEGER DEFAULT 1,
      created_at TEXT, updated_at TEXT)`,
    `CREATE TABLE IF NOT EXISTS required_documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      scheme_id TEXT NOT NULL, doc_order INTEGER NOT NULL,
      document TEXT NOT NULL, is_mandatory INTEGER DEFAULT 1, note TEXT)`,
    `CREATE TABLE IF NOT EXISTS veteran_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL UNIQUE, branch TEXT, rank_category TEXT,
      service_years TEXT, discharge_type TEXT, gallantry_award TEXT,
      pension_status TEXT, disability_status TEXT, disability_pct TEXT,
      is_kia INTEGER DEFAULT 0, is_ww2 INTEGER DEFAULT 0,
      is_training_disabled INTEGER DEFAULT 0, needs_attendant INTEGER DEFAULT 0,
      age_range TEXT, housing_need INTEGER DEFAULT 0,
      employment_seeking INTEGER DEFAULT 0, has_spouse INTEGER DEFAULT 0,
      has_children INTEGER DEFAULT 0, has_disabled_child INTEGER DEFAULT 0,
      is_widow INTEGER DEFAULT 0, submitted_at TEXT, ip_hash TEXT)`,
    `CREATE TABLE IF NOT EXISTS eligibility_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id TEXT NOT NULL, scheme_id TEXT NOT NULL,
      matched_at TEXT, UNIQUE(session_id, scheme_id))`,
    `CREATE TABLE IF NOT EXISTS analytics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_type TEXT, session_id TEXT, payload TEXT, created_at TEXT)`,
  ];
  ddl.forEach(exec1);
}

// ── Seed all 39 schemes ───────────────────────────────────────
function seedSchemes() {
  const count = qOne("SELECT COUNT(*) as c FROM schemes");
  if (count && count.c > 0) { console.log('✅ DB already seeded:', count.c, 'schemes'); return; }

  console.log('🌱 Seeding schemes...');

  const insertScheme = (id, name, category, authority, description, amount_info, url) => {
    try {
      db.run(
        `INSERT OR IGNORE INTO schemes (id,name,category,authority,description,amount_info,application_url,is_active,created_at,updated_at)
         VALUES (?,?,?,?,?,?,?,1,'2026-01-01','2026-01-01')`,
        [id, name, category, authority||'', description, amount_info||null, url||null]
      );
    } catch(e) { console.error('insertScheme err', id, e.message); }
  };

  const insertDoc = (scheme_id, order, document) => {
    try {
      db.run(
        `INSERT OR IGNORE INTO required_documents (scheme_id,doc_order,document) VALUES (?,?,?)`,
        [scheme_id, order, document]
      );
    } catch(e) {}
  };

  // ── SCHEMES ──────────────────────────────────────────────
  insertScheme('001','Service / Retiring Pension','Pension','DESW / PCDA (Pensions) Allahabad',
    'Core monthly pension = 50% of last basic pay. Revised under OROP-3 w.e.f. 01.07.2024.',
    '{"officer":"₹72,370–₹1,12,050+/month","jco":"₹39,350+/month","or":"₹21,785–₹23,050/month"}',null);

  insertScheme('002','One Rank One Pension (OROP)','Pension','DESW, MoD',
    'Equalises pension across retirement eras for same rank & qualifying service. Revised w.e.f. 01.07.2024. Arrears: ₹70,000–₹5,05,000 depending on rank.',null,null);

  insertScheme('003','Disability Pension','Pension','DESW / PCDA (Pensions)',
    'Service Element + Disability Element. Total up to 80% of last basic pay. Fully exempt from Income Tax (Sec 10(14)). No minimum service if disability is attributable/aggravated.',null,null);

  insertScheme('004','War Injury Pension','Pension','DESW',
    'Highest-rate pension for disabilities from enemy action / counter-insurgency. 100% war disability invalided out = 100% of last emoluments.',null,null);

  insertScheme('005','Invalid Pension','Pension','DESW',
    'Pension for NANA disability invalided out. 10-year minimum service removed (DESW Letter 16.07.2020) for service on/after 04.01.2019.',null,null);

  insertScheme('006','Liberalized Family Pension (LFP)','Pension','KSB / DESW',
    'Full last pay drawn as pension for families of personnel killed in action or died during operations. War widows also get KSB Rail Travel Concession ID Card.',null,null);

  insertScheme('007','Gallantry Award Pension & Tax Exemption','Pension','KSB / Income Tax Dept',
    'Additional monthly pension for gallantry award winners. Complete Income Tax exemption under Sec 10(18) on all pension income. Extends to families.',null,null);

  insertScheme('008','World War II Veteran Pension','Pension','State Sainik Kalyan / KSB',
    '₹15,000/month for lifetime for WWII veterans and widows not drawing pension from any other source.',
    '{"all":"₹15,000/month"}',null);

  insertScheme('009','ECHS Healthcare Scheme','Healthcare','ECHS Central Organisation, MoD',
    'Comprehensive healthcare via 433+ polyclinics and empanelled hospitals. Cashless treatment. Lifetime Smart Card. One-time contribution: ₹30,000–₹1,20,000.',null,null);

  insertScheme('010','CSD Facilities','Concessions','Directorate of Canteen Services',
    'Subsidised groceries, electronics, and vehicles. Officers: car per 8-year cycle. JCOs: 5 cars lifetime. ORs: 4 cars lifetime. Lifetime Smart Card.',null,null);

  insertScheme('011','PM Scholarship Scheme (PMSS)','Education','KSB',
    '5,500 scholarships/year for wards of ESM pursuing first professional degree. Boys: ₹2,500/month. Girls: ₹3,000/month. Priority to KIA wards.',
    '{"boys":"₹2,500/month","girls":"₹3,000/month"}','https://ksb.gov.in');

  insertScheme('012','KSB Reserved Medical/Dental Seats','Education','KSB / Ministry of Health',
    '42 MBBS + 3 BDS seats reserved annually for wards of defence personnel as GoI nominees.',null,'https://ksb.gov.in');

  insertScheme('013','Employment Reservation (Group C & D)','Employment','DGR / DESW',
    '14.5% in Group C posts; 24.5% in Group D posts (Central Govt / PSBs / CPSUs). Age relaxation: 3 yrs general, 8 yrs OBC, 13 yrs SC/ST.',null,null);

  insertScheme('014','DGR Resettlement & Skill Development','Employment','DGR',
    'Free training for civilian careers. Tipper scheme, CNG stations, Mother Dairy booths, security agency empanelment. Free SWAYAM/NPTEL/Coursera from 2025.',null,'https://dgrindia.gov.in');

  insertScheme('015','AWHO Housing Scheme','Housing','AWHO HQ, New Delhi',
    'Residential colonies by Army Welfare Housing Organisation at subsidised cost. Army only. Priority to disabled soldiers and war widows.',null,null);

  insertScheme('016','Army Group Insurance Fund (AGIF)','Financial','AGIF, New Delhi',
    'Compulsory group insurance for Army personnel. Life insurance, disability grant, educational assistance for children of deceased, retirement benefit.',null,null);

  insertScheme('017','KSB Monthly Financial Assistance','Financial','KSB / Zila Sainik Boards',
    '₹8,000/month to non-pensioner ESM and widows above 65 (doubled w.e.f. Nov 2025). ₹3,000/month per orphan child.',
    '{"esm":"₹8,000/month","orphan":"₹3,000/month"}',null);

  insertScheme('018','KSB House Repair Grant','Housing','KSB (Armed Forces Flag Day Fund)',
    'One-time grant of ₹20,000 for house repair for ESM/widows. Subject to fund availability.',
    '{"all":"₹20,000 one-time"}',null);

  insertScheme('019','KSB Funeral Grant','Financial','KSB / Zila Sainik Boards',
    '₹8,000 one-time grant to ESM families for funeral expenses. Apply within 30 days of death.',
    '{"all":"₹8,000 one-time"}',null);

  insertScheme('019A',"KSB Daughter's Marriage Grant",'Financial','KSB / Zila Sainik Boards (AFFDF)',
    '₹1,00,000 per daughter for marriage (doubled from ₹50,000 w.e.f. Nov 2025). Up to two daughters.',
    '{"all":"₹1,00,000 per daughter"}',null);

  insertScheme('020','KSB Serious Disease Grant','Financial','KSB (AFFD Fund)',
    'One-time or recurring grant for non-pensioner ESM suffering from serious diseases (cancer, kidney failure, heart disease, paralysis, etc.).',null,null);

  insertScheme('020A','KSB Vocational Training Grant for Widows','Employment','KSB / Zila Sainik Boards',
    '₹50,000 one-time assistance to widows of ESM (up to Havildar rank) for vocational training course.',
    '{"all":"₹50,000 one-time"}',null);

  insertScheme('020B','KSB Mobility Equipment Grant','Financial','KSB / Zila Sainik Boards',
    'Assistance for modified scooters/mobility equipment for ESM with 50%+ disability.',null,null);

  insertScheme('020C','KSB Disabled Children Grant','Financial','KSB / Zila Sainik Boards',
    'Annual grant of ₹36,000 (₹3,000/month) for disabled children of ESM up to JCO rank.',
    '{"all":"₹36,000/year (₹3,000/month)"}',null);

  insertScheme('021','KSB Education Grant','Education','KSB / Zila Sainik Boards',
    '₹2,000/month per child up to graduation for up to two dependents (doubled w.e.f. Nov 2025). Widows: extended to 2-year PG course.',
    '{"all":"₹2,000/month per child"}',null);

  insertScheme('021A','KSB Medical Grant (Non-Pensioners)','Financial','KSB / Zila Sainik Boards',
    'Annual grant up to ₹50,000 for medical expenses for non-pensioner ESM up to Havildar rank.',
    '{"all":"Up to ₹50,000/year"}',null);

  insertScheme('022','Rail Travel Concession (KSB ID Card)','Concessions','KSB Secretariat',
    'KSB issues rail travel concession identity cards to war widows. General ESM eligible through Railway rules for defence pensioners.',null,null);

  insertScheme('024','SWAYAM/NPTEL/Coursera for Veterans','Employment','DGR / DESW in partnership with MOE',
    'Free and subsidised access to online courses via MoUs (from 2025). Platforms: SWAYAM, NPTEL, Coursera. Covers civilian skill bridging.',null,null);

  insertScheme('025','Ordinary Family Pension (OFP)','Pension','DESW / PCDA (Pensions) Allahabad',
    'Standard monthly pension for family of ESM who dies after retirement (non-battle). First 10 yrs or till age 67: 50% of last pay. Thereafter: 30%.',
    '{"first_10_yrs":"50% of last pay","thereafter":"30% of last pay"}',null);

  insertScheme('026','Special Family Pension (SFP)','Pension','DESW / PCDA (Pensions)',
    'Higher rate than OFP — for families of ESM who died from service-attributable causes. 60% of last pay for spouse.',
    '{"spouse":"60% of last pay"}',null);

  insertScheme('027','Constant Attendant Allowance (CAA)','Pension','DESW',
    '₹8,438/month (revised w.e.f. 01.01.2024) for 100% disabled ESM requiring constant attendance. Tax-exempt.',
    '{"all":"₹8,438/month"}',null);

  insertScheme('028','SPARSH Portal Registration','Administration','DESW / PCDA',
    'Mandatory digital pension management platform for all defence pensioners (post-2021). Digital Life Certificate, PPO management, grievance redressal.',
    null,'https://sparsh.defencepension.gov.in');

  insertScheme('029','Sainik Rest Houses (SRH)','Concessions','KSB / Zila Sainik Boards',
    'Affordable transit accommodation (₹100–₹500/night) across India exclusively for ESM and families.',null,null);

  insertScheme('030','Regimental / Corps Welfare Funds','Financial','Individual Regimental Centres',
    'Each regiment/corps maintains welfare funds: distress grants (₹5,000–₹50,000), education support, widow welfare, medical assistance.',null,null);

  insertScheme('031','Veer Nari State Welfare Packages','Welfare','State Sainik Kalyan Vibhags + KSB',
    'State-level benefits for war widows. Rajasthan: ₹10,000/month extra; Punjab: free plot; Haryana: ₹10,000/month + free housing plot.',null,null);

  insertScheme('032','Income Tax Benefits for Veterans','Taxation','Income Tax Dept / Ministry of Finance',
    'Sec 10(14): Disability pension fully exempt. Sec 10(18): Gallantry pension fully exempt. Sec 10(19): Family pension (KIA) fully exempt. ₹50,000 standard deduction.',null,null);

  insertScheme('033','Navy/Air Force Housing (NWHO/AFNHB)','Housing','NWHO / AFNHB',
    'Navy: NWHO residential colonies. Air Force: AFNHB/Station Housing Boards. Priority to disabled ESM and war widows. Subsidised cooperative model.',null,'https://nwho.in');

  insertScheme('034','Disabled ESM Employment Sub-Quota (4.5%)','Employment','DGR / DESW / DoPT',
    '4.5% sub-quota within ESM employment quota for service-disabled ESM and dependents of KIA. Age relaxation up to 10–15 years over civilian limits.',null,null);

  // ── DOCUMENTS ────────────────────────────────────────────────
  const D = (sid, docs) => docs.forEach((d, i) => insertDoc(sid, i+1, d));

  D('001',['Discharge Certificate / Release Certificate','Pension Payment Order (PPO)','Service Book / Record of Service','Aadhaar Card','Bank Account Passbook (nationalised bank)','Last Pay Certificate','Rank Certificate','Passport-size photographs (2)']);
  D('002',['Existing PPO','OROP Application Form (from Record Office or PCDA website)','Aadhaar Card','Bank Account Details','Service Details Certificate']);
  D('003',['Medical Board Proceedings (from service hospital)','Disability Certificate (Medical Board)','Discharge Certificate','Records showing disability arose from / during service','PPO (if already issued)','Service Medical Records','Hospital treatment records','Aadhaar Card','Bank Account Details']);
  D('004',['Medical Board Report (war injury classification)','Battle Casualty Certificate / Operation Certificate','Command Certificate','Discharge Certificate','PPO Application','Aadhaar Card','Bank Account Details','Medical Records (from service hospital)']);
  D('005',['Medical Board Proceedings (NANA finding)','Discharge Certificate (Medical category)','Service Records','PPO Application','Aadhaar Card','Bank Account Details']);
  D('006',['Battle Casualty / Killed in Action Certificate','Death Certificate','PPO','Marriage Certificate','Aadhaar Card (widow)','Bank Account Details','KSB Registration',"Children's Birth Certificates (if applicable)",'Command Certificate']);
  D('007',['Gallantry Award Certificate / Gazette Notification','Discharge Certificate','PPO','Aadhaar Card','Bank Account Details','ITR Form (mark exempt income under Sec 10(18))']);
  D('008',['WWII Service Proof / Army Records','No Other Pension Declaration (affidavit)','Age Proof','Aadhaar Card','Bank Account Details','Application Form (available at ZSB — no cost)','Residential Proof']);
  D('009',['PPO (attested by bank/treasury)','Discharge Certificate','Aadhaar Card','Proof of Address','Marriage Certificate (spouse)',"Children's Birth Certificates","Parents' Residence / Dependency Proof",'Passport-size photographs (applicant + each dependent)','Completed ECHS Enrolment Form','Bank Account Details']);
  D('010',['CSD Smart Card (lifetime)','Discharge Certificate','PPO','Aadhaar Card','Passport-size photograph']);
  D('011',["ESM's Discharge Certificate",'PPO',"Student's College Admission Letter",'Marksheets (10th, 12th / last qualifying exam)',"Student's Aadhaar Card","Student's Bank Account (Aadhaar-linked)","ESM's Aadhaar Card",'Relationship Proof (Birth Certificate)','Bonafide Certificate from institution','Course fee receipt']);
  D('012',['ESM Certificate from KSB (apply before NEET counselling)','Discharge Certificate','PPO','NEET Score Card / Rank Letter','All Marksheets','Aadhaar Card','Relationship Proof','NOC from KSB']);
  D('013',['ESM Identity Card (Discharge Book from Record Office)','Discharge Certificate','Service Certificate','Disability Certificate (for 4.5% sub-quota)','Age Proof','Caste Certificate (if applicable)','NOC from previous employer','Aadhaar Card','Educational Qualification certificates']);
  D('014',['Discharge Certificate','ESM ID Card','Educational Qualifications','Service Record','Aadhaar Card','Application through nearest Zila Sainik Board (ZSB) or DGR portal','Bank Account Details']);
  D('015',['ESM Certificate from Record Office','Discharge Certificate','PPO','Aadhaar Card','AWHO Application Form','Income Certificate','Bank Statement (last 6 months)','Passport-size Photographs','Property ownership proof (no other government allotment)']);
  D('016',['Discharge Certificate / Death Certificate','PPO','AGIF Membership Details / Policy Number','Nomination Form / Nominee ID','Bank Account Details','Medical Certificate (disability claims)','Aadhaar Card']);
  D('017',['Non-Pension Certificate / No PPO Declaration','ESM Discharge Certificate','Age Proof (65+)','Aadhaar Card','Bank Account Details','Income Declaration (self-declaration)','Residence Proof','ZSB Recommendation Letter']);
  D('018',['ESM / War Widow ID Card','Discharge Certificate','House Ownership / Occupancy Proof','Application Form (through nearest ZSB)','Income Certificate','Aadhaar Card','Photographs of damage']);
  D('019',['Death Certificate of ESM','ESM Discharge Certificate','Relationship Proof (spouse / NOK)','Aadhaar Card (applicant)','Bank Account Details','Application through nearest ZSB']);
  D('019A',['ESM / War Widow ID Card','Discharge Certificate','Marriage invitation card / registration',"Daughter's Birth Certificate / Relationship Proof",'Non-Pension Certificate','Aadhaar Card','Bank Account Details','Application Form (through ZSB)']);
  D('020',['Medical Certificate from Govt Hospital (disease confirmation)','Hospital Treatment Records / Bills','ESM Discharge Certificate','Non-Pension Certificate','Aadhaar Card','Bank Account Details','ZSB Recommendation','Income Certificate']);
  D('020A',['ESM / War Widow ID Card','Death Certificate of ESM','Marriage Certificate','Training Course Enrollment Proof','Non-Pension / Income Certificate','Aadhaar Card','Bank Account Details','ZSB Recommendation']);
  D('020B',['ESM / War Widow ID Card','Discharge Certificate','Disability Certificate (Medical Board)','Quotation for mobility equipment','Aadhaar Card','Bank Account Details','ZSB Recommendation']);
  D('020C',['ESM Discharge Certificate','Disability Certificate (child)','Relationship Proof (Birth Certificate)','Aadhaar Card (child and parent)','Bank Account Details','Application through ZSB']);
  D('021',['ESM Discharge Certificate','College / School Enrollment Certificate','Marksheets (last exam)','Aadhaar Card (student)','Bank Account (student or guardian)','Relationship Proof','Application Form (through ZSB)','Bonafide Certificate from institution']);
  D('021A',['ESM / War Widow ID Card','Discharge Certificate','Medical bills and prescriptions (original)','Hospital treatment records','Non-Pension Certificate','Aadhaar Card','Bank Account Details','Application Form (through ZSB)','Certificate from AGI/AFGI whether similar assistance provided']);
  D('022',['ESM / War Widow Identity Card','Discharge Certificate','PPO','KSB Registration (for war widows)']);
  D('024',['ESM ID Card','Discharge Certificate','Email ID (for platform registration)','Aadhaar Card']);
  D('025',['Death Certificate of ESM',"ESM's PPO (attested copy)",'Marriage Certificate (for spouse)','Aadhaar Card (applicant)','Bank Account Details','Application to Record Office / PCDA (Pension) Allahabad','Relationship Proof (Birth Certificates for children)','Dependency Declaration (for parents)','Passport-size Photographs (2)']);
  D('026',['Death Certificate of ESM',"ESM's PPO",'Medical Board Report (attributing death to service)','DESW Entitlement Order','Marriage Certificate',"Children's Birth Certificates",'Aadhaar Card','Bank Account Details']);
  D('027',['Medical Board Proceedings (100% disability finding)','Medical Board Certificate recommending Constant Attendant Allowance','Disability Pension PPO','Aadhaar Card','Bank Account Details','Application to PCDA (Pension) Allahabad through Record Office']);
  D('028',['PPO Number','Aadhaar Card (mobile-linked for OTP verification)','Bank Account Number (Aadhaar-linked nationalised bank)','Service Number / Regimental Number','Mobile Number (registered with Aadhaar)']);
  D('029',['ESM Identity Card (issued by Record Office or District Sainik Board)','Discharge Certificate','PPO (if pensioner — for priority booking)','Booking request via nearest ZSB or directly to the rest house']);
  D('030',['Regimental / Corps identity (Service Number, Unit)','Discharge Certificate','Application letter to Regimental Centre / Corps HQ','Supporting documents (medical bills, school enrollment, etc.)','Bank Account Details']);
  D('031',['Battle Casualty Certificate / Killed in Action Certificate','Death Certificate','Marriage Certificate',"ESM's Discharge Certificate",'Aadhaar Card (widow)','Domicile / State Residence Proof (for state schemes)','Bank Account Details','Application through nearest ZSB']);
  D('032',['PPO (showing pension type)','Gallantry Award Certificate (for Sec 10(18))','Medical Board / Disability Certificate (for Sec 10(14))','Battle Casualty / KIA Certificate (for Sec 10(19))','Form 16 from bank (if TDS deducted)']);
  D('033',['Discharge Certificate','ESM Certificate from Record Office','PPO','Aadhaar Card','Application Form from NWHO HQ / AFNHB','Income Certificate','Bank Statement (last 6 months)','Property Ownership Proof','Passport-size Photographs']);
  D('034',['Discharge Certificate','Disability Certificate (Medical Board — showing attributability/aggravation)','Entitlement Order from DESW (for disability)','Battle Casualty / KIA Certificate (for NOK applicants)','Relationship Proof (for NOK)','ESM Identity Card','Age Proof','Educational Qualification Certificates','Aadhaar Card','Caste Certificate (if applicable)']);

  saveDB();
  const final = qOne("SELECT COUNT(*) as c FROM schemes");
  console.log('✅ Seeded', final?.c, 'schemes,', qOne("SELECT COUNT(*) as c FROM required_documents")?.c, 'documents');
}

// ── Eligibility Engine ────────────────────────────────────────
function runEligibilityEngine(p) {
  const honorable     = ['honorable','medical','vrs','premature'].includes(p.discharge);
  const notDismissed  = p.discharge !== 'dismissal';
  const svcDisability = ['attributable','aggravated'].includes(p.disabilityStatus);
  const highPct       = ['51to75','76to100'].includes(p.disabilityPct);
  const medPlusPct    = ['20to50','51to75','76to100'].includes(p.disabilityPct);
  const svc15         = ['15to20','gt20'].includes(p.serviceYears);
  const svc20         = p.serviceYears === 'gt20';
  const pension       = (p.rankCat === 'officer' ? svc20 : svc15) && !['compulsory','dismissal'].includes(p.discharge);

  // Boolean coerce — values may come in as string "true"/"false" from JSON
  const bool = v => v === true || v === 'true' || v === 1;

  const r = {
    '001': pension,
    '002': pension,
    '003': svcDisability && medPlusPct && notDismissed,
    '004': p.disabilityStatus === 'war' && medPlusPct,
    '005': p.discharge === 'medical' && p.disabilityStatus === 'nana',
    '006': bool(p.isKia) || bool(p.isWidow),
    '007': p.award && p.award !== 'none',
    '008': bool(p.isWw2),
    '009': notDismissed,
    '010': notDismissed,
    '011': (bool(p.hasChildren) || bool(p.isWidow)) && honorable,
    '012': bool(p.hasChildren) && honorable,
    '013': bool(p.employmentSeeking) && honorable,
    '014': notDismissed,
    '015': p.branch === 'army' && bool(p.housingNeed) && notDismissed,
    '016': p.branch === 'army',
    '017': p.pensionStatus === 'non-pensioner' && p.ageRange === 'gt65',
    '018': bool(p.housingNeed) && notDismissed,
    '019': true,
    '019A': p.pensionStatus === 'non-pensioner' && ['jco','or'].includes(p.rankCat) && bool(p.hasChildren),
    '020': p.pensionStatus === 'non-pensioner',
    '020A': bool(p.isWidow) && ['jco','or'].includes(p.rankCat),
    '020B': highPct,
    '020C': bool(p.hasDisabledChild) && ['jco','or'].includes(p.rankCat),
    '021': (bool(p.hasChildren) || bool(p.isWidow)) && notDismissed,
    '021A': p.pensionStatus === 'non-pensioner' && ['jco','or'].includes(p.rankCat),
    '022': bool(p.isWidow) || bool(p.isKia),
    '024': notDismissed,
    '025': bool(p.hasSpouse) && !bool(p.isKia),
    '026': bool(p.hasSpouse) && svcDisability,
    '027': p.disabilityPct === '76to100' && bool(p.needsAttendant) && (svcDisability || p.disabilityStatus === 'war'),
    '028': p.pensionStatus === 'pensioner',
    '029': true,
    '030': true,
    '031': bool(p.isWidow) || bool(p.isKia),
    '032': true,
    '033': ['navy','airforce'].includes(p.branch) && bool(p.housingNeed) && notDismissed,
    '034': bool(p.employmentSeeking) && (svcDisability || p.disabilityStatus === 'war') && honorable,
  };

  const matched = Object.entries(r).filter(([,v]) => v).map(([id]) => id);
  console.log(`[Engine] Profile: branch=${p.branch} rank=${p.rankCat} svc=${p.serviceYears} discharge=${p.discharge} → ${matched.length} matches: ${matched.join(',')}`);
  return matched;
}

// ── Routes ────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  const s = qOne("SELECT COUNT(*) as c FROM schemes") || {};
  const d = qOne("SELECT COUNT(*) as c FROM required_documents") || {};
  res.json({ status:'ok', schemes: s.c||0, documents: d.c||0, timestamp: new Date().toISOString() });
});

app.get('/api/schemes', (req, res) => {
  try {
    const { category } = req.query;
    const params = [];
    let sql = "SELECT * FROM schemes WHERE is_active=1";
    if (category) { sql += " AND category=?"; params.push(category); }
    sql += " ORDER BY id";
    const rows = qAll(sql, params.length ? params : undefined);
    const data = rows.map(s => ({
      ...s,
      amount_info: s.amount_info ? tryParse(s.amount_info) : null,
      documents: qAll("SELECT document FROM required_documents WHERE scheme_id=? ORDER BY doc_order", [s.id]).map(d=>d.document)
    }));
    res.json({ success:true, count:data.length, data });
  } catch(e) { res.status(500).json({ success:false, error:e.message }); }
});

app.get('/api/schemes/:id', (req, res) => {
  try {
    const s = qOne("SELECT * FROM schemes WHERE id=? AND is_active=1", [req.params.id]);
    if (!s) return res.status(404).json({ success:false, error:'Not found' });
    const docs = qAll("SELECT document FROM required_documents WHERE scheme_id=? ORDER BY doc_order", [s.id]);
    res.json({ success:true, data:{ ...s, amount_info: s.amount_info ? tryParse(s.amount_info):null, documents: docs.map(d=>d.document) }});
  } catch(e) { res.status(500).json({ success:false, error:e.message }); }
});

app.post('/api/check', (req, res) => {
  try {
    const p = req.body;
    console.log('[POST /api/check] Received profile:', JSON.stringify(p));

    const missing = ['branch','rankCat','serviceYears','discharge'].filter(f => !p[f]);
    if (missing.length) return res.status(400).json({ success:false, error:`Missing: ${missing.join(', ')}` });

    const sessionId = uuidv4();
    const now = new Date().toISOString();
    const ipHash = crypto.createHash('sha256').update(req.ip||'x').digest('hex').slice(0,16);

    run(`INSERT INTO veteran_profiles
      (session_id,branch,rank_category,service_years,discharge_type,gallantry_award,pension_status,
       disability_status,disability_pct,is_kia,is_ww2,is_training_disabled,needs_attendant,age_range,
       housing_need,employment_seeking,has_spouse,has_children,has_disabled_child,is_widow,ip_hash,submitted_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [sessionId,p.branch,p.rankCat,p.serviceYears,p.discharge,p.award||'none',
       p.pensionStatus||'',p.disabilityStatus||'none',p.disabilityPct||'0',
       p.isKia?1:0,p.isWw2?1:0,p.isTrainingDisabled?1:0,p.needsAttendant?1:0,
       p.ageRange||'',p.housingNeed?1:0,p.employmentSeeking?1:0,p.hasSpouse?1:0,
       p.hasChildren?1:0,p.hasDisabledChild?1:0,p.isWidow?1:0,ipHash,now]);

    const ids = runEligibilityEngine(p);
    const schemes = [];

    for (const id of ids) {
      try {
        run("INSERT OR IGNORE INTO eligibility_results (session_id,scheme_id,matched_at) VALUES (?,?,?)",[sessionId,id,now]);
      } catch(e) { console.warn('result insert warn:', e.message); }
      const s = qOne("SELECT * FROM schemes WHERE id=?", [id]);
      if (s) {
        const docs = qAll("SELECT document FROM required_documents WHERE scheme_id=? ORDER BY doc_order",[id]);
        schemes.push({ ...s, amount_info: s.amount_info ? tryParse(s.amount_info):null, documents: docs.map(d=>d.document) });
      } else {
        console.warn('[Engine] scheme id not found in DB:', id);
      }
    }

    const byCategory = schemes.reduce((a,s)=>{ a[s.category]=(a[s.category]||0)+1; return a; },{});
    console.log(`[POST /api/check] → ${schemes.length} eligible schemes for session ${sessionId}`);

    res.json({ success:true, sessionId, summary:{ total:schemes.length, byCategory }, data:schemes });
  } catch(e) {
    console.error('[POST /api/check] ERROR:', e.message);
    res.status(500).json({ success:false, error:e.message });
  }
});

app.get('/api/results/:sid', (req, res) => {
  try {
    const profile = qOne("SELECT * FROM veteran_profiles WHERE session_id=?",[req.params.sid]);
    if (!profile) return res.status(404).json({ success:false, error:'Not found' });
    const rows = qAll("SELECT s.* FROM eligibility_results er JOIN schemes s ON er.scheme_id=s.id WHERE er.session_id=? ORDER BY s.id",[req.params.sid]);
    const data = rows.map(s=>({ ...s, amount_info:s.amount_info?tryParse(s.amount_info):null, documents:qAll("SELECT document FROM required_documents WHERE scheme_id=? ORDER BY doc_order",[s.id]).map(d=>d.document) }));
    res.json({ success:true, profile, data });
  } catch(e) { res.status(500).json({ success:false, error:e.message }); }
});

app.get('/api/stats', (req, res) => {
  try {
    const totalChecks  = qOne("SELECT COUNT(*) as c FROM veteran_profiles")?.c || 0;
    const totalSchemes = qOne("SELECT COUNT(*) as c FROM schemes WHERE is_active=1")?.c || 0;
    const avgRow       = qOne("SELECT AVG(c) as avg FROM (SELECT COUNT(*) as c FROM eligibility_results GROUP BY session_id)");
    const topCategory  = qOne("SELECT s.category, COUNT(*) as cnt FROM eligibility_results er JOIN schemes s ON er.scheme_id=s.id GROUP BY s.category ORDER BY cnt DESC LIMIT 1");
    const recentChecks = qAll("SELECT branch,rank_category,discharge_type,submitted_at FROM veteran_profiles ORDER BY submitted_at DESC LIMIT 10");
    res.json({ success:true, data:{ totalChecks, totalSchemes, avgEligible:avgRow?.avg?Math.round(avgRow.avg*10)/10:null, topCategory, recentChecks }});
  } catch(e) { res.status(500).json({ success:false, error:e.message }); }
});

app.get('/api/categories', (req, res) => {
  const cats = qAll("SELECT DISTINCT category FROM schemes WHERE is_active=1 ORDER BY category");
  res.json({ success:true, data:cats.map(c=>c.category) });
});

app.get('*', (req, res) => {
  const idx = path.join(__dirname,'../frontend/build/index.html');
  if (fs.existsSync(idx)) res.sendFile(idx);
  else res.json({ message:'API running. Start React frontend on port 3000.' });
});

function tryParse(s) { try { return JSON.parse(s); } catch(e) { return null; } }

// ── Boot ──────────────────────────────────────────────────────
async function boot() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    db = new SQL.Database(fs.readFileSync(DB_PATH));
    console.log('✅ DB loaded from disk');
  } else {
    db = new SQL.Database();
    console.log('✅ New DB created');
  }

  createSchema();
  seedSchemes();

  // Verify
  const sc = qOne("SELECT COUNT(*) as c FROM schemes");
  const dc = qOne("SELECT COUNT(*) as c FROM required_documents");
  console.log(`✅ DB ready — ${sc?.c||0} schemes, ${dc?.c||0} documents`);

  app.listen(PORT, () => {
    console.log(`\n🚀  API → http://localhost:${PORT}/api/health`);
    console.log(`    Frontend → http://localhost:3000\n`);
  });
}

boot().catch(e => { console.error('Boot failed:', e); process.exit(1); });
