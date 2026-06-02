-- ============================================================
-- SEED DATA — All 39 schemes, documents, eligibility rules
-- Source: DESW, KSB, DGR — verified June 2026
-- ============================================================

-- ============================================================
-- SCHEMES
-- ============================================================
INSERT OR REPLACE INTO schemes VALUES
('001','Service / Retiring Pension','Pension','DESW / PCDA (Pensions) Allahabad',
 'Core monthly pension for regular/retiring service members. Amount = 50% of last basic pay. Revised under OROP-3 w.e.f. 01.07.2024.',
 '{"officer":"₹72,370–₹1,12,050+/month","jco":"₹39,350+/month","or":"₹21,785–₹23,050/month"}',
 'Pension Regulations for the Army / Entitlement Rules 2023',NULL,1,'2026-01-01','2026-01-01'),

('002','One Rank One Pension (OROP)','Pension','DESW, MoD',
 'Equalises pension across retirement eras for same rank & qualifying service. Revised w.e.f. 01.07.2024. Arrears: ₹70,000–₹5,05,000 depending on rank.',
 NULL,'DESW Letter 20.01.2023 + revision 01.07.2024',NULL,1,'2026-01-01','2026-01-01'),

('003','Disability Pension','Pension','DESW / PCDA (Pensions)',
 'Two-component pension: Service Element + Disability Element. Total up to 80% of last basic pay. Fully exempt from Income Tax (Sec 10(14)). No minimum service if disability is attributable/aggravated.',
 NULL,'Entitlement Rules for Casualty Pension 2023',NULL,1,'2026-01-01','2026-01-01'),

('004','War Injury Pension','Pension','DESW',
 'Highest-rate pension for disabilities from enemy action / war / counter-insurgency. 100% war disability invalided out = 100% of last emoluments.',
 NULL,'Entitlement Rules 2023',NULL,1,'2026-01-01','2026-01-01'),

('005','Invalid Pension','Pension','DESW',
 'Pension for NANA disability invalided out. 10-year minimum service removed (DESW Letter 16.07.2020) for service on/after 04.01.2019.',
 NULL,'DESW Letter 16.07.2020',NULL,1,'2026-01-01','2026-01-01'),

('006','Liberalized Family Pension (LFP)','Pension','KSB / DESW',
 'Full last pay drawn as pension for families of personnel killed in action or died during operations. War widows also get KSB Rail Travel Concession ID Card.',
 NULL,'Entitlement Rules 2023',NULL,1,'2026-01-01','2026-01-01'),

('007','Gallantry Award Pension & Tax Exemption','Pension','KSB / Income Tax Dept',
 'Additional monthly pension for gallantry award winners. Complete Income Tax exemption under Sec 10(18) on all pension income. Extends to families.',
 NULL,'Section 10(18) Income Tax Act',NULL,1,'2026-01-01','2026-01-01'),

('008','World War II Veteran Pension','Pension','State Sainik Kalyan / KSB',
 '₹15,000/month for lifetime for WWII veterans and widows not drawing pension from any other source. Available through Zila Sainik Boards.',
 '{"all":"₹15,000/month"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('009','ECHS Healthcare Scheme','Healthcare','ECHS Central Organisation, MoD',
 'Comprehensive healthcare via 433+ polyclinics and empanelled civil hospitals. Cashless treatment. Lifetime Smart Card. One-time contribution: ₹30,000–₹1,20,000.',
 NULL,'ECHS Revision 2024',NULL,1,'2026-01-01','2026-01-01'),

('010','CSD Facilities','Concessions','Directorate of Canteen Services',
 'Subsidised groceries, electronics, and vehicles. Officers: car per 8-year cycle. JCOs: 5 cars lifetime. ORs: 4 cars lifetime. Lifetime Smart Card.',
 NULL,'CSD Policy revised Feb 2024',NULL,1,'2026-01-01','2026-01-01'),

('011','PM Scholarship Scheme (PMSS)','Education','KSB',
 '5,500 scholarships/year for wards of ESM pursuing first professional degree. Boys: ₹2,500/month. Girls: ₹3,000/month. Priority to KIA wards.',
 '{"boys":"₹2,500/month","girls":"₹3,000/month"}',NULL,'https://ksb.gov.in',1,'2026-01-01','2026-01-01'),

('012','KSB Reserved Medical/Dental Seats','Education','KSB / Ministry of Health',
 '42 MBBS + 3 BDS seats reserved annually for wards of defence personnel as GoI nominees.',
 NULL,NULL,'https://ksb.gov.in',1,'2026-01-01','2026-01-01'),

('013','Employment Reservation (Group C & D)','Employment','DGR / DESW',
 '14.5% in Group C posts; 24.5% in Group D posts (Central Govt / PSBs / CPSUs). Age relaxation: 3 yrs general, 8 yrs OBC, 13 yrs SC/ST.',
 NULL,'DoPT Guidelines on ESM Reservation',NULL,1,'2026-01-01','2026-01-01'),

('014','DGR Resettlement & Skill Development','Employment','DGR',
 'Free training for civilian careers. Tipper scheme, CNG stations, Mother Dairy booths, security agency empanelment. Free SWAYAM/NPTEL/Coursera from 2025.',
 NULL,NULL,'https://dgrindia.gov.in',1,'2026-01-01','2026-01-01'),

('015','AWHO Housing Scheme','Housing','AWHO HQ, New Delhi',
 'Residential colonies by Army Welfare Housing Organisation at subsidised cost. Army only. Priority to disabled soldiers and war widows.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('016','Army Group Insurance Fund (AGIF)','Financial','AGIF, New Delhi',
 'Compulsory group insurance for Army personnel. Life insurance, disability grant, educational assistance for children of deceased, retirement benefit.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('017','KSB Monthly Financial Assistance','Financial','KSB / Zila Sainik Boards',
 '₹8,000/month to non-pensioner ESM and widows above 65 (doubled w.e.f. Nov 2025). ₹3,000/month per orphan child.',
 '{"esm":"₹8,000/month","orphan":"₹3,000/month"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('018','KSB House Repair Grant','Housing','KSB (Armed Forces Flag Day Fund)',
 'One-time grant of ₹20,000 for house repair for ESM/widows. Subject to fund availability.',
 '{"all":"₹20,000 one-time"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('019','KSB Funeral Grant','Financial','KSB / Zila Sainik Boards',
 '₹8,000 one-time grant to ESM families for funeral expenses. Apply within 30 days of death.',
 '{"all":"₹8,000 one-time"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('019A','KSB Daughter''s Marriage Grant','Financial','KSB / Zila Sainik Boards (AFFDF)',
 '₹1,00,000 per daughter for marriage (doubled from ₹50,000 w.e.f. Nov 2025). Up to two daughters. Also for widow remarriage.',
 '{"all":"₹1,00,000 per daughter"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('020','KSB Serious Disease Grant','Financial','KSB (AFFD Fund)',
 'One-time or recurring grant for non-pensioner ESM suffering from serious diseases (cancer, kidney failure, heart disease, paralysis, etc.).',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('020A','KSB Vocational Training Grant for Widows','Employment','KSB / Zila Sainik Boards',
 '₹50,000 one-time assistance to widows of ESM (up to Havildar rank) for vocational training course.',
 '{"all":"₹50,000 one-time"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('020B','KSB Mobility Equipment Grant','Financial','KSB / Zila Sainik Boards',
 'Assistance for modified scooters/mobility equipment for ESM with 50%+ disability.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('020C','KSB Disabled Children Grant','Financial','KSB / Zila Sainik Boards',
 'Annual grant of ₹36,000 (₹3,000/month) for disabled children of ESM up to JCO rank.',
 '{"all":"₹36,000/year (₹3,000/month)"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('021','KSB Education Grant','Education','KSB / Zila Sainik Boards',
 '₹2,000/month per child up to graduation for up to two dependents (doubled from ₹1,000 w.e.f. Nov 2025). Widows: extended to 2-year PG course.',
 '{"all":"₹2,000/month per child"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('021A','KSB Medical Grant (Non-Pensioners)','Financial','KSB / Zila Sainik Boards',
 'Annual grant up to ₹50,000 for medical expenses for non-pensioner ESM up to Havildar rank.',
 '{"all":"Up to ₹50,000/year"}',NULL,NULL,1,'2026-01-01','2026-01-01'),

('022','Rail Travel Concession (KSB ID Card)','Concessions','KSB Secretariat',
 'KSB issues rail travel concession identity cards to war widows. General ESM eligible through Railway rules for defence pensioners.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('024','SWAYAM/NPTEL/Coursera for Veterans','Employment','DGR / DESW in partnership with MOE',
 'Free and subsidised access to online courses via MoUs (from 2025). Platforms: SWAYAM, NPTEL, Coursera. Covers civilian skill bridging.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('025','Ordinary Family Pension (OFP)','Pension','DESW / PCDA (Pensions) Allahabad',
 'Standard monthly pension for family of ESM who dies after retirement (non-battle). First 10 yrs or till age 67: 50% of last pay. Thereafter: 30%.',
 '{"first_10_yrs":"50% of last pay","thereafter":"30% of last pay"}','CCS (Pension) Rules',NULL,1,'2026-01-01','2026-01-01'),

('026','Special Family Pension (SFP)','Pension','DESW / PCDA (Pensions)',
 'Higher rate than OFP — for families of ESM who died from service-attributable causes. 60% of last pay for spouse.',
 '{"spouse":"60% of last pay"}','Entitlement Rules 2023',NULL,1,'2026-01-01','2026-01-01'),

('027','Constant Attendant Allowance (CAA)','Pension','DESW',
 '₹8,438/month (revised w.e.f. 01.01.2024) for 100% disabled ESM requiring constant attendance. Tax-exempt.',
 '{"all":"₹8,438/month"}','Entitlement Rules 2023 / 7th CPC',NULL,1,'2026-01-01','2026-01-01'),

('028','SPARSH Portal Registration','Administration','DESW / PCDA',
 'Mandatory digital pension management platform for all defence pensioners (post-2021). Digital Life Certificate, PPO management, grievance redressal.',
 NULL,'MoD/PCDA Directive 2022','https://sparsh.defencepension.gov.in',1,'2026-01-01','2026-01-01'),

('029','Sainik Rest Houses (SRH)','Concessions','KSB / Zila Sainik Boards',
 'Affordable transit accommodation (₹100–₹500/night) across India exclusively for ESM and families. Available at most district HQs.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('030','Regimental / Corps Welfare Funds','Financial','Individual Regimental Centres',
 'Each regiment/corps maintains welfare funds: distress grants (₹5,000–₹50,000), education support, widow welfare, medical assistance. Contact your Regimental Centre.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('031','Veer Nari State Welfare Packages','Welfare','State Sainik Kalyan Vibhags + KSB',
 'State-level benefits for war widows beyond central LFP. Rajasthan: ₹10,000/month extra; Punjab: free plot; Haryana: ₹10,000/month + free housing plot. Contact state Sainik Kalyan Vibhag.',
 NULL,NULL,NULL,1,'2026-01-01','2026-01-01'),

('032','Income Tax Benefits for Veterans','Taxation','Income Tax Dept / Ministry of Finance',
 'Sec 10(14): Disability pension fully exempt. Sec 10(18): Gallantry pension fully exempt. Sec 10(19): Family pension (KIA) fully exempt. ₹50,000 standard deduction on pension.',
 NULL,'Income Tax Act 1961 — Sections 10(14), 10(18), 10(19)',NULL,1,'2026-01-01','2026-01-01'),

('033','Navy/Air Force Housing (NWHO/AFNHB)','Housing','NWHO / AFNHB',
 'Navy: NWHO residential colonies. Air Force: AFNHB/Station Housing Boards. Priority to disabled ESM and war widows. Subsidised cooperative model.',
 NULL,NULL,'https://nwho.in',1,'2026-01-01','2026-01-01'),

('034','Disabled ESM Employment Sub-Quota (4.5%)','Employment','DGR / DESW / DoPT',
 '4.5% sub-quota within ESM employment quota for service-disabled ESM and dependents of KIA. Age relaxation up to 10–15 years over civilian limits.',
 NULL,'DoPT OM No. 36034/1/2014-Estt.(Res)',NULL,1,'2026-01-01','2026-01-01');


-- ============================================================
-- REQUIRED DOCUMENTS
-- ============================================================

-- Scheme 001
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('001',1,'Discharge Certificate / Release Certificate'),
('001',2,'Pension Payment Order (PPO)'),
('001',3,'Service Book / Record of Service'),
('001',4,'Aadhaar Card'),
('001',5,'Bank Account Passbook (nationalised bank)'),
('001',6,'Last Pay Certificate'),
('001',7,'Rank Certificate'),
('001',8,'Passport-size photographs (2)');

-- Scheme 002
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('002',1,'Existing PPO'),
('002',2,'OROP Application Form (from Record Office or PCDA website)'),
('002',3,'Aadhaar Card'),
('002',4,'Bank Account Details'),
('002',5,'Service Details Certificate');

-- Scheme 003
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('003',1,'Medical Board Proceedings (from service hospital)'),
('003',2,'Disability Certificate (Medical Board)'),
('003',3,'Discharge Certificate'),
('003',4,'Records showing disability arose from / during service'),
('003',5,'PPO (if already issued)'),
('003',6,'Service Medical Records'),
('003',7,'Hospital treatment records'),
('003',8,'Aadhaar Card'),
('003',9,'Bank Account Details');

-- Scheme 004
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('004',1,'Medical Board Report (war injury classification)'),
('004',2,'Battle Casualty Certificate / Operation Certificate'),
('004',3,'Command Certificate'),
('004',4,'Discharge Certificate'),
('004',5,'PPO Application'),
('004',6,'Aadhaar Card'),
('004',7,'Bank Account Details'),
('004',8,'Medical Records (from service hospital)');

-- Scheme 005
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('005',1,'Medical Board Proceedings (NANA finding)'),
('005',2,'Discharge Certificate (Medical category)'),
('005',3,'Service Records'),
('005',4,'PPO Application'),
('005',5,'Aadhaar Card'),
('005',6,'Bank Account Details');

-- Scheme 006
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('006',1,'Battle Casualty / Killed in Action Certificate'),
('006',2,'Death Certificate'),
('006',3,'PPO'),
('006',4,'Marriage Certificate'),
('006',5,'Aadhaar Card (widow)'),
('006',6,'Bank Account Details'),
('006',7,'KSB Registration'),
('006',8,'Children''s Birth Certificates (if applicable)'),
('006',9,'Command Certificate');

-- Scheme 007
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('007',1,'Gallantry Award Certificate / Gazette Notification'),
('007',2,'Discharge Certificate'),
('007',3,'PPO'),
('007',4,'Aadhaar Card'),
('007',5,'Bank Account Details'),
('007',6,'ITR Form (mark exempt income under Sec 10(18))');

-- Scheme 008
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('008',1,'WWII Service Proof / Army Records'),
('008',2,'No Other Pension Declaration (affidavit)'),
('008',3,'Age Proof'),
('008',4,'Aadhaar Card'),
('008',5,'Bank Account Details'),
('008',6,'Application Form (available at ZSB — no cost)'),
('008',7,'Residential Proof');

-- Scheme 009
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('009',1,'PPO (attested by bank/treasury)'),
('009',2,'Discharge Certificate'),
('009',3,'Aadhaar Card'),
('009',4,'Proof of Address'),
('009',5,'Marriage Certificate (spouse)'),
('009',6,'Children''s Birth Certificates'),
('009',7,'Parents'' Residence / Dependency Proof'),
('009',8,'Passport-size photographs (applicant + each dependent)'),
('009',9,'Completed ECHS Enrolment Form'),
('009',10,'Bank Account Details');

-- Scheme 010
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('010',1,'CSD Smart Card (lifetime)'),
('010',2,'Discharge Certificate'),
('010',3,'PPO'),
('010',4,'Aadhaar Card'),
('010',5,'Passport-size photograph');

-- Scheme 011
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('011',1,'ESM''s Discharge Certificate'),
('011',2,'PPO'),
('011',3,'Student''s College Admission Letter'),
('011',4,'Marksheets (10th, 12th / last qualifying exam)'),
('011',5,'Student''s Aadhaar Card'),
('011',6,'Student''s Bank Account (Aadhaar-linked)'),
('011',7,'ESM''s Aadhaar Card'),
('011',8,'Relationship Proof (Birth Certificate)'),
('011',9,'Bonafide Certificate from institution'),
('011',10,'Course fee receipt');

-- Scheme 012
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('012',1,'ESM Certificate from KSB (apply before NEET counselling)'),
('012',2,'Discharge Certificate'),
('012',3,'PPO'),
('012',4,'NEET Score Card / Rank Letter'),
('012',5,'All Marksheets'),
('012',6,'Aadhaar Card'),
('012',7,'Relationship Proof'),
('012',8,'NOC from KSB');

-- Scheme 013
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('013',1,'ESM Identity Card (Discharge Book from Record Office)'),
('013',2,'Discharge Certificate'),
('013',3,'Service Certificate'),
('013',4,'Disability Certificate (for 4.5% sub-quota)'),
('013',5,'Age Proof'),
('013',6,'Caste Certificate (if applicable)'),
('013',7,'NOC from previous employer'),
('013',8,'Aadhaar Card'),
('013',9,'Educational Qualification certificates');

-- Scheme 014
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('014',1,'Discharge Certificate'),
('014',2,'ESM ID Card'),
('014',3,'Educational Qualifications'),
('014',4,'Service Record'),
('014',5,'Aadhaar Card'),
('014',6,'Application through nearest Zila Sainik Board (ZSB) or DGR portal'),
('014',7,'Bank Account Details');

-- Scheme 015
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('015',1,'ESM Certificate from Record Office'),
('015',2,'Discharge Certificate'),
('015',3,'PPO'),
('015',4,'Aadhaar Card'),
('015',5,'AWHO Application Form'),
('015',6,'Income Certificate'),
('015',7,'Bank Statement (last 6 months)'),
('015',8,'Passport-size Photographs'),
('015',9,'Property ownership proof (no other government allotment)');

-- Scheme 016
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('016',1,'Discharge Certificate / Death Certificate'),
('016',2,'PPO'),
('016',3,'AGIF Membership Details / Policy Number'),
('016',4,'Nomination Form / Nominee ID'),
('016',5,'Bank Account Details'),
('016',6,'Medical Certificate (disability claims)'),
('016',7,'Aadhaar Card');

-- Scheme 017
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('017',1,'Non-Pension Certificate / No PPO Declaration'),
('017',2,'ESM Discharge Certificate'),
('017',3,'Age Proof (65+)'),
('017',4,'Aadhaar Card'),
('017',5,'Bank Account Details'),
('017',6,'Income Declaration (self-declaration)'),
('017',7,'Residence Proof'),
('017',8,'ZSB Recommendation Letter');

-- Scheme 018
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('018',1,'ESM / War Widow ID Card'),
('018',2,'Discharge Certificate'),
('018',3,'House Ownership / Occupancy Proof'),
('018',4,'Application Form (through nearest ZSB)'),
('018',5,'Income Certificate'),
('018',6,'Aadhaar Card'),
('018',7,'Photographs of damage');

-- Scheme 019
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('019',1,'Death Certificate of ESM'),
('019',2,'ESM Discharge Certificate'),
('019',3,'Relationship Proof (spouse / NOK)'),
('019',4,'Aadhaar Card (applicant)'),
('019',5,'Bank Account Details'),
('019',6,'Application through nearest ZSB');

-- Scheme 019A
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('019A',1,'ESM / War Widow ID Card'),
('019A',2,'Discharge Certificate'),
('019A',3,'Marriage invitation card / registration'),
('019A',4,'Daughter''s Birth Certificate / Relationship Proof'),
('019A',5,'Non-Pension Certificate'),
('019A',6,'Aadhaar Card'),
('019A',7,'Bank Account Details'),
('019A',8,'Application Form (through ZSB)');

-- Scheme 020
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('020',1,'Medical Certificate from Govt Hospital (disease confirmation)'),
('020',2,'Hospital Treatment Records / Bills'),
('020',3,'ESM Discharge Certificate'),
('020',4,'Non-Pension Certificate'),
('020',5,'Aadhaar Card'),
('020',6,'Bank Account Details'),
('020',7,'ZSB Recommendation'),
('020',8,'Income Certificate');

-- Scheme 020A
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('020A',1,'ESM / War Widow ID Card'),
('020A',2,'Death Certificate of ESM'),
('020A',3,'Marriage Certificate'),
('020A',4,'Training Course Enrollment Proof'),
('020A',5,'Non-Pension / Income Certificate'),
('020A',6,'Aadhaar Card'),
('020A',7,'Bank Account Details'),
('020A',8,'ZSB Recommendation');

-- Scheme 020B
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('020B',1,'ESM / War Widow ID Card'),
('020B',2,'Discharge Certificate'),
('020B',3,'Disability Certificate (Medical Board)'),
('020B',4,'Quotation for mobility equipment'),
('020B',5,'Aadhaar Card'),
('020B',6,'Bank Account Details'),
('020B',7,'ZSB Recommendation');

-- Scheme 020C
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('020C',1,'ESM Discharge Certificate'),
('020C',2,'Disability Certificate (child)'),
('020C',3,'Relationship Proof (Birth Certificate)'),
('020C',4,'Aadhaar Card (child and parent)'),
('020C',5,'Bank Account Details'),
('020C',6,'Application through ZSB');

-- Scheme 021
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('021',1,'ESM Discharge Certificate'),
('021',2,'College / School Enrollment Certificate'),
('021',3,'Marksheets (last exam)'),
('021',4,'Aadhaar Card (student)'),
('021',5,'Bank Account (student or guardian)'),
('021',6,'Relationship Proof'),
('021',7,'Application Form (through ZSB)'),
('021',8,'Bonafide Certificate from institution');

-- Scheme 021A
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('021A',1,'ESM / War Widow ID Card'),
('021A',2,'Discharge Certificate'),
('021A',3,'Medical bills and prescriptions (original)'),
('021A',4,'Hospital treatment records'),
('021A',5,'Non-Pension Certificate'),
('021A',6,'Aadhaar Card'),
('021A',7,'Bank Account Details'),
('021A',8,'Application Form (through ZSB)'),
('021A',9,'Certificate from AGI/AFGI whether similar assistance provided');

-- Scheme 022
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('022',1,'ESM / War Widow Identity Card'),
('022',2,'Discharge Certificate'),
('022',3,'PPO'),
('022',4,'KSB Registration (for war widows)');

-- Scheme 024
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('024',1,'ESM ID Card'),
('024',2,'Discharge Certificate'),
('024',3,'Email ID (for platform registration)'),
('024',4,'Aadhaar Card');

-- Scheme 025
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('025',1,'Death Certificate of ESM'),
('025',2,'ESM''s PPO (attested copy)'),
('025',3,'Marriage Certificate (for spouse)'),
('025',4,'Aadhaar Card (applicant)'),
('025',5,'Bank Account Details'),
('025',6,'Application to Record Office / PCDA (Pension) Allahabad'),
('025',7,'Relationship Proof (Birth Certificates for children)'),
('025',8,'Dependency Declaration (for parents)'),
('025',9,'Passport-size Photographs (2)');

-- Scheme 026
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('026',1,'Death Certificate of ESM'),
('026',2,'ESM''s PPO'),
('026',3,'Medical Board Report (attributing death to service)'),
('026',4,'DESW Entitlement Order'),
('026',5,'Marriage Certificate'),
('026',6,'Children''s Birth Certificates'),
('026',7,'Aadhaar Card'),
('026',8,'Bank Account Details');

-- Scheme 027
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('027',1,'Medical Board Proceedings (100% disability finding)'),
('027',2,'Medical Board Certificate recommending Constant Attendant Allowance'),
('027',3,'Disability Pension PPO'),
('027',4,'Aadhaar Card'),
('027',5,'Bank Account Details'),
('027',6,'Application to PCDA (Pension) Allahabad through Record Office');

-- Scheme 028
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('028',1,'PPO Number'),
('028',2,'Aadhaar Card (mobile-linked for OTP verification)'),
('028',3,'Bank Account Number (Aadhaar-linked nationalised bank)'),
('028',4,'Service Number / Regimental Number'),
('028',5,'Mobile Number (registered with Aadhaar)');

-- Scheme 029
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('029',1,'ESM Identity Card (issued by Record Office or District Sainik Board)'),
('029',2,'Discharge Certificate'),
('029',3,'PPO (if pensioner — for priority booking)'),
('029',4,'Booking request via nearest ZSB or directly to the rest house');

-- Scheme 030
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('030',1,'Regimental / Corps identity (Service Number, Unit)'),
('030',2,'Discharge Certificate'),
('030',3,'Application letter to Regimental Centre / Corps HQ'),
('030',4,'Supporting documents (medical bills, school enrollment, etc.)'),
('030',5,'Bank Account Details');

-- Scheme 031
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('031',1,'Battle Casualty Certificate / Killed in Action Certificate'),
('031',2,'Death Certificate'),
('031',3,'Marriage Certificate'),
('031',4,'ESM''s Discharge Certificate'),
('031',5,'Aadhaar Card (widow)'),
('031',6,'Domicile / State Residence Proof (for state schemes)'),
('031',7,'Bank Account Details'),
('031',8,'Application through nearest ZSB');

-- Scheme 032
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('032',1,'PPO (showing pension type)'),
('032',2,'Gallantry Award Certificate (for Sec 10(18))'),
('032',3,'Medical Board / Disability Certificate (for Sec 10(14))'),
('032',4,'Battle Casualty / KIA Certificate (for Sec 10(19))'),
('032',5,'Form 16 from bank (if TDS deducted)');

-- Scheme 033
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('033',1,'Discharge Certificate'),
('033',2,'ESM Certificate from Record Office'),
('033',3,'PPO'),
('033',4,'Aadhaar Card'),
('033',5,'Application Form from NWHO HQ (nwho.in) / AFNHB (afnhb.gov.in)'),
('033',6,'Income Certificate'),
('033',7,'Bank Statement (last 6 months)'),
('033',8,'Property Ownership Proof'),
('033',9,'Passport-size Photographs');

-- Scheme 034
INSERT INTO required_documents(scheme_id,doc_order,document) VALUES
('034',1,'Discharge Certificate'),
('034',2,'Disability Certificate (Medical Board — showing attributability/aggravation)'),
('034',3,'Entitlement Order from DESW (for disability)'),
('034',4,'Battle Casualty / KIA Certificate (for NOK applicants)'),
('034',5,'Relationship Proof (for NOK)'),
('034',6,'ESM Identity Card'),
('034',7,'Age Proof'),
('034',8,'Educational Qualification Certificates'),
('034',9,'Aadhaar Card'),
('034',10,'Caste Certificate (if applicable)');
