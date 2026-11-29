# Mountain Top Secondary School (MTSS Onike)
## Master Content, Asset & Placeholder Audit Checklist

> **Cross-Reference Status:** This document cross-checks all committee audit sheets (`964635.jpg` – `964638.jpg`) against the current live codebase, clearly categorizing what is **Resolved & Live**, what is currently a **Placeholder in Code**, what was **Resolved as Removed**, and what remains **Pending from Management**.

---

## Executive Summary of Revisions & Resolved Items

1. **PTF Designation (Grace Chukwuemeka):**
   - **Status:** `[x] RESOLVED & DEPLOYED`
   - Updated in [`src/components/Testimonials.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Testimonials.tsx) to **"Vice Chairman, PTF"**.
2. **Faculty Directory Scope Narrowing:**
   - **Status:** `[x] RESOLVED & DEPLOYED`
   - Scope restricted to **Management Staff only** in [`src/components/FacultySection.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FacultySection.tsx) (Principal, 2 Vice Principals, and 6 key HODs).
3. **Secondary School Clubs & Societies:**
   - **Status:** `[x] RESOLVED & DEPLOYED (13 Official Clubs Live)`
   - The question of additional clubs beyond the original 6 (assigned to Mr. Ajibola) was **fully answered**: all 13 official clubs are coded and categorized across [`academics/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/academics/page.tsx) and [`Stats.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Stats.tsx).
4. **Sister Campuses Simplification (Prayer City & Akoka):**
   - **Status:** `[x] CONDENSED & ALIGNED`
   - Dedicated `/campuses/[slug]` pages were deleted in favor of concise showcases under `#our-campuses` on [`about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx), [`contact/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/contact/page.tsx), and [`Footer.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Footer.tsx).
   - Official addresses and phone numbers for both sister schools are **already active and live**.
5. **Proprietor vs. Proprietress Address:**
   - **Status:** `[x] RESOLVED`
   - **Dr. D.K. Olukoya's Proprietor Address & Portrait:** Restored and active on the homepage in [`FounderMessage.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FounderMessage.tsx).
   - **Proprietress Section:** Removed from the site per directive as official copy/portrait are unavailable.
6. **Official School Vision & Mission Statements:**
   - **Status:** `[x] RESOLVED & LIVE IN CODE`
   - Updated across [`SchoolMissionVisionHistory.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/SchoolMissionVisionHistory.tsx) (homepage) and [`about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx) with the approved official copy.

---

## Detailed Section-by-Section Checklist

### 1. General & Institutional Assets (All Campuses)

- [RESOLVED AS REMOVED] **Proprietress's Portrait** *(Pastor Mrs. Folashade Olukoya)*
  - *Current Status:* Removed from live homepage per directive as official high-res portrait is unavailable.
- [RESOLVED AS REMOVED] **Proprietress's Address** *(Quote / message for students & parents)*
  - *Current Status:* Removed from live homepage per directive.
- [RESOLVED AS REMOVED] **Proprietress's Title** *(Verified official designation)*
  - *Current Status:* Not required on live site while section is removed.
- [x] **ACSI Logo**
  - *Current Status:* **RESOLVED & LIVE IN CODE.**
  - *Location:* [`src/components/CiscoBadge.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/CiscoBadge.tsx) & [`src/components/FounderMessage.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FounderMessage.tsx).
  - *Asset:* Official high-resolution ACSI logo (`asci_mixr1p.png`) loaded and displayed seamlessly via Next.js `<Image>` and responsive cards/modals.
- [x] **ACSI Details & Accreditation**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Location:* [`src/components/CiscoBadge.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/CiscoBadge.tsx) links directly to official ACSI portal (`https://www.acsi.org/`) with accreditation statement.
- [!] **Other Partners (Cisco Networking Academy)**
  - *Current Status:* **PARTIAL / PLACEHOLDER LOGO.**
  - *Location:* [`src/components/CiscoBadge.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/CiscoBadge.tsx) links to `https://unitesict.com/`, but badge graphic is a temporary AI placeholder (`ChatGPT_Image_...png`).
  - *Pending:* High-res official Cisco Academy partner PNG.
- [x] **Interactive Core Values (Foundational Pillars)**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Location:* [`src/components/FounderMessage.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FounderMessage.tsx).
  - *Content:* 4 pillars (Spirit-Led Education, Academic Prowess, Moral Integrity, Total Discipline) with bullet points, ACSI & Cisco details, and interactive modal fully functional.
- [!] **School History Narrative**
  - *Current Status:* **PARTIAL / PLACEHOLDER FOUNDING YEAR.**
  - *Location:* [`about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx) and [`SchoolMissionVisionHistory.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/SchoolMissionVisionHistory.tsx).
  - *Content:* Full approved narrative and aims/objectives are live; exact calendar founding year (e.g., 1999) is pending and currently labeled *"Divine Inception"*.
- [x] **Official School Vision & Mission Statements**
  - *Current Status:* **RESOLVED & LIVE IN CODE.**
  - *Location:* [`src/components/SchoolMissionVisionHistory.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/SchoolMissionVisionHistory.tsx) & [`src/app/(public)/about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx).
  - *Vision:* "To raise children (Spiritually, Morally and Academically) who will be confidently assured of a place in the society under the supervision of highly qualified teachers; Teachers who are well committed to the development, education, discipline, spiritual and moral instructions of students."
  - *Mission:* "To be the best Educational Institution which will help each child discover and actualize God's plan for his/her life in order to be a well balanced and cultured individual in his/her society and the world at large. To train boys and girls to develop a deep sense of honesty, Integrity and industry. To Enhance improvement of educational standard in the country and train boys and girls to become Godly leaders."

---

### 2. Mountain Top Secondary School (Onike, Yaba)

- [!] **Principal's Portrait**
  - *Current Status:* **PLACEHOLDER IN CODE.**
  - *Location:* [`src/components/FacultySection.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FacultySection.tsx#L123-L151) (currently renders an icon placeholder).
  - *Pending:* Formal high-resolution portrait photograph of the Principal.
- [!] **Principal's Bio & Address**
  - *Current Status:* **PLACEHOLDER IN CODE.**
  - *Location:* [`src/components/FacultySection.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FacultySection.tsx#L154-L195).
  - *Current Content:* Name is written as *"The Principal"*, credentials are generic (*"M.Ed, B.Sc. Ed, TRCN"*), and welcome speech is draft copy.
  - *Pending:* Full Name, verified academic qualifications, and 150–200 word signed Welcome Address.
- [!] **JAMB Wall of Excellence Leaderboard**
  - *Current Status:* **PLACEHOLDER IN CODE.**
  - *Location:* [`src/app/(public)/academics/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/academics/page.tsx#L22-L71).
  - *Current Content:* 6 mock student records (Chukwudi Daniel 348, Oluwaseun Blessing 339, etc.) with dummy universities.
  - *Pending:* Official spreadsheet from the school exam office with real student names, exam years, verified scores, subject combos, and university placements (or directive to hide this card).
- [x] **Clubs & Societies (Beyond the Original 6)**
  - *Current Status:* **RESOLVED & LIVE (All 13 Clubs Deployed).**
  - *Location:* [`academics/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/academics/page.tsx#L77-L114) and [`Stats.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Stats.tsx).
  - *Live Roster:* 1. Boys Scout, 2. Red Cross, 3. Girls Guide, 4. Taekwando, 5. Literary and Debating Society, 6. Press Club, 7. Art and Craft Club, 8. Media Club, 9. Music, 10. Green Fingers, 11. Home Makers, 12. STEM Club, 13. Language Club.
  - *Categorization:* Track 1: Uniformed & Civic Societies (Boys Scout, Red Cross, Girls Guide, Taekwando); Track 2: Literary, Media & Languages (Literary & Debating, Press, Media, Language); Track 3: Science Related (STEM Club, Green Fingers); Track 4: Creative Arts, Music & Life Skills (Art & Craft, Music, Home Makers).
- [!] **Faculty Directory (Management Staff Only)**
  - *Current Status:* **STRUCTURE RESOLVED, NAMES/PHOTOS ARE PLACEHOLDERS.**
  - *Location:* [`src/components/FacultySection.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FacultySection.tsx#L20-L87).
  - *Current Content:* Scope is already narrowed to 8 management heads (VP Academics, VP Admin/Pastoral, HOD Sciences, HOD Humanities, HOD ICT, HOD Commercial, HOD Guidance, HOD Creative Arts), but listed by role title with letter initials.
  - *Pending:* Real full names and professional headshots for these 8 management staff.
- [x] **PTF Testimonial Clarification (Grace Chukwuemeka)**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Location:* [`src/components/Testimonials.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Testimonials.tsx#L33) — title is now **"Vice Chairman, PTF"**.
- [ ] **Gallery Media: Tech Spark**
  - *Current Status:* Tag exists on [`gallery/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/gallery/page.tsx); pending upload of high-res photos (1080p+) and YouTube video URLs.
- [ ] **Gallery Media: STEMfest**
  - *Current Status:* Tag exists on [`gallery/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/gallery/page.tsx); pending upload of high-res photos and YouTube video URLs.
- [ ] **Gallery Media: Choir & Orchestra Performances**
  - *Current Status:* Tag exists on [`gallery/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/gallery/page.tsx); pending upload of high-res photos and YouTube video URLs.
- [ ] **Gallery Media: Valedictory Service & Graduation**
  - *Current Status:* Tag exists on [`gallery/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/gallery/page.tsx); pending upload of high-res photos and YouTube video URLs.

---

### 3. Mountain Top Nursery & Primary School (Prayer City Campus, Ibafo)

> **Important Correction from Sheet `964637.jpg`:** While the preliminary sheet labeled this as *"Mountain Top Secondary School (Prayer City Campus, KM 46)"*, management confirmed it is **Mountain Top Nursery & Primary School**, located at **Kilometer 12, Lagos-Ibadan Expressway, Ibafo**.

- [x] **Address**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Live Address:* `Kilometer 12, Lagos-Ibadan Expressway, Ibafo`.
  - Deployed in: [`about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx), [`contact/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/contact/page.tsx), [`Footer.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Footer.tsx), [`admissions/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/admissions/page.tsx).
- [ ] **Activities**
  - *Current Status:* **PENDING.**
  - *Requirement:* 2–3 highlights of Prayer City campus activities (e.g., Colour week, fruit day, foundational phonics).
- [x] **Contact**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Live Telephone Lines:* `07031348090`, `07012638125`.
- [ ] **Pictures**
  - *Current Status:* **PENDING.**
  - *Requirement:* 2–4 verified campus photographs.

---

### 4. Mountain Top Nursery & Primary School (Akoka, Yaba)

- [x] **Address**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Live Address:* `97/99, St. Finbarrs Road, Akoka, Lagos State`.
  - Deployed in: [`about/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/about/page.tsx), [`contact/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/contact/page.tsx), [`Footer.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/Footer.tsx), [`admissions/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/admissions/page.tsx).
- [ ] **Activities**
  - *Current Status:* **PENDING.**
  - *Requirement:* 2–3 highlights of Akoka campus activities (e.g., Jolly Phonics exhibitions, STEAM fair).
- [x] **Contact**
  - *Current Status:* **RESOLVED & LIVE.**
  - *Live Telephone Lines:* `08182610827`, `07084474052`.
- [ ] **Pictures**
  - *Current Status:* **PENDING.**
  - *Requirement:* 2–4 verified campus photographs.

---

### 5. Admissions Payment & Inquiry Details

- [!] **Official Bank Details**
  - *Current Status:* **INTENTIONALLY PRIVATE / PENDING CONFIRMATION.**
  - *Current Behavior:* Website states: *"No cash payments allowed. Pay into official school bank accounts; details accompany the admission letter"*.
  - *Pending:* Confirmation whether Bank Name, Account Name, and Account Number should be published openly on the website or remain strictly private on issued admission letters.
- [ ] **Schoolup Integration**
  - *Current Status:* **NEW REQUIREMENT / PENDING MANAGEMENT SPECIFICATION.**
  - *Note from `964638.jpg`:* Link Schoolup with payment/inquiry/admissions details.
  - *Pending:* The exact Schoolup web portal URL or API/button configuration to integrate on [`admissions/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/admissions/page.tsx).
- [!] **Administrative Phone/WhatsApp Numbers**
  - *Current Status:* **PARTIALLY RESOLVED.**
  - **Prayer City Primary:** `07031348090`, `07012638125` `[x] LIVE`
  - **Akoka Primary:** `08182610827`, `07084474052` `[x] LIVE`
  - **Onike Secondary (Flagship):** `[!] PENDING` (currently only displays email `mountaintopiwaya@gmail.com` under General Inquiries on [`contact/page.tsx`](file:///c:/dev/mtss-onike-yaba/src/app/(public)/contact/page.tsx)).

---

## 6. Actionable Assets Needed from Management (Remaining Blockers)

To achieve 100% completion with zero placeholders, only the following items remain needed:

1. **Onike Secondary School Phone Line(s):** Direct contact number for general secondary inquiries.
2. **The Principal's Profile:** Name, high-res portrait photo, and approved 150-word Welcome Address.
3. **Management Staff Names & Photos:** Real names and headshots for the VPs and 6 HODs in [`FacultySection.tsx`](file:///c:/dev/mtss-onike-yaba/src/components/FacultySection.tsx) (or confirmation to leave as role titles).
4. **JAMB Wall of Excellence:** 4–8 real student records with scores and universities (or approval to hide this section until next session).
5. **Schoolup Portal Link:** The official Schoolup link to connect with admissions.
6. **Partner Logos:** Official high-res logo files for Cisco Networking Academy and ACSI.
7. **School Founding Year:** Calendar year MTSS was founded.
8. **Media:** High-res photos for Tech Spark, STEMfest, Choir, and Graduation for the gallery.
