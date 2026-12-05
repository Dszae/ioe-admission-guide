import type { TabId } from '../components/App';

// One source for page titles and descriptions: used by the static pages and by tab switches in App.
// Keep titles under ~60 characters and descriptions under ~155 so Google shows them whole.
export const SITE_SEO = {
  title: 'IOE Admission Hub: IOE Predictor, Cutoffs & Syllabus',
  description: 'Free IOE entrance guide. Check your rank against 2083 closing ranks at Pulchowk, Thapathali, WRC, ERC and Chitwan, plus syllabus, CBT marks and fees.'
};

export const TAB_SEO: Record<TabId, [string, string]> = {
  predictor: ['IOE Predictor: Rank Predictor with 2083 Cutoffs', 'Enter your IOE entrance rank to see which programs you could get at Pulchowk, Thapathali, WRC, ERC and Chitwan, using official 2083 closing ranks.'],
  profile: ['Dipesh Sapkota, Creator of IOE Admission Hub', 'Dipesh Sapkota is a Computer Engineering student at IOE Thapathali Campus and built IOE Admission Hub and the IOE Predictor for entrance students in Nepal.'],
  calculator: ['IOE CBT Marks Calculator with Negative Marking', 'Work out your IOE CBT score out of 140 with the 10% negative marking rule, and see whether you clear the 40% pass mark.'],
  estimator: ['IOE Marks to Rank Estimator | IOE Admission Hub', 'Get a rough idea of your IOE entrance rank from your CBT marks, based on score-to-rank curves from past entrance results.'],
  campuses: ['IOE Campuses & Seats: Pulchowk, Thapathali, WRC, ERC', 'Programs and seat counts for the five IOE constituent campuses: Pulchowk, Thapathali, WRC, ERC and Chitwan. 2,040 seats, split into regular and full fee.'],
  affiliated: ['TU Affiliated Engineering Colleges: Fees & Programs', 'Fees, locations and programs for 10 private engineering colleges affiliated with TU, including ACEM, Kathmandu Engineering College, Himalaya and Khwopa.'],
  compare: ['Compare IOE Engineering Programs | IOE Admission Hub', 'Computer vs Electronics, Civil vs Architecture, Electrical vs Electronics and more: what each IOE program teaches and where graduates work.'],
  priority: ['IOE Priority List Maker | IOE Admission Hub', 'Enter your IOE rank and get a suggested order for your priority form, split into reach, target and safe choices based on 2083 closing ranks.'],
  guide: ['IOE Admission Process: Merit Lists, Quotas & Documents', 'How IOE admission works after the entrance: merit list rounds, auto-upgrade, reserved quotas and the documents you need for campus verification.'],
  financials: ['IOE Fee Structure: Regular vs Full Fee Costs', 'Four-year tuition at Pulchowk, Thapathali, WRC, ERC and Chitwan compared for regular, full fee and foreign students, from the IOE booklet.'],
  syllabus: ['IOE Entrance Syllabus & Marks Distribution', 'IOE entrance syllabus chapter by chapter: Mathematics 50, Physics 45, Chemistry 25 and English 20 marks, with the CBT question pattern.']
};
