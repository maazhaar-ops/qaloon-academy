import assert from 'node:assert/strict';
import { COURSE_UNITS, ALL_LESSONS } from '../src/data/curriculum';
import { SCHOLARLY_FOOTNOTES } from '../src/data/footnotes';
import { GLOSSARY_BY_ID } from '../src/data/glossary';
import { SRS_SEED_CARDS, SRS_CARD_BY_ID } from '../src/data/srs-seed';
import { CRASH_COURSE_CLUSTERS } from '../src/data/crash-course';
import { PRACTICE_READING_CHALLENGES, TAHRIR_DRILL_QUESTIONS } from '../src/data/drills';
import {
  FARSH_ENTRIES,
  FARSH_SURAHS,
  MATN_BY_ID,
  MATN_QALOON,
  TAFARRUDAT_34,
  VERSE_COUNTS_META,
} from '../src/data/datasets';
import { IMAM_NAFI_BIO, IMAM_QALOON_BIO, PROPHET_TO_SHATIBIYYAH_ISNAD } from '../src/data/biographies';
import { QALOON_SAJDAHS_11, RECITATION_GUIDE_CHAPTERS } from '../src/data/recitation-guide';

console.log('Verifying Qaloon Academy scholarly & curriculum data integrity...');

// 1. Units & Lessons structure
assert.equal(COURSE_UNITS.length, 9, 'Expected exactly 9 units (Units 0-8)');
assert.ok(ALL_LESSONS.length >= 25, `Expected >= 25 lessons, got ${ALL_LESSONS.length}`);

const lessonIds = new Set<string>();
let quizCount = 0;

for (const unit of COURSE_UNITS) {
  assert.ok(unit.lessons.length >= 2, `Unit ${unit.id} should have >= 2 lessons`);
  assert.ok(unit.masteryQuiz.length >= 3, `Unit ${unit.id} should have >= 3 quiz questions`);

  for (const lesson of unit.lessons) {
    assert.ok(!lessonIds.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
    lessonIds.add(lesson.id);

    for (const cardId of lesson.unlocksSrsCardIds ?? []) {
      assert.ok(SRS_CARD_BY_ID[cardId], `Missing SRS card ${cardId} referenced by ${lesson.id}`);
    }

    for (const step of lesson.steps) {
      if ('glossaryIds' in step && step.glossaryIds) {
        for (const gid of step.glossaryIds) {
          assert.ok(GLOSSARY_BY_ID[gid], `Missing glossary ID ${gid} in ${lesson.id}/${step.id}`);
        }
      }
      if (step.type === 'concept') {
        for (const kp of step.keyPoints) {
          for (const fid of kp.footnoteIds ?? []) {
            assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in ${lesson.id}/${step.id}`);
          }
        }
      }
      if (step.type === 'hafs_compare') {
        for (const v of step.variants) {
          for (const fid of v.footnoteIds ?? []) {
            assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in ${lesson.id}/${step.id}`);
          }
        }
      }
      if (step.type === 'bayt_spotlight') {
        for (const bid of step.baytIds) {
          assert.ok(MATN_BY_ID[bid], `Missing Matn bayt ${bid} in ${lesson.id}/${step.id}`);
        }
      }
      if (step.type === 'reading_challenge' || step.type === 'tahrir_check') {
        assert.ok(
          step.options.some((o) => o.id === step.correctOptionId),
          `Invalid correctOptionId ${step.correctOptionId} in ${lesson.id}/${step.id}`
        );
        for (const fid of step.footnoteIds ?? []) {
          assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in ${lesson.id}/${step.id}`);
        }
      }
    }
  }

  for (const q of unit.masteryQuiz) {
    quizCount++;
    assert.ok(
      q.options.some((o) => o.id === q.correctOptionId),
      `Invalid quiz correctOptionId ${q.correctOptionId} in ${unit.id}/${q.id}`
    );
    for (const fid of q.footnoteIds ?? []) {
      assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in quiz ${unit.id}/${q.id}`);
    }
  }
}

// 2. Crash Course links & footnotes
for (const cluster of CRASH_COURSE_CLUSTERS) {
  for (const item of cluster.items) {
    assert.ok(lessonIds.has(item.lessonId), `Crash course item ${item.id} points to missing lesson ${item.lessonId}`);
    if (item.footnoteId) {
      assert.ok(SCHOLARLY_FOOTNOTES[item.footnoteId], `Missing footnote ${item.footnoteId} in crash course ${item.id}`);
    }
  }
}

// 3. Biographies & Recitation Guide
for (const prof of [IMAM_NAFI_BIO, IMAM_QALOON_BIO]) {
  for (const qf of prof.quickFacts) {
    for (const fid of qf.footnoteIds ?? []) {
      assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing bio quickFact footnote ${fid}`);
    }
  }
  for (const sec of prof.sections) {
    for (const p of sec.paragraphs) {
      for (const fid of p.footnoteIds ?? []) {
        assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing bio paragraph footnote ${fid}`);
      }
    }
  }
}
assert.equal(PROPHET_TO_SHATIBIYYAH_ISNAD.length, 7, 'Expected 7-node Golden Isnad');
assert.equal(RECITATION_GUIDE_CHAPTERS.length, 15, 'Expected 15 Recitation Guide chapters');
assert.equal(QALOON_SAJDAHS_11.length, 11, 'Expected 11 Qaloon Sajdahs');

for (const ch of RECITATION_GUIDE_CHAPTERS) {
  for (const fid of ch.overview.footnoteIds ?? []) {
    assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in guide ${ch.id}`);
  }
  for (const r of ch.rules) {
    for (const fid of r.footnoteIds ?? []) {
      assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in guide ${ch.id}`);
    }
  }
  for (const ex of ch.examples) {
    for (const fid of ex.footnoteIds ?? []) {
      assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in guide ${ch.id}`);
    }
  }
}

// 4. Generated Datasets
assert.equal(FARSH_SURAHS.length, 114, 'Expected all 114 surahs in farsh-114.json');
assert.ok(FARSH_ENTRIES.length >= 1400, `Expected >= 1400 Farsh entries, got ${FARSH_ENTRIES.length}`);
assert.equal(VERSE_COUNTS_META.kufiTotal, 6236, 'Expected Kufi total = 6236');
assert.equal(VERSE_COUNTS_META.madani1Total, 6214, 'Expected Madani I total = 6214');
assert.equal(VERSE_COUNTS_META.diffs.length, 136, 'Expected 136 verse-head differences');
assert.equal(TAFARRUDAT_34.length, 34, 'Expected exactly 34 Tafarrudat');
assert.equal(MATN_QALOON.length, 145, 'Expected 145 Qaloon Matn abyat');

// 5. Practice Drills & SRS
assert.equal(PRACTICE_READING_CHALLENGES.length, 20, 'Expected 20 reading challenges');
for (const rc of PRACTICE_READING_CHALLENGES) {
  assert.ok(rc.options.some((o) => o.id === rc.correctOptionId), `Invalid option in ${rc.id}`);
  for (const fid of rc.footnoteIds ?? []) {
    assert.ok(SCHOLARLY_FOOTNOTES[fid], `Missing footnote ${fid} in ${rc.id}`);
  }
}
assert.equal(TAHRIR_DRILL_QUESTIONS.length, 12, 'Expected 12 Tahrirat drill items');
for (const td of TAHRIR_DRILL_QUESTIONS) {
  if (td.footnoteId) {
    assert.ok(SCHOLARLY_FOOTNOTES[td.footnoteId], `Missing footnote ${td.footnoteId} in ${td.id}`);
  }
}

console.log(
  `PASS: ${COURSE_UNITS.length} units, ${ALL_LESSONS.length} lessons, ${quizCount} quiz questions, ${SRS_SEED_CARDS.length} SRS cards, ${FARSH_SURAHS.length} surahs (${FARSH_ENTRIES.length} Farsh entries), Kufi ${VERSE_COUNTS_META.kufiTotal} vs Madani I ${VERSE_COUNTS_META.madani1Total} (${VERSE_COUNTS_META.diffs.length} diffs), ${TAFARRUDAT_34.length} Tafarrudat, ${MATN_QALOON.length} Matn abyat.`
);
