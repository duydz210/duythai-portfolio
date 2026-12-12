export type RingGeometry = {
  radius: number;
  stepDeg: number;
  maxRotationDeg: number;
};

/**
 * Computes 3D carousel ring radius and angular step for N panels.
 * Adds optional gapRatio spacing between adjacent panels.
 */
export function computeRingGeometry(
  panelCount: number,
  panelWidth: number,
  gapRatio = 0.24,
): RingGeometry {
  if (!Number.isFinite(panelCount) || panelCount <= 1) {
    return { radius: 0, stepDeg: 0, maxRotationDeg: 0 };
  }

  const count = Math.floor(panelCount);
  const stepDeg = 360 / count;
  const maxRotationDeg = -stepDeg * (count - 1);

  if (!Number.isFinite(panelWidth) || panelWidth <= 0) {
    return { radius: 0, stepDeg, maxRotationDeg };
  }

  const safeGap = Number.isFinite(gapRatio) && gapRatio > 0 ? gapRatio : 0;
  const halfAngleRad = Math.PI / count;
  const baseRadius = panelWidth / 2 / Math.tan(halfAngleRad);
  const radius = Math.round(baseRadius * (1 + safeGap));

  return {
    radius,
    stepDeg,
    maxRotationDeg,
  };
}

/**
 * Maps a normalized scroll progress in [0, 1] to the closest active panel index.
 */
export function getActiveRingIndex(progress: number, panelCount: number): number {
  if (!Number.isFinite(panelCount) || panelCount <= 1 || !Number.isFinite(progress)) {
    return 0;
  }

  const maxIndex = Math.floor(panelCount) - 1;
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.round(clamped * maxIndex);
}

/**
 * Computes the page scrollTop corresponding to bringing a panel index to the front of the camera.
 */
export function getTargetScrollTopForPanel(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number,
  index: number,
  panelCount: number,
): number {
  const safeTop = Number.isFinite(sectionTop) ? sectionTop : 0;
  const travel = Math.max(0, sectionHeight - viewportHeight);

  if (!Number.isFinite(panelCount) || panelCount <= 1 || travel === 0) {
    return safeTop;
  }

  const maxIndex = Math.floor(panelCount) - 1;
  const safeIndex = Number.isFinite(index) ? Math.min(maxIndex, Math.max(0, Math.round(index))) : 0;
  return safeTop + (travel * safeIndex) / maxIndex;
}
