import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CASE_001 } from '../../artifacts/casezero/game/case001';

test('Case 001 opening maintenance clue does not disclose the envelope or motive', () => {
  const maintenanceClue = CASE_001.clues.find((clue) => clue.id === 'leak');
  assert.ok(maintenanceClue, 'The maintenance clue must exist');

  assert.match(maintenanceClue.detail, /21:05/);
  assert.match(maintenanceClue.detail, /21:13/);
  assert.match(maintenanceClue.detail, /Upper shelf cleared before repair/);
  assert.doesNotMatch(maintenanceClue.detail, /blue envelope|luggage office|keep it dry|protect/i);
});

test('Case 001 proof explains the combined evidence rather than attributing the conclusion to one clue', () => {
  assert.match(CASE_001.proof, /does not identify what was moved/i);
  assert.match(CASE_001.proof, /service-key register/i);
  assert.match(CASE_001.proof, /cart trace/i);
  assert.match(CASE_001.proof, /intact seal/i);
  assert.match(CASE_001.proof, /protective move rather than theft/i);
});

test('Case 001 tutorial timeline remains a four-card chronological puzzle', () => {
  assert.equal(CASE_001.timelineEvents.length, 4);
  assert.deepEqual(
    [...CASE_001.correctTimelineOrder].sort(),
    CASE_001.timelineEvents.map((event) => event.id).sort(),
  );

  const byId = new Map(CASE_001.timelineEvents.map((event) => [event.id, event]));
  const minutes = CASE_001.correctTimelineOrder.map((id) => {
    const event = byId.get(id);
    assert.ok(event, `Missing timeline card: ${id}`);
    const match = /^(\\d{2}):(\\d{2})$/.exec(event.time);
    assert.ok(match, `Invalid event time: ${event.time}`);
    return Number(match[1]) * 60 + Number(match[2]);
  });

  assert.deepEqual(minutes, [...minutes].sort((a, b) => a - b));
});
