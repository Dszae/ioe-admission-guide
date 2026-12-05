import type { ChecklistItem } from '../types';

/**
 * IOE Engineering Admission Roadmap & Interactive Student Checklist
 * Stored locally in student's browser (no sensitive tracking)
 */

export const ADMISSION_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: "step-1",
    phase: "Before the exam",
    title: "Complete online entrance registration",
    description: "Fill the formal application form at the official entrance portal (entrance.ioe.edu.np) with valid personal, schooling, and +2 academic information.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["Citizenship or National ID / Passport", "SEE/SLC Marksheet", "+2 Transcript or Grade 11/12 Grade Sheet"]
  },
  {
    id: "step-2",
    phase: "Before the exam",
    title: "Pay the entrance exam fee",
    description: "Deposit the required application fee (approx. NPR 2,000) via ConnectIPS, eSewa, Khalti, or designated Himalayan Bank voucher and retain the transaction reference code.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["Transaction receipt / Bank Voucher number"]
  },
  {
    id: "step-3",
    phase: "Before the exam",
    title: "Download and print your admit card",
    description: "Download the official color entrance admit card once IOE approves your application. Verify your roll number, exam shift, date, and exam room at ICTC Pulchowk.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["Colored printout of IOE Admit Card", "Original Citizenship / Government Photo ID"]
  },
  {
    id: "step-4",
    phase: "Exam and merit list",
    title: "Sit the CBT exam",
    description: "Take the 2-hour Computer Based Test (140 marks: Math 50, Physics 45, Chem 25, English 20). Remember negative marking (10%) and ensure you cross the 40% passing benchmark (56 marks).",
    portalLink: "https://pcampus.edu.np",
    requiredDocs: ["Color Admit Card", "Original Citizenship / Passport", "Black ballpoint pen"]
  },
  {
    id: "step-5",
    phase: "Exam and merit list",
    title: "Check your entrance rank and score card",
    description: "Check your published merit score and overall rank on the official portal when IOE publishes entrance results. Download and keep a PDF copy of your rank card.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["IOE Merit Rank Card PDF"]
  },
  {
    id: "step-6",
    phase: "Counseling and choices",
    title: "Submit the online priority form",
    description: "Carefully structure your campus and faculty choices in descending order of true preference. Remember that auto-upgrades only move upward; you cannot downgrade.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["IOE Roll Number", "Merit Rank", "Prepared Priority Sequence"]
  },
  {
    id: "step-7",
    phase: "Allocation and admission",
    title: "Check the merit list and Dabi Birodh (claim window)",
    description: "Check whether your name appears in the 1st or subsequent admission lists. If an eligible lower-ranked candidate is placed above you, file an objection within 48 hours.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["Entrance Score Card", "Printed Priority Confirmation Sheet"]
  },
  {
    id: "step-8",
    phase: "Allocation and admission",
    title: "Deposit the seat confirmation voucher",
    description: "If allocated a seat, deposit the campus-mandated admission fee voucher within the strict deadline (typically 3-4 working days) to confirm admission or retain upgrade rights.",
    portalLink: "https://pcampus.edu.np",
    requiredDocs: ["Bank Deposit Voucher (Original)", "Campus Admission Application"]
  },
  {
    id: "step-9",
    phase: "Allocation and admission",
    title: "Physical verification at your allocated campus",
    description: "Visit the administration office of your allocated constituent campus or affiliated college with original certificates, transcripts, migration card, character certificate, and photographs.",
    portalLink: "https://entrance.ioe.edu.np",
    requiredDocs: ["Original Academic Transcripts", "Character Certificates", "Migration Certificate", "Passport Photos (4 copies)", "Quota Endorsement Letters"]
  }
];

