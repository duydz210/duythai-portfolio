export type NetworkNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulsePhase: number;
};

export type NetworkEdge = {
  from: number;
  to: number;
  strength: number;
};

const MIN_NODES = 18;
const MAX_NODES = 72;

/**
 * Scales network node density smoothly with viewport area while capping GPU/CPU work.
 */
export function computeAdaptiveNodeCount(width: number, height: number): number {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return MIN_NODES;
  }

  const area = width * height;
  const estimated = Math.round(area / 32000);
  return Math.min(MAX_NODES, Math.max(MIN_NODES, estimated));
}

/**
 * Connects nodes within maxDistance, sorted closest-first while respecting per-node edge caps.
 */
export function findNetworkEdges(
  nodes: ReadonlyArray<Pick<NetworkNode, 'x' | 'y'>>,
  maxDistance: number,
  maxConnectionsPerNode = 4,
): NetworkEdge[] {
  if (!Number.isFinite(maxDistance) || maxDistance <= 0 || nodes.length < 2) {
    return [];
  }

  const cap = Math.max(1, Math.floor(maxConnectionsPerNode));
  const maxDistSq = maxDistance * maxDistance;
  const candidates: Array<{ from: number; to: number; dist: number }> = [];

  for (let i = 0; i < nodes.length; i += 1) {
    const a = nodes[i];
    for (let j = i + 1; j < nodes.length; j += 1) {
      const b = nodes[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;
      if (distSq <= maxDistSq) {
        candidates.push({ from: i, to: j, dist: Math.sqrt(distSq) });
      }
    }
  }

  candidates.sort((left, right) => left.dist - right.dist);

  const degree = new Array<number>(nodes.length).fill(0);
  const edges: NetworkEdge[] = [];

  for (const item of candidates) {
    if (degree[item.from] >= cap || degree[item.to] >= cap) {
      continue;
    }

    degree[item.from] += 1;
    degree[item.to] += 1;
    edges.push({
      from: item.from,
      to: item.to,
      strength: Math.max(0, 1 - item.dist / maxDistance),
    });
  }

  return edges;
}
