import InfoDisclaimer from './common/InfoDisclaimer';

export interface AdmissionGuideProps {
  isDark?: boolean;
}

export default function AdmissionGuide({ isDark = false }: AdmissionGuideProps) {
  return (
    <div className="animate-fadeIn">
      
      <header className="mb-10 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-[-0.01em] print:text-black">IOE admission handbook and counseling procedure</h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">Seat rules, quota verification and the central counseling timeline at Tribhuvan University's Institute of Engineering.</p>
        <p className="mt-3 text-sm text-slate-500">Checked for the 2083/084 admission cycle</p>
      </header>

      <div className="space-y-3.5 sm:space-y-4">

        {/* Official 2083 Admission Timeline & Schedule */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-600 text-white shadow-2xs">
                Official Schedule
              </span>
              <h3 className="font-semibold text-sm sm:text-base text-slate-900">
                IOE Central Admission Schedule (2083/084 Intake)
              </h3>
            </div>
            <a
              href="https://admission.ioe.edu.np/be/2083/public/guideline"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-medium"
            >
              <span>Source: Central Admission Portal</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
            Published under the authority of the Central Admission Committee, IOE TU. All candidates verify their status on <code className="px-1.5 py-0.5 rounded bg-white border text-blue-600 font-mono text-xs">admission.ioe.edu.np</code> and download their official Admission Confirmation Page.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-blue-600 block mb-0.5">Priority Applications</span>
              <strong className="text-slate-900 block">2083-04-29 to 2083-05-02</strong>
              <span className="text-slate-500 text-xs">Online priority form submission</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-blue-600 block mb-0.5">1st Admission List</span>
              <strong className="text-slate-900 block">Published: 2083-05-07</strong>
              <span className="text-slate-500 text-xs">Enrollment: 2083-05-08 to 2083-05-11</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-blue-600 block mb-0.5">2nd Admission List</span>
              <strong className="text-slate-900 block">Published: 2083-05-14</strong>
              <span className="text-slate-500 text-xs">Enrollment: 2083-05-15 to 2083-05-17</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-blue-600 block mb-0.5">3rd Admission List</span>
              <strong className="text-slate-900 block">Published: 2083-05-21</strong>
              <span className="text-slate-500 text-xs">Enrollment: 2083-05-22 to 2083-05-23</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-emerald-600 block mb-0.5">Unique IOE Roll No.</span>
              <strong className="text-slate-900 block">2083-07-20 (Kartik 20)</strong>
              <span className="text-slate-500 text-xs">Issued for admissions till Kartik 17</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <span className="text-xs font-semibold text-emerald-600 block mb-0.5">Class Commencement</span>
              <strong className="text-slate-900 block">2083-08-01 (Mangsir 1)</strong>
              <span className="text-slate-500 text-xs">Final vacancy cutoff: 2083-08-17</span>
            </div>
          </div>

          <div className="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200/80 text-xs text-amber-900">
            <strong>Critical Policy Note:</strong> Once a Unique IOE Roll Number is distributed, changing engineering programs (e.g., Computer to Civil) is strictly prohibited. Shifting from Full Fee to Regular within the same program is permitted if regular seats become vacant. To switch to another campus, prior admission must be officially cancelled first.
          </div>
        </div>
        
        {/* Step 1: Phase-Wise Counseling */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
              Rule 01
            </span>
            <h3 className="font-semibold text-sm sm:text-base text-slate-900">
              Phase-Wise Counseling & Selection Architecture
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
            Admissions across TU IOE constituent campuses are decentralized but strictly governed by the centralized CBT Merit Rank list and individual online Priority Forms.
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <svg className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
              <div>
                <strong>Initial Lists:</strong> Top rankers occupy high-demand Regular (scholarship) seats. As candidates withdraw (e.g. choosing medical MBBS, foreign scholarships, or other institutions), subsequent lists (2nd, 3rd, 4th, and Spot lists) are published.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
              <div>
                <strong>Auto-Upgrade System:</strong> If admitted to a lower priority choice (e.g. Choice #4) and a vacant seat emerges in Choice #2 in a subsequent round, the system automatically shifts you upward. <em>You cannot decline an auto-upgrade to remain in a lower choice.</em>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <svg className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
              <div>
                <strong>Physical Spot Admissions:</strong> Conducted physically at respective campus administrative wings at the conclusion of the admissions cycle to fill any remaining unallocated seats.
              </div>
            </li>
          </ul>
        </div>

        {/* Step 2: Quota Reservations */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
              Rule 02
            </span>
            <h3 className="font-semibold text-sm sm:text-base text-slate-900">
              Inclusive Quotas & Verification Requirements
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
            Under Tribhuvan University affirmative action regulations, specific percentages of seats are reserved for underrepresented demographics:
          </p>
          <div className="grid sm:grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/60">
              <strong className="text-slate-900 block mb-1">Female Quota (FmQ & RsQ)</strong>
              <p className="text-slate-600">
                FmQ (Female Merit Quota) awarded across regular seats; RsQ (Reserved Quota) requires government school graduation proof or official certification.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/60">
              <strong className="text-slate-900 block mb-1">Adivasi / Janajati Quota</strong>
              <p className="text-slate-600">
                Requires official certification from the National Indigenous Nationalities Commission or relevant District Administration Office (DAO).
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/60">
              <strong className="text-slate-900 block mb-1">Remote District Quota (Pichhadiyeko Kshetra)</strong>
              <p className="text-slate-600">
                Candidates must provide permanent residency verification from designated backward districts alongside schooling verification.
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/60">
              <strong className="text-slate-900 block mb-1">Dalit, Madhesi & Muslim Quotas</strong>
              <p className="text-slate-600">
                Official recommendation letter from respective national commissions or local government administrative bodies is mandatory.
              </p>
            </div>
          </div>
        </div>

        {/* Step 3: Mandatory Document Checklist */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
              Rule 03
            </span>
            <h3 className="font-semibold text-sm sm:text-base text-slate-900">
              Physical Verification Document Checklist
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
            During physical campus admission, both original documents and 2 sets of attested photocopies must be presented:
          </p>
          <div className="grid sm:grid-cols-2 gap-2 text-xs">
            {[
              'IOE Entrance Admit Card (Color Print)',
              'Original Citizenship Certificate or National ID',
              'SLC / SEE Grade Sheet & Character Certificate',
              '10+2 / Diploma Transcript & Migration Certificate',
              '4 Recent Passport-Sized Photographs',
              'Official Quota Recommendation Letter (if applicable)'
            ].map((doc, idx) => (
              <div key={idx} className="flex items-center gap-2 text-slate-700">
                <svg className="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
                <span>{doc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Step 4: Seat Acceptance & Claim Window */}
        <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
              Rule 04
            </span>
            <h3 className="font-semibold text-sm sm:text-base text-slate-900">
              Seat Acceptance & Claim / Objection Window (Dabi Birodh)
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-2.5">
            Following every merit list publication:
          </p>
          <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1.5 text-slate-600">
            <li>
              <strong>Deposit Window:</strong> Successful candidates have 3 to 4 working days to deposit the initial campus installment at the designated bank counter. Missing this deadline cancels your seat permanently.
            </li>
            <li>
              <strong>Dabi Birodh (Claim & Objection):</strong> A strict 24-48 hour window opens immediately after each list. If a candidate with a worse rank is erroneously admitted into your program/quota, submit an objection on the portal.
            </li>
            <li>
              <strong>Auto-Transfer of Deposit:</strong> If auto-upgraded in a later round, your initial fee voucher is automatically transferred to your new faculty/campus.
            </li>
          </ul>
        </div>

      </div>

      <InfoDisclaimer
        isDark={isDark}
        title="Official Rule Reference"
        text="All procedural guidelines are synthesized directly from the official IOE B.E./B.Arch Information Booklet 2083 and Central Admission Portal (admission.ioe.edu.np). Individual campuses maintain specific operational guidelines regarding local bank vouchers and office hours."
      />

    </div>
  );
}
