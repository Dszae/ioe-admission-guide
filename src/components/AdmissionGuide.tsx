import InfoDisclaimer from './common/InfoDisclaimer';
import Faq, { type FaqItem } from './common/Faq';
import { PageHeader, h2, h3 } from './common/ui';

export interface AdmissionGuideProps {
  isDark?: boolean;
}

const SCHEDULE = [
  { step: 'Priority form', date: '2083-04-29 to 2083-05-02', note: 'Submitted online' },
  { step: '1st admission list', date: '2083-05-07', note: 'Enrollment 2083-05-08 to 2083-05-11' },
  { step: '2nd admission list', date: '2083-05-14', note: 'Enrollment 2083-05-15 to 2083-05-17' },
  { step: '3rd admission list', date: '2083-05-21', note: 'Enrollment 2083-05-22 to 2083-05-23' },
  { step: 'Unique IOE roll number', date: '2083-07-20', note: 'Kartik 20, for admissions up to Kartik 17' },
  { step: 'Classes start', date: '2083-08-01', note: 'Mangsir 1. Vacancies can be filled until 2083-08-17' }
];

const ROUNDS = [
  ['First lists', 'The first list fills the regular (scholarship) seats from the top of the merit list. As people leave for MBBS, scholarships abroad or other colleges, IOE publishes the 2nd, 3rd, 4th and spot lists.'],
  ['Auto-upgrade', "If you're admitted to a lower choice, say your 4th, and a seat opens in your 2nd in a later round, the system moves you up on its own. You can't refuse the upgrade to stay where you were."],
  ['Spot admission', "Seats still empty at the end of the cycle are filled in person at each campus's admission office."]
];

const QUOTAS = [
  ['Female (FmQ and RsQ)', 'FmQ, the female merit quota, applies across regular seats. RsQ, the reserved quota, needs proof of government school study or an official certificate.'],
  ['Adivasi / Janajati', 'A certificate from the National Indigenous Nationalities Commission or the District Administration Office.'],
  ['Remote district (Pichhadiyeko Kshetra)', 'Proof of permanent residence in a listed remote district, plus proof of schooling.'],
  ['Dalit, Madhesi and Muslim', 'A recommendation letter from the relevant national commission or local government office.']
];

const DOCUMENTS = [
  'IOE entrance admit card (color print)',
  'Citizenship certificate or national ID (original)',
  'SLC/SEE grade sheet and character certificate',
  '+2 or diploma transcript and migration certificate',
  '4 recent passport-size photos',
  'Quota recommendation letter, if you claim a quota'
];

const AFTER_LIST = [
  ['Deposit', 'You get 3 to 4 working days to pay the first campus installment at the listed bank. Miss it and the seat is gone for good.'],
  ['Dabi Birodh (claim and objection)', 'A 24 to 48 hour window opens right after each list. If someone with a worse rank got into your program or quota by mistake, file an objection on the portal.'],
  ['Deposit transfer', "If you're upgraded in a later round, your fee voucher moves with you to the new program or campus."]
];

// Must match the isGuide FAQPage JSON-LD in Layout.astro word for word
const GUIDE_FAQ: FaqItem[] = [
  {
    q: 'How does the IOE entrance CBT negative marking system work?',
    a: 'The IOE CBT entrance exam totals 140 marks with a 10% penalty for incorrect answers: -0.1 mark per wrong 1-mark question and -0.2 mark per wrong 2-mark question. Unattempted questions incur no penalty. A minimum of 40% (56 marks) is strictly required to pass.'
  },
  {
    q: 'How does the IOE auto-upgrade counseling system work?',
    a: 'When a candidate is allotted a seat of a lower priority preference in an earlier merit list round, any seat vacancy in their higher priority choices automatically shifts them upward in subsequent rounds. Downgrading to a lower preference is not permitted.'
  },
  {
    q: 'What documents are required for IOE physical campus verification?',
    a: 'Candidates must submit their IOE entrance admit card, original citizenship or national ID, SLC/SEE grade sheet & character certificate, +2/diploma transcript & migration certificate, 4 passport photos, and official quota endorsement letters if claiming affirmative action seats.'
  }
];

function DefList({ items }: { items: string[][] }) {
  return (
    <dl className="mt-4 border-t border-slate-200">
      {items.map(([term, text]) => (
        <div key={term} className="py-4 border-b border-slate-200 grid sm:grid-cols-[200px_minmax(0,1fr)] gap-x-8 gap-y-1">
          <dt className={h3}>{term}</dt>
          <dd className="text-sm text-slate-600 leading-relaxed">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function AdmissionGuide(_props: AdmissionGuideProps) {
  return (
    <div className="animate-fadeIn max-w-3xl">
      <PageHeader title="IOE admission handbook and counseling procedure" meta="2084/085 intake (reference schedule from 2083/084)">
        Seat rules, quota verification and the central counseling timeline at Tribhuvan University's Institute of Engineering.
      </PageHeader>

      <section aria-labelledby="schedule-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="schedule-heading" className={h2}>Reference schedule (2083/084 intake — 2084/085 dates TBA)</h2>
          <a
            href="https://admission.ioe.edu.np/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-ink hover:text-ink-hover transition-colors"
          >
            Source <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Set by the Central Admission Committee. Check your status and download your admission confirmation page on <code className="font-mono text-slate-900">admission.ioe.edu.np</code>.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm min-w-[480px]">
            <thead>
              <tr className="text-left text-slate-500 border-b-2 border-slate-900">
                <th scope="col" className="py-2 pr-4 font-normal">Step</th>
                <th scope="col" className="py-2 pr-4 font-normal">Date</th>
                <th scope="col" className="py-2 font-normal">Note</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE.map(row => (
                <tr key={row.step} className="border-b border-slate-200">
                  <td className="py-3 pr-4 text-slate-900">{row.step}</td>
                  <td className="py-3 pr-4 font-mono text-slate-900 whitespace-nowrap">{row.date}</td>
                  <td className="py-3 text-slate-500">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 pl-4 border-l-2 border-amber-500 text-sm text-slate-700 leading-relaxed">
          Once the unique IOE roll number is issued, you can't change programs (Computer to Civil, for example). You can move from full fee to regular in the same program if a regular seat opens. To change campus, your current admission has to be cancelled first.
        </p>
      </section>

      <section className="mt-12" aria-labelledby="rounds-heading">
        <h2 id="rounds-heading" className={h2}>How the counseling rounds work</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Each constituent campus admits its own students, but everyone is placed by the same CBT merit rank list and their online priority form.
        </p>
        <DefList items={ROUNDS} />
      </section>

      <section className="mt-12" aria-labelledby="quota-heading">
        <h2 id="quota-heading" className={h2}>Quotas and what proves them</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          Tribhuvan University reserves a share of seats for underrepresented groups. Each quota needs its own proof.
        </p>
        <DefList items={QUOTAS} />
      </section>

      <section className="mt-12" aria-labelledby="docs-heading">
        <h2 id="docs-heading" className={h2}>Documents for physical verification</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">Bring the originals and two sets of attested photocopies.</p>
        <ol className="mt-4 border-t border-slate-200">
          {DOCUMENTS.map((doc, i) => (
            <li key={doc} className="py-3 border-b border-slate-200 flex gap-4 text-sm text-slate-900">
              <span className="font-mono text-slate-400">{String(i + 1).padStart(2, '0')}</span>
              {doc}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12" aria-labelledby="after-heading">
        <h2 id="after-heading" className={h2}>After each list: deposit and Dabi Birodh</h2>
        <DefList items={AFTER_LIST} />
      </section>

      <Faq id="guide-faq-heading" title="Common questions" items={GUIDE_FAQ} />

      <InfoDisclaimer
        title="Where these rules come from"
        text="Taken from the latest published IOE B.E./B.Arch. Information Booklet 2083 and the central admission portal (admission.ioe.edu.np). The schedule above shows the completed 2083/084 dates as a reference until IOE publishes the 2084/085 timeline. Each campus also sets its own details, like which bank takes the voucher and office hours."
      />
    </div>
  );
}
