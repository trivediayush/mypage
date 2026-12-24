import test from 'node:test';
import assert from 'node:assert/strict';
import { skills } from '../data/portfolio';
import {
  RADAR_SIZE,
  SKILL_DETAILS,
  computeActiveLinks,
  computeOrbitalNodes,
  groupSkillsByLayer,
  pickFallbackSkillId,
} from './skillsTopology';

test('every skill has factual detail metadata and valid related tool references', () => {
  const validIds = new Set(skills.map((s) => s.id));
  assert.equal(Object.keys(SKILL_DETAILS).length, skills.length);

  for (const skill of skills) {
    const detail = SKILL_DETAILS[skill.id];
    assert.ok(detail, `Missing detail for ${skill.id}`);
    assert.ok(detail.roleSummary.trim().length > 20, `Role summary too short for ${skill.id}`);
    assert.ok(detail.contexts.length >= 1, `Missing contexts for ${skill.id}`);
    assert.ok(detail.relatedIds.length >= 2, `Missing related tools for ${skill.id}`);
    for (const rel of detail.relatedIds) {
      assert.ok(validIds.has(rel), `Invalid related skill ${rel} on ${skill.id}`);
      assert.notEqual(rel, skill.id, `Self-link detected on ${skill.id}`);
    }
  }
});

test('orbital nodes stay inside the 640x640 radar frame with generous clearance', () => {
  const nodes = computeOrbitalNodes(skills, 'All');
  assert.equal(nodes.length, 24);

  for (const node of nodes) {
    assert.ok(node.x >= 24 && node.x <= RADAR_SIZE - 24, `${node.skill.id} X out of bounds: ${node.x}`);
    assert.ok(node.y >= 24 && node.y <= RADAR_SIZE - 24, `${node.skill.id} Y out of bounds: ${node.y}`);
    assert.equal(node.isHighlighted, true);
  }

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.hypot(dx, dy);
      assert.ok(
        dist >= 54,
        `Nodes ${nodes[i].skill.id} and ${nodes[j].skill.id} overlap (${dist.toFixed(1)}px)`
      );
    }
  }
});

test('domain filtering highlights only matching nodes and picks a valid fallback active skill', () => {
  const nodes = computeOrbitalNodes(skills, 'Security');
  const highlighted = nodes.filter((n) => n.isHighlighted);
  assert.equal(highlighted.length, 3);
  assert.ok(highlighted.every((n) => n.skill.domain === 'Security'));

  const nextActive = pickFallbackSkillId(skills, 'aws', 'Security');
  assert.equal(nextActive, 'sonarqube');
  assert.equal(pickFallbackSkillId(skills, 'trivy', 'Security'), 'trivy');
});

test('active links build valid non-self curved SVG paths', () => {
  const nodes = computeOrbitalNodes(skills, 'All');
  const links = computeActiveLinks('terraform', nodes);
  assert.equal(links.length, SKILL_DETAILS.terraform.relatedIds.length);
  for (const link of links) {
    assert.notEqual(link.from, link.to);
    assert.match(link.path, /^M [\d.]+ [\d.]+ Q [\d.]+ [\d.]+ [\d.]+ [\d.]+$/);
  }
});

test('layer grouping preserves all 24 unique tools with zero drops', () => {
  const groups = groupSkillsByLayer(skills);
  assert.equal(groups.length, 3);
  const allGrouped = groups.flatMap((g) => g.skills.map((s) => s.id));
  assert.equal(allGrouped.length, 24);
  assert.equal(new Set(allGrouped).size, 24);
});
