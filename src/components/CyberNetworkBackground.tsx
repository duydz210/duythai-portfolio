import { useEffect, useRef } from 'react';
import {
  computeAdaptiveNodeCount,
  findNetworkEdges,
  type NetworkNode,
} from '../utils/networkField.ts';

type DataPacket = {
  from: number;
  to: number;
  progress: number;
  speed: number;
};

type CyberNetworkBackgroundProps = {
  reducedEffects: boolean;
};

function createNodes(count: number, width: number, height: number): NetworkNode[] {
  const nodes: NetworkNode[] = [];
  for (let i = 0; i < count; i += 1) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: 1.4 + Math.random() * 1.7,
      pulsePhase: Math.random() * Math.PI * 2,
    });
  }
  return nodes;
}

export function CyberNetworkBackground({ reducedEffects }: CyberNetworkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: NetworkNode[] = [];
    let packets: DataPacket[] = [];
    let rafId = 0;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const configureCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = computeAdaptiveNodeCount(width, height);
      nodes = createNodes(nodeCount, width, height);
      packets = [];
    };

    const maxConnectionDist = () => (width < 768 ? 135 : 185);

    const drawFrame = (now: number, stepMotion: boolean) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric tech-blue nebula glow in top/bottom void
      const topGlow = ctx.createRadialGradient(
        width * 0.72,
        height * 0.16,
        10,
        width * 0.72,
        height * 0.16,
        Math.max(width, height) * 0.55,
      );
      topGlow.addColorStop(0, 'rgba(14, 165, 233, 0.12)');
      topGlow.addColorStop(0.45, 'rgba(0, 240, 255, 0.04)');
      topGlow.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      const bottomGlow = ctx.createRadialGradient(
        width * 0.2,
        height * 0.85,
        10,
        width * 0.2,
        height * 0.85,
        Math.max(width, height) * 0.5,
      );
      bottomGlow.addColorStop(0, 'rgba(123, 47, 255, 0.08)');
      bottomGlow.addColorStop(0.5, 'rgba(14, 165, 233, 0.03)');
      bottomGlow.addColorStop(1, 'rgba(5, 6, 10, 0)');
      ctx.fillStyle = bottomGlow;
      ctx.fillRect(0, 0, width, height);

      if (stepMotion) {
        const frameScale = dt * 60;
        for (const node of nodes) {
          node.x += node.vx * frameScale;
          node.y += node.vy * frameScale;
          node.pulsePhase += 0.025 * frameScale;

          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      const maxDist = maxConnectionDist();
      const edges = findNetworkEdges(nodes, maxDist, 4);

      // Draw internet mesh edges
      ctx.lineWidth = 1;
      for (const edge of edges) {
        const a = nodes[edge.from];
        const b = nodes[edge.to];
        const alpha = 0.08 + edge.strength * 0.34;
        ctx.strokeStyle =
          edge.strength > 0.55
            ? `rgba(0, 240, 255, ${alpha.toFixed(3)})`
            : `rgba(14, 165, 233, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Pointer proximity cyber link highlight
      if (isFinePointer && pointer.active) {
        const pointerRadius = 210;
        for (const node of nodes) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerRadius) {
            const strength = 1 - dist / pointerRadius;
            ctx.strokeStyle = `rgba(0, 240, 255, ${(0.08 + strength * 0.38).toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(node.x, node.y);
            ctx.stroke();
          }
        }
      }

      // Maintain & render traveling data packets along network lines
      if (stepMotion && edges.length > 0) {
        const targetPacketCount = Math.min(18, Math.max(6, Math.floor(edges.length / 4)));
        while (packets.length < targetPacketCount) {
          const pick = edges[Math.floor(Math.random() * edges.length)];
          packets.push({
            from: pick.from,
            to: pick.to,
            progress: Math.random() * 0.35,
            speed: 0.35 + Math.random() * 0.55,
          });
        }

        const nextPackets: DataPacket[] = [];
        for (const packet of packets) {
          packet.progress += packet.speed * dt;
          if (packet.progress >= 1) continue;

          const a = nodes[packet.from];
          const b = nodes[packet.to];
          if (!a || !b) continue;

          const px = a.x + (b.x - a.x) * packet.progress;
          const py = a.y + (b.y - a.y) * packet.progress;

          const tailProgress = Math.max(0, packet.progress - 0.14);
          const tx = a.x + (b.x - a.x) * tailProgress;
          const ty = a.y + (b.y - a.y) * tailProgress;

          const grad = ctx.createLinearGradient(tx, ty, px, py);
          grad.addColorStop(0, 'rgba(14, 165, 233, 0)');
          grad.addColorStop(1, 'rgba(0, 240, 255, 0.95)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = '#E6F1FF';
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();

          nextPackets.push(packet);
        }
        packets = nextPackets;
      }

      // Draw network nodes
      for (const node of nodes) {
        const pulse = stepMotion ? 0.55 + 0.45 * Math.sin(node.pulsePhase) : 0.75;
        const haloRadius = node.radius * 4.2;
        const halo = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          haloRadius,
        );
        halo.addColorStop(0, `rgba(0, 240, 255, ${(0.28 * pulse).toFixed(3)})`);
        halo.addColorStop(1, 'rgba(0, 240, 255, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(node.x, node.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pulse > 0.78 ? '#00F0FF' : '#38BDF8';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    configureCanvas();
    drawFrame(performance.now(), false);

    if (reducedEffects) {
      const handleResizeStatic = () => {
        configureCanvas();
        drawFrame(performance.now(), false);
      };
      window.addEventListener('resize', handleResizeStatic);
      return () => {
        window.removeEventListener('resize', handleResizeStatic);
      };
    }

    const tick = (now: number) => {
      if (!document.hidden) {
        drawFrame(now, true);
      } else {
        lastTime = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    const handleResize = () => {
      configureCanvas();
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    if (isFinePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (isFinePointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [reducedEffects]);

  return (
    <div className="cyber-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="cyber-network-canvas" />
      <div className="cyber-perspective-grid" />
      <div className="cyber-scanlines" />
      <div className="cyber-vignette" />
    </div>
  );
}
