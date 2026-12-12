import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAdaptiveNodeCount,
  findNetworkEdges,
} from '../src/utils/networkField.ts';

describe('computeAdaptiveNodeCount', () => {
  it('scales node count cleanly and caps within [18, 72]', () => {
    const mobile = computeAdaptiveNodeCount(390, 844);
    const desktop = computeAdaptiveNodeCount(1920, 1080);
    const huge = computeAdaptiveNodeCount(5120, 2880);

    assert.ok(mobile >= 18 && mobile <= 32);
    assert.ok(desktop > mobile && desktop <= 72);
    assert.equal(huge, 72);
  });

  it('returns minimum safe count for invalid viewport dimensions', () => {
    assert.equal(computeAdaptiveNodeCount(0, 0), 18);
    assert.equal(computeAdaptiveNodeCount(-400, 500), 18);
  });
});

describe('findNetworkEdges', () => {
  it('connects pairs within maxDistance with normalized strength in (0, 1]', () => {
    const nodes = [
      { x: 0, y: 0 },
      { x: 60, y: 0 },
      { x: 300, y: 300 },
    ];

    const edges = findNetworkEdges(nodes, 100);
    assert.equal(edges.length, 1);
    assert.equal(edges[0]?.from, 0);
    assert.equal(edges[0]?.to, 1);
    assert.ok(Math.abs((edges[0]?.strength ?? 0) - 0.4) < 0.001);
  });

  it('respects maxConnectionsPerNode cap to avoid dense hairballs', () => {
    const nodes = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 0, y: 10 },
      { x: 10, y: 10 },
      { x: 20, y: 0 },
    ];

    const edges = findNetworkEdges(nodes, 100, 2);
    const counts = new Map<number, number>();
    for (const edge of edges) {
      counts.set(edge.from, (counts.get(edge.from) ?? 0) + 1);
      counts.set(edge.to, (counts.get(edge.to) ?? 0) + 1);
    }

    for (const count of counts.values()) {
      assert.ok(count <= 2);
    }
  });
});
