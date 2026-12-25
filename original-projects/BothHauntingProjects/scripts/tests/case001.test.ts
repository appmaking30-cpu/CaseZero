import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  archiveCompletedCase,
  EMPTY_INVESTIGATION_ARCHIVE,
  getPriorCaseMemory,
} from '../../artifacts/casezero/game/investigationArchive';
import {
  CASE_001,
  getInvestigationMemory,
  getCase001InterviewProgress,
  getCase001ResumePhase,
  getCase001TimelineHint,
  removeCase001TimelineEvent,
  sanitizeCase001SavedProgress,
  isDeductionCorrect,
  isTimelineCorrect,
} from '../../artifacts/casezero/game/case001';
import { CASE_002, getCase002Carryover } from '../../artifacts/casezero/game/case002';
import { getMissingDetectiveArcStatus, MISSING_DETECTIVE_DOSSIER } from '../../artifacts/casezero/game/missingDetectiveArc';
import {
  CASE_003_GAME,
  EMPTY_CASE003_PROGRESS,
  getCase003Carryover,
  getCase003QuestionReply,
  isCase003DeductionCorrect,
  isCase003TimelineCorrect,
} from '../../artifacts/casezero/game/case003Game';

test('Case 001 has a complete, distinct evidence and witness set', () => {
  assert.equal(CASE_001.clues.length, 5);
  assert.equal(new Set(CASE_001.clues.map((clue) => clue.id)).size, 5);
  assert.equal(CASE_001.witnesses.length, 3);
  assert.ok(CASE_001.witnesses.every((witness) => witness.questions.length === 2));
});

test('Case 001 separates required witness responses from optional follow-ups', () => {
  assert.deepEqual(getCase001InterviewProgress([]), {
    witnessesHeard: 0,
    totalWitnesses: 3,
    requiredWitnessesRemaining: 3,
    optionalQuestionsRemaining: 3,
    unansweredQuestions: 6,
  });

  assert.deepEqual(getCase001InterviewProgress(['jo:sound']), {
    witnessesHeard: 1,
    totalWitnesses: 3,
    requiredWitnessesRemaining: 2,
    optionalQuestionsRemaining: 3,
    unansweredQuestions: 5,
  });

  assert.deepEqual(getCase001InterviewProgress(['jo:sound', 'ada:desk', 'nia:route']), {
    witnessesHeard: 3,
    totalWitnesses: 3,
    requiredWitnessesRemaining: 0,
    optionalQuestionsRemaining: 3,
    unansweredQuestions: 3,
  });

  assert.deepEqual(getCase001InterviewProgress([
    'jo:sound', 'jo:person', 'ada:desk', 'ada:key', 'nia:route', 'nia:condition',
  ]), {
    witnessesHeard: 3,
    totalWitnesses: 3,
    requiredWitnessesRemaining: 0,
    optionalQuestionsRemaining: 0,
    unansweredQuestions: 0,
  });

  assert.deepEqual(getCase001InterviewProgress(['unknown:question', 'jo:unknown']), {
    witnessesHeard: 0,
    totalWitnesses: 3,
    requiredWitnessesRemaining: 3,
    optionalQuestionsRemaining: 3,
    unansweredQuestions: 6,
  });
});


test('timeline accepts the evidence-backed chronological order only', () => {
  assert.equal(
    isTimelineCorrect(['key', 'cart', 'receipt', 'inventory']),
    true,
  );
  assert.equal(
    isTimelineCorrect(['inventory', 'receipt', 'cart', 'key']),
    false,
  );
  assert.equal(isTimelineCorrect(['key', 'cart']), false);
});

test('Case 001 canonical timeline order matches the timestamps shown to the player', () => {
  const eventIds = CASE_001.timelineEvents.map((event) => event.id);
  assert.equal(new Set(eventIds).size, eventIds.length, 'Timeline event IDs must be unique');
  assert.deepEqual(
    [...CASE_001.correctTimelineOrder].sort(),
    [...eventIds].sort(),
    'The answer must contain every timeline event exactly once',
  );

  const eventById = new Map(CASE_001.timelineEvents.map((event) => [event.id, event]));
  const orderedMinutes = CASE_001.correctTimelineOrder.map((id) => {
    const event = eventById.get(id);
    assert.ok(event, `Missing timeline event for ${id}`);
    const match = /^(\d{2}):(\d{2})$/.exec(event.time);
    assert.ok(match, `Invalid 24-hour timestamp for ${id}: ${event.time}`);

    const hours = Number(match[1]);
    const minutes = Number(match[2]);
    assert.ok(hours < 24 && minutes < 60, `Out-of-range timestamp for ${id}: ${event.time}`);
    return hours * 60 + minutes;
  });

  assert.deepEqual(
    orderedMinutes,
    [...orderedMinutes].sort((a, b) => a - b),
    'The canonical solution must follow the timestamps visible in the case',
  );
});

test('a selected timeline event can be removed individually without mutating the saved order', () => {
  const original = ['key', 'cart', 'receipt', 'inventory'];
  assert.deepEqual(removeCase001TimelineEvent(original, 'cart'), ['key', 'receipt', 'inventory']);
  assert.deepEqual(removeCase001TimelineEvent(original, 'unknown-event'), original);
  assert.deepEqual(original, ['key', 'cart', 'receipt', 'inventory']);
});

test('Case 001 timeline hints are optional and become more specific after failed attempts', () => {
  assert.equal(getCase001TimelineHint(0), null);
  assert.equal(getCase001TimelineHint(-1), null);
  assert.equal(getCase001TimelineHint(Number.NaN), null);
  assert.match(getCase001TimelineHint(1) ?? '', /earliest timestamp.*21:09/);
  assert.match(getCase001TimelineHint(2) ?? '', /21:12.*after the service key/);
  assert.match(getCase001TimelineHint(3) ?? '', /21:16.*21:18/);
  assert.match(getCase001TimelineHint(4) ?? '', /service-key register.*cart movement.*refund receipt.*luggage-office inventory/);
  assert.equal(getCase001TimelineHint(99), getCase001TimelineHint(4));
});

test('deduction requires both the correct person and motive', () => {
  assert.equal(isDeductionCorrect('miles', 'protect'), true);
  assert.equal(isDeductionCorrect('miles', 'steal'), false);
  assert.equal(isDeductionCorrect('ada', 'protect'), false);
  assert.equal(isDeductionCorrect(null, 'protect'), false);
});

test('Case 001 resume routing never skips evidence, witness or timeline gates', () => {
  const fresh = {
    caseCompleted: false,
    cluesFound: [] as string[],
    askedQuestions: [] as string[],
    timelineOrder: [] as string[],
    timelineSolved: false,
    selectedSuspect: null as string | null,
    selectedMotive: null as string | null,
  };
  const allClues = CASE_001.clues.map((clue) => clue.id);
  const oneQuestionPerWitness = ['jo:sound', 'ada:desk', 'nia:route'];

  assert.equal(getCase001ResumePhase(fresh), 'briefing');
  assert.equal(getCase001ResumePhase({ ...fresh, cluesFound: ['leak'] }), 'evidence');
  assert.equal(
    getCase001ResumePhase({ ...fresh, cluesFound: allClues, askedQuestions: ['jo:sound'] }),
    'interviews',
  );
  assert.equal(
    getCase001ResumePhase({ ...fresh, cluesFound: allClues, askedQuestions: oneQuestionPerWitness }),
    'timeline',
  );
  assert.equal(
    getCase001ResumePhase({ ...fresh, timelineOrder: ['key'], timelineSolved: true }),
    'briefing',
  );

  const solvedBeforeChoosing = {
    ...fresh,
    cluesFound: allClues,
    askedQuestions: oneQuestionPerWitness,
    timelineOrder: [...CASE_001.correctTimelineOrder],
    timelineSolved: true,
  };
  assert.equal(getCase001ResumePhase(solvedBeforeChoosing), 'deduction');

  const solved = {
    ...solvedBeforeChoosing,
    selectedSuspect: 'miles',
    selectedMotive: 'protect',
  };
  assert.equal(getCase001ResumePhase(solved), 'deduction');
  assert.equal(getCase001ResumePhase({ ...solved, caseCompleted: true }), 'review');
  assert.equal(getCase001ResumePhase({ ...fresh, caseCompleted: true }), 'briefing');
});

test('Case 001 save sanitizer drops unknown IDs and impossible early-stage progress', () => {
  const restored = sanitizeCase001SavedProgress({
    cluesFound: ['leak', 'unknown-clue', 'leak'],
    askedQuestions: ['jo:sound', 'unknown:question', 'jo:sound'],
    timelineOrder: ['key', 'unknown-event', 'cart'],
    timelineSolved: true,
    timelineAttempts: -4,
    selectedSuspect: 'miles',
    selectedMotive: 'protect',
    caseCompleted: true,
  });

  assert.deepEqual(restored.cluesFound, ['leak']);
  assert.deepEqual(restored.askedQuestions, []);
  assert.deepEqual(restored.timelineOrder, []);
  assert.equal(restored.timelineSolved, false);
  assert.equal(restored.timelineAttempts, 0);
  assert.equal(restored.selectedSuspect, null);
  assert.equal(restored.selectedMotive, null);
  assert.equal(restored.caseCompleted, false);
});

test('Case 001 save sanitizer preserves legitimate partial progress and retry attempts', () => {
  const restored = sanitizeCase001SavedProgress({
    cluesFound: [...CASE_001.clues.map((clue) => clue.id), 'not-a-clue'],
    askedQuestions: ['jo:sound', 'ada:desk', 'nia:route', 'jo:sound', 'not-a-question'],
    timelineOrder: ['key', 'cart'],
    timelineSolved: false,
    timelineAttempts: 2,
    selectedSuspect: null,
    selectedMotive: null,
    caseCompleted: false,
  });

  assert.deepEqual(restored.cluesFound, CASE_001.clues.map((clue) => clue.id));
  assert.deepEqual(restored.askedQuestions, ['jo:sound', 'ada:desk', 'nia:route']);
  assert.deepEqual(restored.timelineOrder, ['key', 'cart']);
  assert.equal(restored.timelineSolved, false);
  assert.equal(restored.timelineAttempts, 2);
  assert.equal(getCase001ResumePhase({ ...restored, caseCompleted: false }), 'timeline');
});

test('Case 001 save sanitizer rejects forged solved timelines and conclusions', () => {
  const requiredProgress = {
    cluesFound: CASE_001.clues.map((clue) => clue.id),
    askedQuestions: ['jo:sound', 'ada:desk', 'nia:route'],
    timelineAttempts: 3,
  };

  const forgedSequence = sanitizeCase001SavedProgress({
    ...requiredProgress,
    timelineOrder: ['key', 'cart', 'receipt', 'inventory', 'unknown-event'],
    timelineSolved: true,
    selectedSuspect: 'miles',
    selectedMotive: 'protect',
    caseCompleted: true,
  });
  assert.deepEqual(forgedSequence.timelineOrder, []);
  assert.equal(forgedSequence.timelineSolved, false);
  assert.equal(forgedSequence.caseCompleted, false);
  assert.equal(forgedSequence.selectedSuspect, null);
  assert.equal(forgedSequence.selectedMotive, null);

  const wrongOrder = sanitizeCase001SavedProgress({
    ...requiredProgress,
    timelineOrder: ['cart', 'key', 'receipt', 'inventory'],
    timelineSolved: true,
    selectedSuspect: 'miles',
    selectedMotive: 'protect',
    caseCompleted: true,
  });
  assert.deepEqual(wrongOrder.timelineOrder, ['cart', 'key', 'receipt', 'inventory']);
  assert.equal(wrongOrder.timelineSolved, false);
  assert.equal(wrongOrder.caseCompleted, false);
  assert.equal(wrongOrder.selectedSuspect, null);
  assert.equal(wrongOrder.selectedMotive, null);

  const wrongConclusion = sanitizeCase001SavedProgress({
    ...requiredProgress,
    timelineOrder: [...CASE_001.correctTimelineOrder],
    timelineSolved: true,
    selectedSuspect: 'ada',
    selectedMotive: 'protect',
    caseCompleted: true,
  });
  assert.equal(wrongConclusion.timelineSolved, true);
  assert.equal(wrongConclusion.selectedSuspect, 'ada');
  assert.equal(wrongConclusion.selectedMotive, 'protect');
  assert.equal(wrongConclusion.caseCompleted, false);
});

test('Case 001 save sanitizer rejects duplicate timeline events without losing valid evidence progress', () => {
  const allClues = CASE_001.clues.map((clue) => clue.id);
  const oneQuestionPerWitness = CASE_001.witnesses.map(
    (witness) => `${witness.id}:${witness.questions[0].id}`,
  );

  const restored = sanitizeCase001SavedProgress({
    cluesFound: [...allClues, allClues[0]],
    askedQuestions: [...oneQuestionPerWitness, oneQuestionPerWitness[0]],
    timelineOrder: ['key', 'cart', 'cart', 'receipt', 'inventory'],
    timelineSolved: true,
    timelineAttempts: 2,
    selectedSuspect: 'miles',
    selectedMotive: 'protect',
    caseCompleted: true,
  });

  assert.deepEqual(restored.cluesFound, allClues, 'Duplicate evidence IDs must not inflate progress');
  assert.deepEqual(restored.askedQuestions, oneQuestionPerWitness, 'Duplicate interview keys must not inflate progress');
  assert.deepEqual(restored.timelineOrder, [], 'A duplicated event must invalidate the entire saved sequence');
  assert.equal(restored.timelineSolved, false);
  assert.equal(restored.selectedSuspect, null);
  assert.equal(restored.selectedMotive, null);
  assert.equal(restored.caseCompleted, false);
  assert.equal(restored.timelineAttempts, 2, 'A legitimate retry count should survive the invalid sequence');
});

test('Case 001 save sanitizer accepts a genuinely completed tutorial save', () => {
  const restored = sanitizeCase001SavedProgress({
    cluesFound: CASE_001.clues.map((clue) => clue.id),
    askedQuestions: ['jo:sound', 'ada:desk', 'nia:route'],
    timelineOrder: [...CASE_001.correctTimelineOrder],
    timelineSolved: true,
    timelineAttempts: 1,
    selectedSuspect: CASE_001.correctSuspect,
    selectedMotive: CASE_001.correctMotive,
    caseCompleted: true,
  });

  assert.equal(restored.timelineSolved, true);
  assert.equal(restored.selectedSuspect, 'miles');
  assert.equal(restored.selectedMotive, 'protect');
  assert.equal(restored.caseCompleted, true);
  assert.equal(getCase001ResumePhase(restored), 'review');
});

test('Case 001 save sanitizer safely handles null, arrays and malformed values', () => {
  const empty = {
    cluesFound: [],
    askedQuestions: [],
    timelineOrder: [],
    timelineSolved: false,
    timelineAttempts: 0,
    selectedSuspect: null,
    selectedMotive: null,
    caseCompleted: false,
  };
  assert.deepEqual(sanitizeCase001SavedProgress(null), empty);
  assert.deepEqual(sanitizeCase001SavedProgress([]), empty);
  assert.deepEqual(sanitizeCase001SavedProgress('broken'), empty);
  assert.deepEqual(sanitizeCase001SavedProgress({ timelineAttempts: Number.POSITIVE_INFINITY }), empty);
});

test('the case review separates truth, proof and outcome', () => {
  assert.ok(CASE_001.truth.length > 40);
  assert.ok(CASE_001.proof.length > 80);
  assert.ok(CASE_001.outcome.length > 40);
});

test('the protective motive is supported by independent records without giving away the answer', () => {
  const leakClue = CASE_001.clues.find((clue) => clue.id === 'leak');
  assert.ok(leakClue);
  assert.match(leakClue.detail, /21:05/);
  assert.match(leakClue.detail, /porter addendum at 21:13/);
  assert.match(leakClue.detail, /Upper shelf cleared before repair/);
  assert.ok(leakClue.detail.includes('M.R.'));
  assert.doesNotMatch(leakClue.detail, /blue envelope|keep it dry|protect/i);
  assert.match(CASE_001.proof, /maintenance ticket/i);
  assert.match(CASE_001.proof, /cart-wheel mark/i);
  assert.match(CASE_001.proof, /intact seal/i);
});



test('the signed porter addendum follows the witnessed cart movement', () => {
  const leakClue = CASE_001.clues.find((clue) => clue.id === 'leak');
  const joBell = CASE_001.witnesses.find((witness) => witness.id === 'jo');
  assert.ok(leakClue);
  assert.ok(joBell);
  const cartReport = joBell.questions.find((question) => question.id === 'sound');
  assert.ok(cartReport);
  const cartMinute = Number(cartReport.reply.match(/at 21:([0-9]{2})/)?.[1]);
  const addendumMinute = Number(leakClue.detail.match(/porter addendum at 21:([0-9]{2})/)?.[1]);
  assert.ok(Number.isFinite(cartMinute));
  assert.ok(Number.isFinite(addendumMinute));
  assert.ok(cartMinute < addendumMinute, 'the signed move record must follow the witnessed cart movement');
  assert.match(CASE_001.proof, /21:13 porter addendum/);
});

test('investigation memory records evidence details and the exact witness replies the player heard', () => {
  const memory = getInvestigationMemory(
    ['leak', 'wheel'],
    ['jo:sound', 'nia:route'],
  );

  assert.deepEqual(memory.inspectedClues, [
    'The ceiling stain',
    'The chipped cart wheel',
  ]);
  assert.deepEqual(memory.evidenceNotes.map(({ title, label }) => ({ title, label })), [
    { title: 'The ceiling stain', label: 'Physical evidence' },
    { title: 'The chipped cart wheel', label: 'Trace evidence' },
  ]);
  assert.equal(memory.evidenceNotes[0].detail, CASE_001.clues[0].detail);
  assert.deepEqual(memory.askedQuestions, [
    'Jo Bell: What did you hear near the records room?',
    'Nia Vale: What did you see after the departure announcement?',
  ]);
  assert.deepEqual(memory.witnessStatements, [
    {
      witnessName: 'Jo Bell',
      role: 'Night cleaner',
      prompt: 'What did you hear near the records room?',
      reply: 'A cart stopped outside the records room at 21:12. The wheels squeaked twice, then rolled toward the luggage office.',
    },
    {
      witnessName: 'Nia Vale',
      role: 'Passenger',
      prompt: 'What did you see after the departure announcement?',
      reply: 'Miles pushed an empty cart toward the records room, then returned with a damp blue parcel and took it to the luggage office.',
    },
  ]);
  assert.equal(memory.unansweredQuestions.length, 4);
  assert.ok(memory.unansweredQuestions.every((note) => !memory.askedQuestions.includes(note)));
});


test('cross-case archive stores completed investigations without duplicate cases', () => {
  const firstRecord = {
    caseId: 'case001',
    caseTitle: 'The Last Train Home',
    closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles',
    selectedMotiveId: 'protect',
    inspectedClues: ['The ceiling stain'],
    askedQuestions: ['Jo Bell: What did you hear near the records room?'],
    unansweredQuestions: ['Nia Vale: Was the parcel damaged?'],
  };
  const secondRecord = {
    ...firstRecord,
    caseId: 'case002',
    caseTitle: 'The Unlit Room',
  };

  const withFirst = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, firstRecord);
  const withBoth = archiveCompletedCase(withFirst, secondRecord);
  const updatedFirst = archiveCompletedCase(withBoth, {
    ...firstRecord,
    unansweredQuestions: [],
  });

  assert.equal(updatedFirst.version, 1);
  assert.deepEqual(
    updatedFirst.completedCases.map((record) => record.caseId),
    ['case002', 'case001'],
  );
  assert.deepEqual(
    getPriorCaseMemory(updatedFirst, 'case002').map((record) => record.caseId),
    ['case001'],
  );
  assert.equal(updatedFirst.completedCases[1].unansweredQuestions.length, 0);
});


test('Case 002 receives only the actual findings and unanswered lead from Case 001', () => {
  const fresh = getCase002Carryover(EMPTY_INVESTIGATION_ARCHIVE);
  assert.equal(fresh.hasPriorCase, false);
  assert.equal(fresh.unansweredLead, null);

  const prior = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001',
    caseTitle: CASE_001.title,
    closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles',
    selectedMotiveId: 'protect',
    inspectedClues: ['The ceiling stain', 'The chipped cart wheel'],
    askedQuestions: ['Jo Bell: What did you hear near the records room?'],
    unansweredQuestions: ['Nia Vale: Was the parcel damaged?'],
  });
  const carryover = getCase002Carryover(prior);

  assert.equal(CASE_002.id, 'case002');
  assert.equal(carryover.hasPriorCase, true);
  assert.match(carryover.priorConclusion ?? '', /Miles Renn moved the envelope/);
  assert.match(carryover.fieldLesson, /environmental conditions/i);
  assert.equal(carryover.unansweredLead, 'Nia Vale: Was the parcel damaged?');
  assert.deepEqual(carryover.inspectedEvidence, [
    'The ceiling stain',
    'The chipped cart wheel',
  ]);
});


import {
  CASE_002_GAME,
  getCase002QuestionReply,
  isCase002DeductionCorrect,
  isCase002TimelineCorrect,
} from '../../artifacts/casezero/game/case002Game';

test('Case 002 is a complete, evidence-backed investigation', () => {
  assert.equal(CASE_002_GAME.clues.length, 4);
  assert.equal(CASE_002_GAME.witnesses.length, 3);
  assert.ok(CASE_002_GAME.witnesses.every((witness) => witness.questions.length === 2));
  assert.equal(CASE_002_GAME.timelineEvents.length, 4);
  assert.ok(CASE_002_GAME.truth.length > 60);
  assert.ok(CASE_002_GAME.proof.length > 100);
});

test('Case 002 timeline and deduction require the complete correct solution', () => {
  assert.equal(isCase002TimelineCorrect(['access', 'closed', 'outage', 'transfer']), true);
  assert.equal(isCase002TimelineCorrect(['access', 'outage', 'closed', 'transfer']), false);
  assert.equal(isCase002DeductionCorrect('june', 'protect'), true);
  assert.equal(isCase002DeductionCorrect('june', 'steal'), false);
  assert.equal(isCase002DeductionCorrect('ellis', 'protect'), false);
});

test('Case 001 history changes Case 002 interview dialogue', () => {
  const emptyReply = getCase002QuestionReply('ellis', 'water', EMPTY_INVESTIGATION_ARCHIVE);
  const withPrior = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001',
    caseTitle: CASE_001.title,
    closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles',
    selectedMotiveId: 'protect',
    inspectedClues: ['The ceiling stain'],
    askedQuestions: [],
    unansweredQuestions: ['Nia Vale: Was the parcel damaged?'],
  });
  const rememberedReply = getCase002QuestionReply('ellis', 'water', withPrior);
  assert.notEqual(rememberedReply, emptyReply);
  assert.match(rememberedReply, /last file/i);
  assert.match(getCase002QuestionReply('mara', 'key', withPrior), /left a question unanswered/i);
});


test('Missing Detective campaign arc unlocks only after both opening cases close', () => {
  const locked = getMissingDetectiveArcStatus(EMPTY_INVESTIGATION_ARCHIVE);
  assert.equal(locked.unlocked, false);
  assert.equal(locked.completedCaseCount, 0);
  assert.deepEqual(locked.missingCaseIds, ['case001', 'case002']);

  const caseOne = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001',
    caseTitle: CASE_001.title,
    closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles',
    selectedMotiveId: 'protect',
    inspectedClues: [],
    askedQuestions: [],
    unansweredQuestions: [],
  });
  const oneClosed = getMissingDetectiveArcStatus(caseOne);
  assert.equal(oneClosed.unlocked, false);
  assert.deepEqual(oneClosed.missingCaseIds, ['case002']);

  const bothClosed = archiveCompletedCase(caseOne, {
    caseId: 'case002',
    caseTitle: 'The Unlit Room',
    closedAt: '2026-11-01T12:30:00.000Z',
    selectedSuspectId: 'june',
    selectedMotiveId: 'protect',
    inspectedClues: [],
    askedQuestions: [],
    unansweredQuestions: [],
  });
  const unlocked = getMissingDetectiveArcStatus(bothClosed);
  assert.equal(unlocked.unlocked, true);
  assert.equal(unlocked.completedCaseCount, 2);
  assert.deepEqual(unlocked.missingCaseIds, []);
  assert.match(MISSING_DETECTIVE_DOSSIER.recoveredNote, /changed after they were closed/i);
});


test('Missing Detective case has a complete investigation with distinct evidence', () => {
  assert.equal(CASE_003_GAME.id, 'case003');
  assert.equal(CASE_003_GAME.clues.length, 4);
  assert.equal(new Set(CASE_003_GAME.clues.map((clue) => clue.id)).size, 4);
  assert.equal(CASE_003_GAME.witnesses.length, 3);
  assert.ok(CASE_003_GAME.witnesses.every((witness) => witness.questions.length === 2));
  assert.equal(CASE_003_GAME.timelineEvents.length, 4);
  assert.ok(CASE_003_GAME.truth.length > 80);
  assert.ok(CASE_003_GAME.proof.length > 100);
  assert.deepEqual(EMPTY_CASE003_PROGRESS.cluesFound, []);
});

test('Missing Detective timeline and deduction require a complete evidence-backed solution', () => {
  assert.equal(isCase003TimelineCorrect(['signout', 'print', 'cabinet', 'delivery']), true);
  assert.equal(isCase003TimelineCorrect(['signout', 'cabinet', 'print', 'delivery']), false);
  assert.equal(isCase003TimelineCorrect(['signout', 'print']), false);
  assert.equal(isCase003DeductionCorrect('arden', 'control'), true);
  assert.equal(isCase003DeductionCorrect('arden', 'profit'), false);
  assert.equal(isCase003DeductionCorrect('lyle', 'control'), false);
});

test('Case 003 carries actual prior investigation choices into witness dialogue', () => {
  const one = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001', caseTitle: CASE_001.title, closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles', selectedMotiveId: 'protect', inspectedClues: ['The ceiling stain'],
    askedQuestions: [], unansweredQuestions: ['Nia Vale: Was the parcel damaged?'],
  });
  const both = archiveCompletedCase(one, {
    caseId: 'case002', caseTitle: 'The Unlit Room', closedAt: '2026-11-01T12:30:00.000Z',
    selectedSuspectId: 'june', selectedMotiveId: 'protect', inspectedClues: ['The damp shelf'],
    askedQuestions: [], unansweredQuestions: [],
  });
  const carryover = getCase003Carryover(both);
  assert.equal(carryover.hasBothOpeningCases, true);
  assert.equal(carryover.openingCasesInspected, 2);
  assert.equal(carryover.unansweredFromPrior.length, 1);
  assert.match(getCase003QuestionReply('arden', 'terminal', both), /earlier files taught the Bureau/i);
  assert.match(getCase003QuestionReply('lyle', 'delivery', both), /order of events matters/i);
  assert.match(getCase003QuestionReply('arden', 'terminal', EMPTY_INVESTIGATION_ARCHIVE), /terminal log alone/i);
});


import {
  CASE_004_GAME,
  EMPTY_CASE004_PROGRESS,
  getCase004Carryover,
  getCase004QuestionReply,
  isCase004DeductionCorrect,
  isCase004TimelineCorrect,
} from '../../artifacts/casezero/game/case004Game';

test('Case 004 is a complete, distinct investigation with an evidence-backed solution', () => {
  assert.equal(CASE_004_GAME.id, 'case004');
  assert.equal(CASE_004_GAME.clues.length, 4);
  assert.equal(new Set(CASE_004_GAME.clues.map((clue) => clue.id)).size, 4);
  assert.equal(CASE_004_GAME.witnesses.length, 3);
  assert.ok(CASE_004_GAME.witnesses.every((witness) => witness.questions.length === 2));
  assert.equal(CASE_004_GAME.timelineEvents.length, 4);
  assert.ok(CASE_004_GAME.truth.length > 80);
  assert.ok(CASE_004_GAME.proof.length > 100);
  assert.deepEqual(EMPTY_CASE004_PROGRESS.cluesFound, []);
});

test('Case 004 timeline and deduction require the complete correct solution', () => {
  assert.equal(isCase004TimelineCorrect(['key', 'seal', 'override', 'pickup']), true);
  assert.equal(isCase004TimelineCorrect(['seal', 'key', 'override', 'pickup']), false);
  assert.equal(isCase004TimelineCorrect(['key', 'override']), false);
  assert.equal(isCase004DeductionCorrect('holt', 'silence'), true);
  assert.equal(isCase004DeductionCorrect('holt', 'profit'), false);
  assert.equal(isCase004DeductionCorrect('senn', 'silence'), false);
});

test('Case 004 carries the first three case conclusions and open questions forward', () => {
  const archive = ['case001', 'case002', 'case003'].reduce((current, id, index) =>
    archiveCompletedCase(current, {
      caseId: id,
      caseTitle: ['The Last Train Home', 'The Unlit Room', 'The Black Square'][index],
      closedAt: '2026-11-01T12:00:00.000Z',
      selectedSuspectId: ['miles', 'june', 'arden'][index],
      selectedMotiveId: ['protect', 'protect', 'control'][index],
      inspectedClues: ['Clue ' + id],
      askedQuestions: [],
      unansweredQuestions: index === 2 ? ['Owen Pike: Who signed the annex access form?'] : [],
    }), EMPTY_INVESTIGATION_ARCHIVE);
  const carryover = getCase004Carryover(archive);
  assert.equal(carryover.hasCase003, true);
  assert.equal(carryover.inspectedAcrossCampaign, 3);
  assert.equal(carryover.priorConclusions.length, 3);
  assert.equal(carryover.unansweredLeads.length, 1);
  assert.match(carryover.lastFinding, /Silas Arden/);
  assert.match(getCase004QuestionReply('marr', 'override', archive), /After the Black Square file/);
  assert.match(getCase004QuestionReply('holt', 'key', archive), /earlier files left questions open/i);
});


import {
  DAILY_BULLETIN_CASES,
  getDailyCaseForDate,
  isDailyCaseSolutionCorrect,
} from '../../artifacts/casezero/game/dailyCaseBulletin';

test('daily bulletin rotates deterministically and each short case has a complete evidence set', () => {
  const selected = getDailyCaseForDate('2026-11-01');
  assert.equal(getDailyCaseForDate('2026-11-01').id, selected.id);
  assert.equal(DAILY_BULLETIN_CASES.length, 7);
  assert.ok(DAILY_BULLETIN_CASES.every((dailyCase) => dailyCase.clues.length === 3));
  assert.ok(DAILY_BULLETIN_CASES.every((dailyCase) => dailyCase.suspects.length === 3));
  assert.ok(DAILY_BULLETIN_CASES.every((dailyCase) => dailyCase.motives.length === 3));
  assert.ok(DAILY_BULLETIN_CASES.every((dailyCase) => dailyCase.truth.length > 40 && dailyCase.proof.length > 50));
});

test('daily bulletin deduction requires the correct person and motive', () => {
  const dailyCase = getDailyCaseForDate('2026-11-01');
  assert.equal(isDailyCaseSolutionCorrect(dailyCase, dailyCase.correctSuspectId, dailyCase.correctMotiveId), true);
  assert.equal(isDailyCaseSolutionCorrect(dailyCase, null, dailyCase.correctMotiveId), false);
  assert.equal(isDailyCaseSolutionCorrect(dailyCase, dailyCase.correctSuspectId, 'not-the-motive'), false);
});


import {
  BUREAU_SPECIALISTS,
  EMPTY_BUREAU_TEAM_BOARD,
  assignBureauSpecialist,
  getUnlockedBureauSpecialists,
  normalizeBureauTeamBoard,
  removeBureauAssignment,
  getBureauSpecialistInsight,
  restoreBureauTeamBoard,
  parseStoredJson,
  awardBureauCaseExperience,
  awardBureauDailyExperience,
  getBureauSpecialistProgress,
} from '../../artifacts/casezero/game/bureauTeam';

test('Bureau specialists unlock only after their campaign milestones', () => {
  assert.equal(getUnlockedBureauSpecialists(EMPTY_INVESTIGATION_ARCHIVE).length, 0);
  const first = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001', caseTitle: CASE_001.title, closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles', selectedMotiveId: 'protect',
    inspectedClues: [], askedQuestions: [], unansweredQuestions: [],
  });
  assert.deepEqual(getUnlockedBureauSpecialists(first).map((member) => member.id), ['inez']);
  const second = archiveCompletedCase(first, {
    caseId: 'case002', caseTitle: 'The Unlit Room', closedAt: '2026-11-01T12:30:00.000Z',
    selectedSuspectId: 'june', selectedMotiveId: 'protect',
    inspectedClues: [], askedQuestions: [], unansweredQuestions: [],
  });
  assert.deepEqual(getUnlockedBureauSpecialists(second).map((member) => member.id), ['inez', 'tomas']);
  const third = archiveCompletedCase(second, {
    caseId: 'case003', caseTitle: 'The Black Square', closedAt: '2026-11-01T13:00:00.000Z',
    selectedSuspectId: 'arden', selectedMotiveId: 'control',
    inspectedClues: [], askedQuestions: [], unansweredQuestions: [],
  });
  assert.equal(getUnlockedBureauSpecialists(third).length, BUREAU_SPECIALISTS.length);
});

test('Bureau assignments keep one specialist per file and one file per specialist', () => {
  const first = assignBureauSpecialist(EMPTY_BUREAU_TEAM_BOARD, 'inez', 'case004', '2026-11-01T12:00:00.000Z');
  assert.equal(first.assignments.length, 1);
  const replacement = assignBureauSpecialist(first, 'tomas', 'case004', '2026-11-01T12:05:00.000Z');
  assert.equal(replacement.assignments.length, 1);
  assert.equal(replacement.assignments[0].specialistId, 'tomas');
  const moved = assignBureauSpecialist(replacement, 'tomas', 'next-case', '2026-11-01T12:10:00.000Z');
  assert.equal(moved.assignments.length, 1);
  assert.equal(moved.assignments[0].targetId, 'next-case');
  assert.equal(removeBureauAssignment(moved, 'next-case').assignments.length, 0);
});


test('saved Bureau assignments discard locked specialists, completed files and malformed entries', () => {
  const archive = archiveCompletedCase(EMPTY_INVESTIGATION_ARCHIVE, {
    caseId: 'case001', caseTitle: CASE_001.title, closedAt: '2026-11-01T12:00:00.000Z',
    selectedSuspectId: 'miles', selectedMotiveId: 'protect',
    inspectedClues: [], askedQuestions: [], unansweredQuestions: [],
  });
  const repaired = normalizeBureauTeamBoard({
    version: 1,
    assignments: [
      { specialistId: 'tomas', targetId: 'case004', assignedAt: '2026-11-01T12:01:00.000Z' },
      { specialistId: 'inez', targetId: 'case001', assignedAt: '2026-11-01T12:02:00.000Z' },
      { specialistId: 'inez', targetId: 'case004', assignedAt: '2026-11-01T12:03:00.000Z' },
      { specialistId: 'inez', targetId: 'daily', assignedAt: 'not-a-date' },
      { specialistId: 'unknown', targetId: 'daily', assignedAt: '2026-11-01T12:04:00.000Z' },
      null,
    ],
  }, archive);

  assert.deepEqual(repaired.assignments, [
    { specialistId: 'inez', targetId: 'case004', assignedAt: '2026-11-01T12:03:00.000Z' },
  ]);
});

test('shared save parser returns null for missing or corrupt local data', () => {
  assert.equal(parseStoredJson(null), null);
  assert.equal(parseStoredJson('{bad'), null);
  assert.deepEqual(parseStoredJson('{"ok":true}'), { ok: true });
});

test('Bureau roster restoration survives corrupt JSON without blocking startup', () => {
  assert.deepEqual(restoreBureauTeamBoard(null, EMPTY_INVESTIGATION_ARCHIVE), EMPTY_BUREAU_TEAM_BOARD);
  assert.deepEqual(restoreBureauTeamBoard('{broken-json', EMPTY_INVESTIGATION_ARCHIVE), EMPTY_BUREAU_TEAM_BOARD);
  assert.deepEqual(restoreBureauTeamBoard('{"version":1,"assignments":[]}', EMPTY_INVESTIGATION_ARCHIVE), EMPTY_BUREAU_TEAM_BOARD);
});

test('Bureau board normalization safely handles malformed saved data', () => {
  assert.deepEqual(normalizeBureauTeamBoard(null, EMPTY_INVESTIGATION_ARCHIVE), EMPTY_BUREAU_TEAM_BOARD);
  assert.deepEqual(normalizeBureauTeamBoard({ version: 9, assignments: 'broken' }, EMPTY_INVESTIGATION_ARCHIVE), EMPTY_BUREAU_TEAM_BOARD);
});


test('assigned specialists earn persistent experience when their case closes', () => {
  const assigned = assignBureauSpecialist(
    EMPTY_BUREAU_TEAM_BOARD,
    'inez',
    'case002',
    '2026-11-01T12:00:00.000Z',
  );
  const rewarded = awardBureauCaseExperience(assigned, 'case002');

  assert.equal(rewarded.experienceBySpecialist?.inez, 1);
  assert.equal(rewarded.assignments.length, 0);
  assert.deepEqual(rewarded.rewardedCaseIds, ['case002']);
  assert.equal(awardBureauCaseExperience(rewarded, 'case002'), rewarded);

  const restored = normalizeBureauTeamBoard(rewarded, EMPTY_INVESTIGATION_ARCHIVE);
  assert.equal(restored.experienceBySpecialist?.inez, 1);
  assert.deepEqual(restored.rewardedCaseIds, ['case002']);
});

test('specialist rank advances at two assigned case closures', () => {
  const one = {
    ...EMPTY_BUREAU_TEAM_BOARD,
    experienceBySpecialist: { inez: 1 },
  };
  const two = {
    ...one,
    experienceBySpecialist: { inez: 2 },
  };
  assert.equal(getBureauSpecialistProgress(one, 'inez').rank, 0);
  assert.equal(getBureauSpecialistProgress(one, 'inez').experienceForNextRank, 1);
  assert.equal(getBureauSpecialistProgress(two, 'inez').rank, 1);
  assert.equal(getBureauSpecialistProgress(two, 'inez').rankLabel, 'CASE SPECIALIST');
});

test('daily bulletin rewards the assigned specialist once per date without removing the assignment', () => {
  const assigned = assignBureauSpecialist(
    EMPTY_BUREAU_TEAM_BOARD,
    'rhea',
    'daily',
    '2026-11-01T12:00:00.000Z',
  );
  const rewarded = awardBureauDailyExperience(assigned, '2026-11-01');
  assert.equal(rewarded.experienceBySpecialist?.rhea, 1);
  assert.equal(rewarded.assignments.length, 1);
  assert.equal(rewarded.assignments[0].targetId, 'daily');
  assert.equal(awardBureauDailyExperience(rewarded, '2026-11-01'), rewarded);
  assert.equal(awardBureauDailyExperience(rewarded, 'not-a-date'), rewarded);
  const nextDay = awardBureauDailyExperience(rewarded, '2026-11-02');
  assert.equal(nextDay.experienceBySpecialist?.rhea, 2);
});

test('specialist insights require the player to inspect their supporting records', () => {
  assert.equal(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf']), null);
  assert.equal(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf', 'transfer']), null);
  assert.ok(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf', 'generator', 'transfer']));
  assert.equal(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf', 'generator', 'transfer'])?.rankPerk, null);
  assert.match(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf', 'generator', 'transfer'], [], 1)?.rankPerk ?? '', /Specialist review/);
  assert.match(getBureauSpecialistInsight('inez', 'case002', ['access', 'shelf', 'generator', 'transfer'], [], 2)?.rankPerk ?? '', /Senior review/);

  assert.equal(getBureauSpecialistInsight('tomas', 'case003', ['printer', 'ledger'], []), null);
  assert.ok(getBureauSpecialistInsight('tomas', 'case003', ['printer', 'ledger'], ['arden:terminal']));

  assert.equal(getBureauSpecialistInsight('rhea', 'case004', ['seal', 'relay']), null);
  assert.ok(getBureauSpecialistInsight('rhea', 'case004', ['seal', 'relay', 'docket']));

  assert.equal(getBureauSpecialistInsight('inez', 'case004', ['seal', 'relay', 'docket']), null);
});

test('Case 001 deduction answer keys reference selectable suspect and motive records', () => {
  const suspectIds = CASE_001.suspects.map((suspect) => suspect.id);
  const motiveIds = CASE_001.motives.map((motive) => motive.id);

  assert.equal(new Set(suspectIds).size, suspectIds.length, 'Suspect IDs must be unique');
  assert.equal(new Set(motiveIds).size, motiveIds.length, 'Motive IDs must be unique');
  assert.ok(
    suspectIds.includes(CASE_001.correctSuspect),
    'The correct suspect must exist among the choices shown to the player',
  );
  assert.ok(
    motiveIds.includes(CASE_001.correctMotive),
    'The correct motive must exist among the choices shown to the player',
  );

  for (const suspect of CASE_001.suspects) {
    assert.ok(suspect.name.trim(), `Suspect ${suspect.id} needs a display name`);
    assert.ok(suspect.role.trim(), `Suspect ${suspect.id} needs a role`);
    assert.ok(suspect.note.trim(), `Suspect ${suspect.id} needs an explanatory note`);
  }

  for (const motive of CASE_001.motives) {
    assert.ok(motive.label.trim(), `Motive ${motive.id} needs a selectable label`);
    assert.ok(motive.note.trim(), `Motive ${motive.id} needs an explanatory note`);
  }
});

test('Case 001 witness questions have unique keys and complete player-facing text', () => {
  const witnessIds = CASE_001.witnesses.map((witness) => witness.id);
  const questionKeys = CASE_001.witnesses.flatMap((witness) =>
    witness.questions.map((question) => `${witness.id}:${question.id}`),
  );

  assert.equal(new Set(witnessIds).size, witnessIds.length, 'Witness IDs must be unique');
  assert.equal(new Set(questionKeys).size, questionKeys.length, 'Witness question keys must be unique');

  for (const witness of CASE_001.witnesses) {
    assert.ok(witness.name.trim(), `Witness ${witness.id} needs a display name`);
    assert.ok(witness.role.trim(), `Witness ${witness.id} needs a role`);
    assert.ok(witness.questions.length > 0, `Witness ${witness.id} needs at least one question`);

    for (const question of witness.questions) {
      assert.ok(question.id.trim(), `Witness ${witness.id} has a question without an ID`);
      assert.ok(question.prompt.trim(), `Question ${witness.id}:${question.id} needs a prompt`);
      assert.ok(question.reply.trim(), `Question ${witness.id}:${question.id} needs a reply`);
    }
  }
});

test('Case 001 resume routing rejects duplicate or unknown timeline events', () => {
  const state = {
    caseCompleted: true,
    cluesFound: CASE_001.clues.map((clue) => clue.id),
    askedQuestions: CASE_001.witnesses.map(
      (witness) => `${witness.id}:${witness.questions[0].id}`,
    ),
    timelineSolved: true,
    selectedSuspect: CASE_001.correctSuspect,
    selectedMotive: CASE_001.correctMotive,
  };

  assert.equal(
    getCase001ResumePhase({
      ...state,
      timelineOrder: ['key', 'cart', 'cart', 'receipt'],
    }),
    'timeline',
    'A duplicated event must not route the player into deduction or review',
  );

  assert.equal(
    getCase001ResumePhase({
      ...state,
      timelineOrder: ['key', 'cart', 'receipt', 'unknown-event'],
    }),
    'timeline',
    'An unknown event must not route the player into deduction or review',
  );
});

test('Case 001 resume routing rejects incomplete and overlong timeline sequences', () => {
  const state = {
    caseCompleted: true,
    cluesFound: CASE_001.clues.map((clue) => clue.id),
    askedQuestions: CASE_001.witnesses.map(
      (witness) => `${witness.id}:${witness.questions[0].id}`,
    ),
    timelineSolved: true,
    selectedSuspect: CASE_001.correctSuspect,
    selectedMotive: CASE_001.correctMotive,
  };

  assert.equal(
    getCase001ResumePhase({
      ...state,
      timelineOrder: ['key', 'cart', 'receipt'],
    }),
    'timeline',
    'A timeline missing an event must not route the player into deduction or review',
  );

  assert.equal(
    getCase001ResumePhase({
      ...state,
      timelineOrder: ['key', 'cart', 'receipt', 'unknown-event', 'extra-event'],
    }),
    'timeline',
    'A timeline with extra entries must not route the player into deduction or review',
  );
});
