import React, {
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
} from "react";
import { gsap } from "gsap";

const NODE_W = 72;
const NODE_H = 72;
const NODE_GAP = 48;
const ARROW_COLOR = "#a78bfa";
const ARROW_HEAD_SIZE = 8;
const DOUBLY_OFFSET = 10;
const CIRCULAR_ARC_Y = 60;

function ArrowDefs() {
  return (
    <defs>
      <marker
        id="arrowhead-forward"
        markerWidth={ARROW_HEAD_SIZE}
        markerHeight={ARROW_HEAD_SIZE}
        refX={ARROW_HEAD_SIZE - 1}
        refY={ARROW_HEAD_SIZE / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE},${ARROW_HEAD_SIZE / 2} L0,${ARROW_HEAD_SIZE} Z`}
          fill={ARROW_COLOR}
        />
      </marker>
      <marker
        id="arrowhead-backward"
        markerWidth={ARROW_HEAD_SIZE}
        markerHeight={ARROW_HEAD_SIZE}
        refX={1}
        refY={ARROW_HEAD_SIZE / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M${ARROW_HEAD_SIZE},0 L0,${ARROW_HEAD_SIZE / 2} L${ARROW_HEAD_SIZE},${ARROW_HEAD_SIZE} Z`}
          fill="#60a5fa"
        />
      </marker>
      <marker
        id="arrowhead-circular"
        markerWidth={ARROW_HEAD_SIZE}
        markerHeight={ARROW_HEAD_SIZE}
        refX={ARROW_HEAD_SIZE - 1}
        refY={ARROW_HEAD_SIZE / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE},${ARROW_HEAD_SIZE / 2} L0,${ARROW_HEAD_SIZE} Z`}
          fill="#f472b6"
        />
      </marker>
      <marker
        id="arrowhead-null"
        markerWidth={ARROW_HEAD_SIZE}
        markerHeight={ARROW_HEAD_SIZE}
        refX={ARROW_HEAD_SIZE - 1}
        refY={ARROW_HEAD_SIZE / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE},${ARROW_HEAD_SIZE / 2} L0,${ARROW_HEAD_SIZE} Z`}
          fill="#6b7280"
        />
      </marker>
      <marker
        id="arrowhead-tortoise"
        markerWidth={ARROW_HEAD_SIZE + 2}
        markerHeight={ARROW_HEAD_SIZE + 2}
        refX={ARROW_HEAD_SIZE}
        refY={(ARROW_HEAD_SIZE + 2) / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE + 2},${(ARROW_HEAD_SIZE + 2) / 2} L0,${ARROW_HEAD_SIZE + 2} Z`}
          fill="#4ade80"
        />
      </marker>
      <marker
        id="arrowhead-hare"
        markerWidth={ARROW_HEAD_SIZE + 2}
        markerHeight={ARROW_HEAD_SIZE + 2}
        refX={ARROW_HEAD_SIZE}
        refY={(ARROW_HEAD_SIZE + 2) / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE + 2},${(ARROW_HEAD_SIZE + 2) / 2} L0,${ARROW_HEAD_SIZE + 2} Z`}
          fill="#f97316"
        />
      </marker>
    </defs>
  );
}

function getNodePositions(count, containerWidth, topOffset) {
  const totalW = count * NODE_W + (count - 1) * NODE_GAP;
  const hasNull = true;
  const totalWithNull = totalW + NODE_GAP + NODE_W;
  const startX = Math.max(20, (containerWidth - totalWithNull) / 2);
  const positions = [];
  for (let i = 0; i < count; i++) {
    positions.push({
      x: startX + i * (NODE_W + NODE_GAP),
      y: topOffset,
      cx: startX + i * (NODE_W + NODE_GAP) + NODE_W / 2,
      cy: topOffset + NODE_H / 2,
    });
  }
  return positions;
}

function SinglyArrows({ positions, showNull }) {
  if (positions.length === 0) return null;
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const y1 = positions[i].cy;
    const x2 = positions[i + 1].x - 2;
    const y2 = positions[i + 1].cy;
    arrows.push(
      <line
        key={`arrow-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={ARROW_COLOR}
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-forward)"
        className="transition-all duration-300"
      />,
    );
  }
  if (showNull) {
    const last = positions[positions.length - 1];
    const x1 = last.x + NODE_W + 2;
    const y1 = last.cy;
    const x2 = last.x + NODE_W + NODE_GAP - 2;
    const y2 = last.cy;
    arrows.push(
      <line
        key="arrow-null"
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#6b7280"
        strokeWidth={2}
        markerEnd="url(#arrowhead-null)"
        strokeDasharray="6,3"
      />,
    );
  }
  return <>{arrows}</>;
}

function DoublyArrows({ positions, showNull }) {
  if (positions.length === 0) return null;
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const yForward = positions[i].cy - DOUBLY_OFFSET;
    const x2 = positions[i + 1].x - 2;
    arrows.push(
      <line
        key={`fwd-${i}`}
        x1={x1}
        y1={yForward}
        x2={x2}
        y2={yForward}
        stroke={ARROW_COLOR}
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-forward)"
        className="transition-all duration-300"
      />,
    );
    const bx1 = positions[i + 1].x - 2;
    const yBack = positions[i + 1].cy + DOUBLY_OFFSET;
    const bx2 = positions[i].x + NODE_W + 2;
    arrows.push(
      <line
        key={`bwd-${i}`}
        x1={bx1}
        y1={yBack}
        x2={bx2}
        y2={yBack}
        stroke="#60a5fa"
        strokeWidth={2}
        markerEnd="url(#arrowhead-backward)"
        className="transition-all duration-300"
      />,
    );
  }
  if (showNull && positions.length > 0) {
    const last = positions[positions.length - 1];
    arrows.push(
      <line
        key="arrow-null-fwd"
        x1={last.x + NODE_W + 2}
        y1={last.cy - DOUBLY_OFFSET}
        x2={last.x + NODE_W + NODE_GAP - 2}
        y2={last.cy - DOUBLY_OFFSET}
        stroke="#6b7280"
        strokeWidth={2}
        markerEnd="url(#arrowhead-null)"
        strokeDasharray="6,3"
      />,
    );
    const first = positions[0];
    arrows.push(
      <line
        key="arrow-null-bwd"
        x1={first.x - 2}
        y1={first.cy + DOUBLY_OFFSET}
        x2={first.x - NODE_GAP + 2}
        y2={first.cy + DOUBLY_OFFSET}
        stroke="#6b7280"
        strokeWidth={2}
        markerEnd="url(#arrowhead-null)"
        strokeDasharray="6,3"
        transform={`rotate(180, ${(first.x - 2 + first.x - NODE_GAP + 2) / 2}, ${first.cy + DOUBLY_OFFSET})`}
      />,
    );
  }
  return <>{arrows}</>;
}

function CircularArrows({ positions }) {
  if (positions.length === 0) return null;
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const y1 = positions[i].cy;
    const x2 = positions[i + 1].x - 2;
    const y2 = positions[i + 1].cy;
    arrows.push(
      <line
        key={`arrow-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={ARROW_COLOR}
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-forward)"
        className="transition-all duration-300"
      />,
    );
  }
  if (positions.length > 1) {
    const last = positions[positions.length - 1];
    const first = positions[0];
    const startX = last.x + NODE_W / 2;
    const startY = last.y + NODE_H + 4;
    const endX = first.x + NODE_W / 2;
    const endY = first.y + NODE_H + 4;
    const midY = startY + CIRCULAR_ARC_Y;
    const d = `M ${startX} ${startY} C ${startX + 30} ${midY}, ${endX - 30} ${midY}, ${endX} ${endY}`;
    arrows.push(
      <path
        key="circular-arc"
        d={d}
        fill="none"
        stroke="#f472b6"
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-circular)"
        className="transition-all duration-500"
      />,
    );
  } else if (positions.length === 1) {
    const pos = positions[0];
    const cx = pos.cx;
    const topY = pos.y - 8;
    const rightX = pos.x + NODE_W + 12;
    const d = `M ${cx} ${topY} C ${cx - 30} ${topY - 35}, ${rightX + 20} ${topY - 35}, ${rightX} ${pos.cy}`;
    arrows.push(
      <path
        key="circular-self"
        d={d}
        fill="none"
        stroke="#f472b6"
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-circular)"
      />,
    );
  }
  return <>{arrows}</>;
}

function TortoiseHarePointers({ positions, tortoiseIdx, hareIdx, met }) {
  if (positions.length === 0) return null;
  const items = [];
  if (
    tortoiseIdx !== null &&
    tortoiseIdx >= 0 &&
    tortoiseIdx < positions.length
  ) {
    const pos = positions[tortoiseIdx];
    items.push(
      <g key="tortoise" className="transition-all duration-500">
        <line
          x1={pos.cx}
          y1={pos.y - 30}
          x2={pos.cx}
          y2={pos.y - 6}
          stroke="#4ade80"
          strokeWidth={2.5}
          markerEnd="url(#arrowhead-tortoise)"
        />
        <rect
          x={pos.cx - 30}
          y={pos.y - 58}
          width={60}
          height={24}
          rx={6}
          fill="#166534"
          stroke="#4ade80"
          strokeWidth={1.5}
        />
        <text
          x={pos.cx}
          y={pos.y - 42}
          textAnchor="middle"
          fill="#4ade80"
          fontSize={11}
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          Tortoise
        </text>
      </g>,
    );
  }
  if (hareIdx !== null && hareIdx >= 0 && hareIdx < positions.length) {
    const pos = positions[hareIdx];
    const offsetX = tortoiseIdx === hareIdx ? 0 : 0;
    const offsetY = tortoiseIdx === hareIdx ? -34 : 0;
    items.push(
      <g key="hare" className="transition-all duration-500">
        <line
          x1={pos.cx + offsetX}
          y1={pos.y - 30 + offsetY - 34}
          x2={pos.cx + offsetX}
          y2={pos.y - 6 + offsetY}
          stroke="#f97316"
          strokeWidth={2.5}
          markerEnd="url(#arrowhead-hare)"
        />
        <rect
          x={pos.cx - 22 + offsetX}
          y={pos.y - 58 + offsetY - 34}
          width={44}
          height={24}
          rx={6}
          fill="#7c2d12"
          stroke="#f97316"
          strokeWidth={1.5}
        />
        <text
          x={pos.cx + offsetX}
          y={pos.y - 42 + offsetY - 34}
          textAnchor="middle"
          fill="#f97316"
          fontSize={11}
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          Hare
        </text>
      </g>,
    );
  }
  if (
    met &&
    tortoiseIdx !== null &&
    tortoiseIdx >= 0 &&
    tortoiseIdx < positions.length
  ) {
    const pos = positions[tortoiseIdx];
    items.push(
      <g key="met-indicator">
        <circle
          cx={pos.cx}
          cy={pos.cy}
          r={NODE_W / 2 + 8}
          fill="none"
          stroke="#facc15"
          strokeWidth={3}
          strokeDasharray="6,4"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="20"
            dur="1s"
            repeatCount="indefinite"
          />
        </circle>
      </g>,
    );
  }
  return <>{items}</>;
}

function CycleArrow({ positions, cycleTargetIdx }) {
  if (
    positions.length < 2 ||
    cycleTargetIdx === null ||
    cycleTargetIdx === undefined
  )
    return null;
  if (cycleTargetIdx < 0 || cycleTargetIdx >= positions.length) return null;

  const last = positions[positions.length - 1];
  const target = positions[cycleTargetIdx];
  const startX = last.x + NODE_W / 2;
  const startY = last.y + NODE_H + 4;
  const endX = target.x + NODE_W / 2;
  const endY = target.y + NODE_H + 4;
  const arcDepth = CIRCULAR_ARC_Y + 10;
  const d = `M ${startX} ${startY} C ${startX + 30} ${startY + arcDepth}, ${endX - 30} ${endY + arcDepth}, ${endX} ${endY}`;

  return (
    <path
      d={d}
      fill="none"
      stroke="#f472b6"
      strokeWidth={2.5}
      markerEnd="url(#arrowhead-circular)"
      className="transition-all duration-500"
      strokeDasharray="8,4"
    >
      <animate
        attributeName="stroke-dashoffset"
        from="0"
        to="24"
        dur="1.5s"
        repeatCount="indefinite"
      />
    </path>
  );
}

function HeadTailLabels({ positions, listType }) {
  if (positions.length === 0) return null;
  const first = positions[0];
  const last = positions[positions.length - 1];
  return (
    <>
      <text
        x={first.cx}
        y={first.y + NODE_H + 22}
        textAnchor="middle"
        fill="#a78bfa"
        fontSize={12}
        fontWeight="600"
        fontFamily="Poppins, sans-serif"
      >
        HEAD
      </text>
      {positions.length > 1 && (
        <text
          x={last.cx}
          y={last.y + NODE_H + 22}
          textAnchor="middle"
          fill="#a78bfa"
          fontSize={12}
          fontWeight="600"
          fontFamily="Poppins, sans-serif"
        >
          TAIL
        </text>
      )}
    </>
  );
}

export default function LinkedListVisualizationArea({
  data = [],
  isFullscreen,
  onFullscreenChange,
  onReset,
  history = [],
  lastAction,
  deletingId,
  justDeleted,
  listType = "singly",
  tortoiseIdx = null,
  hareIdx = null,
  tortoiseMet = false,
  cycleTargetIdx = null,
}) {
  const containerRef = useRef(null);
  const nodeRefs = useRef({});
  const [containerWidth, setContainerWidth] = useState(800);
  const [highlightedInsertId, setHighlightedInsertId] = useState(null);
  const [highlightedDeleteId, setHighlightedDeleteId] = useState(null);
  const lastActionRef = useRef(null);
  const animationCleanupRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Clean up stale node refs when data changes
  useEffect(() => {
    const currentIds = new Set(data.map((n) => n.id));
    Object.keys(nodeRefs.current).forEach((id) => {
      if (!currentIds.has(Number(id))) {
        delete nodeRefs.current[id];
      }
    });
  }, [data]);

  // Use useLayoutEffect for insert animations to prevent flash of unstyled node
  useLayoutEffect(() => {
    if (!lastAction) return;
    // Deduplicate: skip if we already processed this exact action
    if (lastActionRef.current === lastAction) return;
    lastActionRef.current = lastAction;

    // Kill any ongoing animations from previous actions
    animationCleanupRef.current.forEach((tween) => {
      if (tween && tween.kill) tween.kill();
    });
    animationCleanupRef.current = [];

    if (lastAction.type === "insert") {
      const { id } = lastAction;
      setHighlightedInsertId(id);
      const highlightTimer = setTimeout(
        () => setHighlightedInsertId(null),
        900,
      );

      const runInsertAnimation = () => {
        const node = nodeRefs.current[id];
        if (node) {
          // Set initial state synchronously to prevent flash
          gsap.set(node, { y: 60, opacity: 0, scale: 0.7 });
          const tween = gsap.to(node, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: "back.out(1.7)",
          });
          animationCleanupRef.current.push(tween);
        }
      };

      // The ref might not be available yet in layoutEffect if React hasn't
      // committed the new node. Use a microtask fallback.
      if (nodeRefs.current[id]) {
        runInsertAnimation();
      } else {
        // Retry on next frame when the ref callback has definitely run
        const raf = requestAnimationFrame(() => {
          runInsertAnimation();
        });
        animationCleanupRef.current.push({
          kill: () => cancelAnimationFrame(raf),
        });
      }

      return () => clearTimeout(highlightTimer);
    } else if (lastAction.type === "delete") {
      const { id } = lastAction;
      setHighlightedDeleteId(id);
      const highlightTimer = setTimeout(
        () => setHighlightedDeleteId(null),
        700,
      );

      const node = nodeRefs.current[id];
      if (node) {
        // Ensure node starts fully visible before animating out
        gsap.set(node, { opacity: 1, scale: 1, y: 0 });
        const tween = gsap.to(node, {
          opacity: 0,
          scale: 0.5,
          y: -30,
          duration: 0.6,
          ease: "power2.in",
        });
        animationCleanupRef.current.push(tween);
      }

      return () => clearTimeout(highlightTimer);
    }
  }, [lastAction]);

  // Cleanup animations on unmount
  useEffect(() => {
    return () => {
      animationCleanupRef.current.forEach((tween) => {
        if (tween && tween.kill) tween.kill();
      });
    };
  }, []);

  function getNodeHighlight(nodeId) {
    if (highlightedInsertId === nodeId)
      return "ring-2 ring-green-400 bg-green-900/40 border-green-400";
    if (highlightedDeleteId === nodeId)
      return "ring-2 ring-red-400 bg-red-900/40 border-red-400";
    return "bg-[#212237] border-[#746EE5]/30 hover:border-[#746EE5]/60";
  }

  function getTortoiseHareHighlight(nodeId, idx) {
    if (listType !== "tortoise-hare") return "";
    if (tortoiseMet && idx === tortoiseIdx && idx === hareIdx)
      return "ring-2 ring-yellow-400 bg-yellow-900/30 border-yellow-400";
    if (idx === tortoiseIdx && idx === hareIdx)
      return "ring-2 ring-emerald-400 border-emerald-400";
    if (idx === tortoiseIdx) return "ring-2 ring-green-400 border-green-500";
    if (idx === hareIdx) return "ring-2 ring-orange-400 border-orange-500";
    return "";
  }

  const topOffset = listType === "tortoise-hare" ? 110 : 50;
  const positions = getNodePositions(data.length, containerWidth, topOffset);
  const showNullBox = listType === "singly" || listType === "doubly";

  const svgHeight = Math.max(
    280,
    topOffset +
      NODE_H +
      (listType === "circular" || listType === "tortoise-hare"
        ? CIRCULAR_ARC_Y + 80
        : 60),
  );

  const getMinHeight = () => (isFullscreen ? "85vh" : "700px");

  return (
    <div
      className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ minHeight: getMinHeight() }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <h2 className="text-white text-xl font-bold">
            Visualisation
            <span className="ml-3 text-sm font-normal text-gray-400">
              {listType === "singly" && "— Singly Linked List"}
              {listType === "doubly" && "— Doubly Linked List"}
              {listType === "circular" && "— Circular Linked List"}
              {listType === "tortoise-hare" &&
                "— Tortoise & Hare (Floyd's Cycle Detection)"}
            </span>
          </h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                onFullscreenChange && onFullscreenChange(!isFullscreen)
              }
              className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              )}
            </button>
            <button
              onClick={onReset}
              className="bg-gray-500/80 backdrop-blur-sm text-white p-3 rounded-full hover:bg-gray-600/80 transition-all relative overflow-hidden group ml-2"
              title="Reset Linked List"
              style={{ lineHeight: 0, width: 40, height: 40 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <span className="relative z-10 right-1">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 5V2L7 7l5 5V8c3.31 0 6 2.69 6 6 0 1.3-.42 2.5-1.13 3.47l1.46 1.46C20.07 17.09 21 15.15 21 13c0-4.42-3.58-8-8-8z" />
                </svg>
              </span>
            </button>
            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 0 ? "bg-gray-400" : "bg-gray-600"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div
          className="flex-1 p-6 flex flex-col justify-center overflow-x-auto"
          ref={containerRef}
        >
          {data.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <span className="text-gray-400 text-lg">No elements</span>
            </div>
          ) : (
            <div className="relative w-full" style={{ minHeight: svgHeight }}>
              {/* SVG Overlay for arrows */}
              <svg
                className="absolute inset-0 w-full pointer-events-none"
                style={{
                  height: svgHeight,
                  minWidth:
                    positions.length > 0
                      ? positions[positions.length - 1].x +
                        NODE_W +
                        (showNullBox ? NODE_GAP + NODE_W : 0) +
                        40
                      : 400,
                }}
                overflow="visible"
              >
                <ArrowDefs />

                {listType === "singly" && (
                  <SinglyArrows positions={positions} showNull={true} />
                )}
                {listType === "doubly" && (
                  <DoublyArrows positions={positions} showNull={true} />
                )}
                {listType === "circular" && (
                  <CircularArrows positions={positions} />
                )}
                {listType === "tortoise-hare" && (
                  <>
                    <SinglyArrows
                      positions={positions}
                      showNull={
                        cycleTargetIdx === null || cycleTargetIdx === undefined
                      }
                    />
                    {cycleTargetIdx !== null &&
                      cycleTargetIdx !== undefined &&
                      cycleTargetIdx >= 0 && (
                        <CycleArrow
                          positions={positions}
                          cycleTargetIdx={cycleTargetIdx}
                        />
                      )}
                    <TortoiseHarePointers
                      positions={positions}
                      tortoiseIdx={tortoiseIdx}
                      hareIdx={hareIdx}
                      met={tortoiseMet}
                    />
                  </>
                )}

                <HeadTailLabels positions={positions} listType={listType} />
              </svg>

              {/* Node Elements */}
              {data.map((node, idx) => {
                const pos = positions[idx];
                if (!pos) return null;
                const thHighlight = getTortoiseHareHighlight(node.id, idx);
                const actionHighlight = getNodeHighlight(node.id);
                const highlight = thHighlight || actionHighlight;

                return (
                  <div
                    key={node.id}
                    ref={(el) => (nodeRefs.current[node.id] = el)}
                    className="absolute flex flex-col items-center font-[Poppins]"
                    style={{
                      left: pos.x,
                      top: pos.y,
                      width: NODE_W,
                      transition: "left 0.4s ease, top 0.4s ease",
                    }}
                  >
                    <div
                      className="mb-1 text-gray-400 font-medium text-xs select-none"
                      style={{ marginTop: -20 }}
                    >
                      {idx}
                    </div>
                    <div
                      className={`w-[${NODE_W}px] h-[${NODE_H}px] rounded-2xl flex flex-col items-center justify-center font-bold text-xl border-2 transition-all duration-300 text-white shadow-lg shadow-purple-900/10 ${highlight}`}
                      style={{ width: NODE_W, height: NODE_H }}
                    >
                      <span className="text-2xl leading-none">
                        {node.value}
                      </span>
                      {listType === "doubly" && (
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-[8px] text-blue-400 opacity-70">
                            P
                          </span>
                          <span className="text-[8px] text-gray-500">|</span>
                          <span className="text-[8px] text-purple-400 opacity-70">
                            N
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Null box for singly and doubly */}
              {showNullBox && data.length > 0 && (
                <div
                  className="absolute flex flex-col items-center font-[Poppins]"
                  style={{
                    left: positions[positions.length - 1].x + NODE_W + NODE_GAP,
                    top: topOffset,
                    width: NODE_W,
                    transition: "left 0.4s ease",
                  }}
                >
                  <div
                    className="mb-1 text-transparent font-medium text-xs select-none"
                    style={{ marginTop: -20 }}
                  >
                    x
                  </div>
                  <div
                    className="rounded-2xl flex items-center justify-center font-bold text-lg border-2 border-dashed border-gray-600/50 text-gray-500 bg-[#212237]/50"
                    style={{ width: NODE_W, height: NODE_H }}
                  >
                    null
                  </div>
                </div>
              )}

              {/* Null box on the left for doubly (prev of head) */}
              {listType === "doubly" && data.length > 0 && (
                <div
                  className="absolute flex flex-col items-center font-[Poppins]"
                  style={{
                    left: positions[0].x - NODE_GAP - NODE_W,
                    top: topOffset,
                    width: NODE_W,
                    transition: "left 0.4s ease",
                  }}
                >
                  <div
                    className="mb-1 text-transparent font-medium text-xs select-none"
                    style={{ marginTop: -20 }}
                  >
                    x
                  </div>
                  <div
                    className="rounded-2xl flex items-center justify-center font-bold text-lg border-2 border-dashed border-gray-600/50 text-gray-500 bg-[#212237]/50"
                    style={{ width: NODE_W, height: NODE_H }}
                  >
                    null
                  </div>
                </div>
              )}

              {/* Circular indicator badge */}
              {listType === "circular" && data.length > 0 && (
                <div
                  className="absolute flex items-center gap-2 text-sm font-medium"
                  style={{
                    left: positions[Math.floor(positions.length / 2)]?.cx - 60,
                    top: topOffset + NODE_H + CIRCULAR_ARC_Y + 20,
                  }}
                >
                  <span className="inline-block w-3 h-3 rounded-full bg-pink-400 animate-pulse"></span>
                  <span className="text-pink-300">
                    Circular link back to HEAD
                  </span>
                </div>
              )}

              {/* Tortoise & Hare Legend */}
              {listType === "tortoise-hare" && (
                <div
                  className="absolute bottom-2 left-4 flex items-center gap-6 text-xs font-medium"
                  style={{
                    top:
                      topOffset +
                      NODE_H +
                      (cycleTargetIdx !== null && cycleTargetIdx !== undefined
                        ? CIRCULAR_ARC_Y + 60
                        : 40),
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-full bg-green-400"></span>
                    <span className="text-green-300">Tortoise (slow, +1)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-3 h-3 rounded-full bg-orange-400"></span>
                    <span className="text-orange-300">Hare (fast, +2)</span>
                  </div>
                  {tortoiseMet && (
                    <div className="flex items-center gap-2 animate-pulse">
                      <span className="inline-block w-3 h-3 rounded-full bg-yellow-400"></span>
                      <span className="text-yellow-300 font-bold">
                        Cycle Detected!
                      </span>
                    </div>
                  )}
                  {cycleTargetIdx !== null && cycleTargetIdx !== undefined && (
                    <div className="flex items-center gap-2">
                      <span className="inline-block w-3 h-0.5 bg-pink-400"></span>
                      <span className="text-pink-300">Cycle link</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
