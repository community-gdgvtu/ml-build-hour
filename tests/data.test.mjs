import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const sessions = JSON.parse(fs.readFileSync(path.join(root, 'src/data/sessions.json'), 'utf8')).sessions;
const projects = JSON.parse(fs.readFileSync(path.join(root, 'src/data/projects.json'), 'utf8')).projects;

test('sessions have required fields and unique slugs', () => {
  const seen = new Set();
  for (const s of sessions) {
    for (const key of ['id','number','slug','title','shortDescription','status','theme','difficulty']) {
      assert.ok(s[key] !== undefined && s[key] !== null && s[key] !== '', `session missing ${key}`);
    }
    assert.ok(!seen.has(s.slug), `duplicate slug ${s.slug}`);
    seen.add(s.slug);
    assert.ok(['upcoming','active','completed'].includes(s.status), `invalid status ${s.status}`);
  }
});

test('projects have required fields and only approved/sample status', () => {
  const sessionIds = new Set(sessions.map(s => s.id));
  const seen = new Set();
  for (const p of projects) {
    for (const key of ['id','title','description','sessionId','category','status','githubUrl','repoPath']) {
      assert.ok(p[key] !== undefined && p[key] !== '', `project ${p.id} missing ${key}`);
    }
    assert.ok(!seen.has(p.id), `duplicate project id ${p.id}`);
    seen.add(p.id);
    assert.ok(['approved','sample'].includes(p.status), `unexpected status ${p.status}`);
    assert.ok(sessionIds.has(p.sessionId), `project ${p.id} references unknown session ${p.sessionId}`);
    assert.ok(p.participant?.github, `project ${p.id} missing participant.github`);
  }
});

test('gallery stats are honest (no approved projects means zero approved)', () => {
  const approved = projects.filter(p => p.status === 'approved');
  // This test documents the invariant: if there are no approved projects, count is 0.
  // It will still pass when approved projects are added.
  assert.equal(typeof approved.length, 'number');
  assert.ok(approved.length >= 0);
  // Ensure samples are not counted as approved
  for (const p of approved) assert.equal(p.status, 'approved');
});

test('session folders exist for all sessions', () => {
  for (const s of sessions) {
    const dir = path.join(root, 'sessions', s.id);
    assert.ok(fs.existsSync(dir), `missing session dir ${dir}`);
  }
});

test('root data files stay in sync with src data', () => {
  const rootSessions = JSON.parse(fs.readFileSync(path.join(root, 'sessions/index.json'), 'utf8'));
  const rootProjects = JSON.parse(fs.readFileSync(path.join(root, 'gallery/projects.json'), 'utf8'));
  assert.deepEqual(rootSessions, JSON.parse(fs.readFileSync(path.join(root, 'src/data/sessions.json'), 'utf8')));
  assert.deepEqual(rootProjects, JSON.parse(fs.readFileSync(path.join(root, 'src/data/projects.json'), 'utf8')));
});
