export const CASE_001 = {
  id: "case001",
  number: "001",
  title: "The Last Train Home",
  subtitle: "Ashford Station · 21:20 departure",
  briefing:
    "The sealed blue dispatch envelope vanished from the station records room minutes before the last train left. There was no forced entry. Three people were nearby, and the envelope was later logged in the luggage office.",
  suspects: [
    {
      id: "ada",
      name: "Ada Voss",
      role: "Night station clerk",
      note: "Had access to the ticket desk and records-room register.",
    },
    {
      id: "miles",
      name: "Miles Renn",
      role: "Station porter",
      note: "Had the service key and a cart used in both corridors.",
    },
    {
      id: "nia",
      name: "Nia Vale",
      role: "Passenger",
      note: "Waited in the concourse before boarding the last train.",
    },
  ],
  clues: [
    {
      id: "leak",
      title: "The ceiling stain",
      label: "Physical evidence",
      detail:
        "A fresh water trail runs down the shelf behind the records cabinet. A maintenance ticket at 21:05 records the leak. A porter addendum at 21:13 reads, 'Upper shelf cleared before repair' and is signed M.R. The cabinet lock shows no damage.",
    },
    {
      id: "wheel",
      title: "The chipped cart wheel",
      label: "Trace evidence",
      detail:
        "A crescent-shaped nick repeats in the dust from the records-room door to the luggage office. The left wheel of Miles Renn's porter cart has the same crescent-shaped chip.",
    },
    {
      id: "key",
      title: "The service-key register",
      label: "Access record",
      detail:
        "Miles signs out the service key at 21:09 and returns it at 21:22. The records-room lock and luggage-office door both use this key.",
    },
    {
      id: "receipt",
      title: "The refund receipt",
      label: "Time-stamped record",
      detail:
        "A ticket refund is printed at 21:16. The counter log and the ticket inspector place Ada at the desk when it printed.",
    },
    {
      id: "inventory",
      title: "The luggage-office slip",
      label: "Inventory record",
      detail:
        "At 21:18, the blue envelope is logged in the luggage office. The initials M.R. match Miles Renn. The seal is intact.",
    },
  ],
  witnesses: [
    {
      id: "jo",
      name: "Jo Bell",
      role: "Night cleaner",
      questions: [
        {
          id: "sound",
          prompt: "What did you hear near the records room?",
          reply:
            "A cart stopped outside the records room at 21:12. The wheels squeaked twice, then rolled toward the luggage office.",
        },
        {
          id: "person",
          prompt: "Did you see who pushed it?",
          reply:
            "I only saw a porter sleeve and a brass badge. I remember the left wheel scraping the tile.",
        },
      ],
    },
    {
      id: "ada",
      name: "Ada Voss",
      role: "Night station clerk",
      questions: [
        {
          id: "desk",
          prompt: "Where were you at 21:16?",
          reply:
            "At the ticket desk. The refund receipt is mine, and the inspector was beside me when it printed.",
        },
        {
          id: "key",
          prompt: "Who signed out the service key?",
          reply:
            "Miles did. He said he needed to check the luggage shelves before the train left.",
        },
      ],
    },
    {
      id: "nia",
      name: "Nia Vale",
      role: "Passenger",
      questions: [
        {
          id: "route",
          prompt: "What did you see after the departure announcement?",
          reply:
            "Miles pushed an empty cart toward the records room, then returned with a damp blue parcel and took it to the luggage office.",
        },
        {
          id: "condition",
          prompt: "Was the parcel damaged?",
          reply:
            "No. One corner looked damp, but the envelope seal was still closed.",
        },
      ],
    },
  ],
  timelineEvents: [
    {
      id: "inventory",
      time: "21:18",
      title: "Envelope logged in the luggage office",
      detail: "The inventory slip is initialed M.R.",
    },
    {
      id: "receipt",
      time: "21:16",
      title: "Ada prints a ticket refund",
      detail: "The ticket-desk record fixes her location.",
    },
    {
      id: "key",
      time: "21:09",
      title: "Miles signs out the service key",
      detail: "The key opens the records room and luggage office.",
    },
    {
      id: "cart",
      time: "21:12",
      title: "Jo hears a cart at the records-room door",
      detail: "The sound and wheel mark match the porter's cart.",
    },
  ],
  correctTimelineOrder: ["key", "cart", "receipt", "inventory"],
  motives: [
    {
      id: "steal",
      label: "To take the overnight roster",
      note: "The envelope was removed for personal gain.",
    },
    {
      id: "hide",
      label: "To conceal a station mistake",
      note: "The envelope was hidden to cover an error.",
    },
    {
      id: "protect",
      label: "To protect it from the leaking shelf",
      note: "The envelope was moved to keep it dry.",
    },
  ],
  correctSuspect: "miles",
  correctMotive: "protect",
  truth:
    "Miles Renn moved the envelope from the records shelf to the luggage office after noticing the leak. He was protecting the roster, not stealing it.",
  proof:
    "The service-key register gives Miles access at the right time. The 21:05 maintenance ticket establishes the leak, while the 21:13 porter addendum records an upper-shelf clearance signed M.R.; it does not identify what was moved. The chipped cart-wheel mark leads from the records room to the luggage office. Jo heard the cart at 21:12, Nia saw Miles carry a damp blue parcel toward the luggage office, and the 21:18 inventory slip records the envelope under his initials with its seal intact. Ada's 21:16 receipt independently places her at the ticket desk. Taken together, the access record, cart trace, witness accounts, signed shelf-clearance entry, leak and intact seal support a protective move rather than theft.",
  outcome:
    "The envelope is returned with its seal intact. The leak is repaired, and the station adds a dry-storage check to the night-shift handover. Miles is cleared of theft but reminded to log emergency moves.",
} as const;

export type CasePhase =
  | "hq"
  | "briefing"
  | "evidence"
  | "interviews"
  | "timeline"
  | "deduction"
  | "review";

export type InvestigationMemory = {
  inspectedClues: string[];
  evidenceNotes: Array<{ title: string; label: string; detail: string }>;
  askedQuestions: string[];
  witnessStatements: Array<{
    witnessName: string;
    role: string;
    prompt: string;
    reply: string;
  }>;
  unansweredQuestions: string[];
};

export function getInvestigationMemory(
  clueIds: readonly string[],
  questionKeys: readonly string[],
): InvestigationMemory {
  const inspectedRecords = CASE_001.clues.filter((clue) => clueIds.includes(clue.id));
  const inspectedClues = inspectedRecords.map((clue) => clue.title);
  const evidenceNotes = inspectedRecords.map(({ title, label, detail }) => ({
    title,
    label,
    detail,
  }));

  const askedQuestions: string[] = [];
  const witnessStatements: InvestigationMemory["witnessStatements"] = [];
  const unansweredQuestions: string[] = [];

  for (const witness of CASE_001.witnesses) {
    for (const question of witness.questions) {
      const note = `${witness.name}: ${question.prompt}`;
      if (questionKeys.includes(`${witness.id}:${question.id}`)) {
        askedQuestions.push(note);
        witnessStatements.push({
          witnessName: witness.name,
          role: witness.role,
          prompt: question.prompt,
          reply: question.reply,
        });
      } else {
        unansweredQuestions.push(note);
      }
    }
  }

  return {
    inspectedClues,
    evidenceNotes,
    askedQuestions,
    witnessStatements,
    unansweredQuestions,
  };
}


export type Case001InterviewProgress = {
  witnessesHeard: number;
  totalWitnesses: number;
  requiredWitnessesRemaining: number;
  optionalQuestionsRemaining: number;
  unansweredQuestions: number;
};

/**
 * Distinguish the one required response per witness from optional follow-ups.
 * Unknown or duplicate saved question keys cannot inflate the visible progress.
 */
export function getCase001InterviewProgress(
  askedQuestionKeys: readonly string[],
): Case001InterviewProgress {
  let witnessesHeard = 0;
  let requiredWitnessesRemaining = 0;
  let optionalQuestionsRemaining = 0;
  let unansweredQuestions = 0;

  for (const witness of CASE_001.witnesses) {
    const askedCount = witness.questions.filter((question) =>
      askedQuestionKeys.includes(`${witness.id}:${question.id}`),
    ).length;
    const unansweredCount = witness.questions.length - askedCount;
    unansweredQuestions += unansweredCount;

    if (askedCount > 0) {
      witnessesHeard += 1;
    } else if (witness.questions.length > 0) {
      requiredWitnessesRemaining += 1;
    }

    const oneRequiredResponseStillOwed =
      askedCount === 0 && witness.questions.length > 0 ? 1 : 0;
    optionalQuestionsRemaining += Math.max(0, unansweredCount - oneRequiredResponseStillOwed);
  }

  return {
    witnessesHeard,
    totalWitnesses: CASE_001.witnesses.length,
    requiredWitnessesRemaining,
    optionalQuestionsRemaining,
    unansweredQuestions,
  };
}

export function isTimelineCorrect(order: readonly string[]): boolean {
  return (
    order.length === CASE_001.correctTimelineOrder.length &&
    order.every((id, index) => id === CASE_001.correctTimelineOrder[index])
  );
}

/** Remove one selected event so a player can correct a sequence without clearing all four choices. */
export function removeCase001TimelineEvent(
  order: readonly string[],
  eventId: string,
): string[] {
  const isKnownEvent = CASE_001.timelineEvents.some((event) => event.id === eventId);
  return isKnownEvent ? order.filter((id) => id !== eventId) : [...order];
}

const CASE_001_TIMELINE_HINTS = [
  "Start with the earliest timestamp. Which record is stamped 21:09?",
  "Jo heard the cart at 21:12, after the service key was signed out.",
  "Ada's receipt is at 21:16. The envelope is logged later, at 21:18.",
  "The full order is: service-key register → cart movement → refund receipt → luggage-office inventory.",
] as const;

/** Offer progressively clearer, optional guidance after each failed timeline attempt. */
export function getCase001TimelineHint(attempts: number): string | null {
  if (!Number.isFinite(attempts) || attempts < 1) return null;
  const level = Math.floor(attempts);
  if (level < 1) return null;
  return CASE_001_TIMELINE_HINTS[Math.min(level, CASE_001_TIMELINE_HINTS.length) - 1] ?? null;
}

export function isDeductionCorrect(
  suspectId: string | null,
  motiveId: string | null,
): boolean {
  return (
    suspectId === CASE_001.correctSuspect &&
    motiveId === CASE_001.correctMotive
  );
}

export type Case001ResumeState = {
  caseCompleted: boolean;
  cluesFound: readonly string[];
  askedQuestions: readonly string[];
  timelineOrder: readonly string[];
  timelineSolved: boolean;
  selectedSuspect: string | null;
  selectedMotive: string | null;
};

export type Case001SavedProgress = {
  cluesFound: string[];
  askedQuestions: string[];
  timelineOrder: string[];
  timelineSolved: boolean;
  timelineAttempts: number;
  selectedSuspect: string | null;
  selectedMotive: string | null;
  caseCompleted: boolean;
};

const CASE_001_CLUE_IDS: ReadonlySet<string> = new Set<string>(CASE_001.clues.map((clue) => clue.id));
const CASE_001_QUESTION_KEYS: ReadonlySet<string> = new Set<string>(
  CASE_001.witnesses.flatMap((witness) =>
    witness.questions.map((question) => `${witness.id}:${question.id}`),
  ),
);
const CASE_001_TIMELINE_IDS: ReadonlySet<string> = new Set<string>(CASE_001.timelineEvents.map((event) => event.id));
const CASE_001_SUSPECT_IDS: ReadonlySet<string> = new Set<string>(CASE_001.suspects.map((suspect) => suspect.id));
const CASE_001_MOTIVE_IDS: ReadonlySet<string> = new Set<string>(CASE_001.motives.map((motive) => motive.id));

function uniqueKnownIds(value: unknown, allowed: ReadonlySet<string>): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of value) {
    if (typeof entry !== "string" || !allowed.has(entry) || seen.has(entry)) continue;
    seen.add(entry);
    result.push(entry);
  }
  return result;
}

/**
 * Restore only progress that the Case 001 screens could legitimately produce.
 * Invalid timeline entries invalidate the whole sequence so filtering cannot
 * accidentally turn a forged sequence into the correct answer.
 */
export function sanitizeCase001SavedProgress(value: unknown): Case001SavedProgress {
  const record =
    value !== null && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : {};

  const cluesFound = uniqueKnownIds(record.cluesFound, CASE_001_CLUE_IDS);
  const allCluesFound = CASE_001.clues.every((clue) => cluesFound.includes(clue.id));

  // Interviews are only reachable after every evidence record has been inspected.
  const askedQuestions = allCluesFound
    ? uniqueKnownIds(record.askedQuestions, CASE_001_QUESTION_KEYS)
    : [];
  const allWitnessesHeard = CASE_001.witnesses.every((witness) =>
    witness.questions.some((question) =>
      askedQuestions.includes(`${witness.id}:${question.id}`),
    ),
  );

  const rawTimelineOrder = record.timelineOrder;
  const timelineOrderIsValid =
    Array.isArray(rawTimelineOrder) &&
    rawTimelineOrder.every(
      (entry, index, entries) =>
        typeof entry === "string" &&
        CASE_001_TIMELINE_IDS.has(entry) &&
        entries.indexOf(entry) === index,
    );
  const canReconstructTimeline = allCluesFound && allWitnessesHeard;
  const timelineOrder =
    canReconstructTimeline && timelineOrderIsValid
      ? (rawTimelineOrder as string[])
      : [];

  const timelineSolved =
    record.timelineSolved === true &&
    canReconstructTimeline &&
    isTimelineCorrect(timelineOrder);

  // Suspect and motive selections are only reachable after a valid timeline.
  const selectedSuspect =
    timelineSolved &&
    typeof record.selectedSuspect === "string" &&
    CASE_001_SUSPECT_IDS.has(record.selectedSuspect)
      ? record.selectedSuspect
      : null;
  const selectedMotive =
    timelineSolved &&
    typeof record.selectedMotive === "string" &&
    CASE_001_MOTIVE_IDS.has(record.selectedMotive)
      ? record.selectedMotive
      : null;

  const caseCompleted =
    record.caseCompleted === true &&
    timelineSolved &&
    isDeductionCorrect(selectedSuspect, selectedMotive);

  const timelineAttempts =
    canReconstructTimeline &&
    Number.isSafeInteger(record.timelineAttempts) &&
    (record.timelineAttempts as number) >= 0
      ? Math.min(record.timelineAttempts as number, 999)
      : 0;

  return {
    cluesFound,
    askedQuestions,
    timelineOrder,
    timelineSolved,
    timelineAttempts,
    selectedSuspect,
    selectedMotive,
    caseCompleted,
  };
}

/** Return the furthest tutorial stage supported by valid saved evidence. */
export function getCase001ResumePhase(state: Case001ResumeState): CasePhase {
  const allCluesFound = CASE_001.clues.every((clue) => state.cluesFound.includes(clue.id));
  const witnessesHeard = CASE_001.witnesses.filter((witness) =>
    witness.questions.some((question) =>
      state.askedQuestions.includes(`${witness.id}:${question.id}`),
    ),
  ).length;
  const allWitnessesHeard = witnessesHeard === CASE_001.witnesses.length;
  const timelineIsValid =
    allCluesFound &&
    allWitnessesHeard &&
    state.timelineSolved &&
    isTimelineCorrect(state.timelineOrder);

  if (
    state.caseCompleted &&
    timelineIsValid &&
    isDeductionCorrect(state.selectedSuspect, state.selectedMotive)
  ) {
    return "review";
  }
  if (timelineIsValid) {
    return "deduction";
  }
  if (allCluesFound && allWitnessesHeard) return "timeline";
  if (allCluesFound && witnessesHeard > 0) return "interviews";
  if (state.cluesFound.some((id) => CASE_001_CLUE_IDS.has(id))) return "evidence";
  return "briefing";
}
