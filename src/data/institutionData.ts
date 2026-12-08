import {
  ActivityItem,
  AnnouncementItem,
  DepartmentDivision,
  EventItem,
  GalleryItem,
  LeadershipMember,
  NewsArticle,
  ResearchProject,
  StatMetric,
} from '../types/institution';

export const IMAGES = {
  heroCampus: '/src/assets/images/hero_institute_building_1796614926201.jpg',
  aboutHall: '/src/assets/images/about_civic_hall_1796614927606.jpg',
  eventSummit: '/src/assets/images/event_summit_forum_1796614928194.jpg',
  activityWorkshop: '/src/assets/images/activity_field_workshop_1796614929068.jpg',
  newsBriefing: '/src/assets/images/news_policy_briefing_1796614928597.jpg',
  directorPortrait: '/src/assets/images/leadership_executive_portrait_1796614928189.jpg',
};

export const UI_COPY = {
  orgShort: {
    en: 'M.S.K',
    km: 'ម.ស.ក',
  },
  orgName: {
    en: 'M.S.K — Institutional Research & Policy Portal',
    km: 'ម.ស.ក — ស្ថាប័នសិក្សា ស្រាវជ្រាវ និងអភិវឌ្ឍន៍',
  },
  orgTagline: {
    en: 'Official Institutional Portal',
    km: 'គេហទំព័រផ្លូវការរបស់ ម.ស.ក',
  },
  nav: {
    home: { en: 'Home', km: 'ទំព័រដើម' },
    about: { en: 'About Us', km: 'អំពីយើងខ្ញុំ' },
    vision: { en: 'Vision & Mission', km: 'ចក្ខុវិស័យ និងបេសកកម្ម' },
    message: { en: 'Leadership Message', km: 'សារថ្នាក់ដឹកនាំ' },
    structure: { en: 'Structure (6 Divisions)', km: 'រចនាសម្ព័ន្ធ ៦ ផ្នែក' },
    activitiesEvents: { en: 'Activities & Events', km: 'សកម្មភាព និងព្រឹត្តិការណ៍' },
    research: { en: 'Research Projects', km: 'គម្រោងស្រាវជ្រាវ' },
    contact: { en: 'Contact Us', km: 'ទំនាក់ទំនងយើងខ្ញុំ' },
  },
  hero: {
    welcome: {
      en: 'M.S.K — Advancing Evidence-Based Research, Governance, and Institutional Excellence',
      km: 'ម.ស.ក — លើកកម្ពស់ការសិក្សាស្រាវជ្រាវ អភិបាលកិច្ច និងឧត្តមភាពស្ថាប័នប្រកបដោយចីរភាព',
    },
    intro: {
      en: 'An authoritative institutional center dedicated to empirical policy research, multi-disciplinary capacity building, and strategic development partnerships across six specialized technical divisions.',
      km: 'មជ្ឈមណ្ឌលស្ថាប័នផ្លូវការដែលផ្តោតលើការសិក្សាស្រាវជ្រាវផ្អែកលើភស្តុតាង ការកសាងសមត្ថភាពពហុជំនាញ និងកិច្ចសហប្រតិបត្តិការអភិវឌ្ឍន៍យុទ្ធសាស្ត្រតាមរយៈផ្នែកជំនាញទាំង ៦។',
    },
    ctaPrimary: { en: 'About M.S.K', km: '១. អំពីយើងខ្ញុំ' },
    ctaSecondary: { en: 'Major Research Projects', km: '៦. គម្រោងស្រាវជ្រាវសំខាន់ៗ' },
    ribbon: [
      {
        label: { en: 'Office Hours', km: 'ម៉ោងធ្វើការ' },
        value: { en: 'Mon – Fri · 08:00 – 17:00', km: 'ច័ន្ទ – សុក្រ · ០៨:០០ – ១៧:០០' },
      },
      {
        label: { en: 'Headquarters', km: 'ទីស្នាក់ការកណ្តាល' },
        value: { en: 'Preah Norodom Blvd, Phnom Penh', km: 'មហាវិថីព្រះនរោត្តម រាជធានីភ្នំពេញ' },
      },
      {
        label: { en: 'Public Registry', km: 'ការិយាល័យចុះបញ្ជី' },
        value: { en: 'Building A · Ground Floor Desk', km: 'អគារ ក · ជាន់ផ្ទាល់ដី' },
      },
      {
        label: { en: 'Official Inquiry', km: 'ទូរស័ព្ទទំនាក់ទំនង' },
        value: { en: '+855 23 555 0190', km: '+៨៥៥ ២៣ ៥៥៥ ០១៩០' },
      },
    ],
  },
  sections: {
    announcements: {
      title: { en: 'Official Announcements', km: 'សេចក្ដីជូនដំណឹងផ្លូវការ' },
      subtitle: {
        en: 'Formal directives, public procurement notices, policy circulars, and institutional advisories.',
        km: 'សេចក្ដីជូនដំណឹងជាផ្លូវការ សារាចរណែនាំ ការដេញថ្លៃសាធារណៈ និងព័ត៌មានបន្ទាន់របស់ស្ថាប័ន។',
      },
      viewAll: { en: 'View All Announcements', km: 'មើលសេចក្ដីជូនដំណឹងទាំងអស់' },
      readMore: { en: 'Read Notice', km: 'អានលម្អិត' },
      urgentLabel: { en: 'Urgent Notice', km: 'សេចក្ដីជូនដំណឹងបន្ទាន់' },
      featuredLabel: { en: 'Featured Directive', km: 'សេចក្ដីជូនដំណឹងសំខាន់' },
    },
    events: {
      title: { en: 'Institutional Events & Forums', km: 'ព្រឹត្តិការណ៍ និងវេទិកាស្ថាប័ន' },
      subtitle: {
        en: 'Upcoming national symposiums, technical roundtables, and public policy consultations.',
        km: 'សន្និសីទជាតិ កិច្ចពិភាក្សាតុមូលបច្ចេកទេស និងវេទិកាពិគ្រោះយោបល់គោលនយោបាយសាធារណៈ។',
      },
      viewDetails: { en: 'View Event Details', km: 'មើលព័ត៌មានលម្អិត' },
    },
    activities: {
      title: { en: 'Field & Institutional Activities', km: 'សកម្មភាពការងាររបស់ស្ថាប័ន' },
      subtitle: {
        en: 'Documentary highlights from provincial workshops, inter-agency trainings, and research missions.',
        km: 'រូបភាពឯកសារពីសិក្ខាសាលាថ្នាក់ខេត្ត វគ្គបណ្តុះបណ្តាលអន្តរស្ថាប័ន និងបេសកកម្មស្រាវជ្រាវ។',
      },
      viewDetails: { en: 'View Details', km: 'មើលព័ត៌មានលម្អិត' },
    },
    about: {
      kicker: { en: '01 · Center for Defense Research and Innovation (M.S.K.)', km: '១. មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)' },
      title: { en: 'About Us', km: 'អំពីយើងខ្ញុំ' },
      subtitle: {
        en: 'Advancing technological capability, research infrastructure, and human capital for national defense innovation.',
        km: 'លើកកម្ពស់សមត្ថភាពបច្ចេកវិទ្យា ហេដ្ឋារចនាសម្ព័ន្ធស្រាវជ្រាវ និងមូលធនមនុស្ស ដើម្បីគាំទ្រដល់ប្រព័ន្ធនវានុវត្តន៍ការពារជាតិ។',
      },
      readMore: { en: 'Read Institutional Charter', km: 'អានលក្ខន្តិកៈ ម.ស.ក.' },
      introText: {
        en: 'Founded in 2026, the Defense Research and Innovation Center (M.S.K.) is a defense research, development, and innovation institution serving as a key driving force in advancing technological capability, research infrastructure, and human capital to support the national defense innovation ecosystem.',
        km: 'មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.) ត្រូវបានបង្កើតឡើងក្នុងឆ្នាំ២០២៦ ដែលជាស្ថាប័នស្រាវជ្រាវ អភិវឌ្ឍ និងនវានុវត្តន៍ក្នុងវិស័យការពារជាតិ ដែលដើរតួនាទីជាកម្លាំងជំរុញដ៏សំខាន់ក្នុងការលើកកម្ពស់សមត្ថភាពបច្ចេកវិទ្យា ហេដ្ឋារចនាសម្ព័ន្ធស្រាវជ្រាវ និងមូលធនមនុស្ស ដើម្បីគាំទ្រដល់ប្រព័ន្ធនវានុវត្តន៍ការពារជាតិ។',
      },
      historyTitle: { en: 'Strategic Planning & Partnerships', km: 'ការរៀបចំផែនការយុទ្ធសាស្ត្រ និងកិច្ចសហប្រតិបត្តិការ' },
      historyText: {
        en: 'Through strategic planning, building national and international cooperation networks, and working closely with academic institutions, research centers, and the private sector, we are committed to transforming new ideas and technologies into practical capabilities for national defense.',
        km: 'តាមរយៈការរៀបចំផែនការយុទ្ធសាស្ត្រ ការកសាងបណ្តាញសហប្រតិបត្តិការជាតិ និងអន្តរជាតិ និងការធ្វើការយ៉ាងជិតស្និទ្ធជាមួយស្ថាប័នសិក្សា មជ្ឈមណ្ឌលស្រាវជ្រាវ និងវិស័យឯកជន យើងខ្ញុំប្តេជ្ញាប្រែក្លាយគំនិត និងបច្ចេកវិទ្យាថ្មីៗ ទៅជាសមត្ថភាពជាក់ស្តែងសម្រាប់ការពារជាតិ។',
      },
    },
    visionMission: {
      kicker: { en: '02 · Vision & Mission', km: '២. ចក្ខុវិស័យ និងបេសកកម្ម' },
      title: { en: 'Vision, Mission & Core Principles', km: 'ចក្ខុវិស័យ និងបេសកកម្មរបស់ ម.ស.ក' },
      subtitle: {
        en: 'Strategic clarity and ethical standards guiding all six specialized divisions of M.S.K.',
        km: 'ទិសដៅយុទ្ធសាស្ត្រ និងគោលការណ៍ស្នូលដែលដឹកនាំផ្នែកជំនាញទាំង ៦ របស់ ម.ស.ក។',
      },
    },
    leadershipMessage: {
      kicker: { en: '03 · Leadership Message', km: '៣. សាររបស់ថ្នាក់ដឹកនាំ' },
      title: { en: 'Message from the Leadership', km: 'សាររបស់ថ្នាក់ដឹកនាំ' },
      subtitle: {
        en: 'Strategic direction and commitment to strengthening defense resilience, research, and technological innovation.',
        km: 'ទិសដៅយុទ្ធសាស្ត្រ និងការប្តេជ្ញាចិត្តក្នុងការពង្រឹងភាពធន់ ការស្រាវជ្រាវ និងនវានុវត្តន៍បច្ចេកវិទ្យាការពារជាតិ។',
      },
    },
    leadership: {
      kicker: { en: '04 · Structure & 6 Divisions', km: '៤. រចនាសម្ព័ន្ធរបស់អង្គភាព និងផ្នែកជំនាញទាំង ៦' },
      title: { en: 'Organization Structure & 6 Specialized Divisions', km: 'រចនាសម្ព័ន្ធអង្គភាព និងផ្នែកជំនាញទាំង ៦' },
      subtitle: {
        en: 'Executive governance hierarchy and the six technical divisions driving M.S.K operations.',
        km: 'រចនាសម្ព័ន្ធដឹកនាំ និងផ្នែកជំនាញឯកទេសទាំង ៦ ដែលអនុវត្តបេសកកម្មរបស់ ម.ស.ក។',
      },
      profilesTab: { en: 'Executive Leadership', km: 'ថ្នាក់ដឹកនាំស្ថាប័ន' },
      chartTab: { en: 'Org Chart & 6 Divisions', km: 'រចនាសម្ព័ន្ធ និងផ្នែកទាំង ៦' },
    },
    stats: {
      title: { en: 'Institutional Impact & Milestones', km: 'សមិទ្ធផល និងស្ថិតិប្រតិបត្តិការ ម.ស.ក' },
      subtitle: {
        en: 'Verified operational metrics recorded across our six technical divisions and national programs.',
        km: 'ទិន្នន័យប្រតិបត្តិការដែលបានកត់ត្រាពីផ្នែកជំនាញទាំង ៦ និងកម្មវិធីថ្នាក់ជាតិ។',
      },
    },
    research: {
      kicker: { en: '06 · Major Research Projects', km: '៦. គម្រោងស្រាវជ្រាវសំខាន់ៗ' },
      title: { en: 'Key Research Areas & Projects', km: 'គម្រោងស្រាវជ្រាវសំខាន់ៗ' },
      subtitle: {
        en: 'Core research domains, flagship initiatives, and strategic objectives across M.S.K.’s four research divisions.',
        km: 'វិស័យស្រាវជ្រាវ គម្រោងសំខាន់ៗ និងគោលដៅស្នូលតាមផ្នែកជំនាញស្រាវជ្រាវទាំង ៤ របស់ ម.ស.ក។',
      },
      viewDetails: { en: 'View Details', km: 'មើលព័ត៌មានលម្អិត' },
    },
    news: {
      title: { en: 'News & Official Media', km: 'ព័ត៌មាន និងប្រព័ន្ធផ្សព្វផ្សាយ' },
      subtitle: {
        en: 'Press briefings, bilateral memoranda, and analytical perspectives from M.S.K fellows.',
        km: 'សេចក្ដីប្រកាសព័ត៌មាន កិច្ចព្រមព្រៀងសហប្រតិបត្តិការ និងអត្ថបទវិភាគពីក្រុមអ្នកស្រាវជ្រាវ។',
      },
      readMore: { en: 'Read Full Article', km: 'អានអត្ថបទពេញ' },
    },
    gallery: {
      title: { en: 'Photo & Video Archive', km: 'បណ្ណសាររូបភាព និងវីដេអូ' },
      subtitle: {
        en: 'Curated visual documentation of official ceremonies, campus facilities, and field engagements.',
        km: 'ការប្រមូលផ្តុំរូបភាព និងវីដេអូឯកសារនៃពិធីផ្លូវការ បរិវេណស្ថាប័ន និងការចុះបេសកកម្ម។',
      },
    },
    contact: {
      kicker: { en: '07 · Contact Us', km: '៧. ទំនាក់ទំនងយើងខ្ញុំ' },
      title: { en: 'Contact M.S.K Secretariat', km: 'ទំនាក់ទំនងយើងខ្ញុំ — ម.ស.ក' },
      subtitle: {
        en: 'Reach our Secretariat, Public Records Office, or any of the six specialized divisions during working hours.',
        km: 'ទាក់ទងមកលេខាធិការដ្ឋាន ការិយាល័យឯកសារ ឬផ្នែកជំនាញទាំង ៦ ក្នុងម៉ោងធ្វើការផ្លូវការ។',
      },
    },
  },
};

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-2026-041',
    referenceNo: 'REF-2026/041',
    title: {
      en: 'Public Consultation on the 2027 Municipal Digital Governance Framework',
      km: 'ការពិគ្រោះយោបល់ជាសាធារណៈស្តីពីក្របខ័ណ្ឌអភិបាលកិច្ចឌីជីថលរដ្ឋបាលក្រុង-ស្រុក ឆ្នាំ២០២៧',
    },
    summary: {
      en: 'Provincial administrations, civil society stakeholders, and accredited academic institutions are invited to submit written technical feedback prior to January 15, 2027.',
      km: 'រដ្ឋបាលថ្នាក់ក្រោមជាតិ អង្គការសង្គមស៊ីវិល និងគ្រឹះស្ថានសិក្សា ត្រូវបានអញ្ជើញឱ្យផ្តល់មតិយោបល់បច្ចេកទេសជាលាយលក្ខណ៍អក្សរមុនថ្ងៃទី ១៥ ខែមករា ឆ្នាំ២០២៧។',
    },
    fullText: [
      {
        en: 'Pursuant to the National Public Sector Digitalization Roadmap, the National Institute for Public Policy & Development hereby opens a 30-day public consultation period for the draft 2027 Municipal Digital Governance Framework.',
        km: 'អនុលោមតាមផែនទីបង្ហាញផ្លូវឌីជីថលវិស័យសាធារណៈជាតិ វិទ្យាស្ថានជាតិគោលនយោបាយសាធារណៈ និងការអភិវឌ្ឍ សូមប្រកាសបើកការពិគ្រោះយោបល់ជាសាធារណៈរយៈពេល ៣០ថ្ងៃ លើសេចក្តីព្រាងក្របខ័ណ្ឌអភិបាលកិច្ចឌីជីថលឆ្នាំ២០២៧។',
      },
      {
        en: 'The draft establishes standardized interoperability protocols for municipal civil registries, electronic document verification, and transparent public-service turnaround benchmarks across all 25 administrative regions.',
        km: 'សេចក្តីព្រាងនេះកំណត់ស្តង់ដារអន្តរប្រតិបត្តិការសម្រាប់ការចុះបញ្ជីអត្រានុកូលដ្ឋាន ការផ្ទៀងផ្ទាត់ឯកសារអេឡិចត្រូនិក និងសូចនាករតម្លាភាពនៃការផ្តល់សេវាសាធារណៈនៅទូទាំង ២៥ រាជធានី-ខេត្ត។',
      },
      {
        en: 'Formal submissions must reference Circular REF-2026/041 and be transmitted through the Secretariat Portal or delivered to Building A, Ground Floor Registry Desk.',
        km: 'រាល់មតិយោបល់ផ្លូវការត្រូវភ្ជាប់លេខយោង REF-2026/041 និងផ្ញើតាមរយៈគេហទំព័រលេខាធិការដ្ឋាន ឬដាក់ជូនដោយផ្ទាល់នៅអគារ ក ជាន់ផ្ទាល់ដី។',
      },
    ],
    category: 'policy',
    categoryLabel: { en: 'Policy Circular', km: 'សារាចរគោលនយោបាយ' },
    date: 'Dec 04, 2026',
    dateKm: '០៤ ធ្នូ ២០២៦',
    isUrgent: true,
    isFeatured: true,
    image: IMAGES.eventSummit,
    issuer: {
      en: 'Office of the Executive Director',
      km: 'ខុទ្ទកាល័យនាយកប្រតិបត្តិ',
    },
  },
  {
    id: 'ann-2026-039',
    referenceNo: 'REF-2026/039',
    title: {
      en: 'Call for Applications: 2027 Public Policy Research Fellowship Cohort',
      km: 'សេចក្តីជូនដំណឹងជ្រើសរើសបេក្ខជនកម្មវិធីអាហារូបករណ៍ស្រាវជ្រាវគោលនយោបាយ ឆ្នាំ២០២៧',
    },
    summary: {
      en: 'Applications are open for twelve mid-career civil servants and economists to join the six-month applied research residency at our Phnom Penh campus.',
      km: 'វិទ្យាស្ថានបើកទទួលពាក្យស្នើសុំសម្រាប់មន្ត្រីរាជការ និងអ្នកសេដ្ឋកិច្ចចំនួន ១២ រូប ចូលរួមកម្មវិធីស្រាវជ្រាវរយៈពេល ៦ ខែ នៅទីស្នាក់ការរាជធានីភ្នំពេញ។',
    },
    fullText: [
      {
        en: 'The Directorate of Capacity & Leadership Development invites qualified public administration professionals and researchers to apply for the 2027 Fellowship Cohort.',
        km: 'នាយកដ្ឋានបណ្តុះបណ្តាលសមត្ថភាព និងភាពជាអ្នកដឹកនាំ សូមអញ្ជើញមន្ត្រីរាជការ និងអ្នកស្រាវជ្រាវដែលមានគុណវុឌ្ឍិដាក់ពាក្យចូលរួមកម្មវិធីអាហារូបករណ៍ឆ្នាំ២០២៧។',
      },
      {
        en: 'Selected fellows receive dedicated research mentorship, full archival library access, and opportunities to present policy briefs at the National Governance Symposium.',
        km: 'បេក្ខជនដែលត្រូវបានជ្រើសរើសនឹងទទួលបានការណែនាំពីអ្នកជំនាញជាន់ខ្ពស់ សិទ្ធិប្រើប្រាស់បណ្ណាល័យឯកសារ និងឱកាសបង្ហាញរបាយការណ៍គោលនយោបាយក្នុងវេទិកាជាតិ។',
      },
    ],
    category: 'recruitment',
    categoryLabel: { en: 'Fellowship & Recruitment', km: 'ការជ្រើសរើសបេក្ខជន' },
    date: 'Nov 28, 2026',
    dateKm: '២៨ វិច្ឆិកា ២០២៦',
    isUrgent: false,
    issuer: {
      en: 'Human Resources & Fellowship Desk',
      km: 'ការិយាល័យធនធានមនុស្ស',
    },
  },
  {
    id: 'ann-2026-036',
    referenceNo: 'REF-2026/036',
    title: {
      en: 'Invitation to Bid: Archival Digitization & Institutional Server Upgrade',
      km: 'សេចក្តីជូនដំណឹងដេញថ្លៃ៖ គម្រោងឌីជីថលនីយកម្មបណ្ណសារ និងធ្វើទំនើបកម្មប្រព័ន្ធម៉ាស៊ីនមេ',
    },
    summary: {
      en: 'Sealed technical and financial proposals are requested from licensed domestic systems integrators under Open Competitive Bidding Package NIPPD-ICB-09.',
      km: 'សូមអញ្ជើញក្រុមហ៊ុនបច្ចេកវិទ្យាដែលមានអាជ្ញាប័ណ្ណស្របច្បាប់ ដាក់សំណើបច្ចេកទេស និងហិរញ្ញវត្ថុក្រោមកញ្ចប់ដេញថ្លៃ NIPPD-ICB-09។',
    },
    fullText: [
      {
        en: 'In accordance with Public Procurement Guidelines, the Procurement Committee invites sealed bids for optical archival scanning hardware and redundant campus network infrastructure.',
        km: 'អនុលោមតាមនីតិវិធីលទ្ធកម្មសាធារណៈ គណៈកម្មាធិការលទ្ធកម្មសូមអញ្ជើញក្រុមហ៊ុនចូលរួមដេញថ្លៃសម្រាប់ឧបករណ៍ស្កេនបណ្ណសារ និងប្រព័ន្ធបណ្តាញសុវត្ថិភាព។',
      },
      {
        en: 'Bidding documents may be collected in person at the Finance & Procurement Directorate during standard working hours against an official receipt.',
        km: 'ឯកសារដេញថ្លៃអាចមកទទួលដោយផ្ទាល់នៅនាយកដ្ឋានហិរញ្ញវត្ថុ និងលទ្ធកម្ម រៀងរាល់ម៉ោងធ្វើការ។',
      },
    ],
    category: 'procurement',
    categoryLabel: { en: 'Public Procurement', km: 'លទ្ធកម្មសាធារណៈ' },
    date: 'Nov 21, 2026',
    dateKm: '២១ វិច្ឆិកា ២០២៦',
    isUrgent: true,
    issuer: {
      en: 'Procurement Review Committee',
      km: 'គណៈកម្មាធិការលទ្ធកម្ម',
    },
  },
  {
    id: 'ann-2026-033',
    referenceNo: 'REF-2026/033',
    title: {
      en: 'Operational Schedule Notice: Year-End Archival Audit & Public Holiday Closure',
      km: 'សេចក្តីជូនដំណឹងអំពីកាលវិភាគធ្វើការ៖ ការត្រួតពិនិត្យបណ្ណសារចុងឆ្នាំ និងថ្ងៃឈប់សម្រាកផ្លូវការ',
    },
    summary: {
      en: 'The Public Research Library and Ground Floor Registry Desk will observe adjusted hours on December 24 and close on national statutory holidays.',
      km: 'បណ្ណាល័យស្រាវជ្រាវសាធារណៈ និងការិយាល័យចុះបញ្ជីនឹងកែសម្រួលម៉ោងធ្វើការនៅថ្ងៃទី ២៤ ខែធ្នូ និងឈប់សម្រាកតាមប្រតិទិនផ្លូវការ។',
    },
    fullText: [
      {
        en: 'Please be advised that physical archive retrieval requests submitted after 15:00 on December 23 will be processed on the next official business day.',
        km: 'សូមជម្រាបជូនថារាល់ការស្នើសុំឯកសារបណ្ណសារក្រោយម៉ោង ១៥:០០ ថ្ងៃទី ២៣ ធ្នូ នឹងត្រូវដំណើរការនៅថ្ងៃធ្វើការបន្ទាប់។',
      },
    ],
    category: 'advisory',
    categoryLabel: { en: 'Public Advisory', km: 'សេចក្ដីណែនាំទូទៅ' },
    date: 'Nov 14, 2026',
    dateKm: '១៤ វិច្ឆិកា ២០២៦',
    isUrgent: false,
    issuer: {
      en: 'General Administration Secretariat',
      km: 'អគ្គលេខាធិការដ្ឋានរដ្ឋបាល',
    },
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'evt-symposium-2026',
    title: {
      en: 'Annual National Policy & Public Governance Symposium 2026',
      km: 'សន្និសីទជាតិប្រចាំឆ្នាំស្តីពីគោលនយោបាយសាធារណៈ និងអភិបាលកិច្ច ២០២៦',
    },
    description: {
      en: 'Two-day flagship conference convening senior policymakers, provincial governors, and economic researchers on fiscal decentralization.',
      km: 'សន្និសីទរយៈពេលពីរថ្ងៃដែលប្រមូលផ្តុំថ្នាក់ដឹកនាំគោលនយោបាយ អភិបាលខេត្ត និងអ្នកស្រាវជ្រាវសេដ្ឋកិច្ចស្តីពីវិមជ្ឈការហិរញ្ញវត្ថុ។',
    },
    fullDescription: {
      en: 'The 2026 National Policy Symposium examines multi-year budget planning, local infrastructure resilience, and digital civic service delivery across Cambodia’s municipal centers.',
      km: 'សន្និសីទជាតិឆ្នាំ២០២៦ ផ្តោតលើការរៀបចំផែនការថវិការយៈពេលមធ្យម ភាពធន់នៃហេដ្ឋារចនាសម្ព័ន្ធមូលដ្ឋាន និងការផ្តល់សេវាសាធារណៈតាមប្រព័ន្ធឌីជីថល។',
    },
    date: 'Dec 18 – 19, 2026',
    dateKm: '១៨ – ១៩ ធ្នូ ២០២៦',
    time: { en: '08:30 – 16:30 ICT', km: '០៨:៣០ – ១៦:៣០' },
    location: {
      en: 'Grand Auditorium, NIPPD Main Campus, Phnom Penh',
      km: 'សាលប្រជុំធំ ទីស្នាក់ការកណ្តាល វ.ជ.គ.អ រាជធានីភ្នំពេញ',
    },
    status: 'open',
    statusLabel: { en: 'Registration Open', km: 'កំពុងបើកចុះឈ្មោះ' },
    image: IMAGES.eventSummit,
    organizer: {
      en: 'Directorate of Economic & Governance Research',
      km: 'នាយកដ្ឋានស្រាវជ្រាវសេដ្ឋកិច្ច និងអភិបាលកិច្ច',
    },
    agenda: [
      { en: '08:30 · Delegate Accreditation & Opening Address', km: '០៨:៣០ · ការចុះឈ្មោះ និងសុន្ទរកថាបើកកម្មវិធី' },
      { en: '10:15 · Keynote Panel: Sub-National Fiscal Autonomy', km: '១០:១៥ · កិច្ចពិភាក្សាស្តីពីស្វ័យភាពហិរញ្ញវត្ថុថ្នាក់ក្រោមជាតិ' },
      { en: '14:00 · Technical Working Groups & Policy Draft Review', km: '១៤:០០ · ក្រុមការងារបច្ចេកទេស និងការពិនិត្យសេចក្តីព្រាង' },
    ],
  },
  {
    id: 'evt-roundtable-2027',
    title: {
      en: 'Inter-Provincial Workshop on Urban Land-Use & Climate Resilience',
      km: 'សិក្ខាសាលាអន្តរខេត្តស្តីពីការប្រើប្រាស់ដីធ្លីទីក្រុង និងភាពធន់នឹងអាកាសធាតុ',
    },
    description: {
      en: 'Hands-on technical planning roundtable for municipal planners and provincial engineering divisions.',
      km: 'វេទិកាបច្ចេកទេសសម្រាប់មន្ត្រីរៀបចំផែនការទីក្រុង និងមន្ទីរជំនាញថ្នាក់ខេត្ត។',
    },
    fullDescription: {
      en: 'Participants will review GIS flood-mapping standards, drainage zoning guidelines, and cross-jurisdictional municipal infrastructure investment templates.',
      km: 'អ្នកចូលរួមនឹងពិនិត្យលើស្តង់ដារផែនទីទឹកជំនន់ GIS គោលការណ៍រៀបចំប្រព័ន្ធលូ និងគំរូវិនិយោគហេដ្ឋារចនាសម្ព័ន្ធក្រុង។',
    },
    date: 'Jan 12, 2027',
    dateKm: '១២ មករា ២០២៧',
    time: { en: '09:00 – 15:30 ICT', km: '០៩:០០ – ១៥:៣០' },
    location: {
      en: 'Planning Studio B, Building II, Phnom Penh',
      km: 'សាលប្រជុំរៀបចំផែនការ ខ អគារទី២ រាជធានីភ្នំពេញ',
    },
    status: 'upcoming',
    statusLabel: { en: 'Upcoming', km: 'នឹងមកដល់ឆាប់ៗ' },
    image: IMAGES.activityWorkshop,
    organizer: {
      en: 'Urban & Regional Development Division',
      km: 'ផ្នែកអភិវឌ្ឍន៍ទីក្រុង និងតំបន់',
    },
    agenda: [
      { en: '09:00 · Baseline Urban Growth Projections', km: '០៩:០០ · ការព្យាករណ៍កំណើននគរូបនីយកម្ម' },
      { en: '11:00 · Drainage & Green Corridor Mapping Exercise', km: '១១:០០ · ការអនុវត្តគូរផែនទីបណ្តាញលូ និងតំបន់បៃតង' },
    ],
  },
  {
    id: 'evt-archive-colloquium',
    title: {
      en: 'Public Records & Institutional Transparency Colloquium',
      km: 'សិក្ខាសាលាស្តីពីបណ្ណសារសាធារណៈ និងតម្លាភាពស្ថាប័ន',
    },
    description: {
      en: 'A quarterly briefing on open-data standards, legislative archiving, and citizen access to public records.',
      km: 'កិច្ចប្រជុំប្រចាំត្រីមាសស្តីពីស្តង់ដារទិន្នន័យបើកចំហ ការរក្សាទុកឯកសារច្បាប់ និងសិទ្ធិទទួលព័ត៌មាន។',
    },
    fullDescription: {
      en: 'Reviewing the 2026 archival indexing milestone across 14 partner ministries and demonstrating the bilingual public document lookup architecture.',
      km: 'ពិនិត្យលទ្ធផលការរៀបចំសន្ទស្សន៍បណ្ណសារឆ្នាំ២០២៦ នៅតាមក្រសួងដៃគូចំនួន ១៤ និងបង្ហាញប្រព័ន្ធស្វែងរកឯកសារទ្វេភាសា។',
    },
    date: 'Nov 10, 2026',
    dateKm: '១០ វិច្ឆិកា ២០២៦',
    time: { en: '13:30 – 17:00 ICT', km: '១៣:៣០ – ១៧:០០' },
    location: {
      en: 'Civic Research Library Atrium, Phnom Penh',
      km: 'សាលបណ្ណាល័យស្រាវជ្រាវ រាជធានីភ្នំពេញ',
    },
    status: 'completed',
    statusLabel: { en: 'Completed · Summary Available', km: 'បានបញ្ចប់ · មានរបាយការណ៍' },
    image: IMAGES.aboutHall,
    organizer: {
      en: 'Directorate of Public Documentation',
      km: 'នាយកដ្ឋានឯកសារ និងបណ្ណសារសាធារណៈ',
    },
    agenda: [
      { en: '13:30 · Archival Metadata Standardization Report', km: '១៣:៣០ · របាយការណ៍ស្តង់ដារទិន្នន័យបណ្ណសារ' },
      { en: '15:15 · Inter-Ministerial Open Repository Demo', km: '១៥:១៥ · ការបង្ហាញប្រព័ន្ធឃ្លាំងឯកសាររួម' },
    ],
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-01',
    title: {
      en: 'Defense Technology Innovation & Systems Engineering Technical Workshop',
      km: 'សិក្ខាសាលាបច្ចេកទេសស្តីពីនវានុវត្តន៍បច្ចេកវិទ្យា និងវិស្វកម្មប្រព័ន្ធការពារជាតិ',
    },
    date: 'Nov 29, 2026',
    dateKm: '២៩ វិច្ឆិកា ២០២៦',
    location: {
      en: 'DRIC Headquarters, Phnom Penh',
      km: 'ទីស្នាក់ការ ម.ស.ក. រាជធានីភ្នំពេញ',
    },
    description: {
      en: 'DRIC technical teams reviewed multi-domain integration frameworks linking hardware, software, sensors, and prototype validation.',
      km: 'ក្រុមការងារជំនាញ ម.ស.ក. បានពិភាក្សាលើការផ្សារភ្ជាប់ប្រព័ន្ធ Hardware, Software, ឧបករណ៍ចាប់សញ្ញា និងការអភិវឌ្ឍគំរូដើម។',
    },
    details: {
      en: 'Specialists from the Systems Engineering, Digital Technology, and Military Research divisions convened to establish quality assurance standards and accelerate transitions from laboratory prototypes to practical field deployment.',
      km: 'មន្ត្រីជំនាញពីផ្នែកស្រាវជ្រាវវិស្វកម្មប្រព័ន្ធ បច្ចេកវិទ្យាឌីជីថល និងយុទ្ធោបករណ៍យោធា បានចូលរួមរៀបចំស្តង់ដារធានាគុណភាព ដើម្បីពន្លឿនការផ្លាស់ប្តូរពីគំរូដើមក្នុងមន្ទីរពិសោធន៍ទៅជាការប្រើប្រាស់ជាក់ស្តែង។',
    },
    image: IMAGES.activityWorkshop,
    visualVariant: 'workshop',
    featured: true,
  },
  {
    id: 'act-02',
    title: {
      en: 'Research Cooperation Signing with Academic Institutions & Technology Partners',
      km: 'ពិធីចុះហត្ថលេខាពង្រឹងកិច្ចសហប្រតិបត្តិការស្រាវជ្រាវជាមួយស្ថាប័នសិក្សា និងដៃគូបច្ចេកវិទ្យា',
    },
    date: 'Nov 19, 2026',
    dateKm: '១៩ វិច្ឆិកា ២០២៦',
    location: {
      en: 'DRIC Executive Hall, Phnom Penh',
      km: 'សាលប្រជុំ ម.ស.ក. រាជធានីភ្នំពេញ',
    },
    description: {
      en: 'Establishing strategic partnerships between DRIC, research centers, and the private sector for joint R&D and knowledge exchange.',
      km: 'បង្កើតបណ្តាញសហប្រតិបត្តិការរវាង ម.ស.ក. គ្រឹះស្ថានស្រាវជ្រាវ និងវិស័យឯកជន ដើម្បីផ្លាស់ប្តូរចំណេះដឹង និងបច្ចេកវិទ្យា។',
    },
    details: {
      en: 'Coordinated by the Cooperation Division, the accord promotes joint research initiatives, technical workshops, and shared innovation laboratories supporting national defense capability modernization.',
      km: 'សម្របសម្រួលដោយផ្នែកសហប្រតិបត្តិការ កិច្ចព្រមព្រៀងនេះជំរុញគម្រោងស្រាវជ្រាវរួមគ្នា សិក្ខាសាលាបច្ចេកទេស និងការអភិវឌ្ឍសមត្ថភាពស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ។',
    },
    image: IMAGES.newsBriefing,
    visualVariant: 'briefing',
  },
  {
    id: 'act-03',
    title: {
      en: 'Cybersecurity Resilience & Digital Technology Capacity Building Program',
      km: 'វគ្គបណ្តុះបណ្តាលពង្រឹងសមត្ថភាពសន្តិសុខសាយប័រ និងបច្ចេកវិទ្យាឌីជីថល',
    },
    date: 'Nov 05, 2026',
    dateKm: '០៥ វិច្ឆិកា ២០២៦',
    location: {
      en: 'DRIC Digital & Cyber Lab',
      km: 'មន្ទីរពិសោធន៍ឌីជីថល ម.ស.ក.',
    },
    description: {
      en: 'Specialized human capital training on network defense, cryptography, AI analytics, simulation, and cloud platforms.',
      km: 'ការបណ្តុះបណ្តាលមូលធនមនុស្សជំនាញផ្នែកការពារបណ្តាញ គ្រីបតូក្រាហ្វី បញ្ញាសិប្បនិម្មិត (AI) និងការវិភាគទិន្នន័យ។',
    },
    details: {
      en: 'Research fellows completed intensive exercises in cyber vulnerability assessment, cryptographic security, and AI-enabled situational analysis tools to strengthen defense digital resilience.',
      km: 'មន្ត្រីជំនាញបានអនុវត្តលំហាត់វាយតម្លៃភាពងាយរងគ្រោះនៃប្រព័ន្ធព័ត៌មាន ការការពារសន្តិសុខសាយប័រ និងការប្រើប្រាស់ថ្នាលបច្ចេកវិទ្យាឌីជីថលទំនើបៗ។',
    },
    image: IMAGES.aboutHall,
    visualVariant: 'library',
  },
  {
    id: 'act-04',
    title: {
      en: 'Annual Defense Research & Equipment Prototyping Showcase Forum',
      km: 'វេទិកាបង្ហាញសមិទ្ធផលស្រាវជ្រាវ និងគំរូដើមយុទ្ធោបករណ៍ការពារជាតិ',
    },
    date: 'Oct 22, 2026',
    dateKm: '២២ តុលា ២០២៦',
    location: {
      en: 'DRIC Conference Hall, Phnom Penh',
      km: 'សាលសន្និសីទ ម.ស.ក. រាជធានីភ្នំពេញ',
    },
    description: {
      en: 'Testing and demonstration of mechanical engineering, robotics, unmanned systems, and specialized tactical equipment prototypes.',
      km: 'ការធ្វើតេស្តវាយតម្លៃគំរូដើមផ្នែកមេកានិក មនុស្សយន្ត ប្រព័ន្ធគ្មានមនុស្សបើក និងបរិក្ខារយោធាឯកទេស។',
    },
    details: {
      en: 'The forum highlighted durable hardware innovations, materials science research, and partnerships with domestic engineering facilities to enhance self-reliant defense manufacturing.',
      km: 'វេទិកានេះបានបង្ហាញពីលទ្ធផលស្រាវជ្រាវសម្ភារៈ វិស្វកម្មមេកានិក និងការសហការជាមួយរោងចក្រផលិតកម្មក្នុងស្រុក ដើម្បីលើកកម្ពស់ភាពម្ចាស់ការផ្នែកបរិក្ខារការពារជាតិ។',
    },
    image: IMAGES.eventSummit,
    visualVariant: 'summit',
  },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    id: 'lead-1',
    name: { en: 'Dr. Sokha Vannarith', km: 'បណ្ឌិត សុខា វណ្ណារិទ្ធ' },
    position: { en: 'Director General', km: 'អគ្គនាយកស្ថាប័ន' },
    department: { en: 'Office of the Executive Directorate', km: 'អគ្គនាយកដ្ឋានប្រតិបត្តិ' },
    tenure: { en: 'Appointed 2021 · 22 Years Public Service', km: 'តែងតាំងឆ្នាំ ២០២១ · បទពិសោធន៍ ២២ ឆ្នាំ' },
    bio: {
      en: 'Leads institutional strategy, inter-ministerial policy coordination, and national public governance reform programs. Holds a PhD in Public Policy & Institutional Economics.',
      km: 'ដឹកនាំយុទ្ធសាស្ត្រស្ថាប័ន ការសម្របសម្រួលគោលនយោបាយអន្តរក្រសួង និងកម្មវិធីកំណែទម្រង់អភិបាលកិច្ចសាធារណៈជាតិ។ បញ្ចប់ថ្នាក់បណ្ឌិតផ្នែកគោលនយោបាយសាធារណៈ និងសេដ្ឋកិច្ចស្ថាប័ន។',
    },
    portrait: IMAGES.directorPortrait,
    initials: 'SV',
  },
  {
    id: 'lead-2',
    name: { en: 'H.E. Channary Keo', km: 'លោកជំទាវ ចាន់ណារី កែវ' },
    position: { en: 'Deputy Director General for Policy Research', km: 'អគ្គនាយករងទទួលបន្ទុកស្រាវជ្រាវគោលនយោបាយ' },
    department: { en: 'Directorate of Economic & Governance Research', km: 'នាយកដ្ឋានស្រាវជ្រាវសេដ្ឋកិច្ច និងអភិបាលកិច្ច' },
    tenure: { en: 'Appointed 2022 · Macroeconomics & Law', km: 'តែងតាំងឆ្នាំ ២០២២ · ម៉ាក្រូសេដ្ឋកិច្ច និងច្បាប់' },
    bio: {
      en: 'Oversees empirical policy evaluation, fiscal decentralization studies, and quarterly legislative impact assessments across national ministries.',
      km: 'គ្រប់គ្រងការវាយតម្លៃគោលនយោបាយផ្អែកលើភស្តុតាង ការសិក្សាវិមជ្ឈការហិរញ្ញវត្ថុ និងការវាយតម្លៃផលប៉ះពាល់ច្បាប់ប្រចាំត្រីមាស។',
    },
    initials: 'CK',
  },
  {
    id: 'lead-3',
    name: { en: 'Mr. Piseth Rithy', km: 'លោក ពិសិដ្ឋ រិទ្ធី' },
    position: { en: 'Deputy Director General for Capacity & Training', km: 'អគ្គនាយករងទទួលបន្ទុកបណ្តុះបណ្តាលសមត្ថភាព' },
    department: { en: 'Directorate of Capacity & Leadership', km: 'នាយកដ្ឋានបណ្តុះបណ្តាល និងភាពជាអ្នកដឹកនាំ' },
    tenure: { en: 'Appointed 2023 · Public Administration', km: 'តែងតាំងឆ្នាំ ២០២៣ · រដ្ឋបាលសាធារណៈ' },
    bio: {
      en: 'Directs executive leadership fellowships, municipal civil-service curriculum design, and regional workshop deployment across all provinces.',
      km: 'ដឹកនាំកម្មវិធីអាហារូបករណ៍ថ្នាក់ដឹកនាំ ការរៀបចំកម្មវិធីសិក្សាមន្ត្រីរាជការ និងសិក្ខាសាលាថ្នាក់ក្រោមជាតិ។',
    },
    initials: 'PR',
  },
  {
    id: 'lead-4',
    name: { en: 'Mrs. Dara Mony', km: 'លោកស្រី តារា មុនី' },
    position: { en: 'Secretary General & Chief Legal Counsel', km: 'អគ្គលេខាធិការ និងទីប្រឹក្សាច្បាប់ជាន់ខ្ពស់' },
    department: { en: 'General Administration & Legal Secretariat', km: 'អគ្គលេខាធិការដ្ឋានរដ្ឋបាល និងនីតិកម្ម' },
    tenure: { en: 'Appointed 2020 · Administrative Law', km: 'តែងតាំងឆ្នាំ ២០២០ · នីតិរដ្ឋបាល' },
    bio: {
      en: 'Manages institutional compliance, public procurement integrity, archival governance, and official statutory communications.',
      km: 'គ្រប់គ្រងអនុលោមភាពស្ថាប័ន សុចរិតភាពលទ្ធកម្មសាធារណៈ អភិបាលកិច្ចបណ្ណសារ និងទំនាក់ទំនងផ្លូវការ។',
    },
    initials: 'DM',
  },
];

export const DEPARTMENTS: DepartmentDivision[] = [
  {
    id: 'dept-1',
    code: 'DIV-01',
    name: {
      en: '1. Secretariat Division',
      km: '១. ផ្នែកលេខាធិការដ្ឋាន',
    },
    head: {
      en: 'Head of Secretariat Division',
      km: 'ប្រធានផ្នែកលេខាធិការដ្ឋាន',
    },
    mandate: {
      en: 'Serves as the administrative backbone, strategic planning hub, and general operations coordinator of the institution.',
      km: 'ដើរតួនាទីជាឆ្អឹងខ្នងផ្នែករដ្ឋបាល ផែនការយុទ្ធសាស្ត្រ និងប្រតិបត្តិការទូទៅរបស់ស្ថាប័ន។',
    },
    units: [
      {
        en: 'Formulate development plans, action plans, and strategic budget plans.',
        km: 'រៀបចំផែនការអភិវឌ្ឍន៍ ផែនការសកម្មភាព និង ផែនការយុទ្ធសាស្ត្រថវិកា',
      },
      {
        en: 'Coordinate general operations, human capital development, and research infrastructure management.',
        km: 'សម្របសម្រួលប្រតិបត្តិការទូទៅ ការអភិវឌ្ឍមូលធនមនុស្ស និងការគ្រប់គ្រងហេដ្ឋារចនាសម្ព័ន្ធស្រាវជ្រាវ។',
      },
    ],
  },
  {
    id: 'dept-2',
    code: 'DIV-02',
    name: {
      en: '2. Cooperation Division',
      km: '២. ផ្នែកសហប្រតិបត្តិការ',
    },
    head: {
      en: 'Head of Cooperation Division',
      km: 'ប្រធានផ្នែកសហប្រតិបត្តិការ',
    },
    mandate: {
      en: 'Promotes and coordinates cooperation with national, international, and private-sector partners to support research and innovation.',
      km: 'ជំរុញ និងសម្របសម្រួលកិច្ចសហប្រតិបត្តិការជាមួយដៃគូជាតិ អន្តរជាតិ និងវិស័យឯកជន ដើម្បីគាំទ្រដល់ការស្រាវជ្រាវនិងនវានុវត្តន៍។',
    },
    units: [
      {
        en: 'Establish, manage, and advance strategic cooperation with national and international R&D institutions.',
        km: 'បង្កើត និងគ្រប់គ្រងលើកកម្ពស់កិច្ចសហប្រតិបត្តិការយុទ្ធសាស្ត្រជាមួយស្ថាប័នស្រាវជ្រាវនិងអភិវឌ្ឍន៍ជាតិនិងអន្តរជាតិ។',
      },
      {
        en: 'Collaborate with institutions, units, institutes, establishments, R&D centers, and the private sector to drive and strengthen research and innovation.',
        km: 'សហការជាមួយស្ថាប័ន អង្គភាព វិទ្យាស្ថាន គ្រឹះស្ថាន មជ្ឈមណ្ឌលស្រាវជ្រាវនិងអភិវឌ្ឍន៍ និងវិស័យឯកជន ដើម្បីជំរុញនិងពង្រឹងការស្រាវជ្រាវនិងនវានុវត្តន៍។',
      },
      {
        en: 'Coordinate knowledge and technology exchanges, workshops, and joint research projects.',
        km: 'សម្របសម្រួលការផ្លាស់ប្តូរចំណេះដឹង បច្ចេកវិទ្យា សិក្ខាសាលា និងគម្រោងស្រាវជ្រាវរួមគ្នា។',
      },
    ],
  },
  {
    id: 'dept-3',
    code: 'DIV-03',
    name: {
      en: '3. Cybersecurity Research Division',
      km: '៣. ផ្នែកស្រាវជ្រាវសន្តិសុខសាយប័រ',
    },
    head: {
      en: 'Head of Cybersecurity Research Division',
      km: 'ប្រធានផ្នែកស្រាវជ្រាវសន្តិសុខសាយប័រ',
    },
    mandate: {
      en: 'Safeguards national defense networks, digital infrastructure, and information systems within the defense sector.',
      km: 'ការពារបណ្តាញការពារជាតិ ហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល និងប្រព័ន្ធព័ត៌មានក្នុងវិស័យការពារជាតិ។',
    },
    units: [
      {
        en: 'Research and develop cybersecurity defense technologies, cryptographic protocols, and network defense architectures.',
        km: 'ស្រាវជ្រាវ និងអភិវឌ្ឍបច្ចេកវិទ្យាការពារសន្តិសុខសាយប័រ ពិធីសារគ្រីបតូក្រាហ្វី និងស្ថាបត្យកម្មការពារបណ្តាញ។',
      },
      {
        en: 'Conduct vulnerability assessments, cyber resilience testing, and information-system protection measures.',
        km: 'ធ្វើការវាយតម្លៃភាពងាយរងគ្រោះ ការធ្វើតេស្តភាពធន់នឹងសាយប័រ និងវិធានការការពារប្រព័ន្ធព័ត៌មាន។',
      },
      {
        en: 'Contribute to developing specialized cybersecurity human capital for the national defense sector.',
        km: 'ចូលរួមអភិវឌ្ឍមូលធនមនុស្សជំនាញផ្នែកសន្តិសុខសាយប័រសម្រាប់វិស័យការពារជាតិ។',
      },
    ],
  },
  {
    id: 'dept-4',
    code: 'DIV-04',
    name: {
      en: '4. Digital Technology Research Division',
      km: '៤. ផ្នែកស្រាវជ្រាវបច្ចេកវិទ្យាឌីជីថល',
    },
    head: {
      en: 'Head of Digital Technology Research Division',
      km: 'ប្រធានផ្នែកស្រាវជ្រាវបច្ចេកវិទ្យាឌីជីថល',
    },
    mandate: {
      en: 'Researches, develops, and innovates digital solutions and technologies to elevate the national defense innovation ecosystem.',
      km: 'ស្រាវជ្រាវ អភិវឌ្ឍ និងនវានុវត្តដំណោះស្រាយ និងបច្ចេកវិទ្យាឌីជីថល ដើម្បីលើកកម្ពស់ប្រព័ន្ធនវានុវត្តន៍ការពារជាតិ។',
    },
    units: [
      {
        en: 'Research and apply Artificial Intelligence (AI), Big Data analytics, Simulation, and Cloud technologies.',
        km: 'ស្រាវជ្រាវ និងអនុវត្តបច្ចេកវិទ្យាបញ្ញាសិប្បនិម្មិត (AI) ការវិភាគទិន្នន័យធំ (Big Data) ការក្លែងធ្វើ (Simulation) និងបច្ចេកវិទ្យាក្លោដ។',
      },
      {
        en: 'Develop intelligent software platforms and digital transformation tools to enhance operational efficiency and situational analysis.',
        km: 'អភិវឌ្ឍថ្នាលកម្មវិធីឆ្លាតវៃ និងឧបករណ៍បរិវត្តកម្មឌីជីថល ដើម្បីបង្កើនប្រសិទ្ធភាពការងារ និងការវិភាគស្ថានការណ៍។',
      },
      {
        en: 'Collaborate with technology institutions and the private sector to advance modern digital technologies.',
        km: 'សហការជាមួយគ្រឹះស្ថានបច្ចេកវិទ្យា និងវិស័យឯកជន ដើម្បីអភិវឌ្ឍបច្ចេកវិទ្យាឌីជីថលទំនើបៗ។',
      },
    ],
  },
  {
    id: 'dept-5',
    code: 'DIV-05',
    name: {
      en: '5. Systems Engineering Research Division',
      km: '៥. ផ្នែកស្រាវជ្រាវវិស្វកម្មប្រព័ន្ធ',
    },
    head: {
      en: 'Head of Systems Engineering Research Division',
      km: 'ប្រធានផ្នែកស្រាវជ្រាវវិស្វកម្មប្រព័ន្ធ',
    },
    mandate: {
      en: 'Researches, designs, integrates, and develops complex engineering and technical systems to support R&D in the defense sector.',
      km: 'ស្រាវជ្រាវ រចនា បញ្ចូល និងអភិវឌ្ឍប្រព័ន្ធវិស្វកម្ម និងបច្ចេកទេសស្មុគស្មាញ ដើម្បីគាំទ្រដល់ការស្រាវជ្រាវនិងអភិវឌ្ឍន៍ក្នុងវិស័យការពារជាតិ។',
    },
    units: [
      {
        en: 'Apply systems engineering principles to integrate Hardware, Software, communication systems, and sensors.',
        km: 'អនុវត្តគោលការណ៍វិស្វកម្មប្រព័ន្ធ ដើម្បីផ្សារភ្ជាប់ផ្នែករឹង (Hardware) ផ្នែកសុសវែរទន់ (Software) ប្រព័ន្ធទំនាក់ទំនង និងឧបករណ៍ចាប់សញ្ញា។',
      },
      {
        en: 'Oversee system architecture design, standards compliance, and quality assurance across research projects.',
        km: 'ត្រួតពិនិត្យការរចនាស្ថាបត្យកម្មប្រព័ន្ធ ការអនុលោមតាមស្តង់ដារ និងការធានាគុណភាពលើគម្រោងស្រាវជ្រាវ។',
      },
      {
        en: 'Ensure seamless transition from laboratory prototypes into practical operational capabilities.',
        km: 'ធានាការផ្លាស់ប្តូរដោយរលូនពីគំរូដើមក្នុងមន្ទីរពិសោធន៍ ទៅជាសមត្ថភាពប្រើប្រាស់ជាក់ស្តែង។',
      },
    ],
  },
  {
    id: 'dept-6',
    code: 'DIV-06',
    name: {
      en: '6. Military Equipment Research Division',
      km: '៦. ផ្នែកស្រាវជ្រាវយុទ្ធោបករណ៍យោធា',
    },
    head: {
      en: 'Head of Military Equipment Research Division',
      km: 'ប្រធានផ្នែកស្រាវជ្រាវយុទ្ធោបករណ៍យោធា',
    },
    mandate: {
      en: 'Researches, designs, prototypes, and modernizes defense equipment, tactical gear, and specialized military apparatus.',
      km: 'ស្រាវជ្រាវ រចនា ផលិតគំរូដើម (Prototyping) និងធ្វើទំនើបកម្មគ្រឿងបរិក្ខារការពារជាតិ ឧបករណ៍យុទ្ធវិធី និងបរិក្ខារយោធាឯកទេស។',
    },
    units: [
      {
        en: 'Conduct research in mechanical engineering, materials science, robotics, unmanned systems, and specialized military equipment.',
        km: 'ធ្វើការស្រាវជ្រាវលើផ្នែកវិស្វកម្មមេកានិក វិទ្យាសាស្ត្រសម្ភារៈ មនុស្សយន្ត ប្រព័ន្ធគ្មានមនុស្សបើក និងបរិក្ខារយោធាឯកទេស។',
      },
      {
        en: 'Evaluate, test, and refine military equipment to enhance durability, effectiveness, and alignment with operational needs.',
        km: 'វាយតម្លៃ ធ្វើតេស្ត និងកែលម្អបរិក្ខារយោធា ដើម្បីបង្កើនភាពធន់ ប្រសិទ្ធភាព និងភាពសមស្របតាមតម្រូវការជាក់ស្តែង។',
      },
      {
        en: 'Partner with domestic engineering institutes and manufacturing facilities to strengthen national defense production capacity.',
        km: 'សហការជាមួយគ្រឹះស្ថានវិស្វកម្ម និងរោងចក្រផលិតកម្មក្នុងស្រុក ដើម្បីលើកកម្ពស់សមត្ថភាពផលិតកម្មការពារជាតិ។',
      },
    ],
  },
];

export const LEADERSHIP_MESSAGE = {
  quote: {
    en: 'Investing in research, innovation, and human resource development is a vital foundation for strengthening national defense resilience and capability.',
    km: 'ការវិនិយោគលើការស្រាវជ្រាវ នវានុវត្តន៍ និងការអភិវឌ្ឍធនធានមនុស្ស គឺជាមូលដ្ឋានគ្រឹះដ៏សំខាន់សម្រាប់ពង្រឹងភាពធន់ និងសមត្ថភាពការពារជាតិ។',
  },
  greeting: {
    en: 'Official Statement',
    km: 'សារស្វាគមន៍ផ្លូវការ',
  },
  paragraphs: [
    {
      en: '“Welcome to our official website. In a context of rapid technological advancement, investing in research, innovation, and human resource development is an essential foundation for strengthening national defense resilience and capability.',
      km: '«សូមស្វាគមន៍មកកាន់គេហទំព័រផ្លូវការរបស់យើងខ្ញុំ។ នៅក្នុងបរិបទដែលបច្ចេកវិទ្យាមានការរីកចម្រើនយ៉ាងឆាប់រហ័ស ការវិនិយោគលើការស្រាវជ្រាវ នវានុវត្តន៍ និងការអភិវឌ្ឍធនធានមនុស្ស គឺជាមូលដ្ឋានគ្រឹះដ៏សំខាន់សម្រាប់ពង្រឹងភាពធន់ និងសមត្ថភាពការពារជាតិ។',
    },
    {
      en: 'The leadership and technical specialists of our institution are committed to fulfilling our roles and duties with the highest sense of responsibility, while expanding cooperation with national and international partners, research institutions, and the private sector to contribute to building a stronger and more modern defense innovation system.”',
      km: 'ថ្នាក់ដឹកនាំ និងមន្ត្រីជំនាញនៃអង្គភាពរបស់យើងខ្ញុំ ប្តេជ្ញាអនុវត្តតួនាទី និងភារកិច្ចប្រកបដោយស្មារតីទទួលខុសត្រូវខ្ពស់ ព្រមទាំងពង្រីកកិច្ចសហការជាមួយដៃគូជាតិ អន្តរជាតិ គ្រឹះស្ថានស្រាវជ្រាវ និងវិស័យឯកជន ដើម្បីរួមចំណែកលើកកម្ពស់ប្រព័ន្ធនវានុវត្តន៍ការពារជាតិឱ្យកាន់តែរឹងមាំ និងទំនើប។»',
    },
  ],
  signOff: {
    name: {
      en: '[Name and Rank / Position of Leadership]',
      km: '[ឈ្មោះ និងឋានន្តរសក្តិ/តួនាទីរបស់ថ្នាក់ដឹកនាំ]',
    },
    title: {
      en: 'Director, Center for Defense Research and Innovation (M.S.K.)',
      km: 'ប្រធាន មជ្ឈមណ្ឌលស្រាវជ្រាវនិងនវានុវត្តន៍ការពារជាតិ (ម.ស.ក.)',
    },
    date: { en: 'Phnom Penh · 2026', km: 'រាជធានីភ្នំពេញ · ២០២៦' },
  },
};

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'res-01',
    code: 'PRJ-2026-01',
    title: {
      en: 'Network Defense, Cryptography & System Vulnerability Assessment',
      km: 'ការពារបណ្តាញ គ្រីបតូក្រាហ្វី និងការវាយតម្លៃភាពងាយរងគ្រោះនៃប្រព័ន្ធព័ត៌មាន',
    },
    summary: {
      en: 'Enhance cyber resilience and safeguard defense information systems',
      km: 'លើកកម្ពស់ភាពធន់នឹងសាយប័រ និងសុវត្ថិភាពប្រព័ន្ធការពារជាតិ',
    },
    objectives: [
      {
        en: 'Enhance cyber resilience and safeguard defense information systems.',
        km: 'លើកកម្ពស់ភាពធន់នឹងសាយប័រ និងសុវត្ថិភាពប្រព័ន្ធការពារជាតិ។',
      },
      {
        en: 'Advance network defense architectures, cryptographic protocols, and continuous system vulnerability assessment.',
        km: 'អភិវឌ្ឍបច្ចេកវិទ្យាការពារបណ្តាញ ពិធីសារគ្រីបតូក្រាហ្វី និងការធ្វើតេស្តវាយតម្លៃភាពងាយរងគ្រោះនៃប្រព័ន្ធព័ត៌មាន។',
      },
    ],
    findings: {
      en: 'Strengthens institutional cyber defense readiness across national defense digital infrastructure.',
      km: 'ពង្រឹងសមត្ថភាពការពារ និងភាពធន់នៃហេដ្ឋារចនាសម្ព័ន្ធឌីជីថល និងប្រព័ន្ធព័ត៌មានក្នុងវិស័យការពារជាតិ។',
    },
    division: {
      en: 'Cybersecurity Research Division',
      km: 'ផ្នែកស្រាវជ្រាវសន្តិសុខសាយប័រ',
    },
    category: 'digital',
    categoryLabel: { en: 'Cybersecurity', km: 'សន្តិសុខសាយប័រ' },
    period: { en: '2026 – Ongoing', km: '២០២៦ – បច្ចុប្បន្ន' },
    status: 'ongoing',
    statusLabel: { en: 'Active Research', km: 'កំពុងអនុវត្ត' },
    leadResearcher: { en: 'Cybersecurity Research Division', km: 'ផ្នែកស្រាវជ្រាវសន្តិសុខសាយប័រ' },
    image: IMAGES.newsBriefing,
  },
  {
    id: 'res-02',
    code: 'PRJ-2026-02',
    title: {
      en: 'Artificial Intelligence (AI), Big Data Analytics, Simulation & Digital Platforms',
      km: 'បញ្ញាសិប្បនិម្មិត (AI) ការវិភាគទិន្នន័យ ការក្លែងធ្វើ (Simulation) និងថ្នាលឌីជីថល',
    },
    summary: {
      en: 'Support situational analysis, operational efficiency, and digital transformation',
      km: 'គាំទ្រការវិភាគស្ថានការណ៍ ប្រសិទ្ធភាពការងារ និងបរិវត្តកម្មឌីជីថល',
    },
    objectives: [
      {
        en: 'Support situational analysis, operational efficiency, and digital transformation.',
        km: 'គាំទ្រការវិភាគស្ថានការណ៍ ប្រសិទ្ធភាពការងារ និងបរិវត្តកម្មឌីជីថល។',
      },
      {
        en: 'Develop AI-assisted analytics, modeling simulations, and intelligent digital platforms.',
        km: 'ស្រាវជ្រាវ និងអភិវឌ្ឍប្រព័ន្ធបញ្ញាសិប្បនិម្មិត (AI) ការវិភាគទិន្នន័យធំ ការក្លែងធ្វើ និងថ្នាលកម្មវិធីឌីជីថល។',
      },
    ],
    findings: {
      en: 'Accelerates data-driven decision support and digital capability across defense operations.',
      km: 'ជំរុញការសម្រេចចិត្តផ្អែកលើទិន្នន័យ និងលើកកម្ពស់បរិវត្តកម្មឌីជីថលក្នុងវិស័យការពារជាតិ។',
    },
    division: {
      en: 'Digital Technology Research Division',
      km: 'ផ្នែកស្រាវជ្រាវបច្ចេកវិទ្យាឌីជីថល',
    },
    category: 'policy',
    categoryLabel: { en: 'Digital Technology', km: 'បច្ចេកវិទ្យាឌីជីថល' },
    period: { en: '2026 – Ongoing', km: '២០២៦ – បច្ចុប្បន្ន' },
    status: 'ongoing',
    statusLabel: { en: 'Active Research', km: 'កំពុងអនុវត្ត' },
    leadResearcher: { en: 'Digital Technology Research Division', km: 'ផ្នែកស្រាវជ្រាវបច្ចេកវិទ្យាឌីជីថល' },
    image: IMAGES.eventSummit,
  },
  {
    id: 'res-03',
    code: 'PRJ-2026-03',
    title: {
      en: 'Multi-Domain System Design & Integration (Hardware, Software, Sensors & Comms)',
      km: 'ការរចនា និងបញ្ចូលប្រព័ន្ធចម្រុះ (Hardware, Software, Sensors & Communications)',
    },
    summary: {
      en: 'Ensure interoperability and smooth transition from prototypes to field deployment',
      km: 'ធានាភាពស៊ីសង្វាក់គ្នា និងការផ្លាស់ប្តូរពីគំរូដើមទៅជាការប្រើប្រាស់ជាក់ស្តែង',
    },
    objectives: [
      {
        en: 'Ensure interoperability and smooth transition from prototypes to field deployment.',
        km: 'ធានាភាពស៊ីសង្វាក់គ្នា និងការផ្លាស់ប្តូរពីគំរូដើមទៅជាការប្រើប្រាស់ជាក់ស្តែង។',
      },
      {
        en: 'Integrate hardware, software, sensors, and communication architectures under strict quality standards.',
        km: 'ផ្សារភ្ជាប់ផ្នែករឹង (Hardware) ផ្នែកទន់ (Software) ឧបករណ៍ចាប់សញ្ញា និងប្រព័ន្ធទំនាក់ទំនងប្រកបដោយស្តង់ដារ។',
      },
    ],
    findings: {
      en: 'Bridges laboratory research prototypes into cohesive, field-ready integrated defense systems.',
      km: 'តភ្ជាប់លទ្ធផលពីមន្ទីរពិសោធន៍ទៅជាប្រព័ន្ធវិស្វកម្មរួមបញ្ចូលគ្នាដែលអាចប្រើប្រាស់ជាក់ស្តែង។',
    },
    division: {
      en: 'System Engineering Research Division',
      km: 'ផ្នែកស្រាវជ្រាវវិស្វកម្មប្រព័ន្ធ',
    },
    category: 'economy',
    categoryLabel: { en: 'Systems Engineering', km: 'វិស្វកម្មប្រព័ន្ធ' },
    period: { en: '2026 – Ongoing', km: '២០២៦ – បច្ចុប្បន្ន' },
    status: 'ongoing',
    statusLabel: { en: 'Active Research', km: 'កំពុងអនុវត្ត' },
    leadResearcher: { en: 'System Engineering Research Division', km: 'ផ្នែកស្រាវជ្រាវវិស្វកម្មប្រព័ន្ធ' },
    image: IMAGES.activityWorkshop,
  },
  {
    id: 'res-04',
    code: 'PRJ-2026-04',
    title: {
      en: 'Mechanical Engineering, Materials Science, Robotics, Unmanned Systems & Modernization',
      km: 'វិស្វកម្មមេកានិក សម្ភារៈ មនុស្សយន្ត ប្រព័ន្ធគ្មានមនុស្សបើក និងការធ្វើទំនើបកម្មបរិក្ខារ',
    },
    summary: {
      en: 'Strengthen durability, hardware innovation, and indigenous production capabilities',
      km: 'ពង្រឹងភាពធន់ នវានុវត្តន៍បរិក្ខារ និងសមត្ថភាពផលិតកម្មក្នុងស្រុក',
    },
    objectives: [
      {
        en: 'Strengthen durability, hardware innovation, and indigenous production capabilities.',
        km: 'ពង្រឹងភាពធន់ នវានុវត្តន៍បរិក្ខារ និងសមត្ថភាពផលិតកម្មក្នុងស្រុក។',
      },
      {
        en: 'Design prototypes, evaluate specialized military equipment, and partner with domestic manufacturing.',
        km: 'រចនា ផលិតគំរូដើម ធ្វើតេស្តកែលម្អបរិក្ខារ និងសហការជាមួយរោងចក្រផលិតកម្មក្នុងស្រុក។',
      },
    ],
    findings: {
      en: 'Supports self-reliance and technical modernization across tactical equipment and unmanned platforms.',
      km: 'លើកកម្ពស់ភាពម្ចាស់ការ និងទំនើបកម្មគ្រឿងបរិក្ខារការពារជាតិ និងប្រព័ន្ធគ្មានមនុស្សបើក។',
    },
    division: {
      en: 'Military Equipment Research Division',
      km: 'ផ្នែកស្រាវជ្រាវយុទ្ធោបករណ៍យោធា',
    },
    category: 'society',
    categoryLabel: { en: 'Military Equipment', km: 'យុទ្ធោបករណ៍យោធា' },
    period: { en: '2026 – Ongoing', km: '២០២៦ – បច្ចុប្បន្ន' },
    status: 'ongoing',
    statusLabel: { en: 'Active Research', km: 'កំពុងអនុវត្ត' },
    leadResearcher: { en: 'Military Equipment Research Division', km: 'ផ្នែកស្រាវជ្រាវយុទ្ធោបករណ៍យោធា' },
    image: IMAGES.aboutHall,
  },
];

export const STATS: StatMetric[] = [
  {
    id: 'stat-projects',
    value: 148,
    suffix: '+',
    label: { en: 'Policy Research Projects', km: 'គម្រោងស្រាវជ្រាវគោលនយោបាយ' },
    context: { en: 'Completed across 25 provinces', km: 'បានបញ្ចប់នៅ ២៥ រាជធានី-ខេត្ត' },
    iconKey: 'projects',
  },
  {
    id: 'stat-activities',
    value: 420,
    suffix: '+',
    label: { en: 'Completed Workshops & Activities', km: 'សិក្ខាសាលា និងសកម្មភាពសម្រេចបាន' },
    context: { en: 'National & sub-national level', km: 'កម្រិតថ្នាក់ជាតិ និងក្រោមជាតិ' },
    iconKey: 'activities',
  },
  {
    id: 'stat-achievements',
    value: 64,
    suffix: '',
    label: { en: 'Adopted Policy Frameworks', km: 'ក្របខ័ណ្ឌគោលនយោបាយអនុម័ត' },
    context: { en: 'Enacted ministerial standards', km: 'ស្តង់ដារក្រសួង-ស្ថាប័ន' },
    iconKey: 'achievements',
  },
  {
    id: 'stat-departments',
    value: 6,
    suffix: '',
    label: { en: 'Specialized Technical Divisions', km: 'ផ្នែកជំនាញឯកទេសចំណុះ' },
    context: { en: '12 technical operational units', km: 'ការិយាល័យបច្ចេកទេសចំនួន ១២' },
    iconKey: 'departments',
  },
  {
    id: 'stat-publications',
    value: 315,
    suffix: '+',
    label: { en: 'Published Briefs & Monographs', km: 'របាយការណ៍ និងអត្ថបទបោះពុម្ព' },
    context: { en: 'Open-access bilingual archive', km: 'បណ្ណសារទ្វេភាសាបើកចំហ' },
    iconKey: 'publications',
  },
  {
    id: 'stat-partners',
    value: 38,
    suffix: '',
    label: { en: 'Institutional & Academic Partners', km: 'ដៃគូស្ថាប័ន និងសាកលវិទ្យាល័យ' },
    context: { en: 'Domestic & ASEAN networks', km: 'បណ្តាញក្នុងស្រុក និងអាស៊ាន' },
    iconKey: 'partners',
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01',
    title: {
      en: 'Institute Signs Five-Year Cooperative Research Accord on Regional Public Administration',
      km: 'វិទ្យាស្ថានចុះហត្ថលេខាលើកិច្ចព្រមព្រៀងស្រាវជ្រាវរយៈពេល ៥ឆ្នាំ ស្តីពីរដ្ឋបាលសាធារណៈតំបន់',
    },
    excerpt: {
      en: 'A landmark memorandum establishes shared empirical benchmarks, joint executive fellowships, and open archival interoperability across partner institutions.',
      km: 'អនុស្សរណៈដ៏សំខាន់នេះបង្កើតសូចនាករស្រាវជ្រាវរួម កម្មវិធីអាហារូបករណ៍ថ្នាក់ដឹកនាំ និងការតភ្ជាប់បណ្ណសារបើកចំហរវាងស្ថាប័នដៃគូ។',
    },
    body: [
      {
        en: 'PHNOM PENH — Senior representatives from the National Institute for Public Policy & Development and partner regional governance institutes convened in the Executive Boardroom today to formalize a comprehensive five-year research cooperation agreement.',
        km: 'រាជធានីភ្នំពេញ — ថ្នាក់ដឹកនាំជាន់ខ្ពស់នៃវិទ្យាស្ថានជាតិគោលនយោបាយសាធារណៈ និងការអភិវឌ្ឍ និងវិទ្យាស្ថានដៃគូក្នុងតំបន់ បានជួបប្រជុំនៅថ្ងៃនេះដើម្បីចុះហត្ថលេខាលើកិច្ចព្រមព្រៀងសហប្រតិបត្តិការស្រាវជ្រាវរយៈពេលប្រាំឆ្នាំ។',
      },
      {
        en: 'Under the accord, joint working groups will publish quarterly comparative assessments on municipal fiscal transparency, digital civil-service delivery, and climate-resilient urban infrastructure.',
        km: 'ក្រោមកិច្ចព្រមព្រៀងនេះ ក្រុមការងារចម្រុះនឹងបោះពុម្ពផ្សាយរបាយការណ៍វាយតម្លៃប្រចាំត្រីមាសស្តីពីតម្លាភាពហិរញ្ញវត្ថុក្រុង ការផ្តល់សេវាឌីជីថល និងហេដ្ឋារចនាសម្ព័ន្ធធន់នឹងអាកាសធាតុ។',
      },
      {
        en: 'All resulting datasets and bilingual policy monographs will be archived in the Institute’s open-access repository for public servants, educators, and citizens.',
        km: 'ទិន្នន័យ និងឯកសារស្រាវជ្រាវទ្វេភាសាទាំងអស់នឹងត្រូវរក្សាទុកក្នុងបណ្ណសារបើកចំហរបស់វិទ្យាស្ថាន សម្រាប់មន្ត្រីសាធារណៈ សាស្ត្រាចារ្យ និងសាធារណជន។',
      },
    ],
    category: { en: 'Institutional Cooperation', km: 'កិច្ចសហប្រតិបត្តិការ' },
    date: 'Dec 02, 2026',
    dateKm: '០២ ធ្នូ ២០២៦',
    author: { en: 'Office of Media & Public Affairs', km: 'ការិយាល័យព័ត៌មាន និងទំនាក់ទំនងសាធារណៈ' },
    authorRole: { en: 'Official Press Dispatch', km: 'សេចក្ដីប្រកាសព័ត៌មានផ្លូវការ' },
    image: IMAGES.newsBriefing,
    featured: true,
    readTime: { en: '4 min read', km: 'អាន ៤ នាទី' },
  },
  {
    id: 'news-02',
    title: {
      en: 'New Campus Wing Completes LEED-Aligned Energy Efficiency & Archive Upgrades',
      km: 'អគារស្លាបថ្មីនៃទីស្នាក់ការបញ្ចប់ការកែលម្អប្រសិទ្ធភាពថាមពល និងបន្ទប់បណ្ណសារស្តង់ដារ',
    },
    excerpt: {
      en: 'Climate-controlled archival vaults and daylight-optimized research halls enter full service for visiting policy fellows.',
      km: 'បន្ទប់រក្សាទុកឯកសារគ្រប់គ្រងសីតុណ្ហភាព និងសាលស្រាវជ្រាវពន្លឺធម្មជាតិ ចាប់ផ្តើមបម្រើការជាផ្លូវការ។',
    },
    body: [
      {
        en: 'The newly commissioned wing at Preah Norodom Boulevard integrates automated solar shading, humidity-regulated document vaults, and expanded seminar rooms for inter-agency briefings.',
        km: 'អគារថ្មីនៅមហាវិថីព្រះនរោត្តមបំពាក់ដោយប្រព័ន្ធសន្សំសំចៃថាមពល បន្ទប់រក្សាឯកសារគ្រប់គ្រងសំណើម និងសាលសិក្ខាសាលាទំនើប។',
      },
    ],
    category: { en: 'Campus Infrastructure', km: 'ហេដ្ឋារចនាសម្ព័ន្ធស្ថាប័ន' },
    date: 'Nov 24, 2026',
    dateKm: '២៤ វិច្ឆិកា ២០២៦',
    author: { en: 'Campus Operations Desk', km: 'ផ្នែកប្រតិបត្តិការទីស្នាក់ការ' },
    authorRole: { en: 'Facility Update', km: 'ព័ត៌មានហេដ្ឋារចនាសម្ព័ន្ធ' },
    image: IMAGES.heroCampus,
    readTime: { en: '3 min read', km: 'អាន ៣ នាទី' },
  },
  {
    id: 'news-03',
    title: {
      en: 'Policy Brief: Streamlining Municipal One-Window Permit Turnaround Times',
      km: 'អត្ថបទគោលនយោបាយ៖ ការពន្លឿននីតិវិធីច្រកចេញចូលតែមួយនៅរដ្ឋបាលក្រុង-ស្រុក',
    },
    excerpt: {
      en: 'Empirical findings from 18 districts highlight measurable gains from standardized digital intake checklists.',
      km: 'លទ្ធផលស្រាវជ្រាវពីស្រុក-ក្រុងចំនួន ១៨ បង្ហាញពីការរីកចម្រើនគួរឱ្យកត់សម្គាល់តាមរយៈបញ្ជីផ្ទៀងផ្ទាត់ឌីជីថល។',
    },
    body: [
      {
        en: 'Research fellows documented a 34% reduction in processing variance when municipal desks adopted uniform bilingual application templates and automated SMS status receipts.',
        km: 'ក្រុមអ្នកស្រាវជ្រាវបានរកឃើញការកាត់បន្ថយគម្លាតពេលវេលាដំណើរការចំនួន ៣៤% នៅពេលការិយាល័យប្រើប្រាស់ទម្រង់ទ្វេភាសាឯកភាព។',
      },
    ],
    category: { en: 'Policy Brief', km: 'អត្ថបទវិភាគគោលនយោបាយ' },
    date: 'Nov 15, 2026',
    dateKm: '១៥ វិច្ឆិកា ២០២៦',
    author: { en: 'H.E. Channary Keo', km: 'លោកជំទាវ ចាន់ណារី កែវ' },
    authorRole: { en: 'Deputy Director General', km: 'អគ្គនាយករង' },
    image: IMAGES.aboutHall,
    readTime: { en: '5 min read', km: 'អាន ៥ នាទី' },
  },
  {
    id: 'news-04',
    title: {
      en: 'National Governance Symposium Concludes with Unified Sub-National Charter',
      km: 'សន្និសីទជាតិអភិបាលកិច្ចបិទបញ្ចប់ជាមួយធម្មនុញ្ញរដ្ឋបាលថ្នាក់ក្រោមជាតិឯកភាព',
    },
    excerpt: {
      en: 'Over 280 delegates endorsed shared accountability indicators for 2027 provincial budgeting cycles.',
      km: 'ប្រតិភូជាង ២៨០ រូបបានឯកភាពលើសូចនាករគណនេយ្យភាពរួមសម្រាប់វដ្តថវិកាខេត្តឆ្នាំ២០២៧។',
    },
    body: [
      {
        en: 'Delegates from central ministries and provincial councils adopted a coordinated annual review mechanism to align local capital projects with national development priorities.',
        km: 'ប្រតិភូមកពីក្រសួងកណ្តាល និងក្រុមប្រឹក្សាខេត្តបានអនុម័តយន្តការត្រួតពិនិត្យប្រចាំឆ្នាំ ដើម្បីតម្រង់ទិសគម្រោងវិនិយោគមូលដ្ឋាន។',
      },
    ],
    category: { en: 'Symposium Report', km: 'របាយការណ៍សន្និសីទ' },
    date: 'Nov 03, 2026',
    dateKm: '០៣ វិច្ឆិកា ២០២៦',
    author: { en: 'Directorate of Governance Research', km: 'នាយកដ្ឋានស្រាវជ្រាវអភិបាលកិច្ច' },
    authorRole: { en: 'Research Dispatch', km: 'របាយការណ៍ស្រាវជ្រាវ' },
    image: IMAGES.eventSummit,
    readTime: { en: '4 min read', km: 'អាន ៤ នាទី' },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    mediaType: 'photo',
    category: 'campus',
    categoryLabel: { en: 'Campus', km: 'ទីស្នាក់ការ' },
    title: { en: 'NIPPD Headquarters Colonnade & Plaza', km: 'អគារទីស្នាក់ការកណ្តាល និងទីធ្លាខាងមុខ' },
    caption: {
      en: 'Main limestone portico of the National Institute for Public Policy & Development in Phnom Penh.',
      km: 'ខ្លោងទ្វារអគារទីស្នាក់ការកណ្តាលវិទ្យាស្ថានជាតិគោលនយោបាយសាធារណៈ និងការអភិវឌ្ឍ នៅរាជធានីភ្នំពេញ។',
    },
    date: 'Dec 2026',
    image: IMAGES.heroCampus,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'gal-2',
    mediaType: 'photo',
    category: 'conferences',
    categoryLabel: { en: 'Conferences', km: 'សន្និសីទ' },
    title: { en: 'Plenary Keynote at the National Policy Symposium', km: 'សុន្ទរកថាគន្លឹះក្នុងសន្និសីទគោលនយោបាយជាតិ' },
    caption: {
      en: 'Keynote panel addressing sub-national fiscal modernization before provincial delegates.',
      km: 'វាគ្មិនជាន់ខ្ពស់ធ្វើបទបង្ហាញស្តីពីទំនើបកម្មហិរញ្ញវត្ថុថ្នាក់ក្រោមជាតិជូនប្រតិភូខេត្ត។',
    },
    date: 'Nov 2026',
    image: IMAGES.eventSummit,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-3',
    mediaType: 'photo',
    category: 'fieldwork',
    categoryLabel: { en: 'Field Work', km: 'ការងារមូលដ្ឋាន' },
    title: { en: 'Urban Zoning & GIS Blueprint Review Session', km: 'វគ្គពិនិត្យផែនទីនគរូបនីយកម្ម និងទិន្នន័យ GIS' },
    caption: {
      en: 'Research engineers and municipal planners evaluating district corridor blueprints.',
      km: 'ក្រុមអ្នកស្រាវជ្រាវ និងមន្ត្រីផែនការក្រុងពិនិត្យប្លង់អភិវឌ្ឍន៍តំបន់។',
    },
    date: 'Nov 2026',
    image: IMAGES.activityWorkshop,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    mediaType: 'photo',
    category: 'ceremonies',
    categoryLabel: { en: 'Ceremonies', km: 'ពិធីផ្លូវការ' },
    title: { en: 'Institutional Cooperation Memorandum Signing', km: 'ពិធីចុះហត្ថលេខាលើអនុស្សរណៈសហប្រតិបត្តិការ' },
    caption: {
      en: 'Formal signing of the five-year inter-institutional research exchange framework.',
      km: 'ពិធីចុះហត្ថលេខាជាផ្លូវការលើក្របខ័ណ្ឌផ្លាស់ប្តូរការស្រាវជ្រាវរយៈពេលប្រាំឆ្នាំ។',
    },
    date: 'Dec 2026',
    image: IMAGES.newsBriefing,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    mediaType: 'photo',
    category: 'campus',
    categoryLabel: { en: 'Campus', km: 'ទីស្នាក់ការ' },
    title: { en: 'Civic Research Library & Archival Atrium', km: 'បណ្ណាល័យស្រាវជ្រាវសាធារណៈ និងសាលបណ្ណសារ' },
    caption: {
      en: 'Open-access scholarly reading hall housing legislative and administrative monographs.',
      km: 'សាលអានឯកសារស្រាវជ្រាវបើកចំហដែលរក្សាទុកឯកសារច្បាប់ និងរដ្ឋបាលសាធារណៈ។',
    },
    date: 'Oct 2026',
    image: IMAGES.aboutHall,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-6',
    mediaType: 'video',
    category: 'conferences',
    categoryLabel: { en: 'Conferences', km: 'សន្និសីទ' },
    title: { en: '2026 Institutional Annual Mandate Documentary', km: 'វីដេអូឯកសារ៖ អាណត្តិការងារប្រចាំឆ្នាំ ២០២៦' },
    caption: {
      en: 'Video overview of the Institute’s four directorates, provincial workshops, and archival modernization.',
      km: 'វីដេអូសង្ខេបអំពីនាយកដ្ឋានទាំងបួន សិក្ខាសាលាថ្នាក់ខេត្ត និងការធ្វើទំនើបកម្មបណ្ណសារ។',
    },
    date: 'Dec 2026',
    image: IMAGES.eventSummit,
    duration: '04:18',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'gal-7',
    mediaType: 'video',
    category: 'fieldwork',
    categoryLabel: { en: 'Field Work', km: 'ការងារមូលដ្ឋាន' },
    title: { en: 'Municipal Digital Registry Field Briefing', km: 'បទបង្ហាញពីការអនុវត្តប្រព័ន្ធចុះបញ្ជីឌីជីថលថ្នាក់ក្រុង' },
    caption: {
      en: 'Field documentation demonstrating standardized citizen document turnaround across regional service desks.',
      km: 'វីដេអូឯកសារបង្ហាញពីការកាត់បន្ថយពេលវេលាផ្តល់សេវាជូនប្រជាពលរដ្ឋនៅតាមមូលដ្ឋាន។',
    },
    date: 'Nov 2026',
    image: IMAGES.activityWorkshop,
    duration: '03:45',
    aspectClass: 'aspect-[16/9]',
  },
];
