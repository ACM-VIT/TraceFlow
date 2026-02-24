import React, { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";

const NODE_W = 72;
const NODE_H = 72;
const NODE_GAP = 48;
const ARROW_COLOR = "#a78bfa";
const ARROW_HEAD_SIZE = 8;
const DOUBLY_OFFSET = 10;
const CIRCULAR_ARC_Y = 60;

// Animation timing constants
const ANIM_TRAVERSE_DELAY = 600;
const ANIM_CREATE_DELAY = 800;
const ANIM_LINK_STEP_DELAY = 800;
const ANIM_MARK_DELAY = 700;
const ANIM_REMOVE_DELAY = 850;
const ANIM_SETTLE_DELAY = 700;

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
        id="arrowhead-new"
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
        id="arrowhead-new-blue"
        markerWidth={ARROW_HEAD_SIZE + 2}
        markerHeight={ARROW_HEAD_SIZE + 2}
        refX={ARROW_HEAD_SIZE}
        refY={(ARROW_HEAD_SIZE + 2) / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE + 2},${(ARROW_HEAD_SIZE + 2) / 2} L0,${ARROW_HEAD_SIZE + 2} Z`}
          fill="#60a5fa"
        />
      </marker>
      <marker
        id="arrowhead-new-blue-back"
        markerWidth={ARROW_HEAD_SIZE + 2}
        markerHeight={ARROW_HEAD_SIZE + 2}
        refX={2}
        refY={(ARROW_HEAD_SIZE + 2) / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M${ARROW_HEAD_SIZE + 2},0 L0,${(ARROW_HEAD_SIZE + 2) / 2} L${ARROW_HEAD_SIZE + 2},${ARROW_HEAD_SIZE + 2} Z`}
          fill="#60a5fa"
        />
      </marker>
      <marker
        id="arrowhead-new-pink"
        markerWidth={ARROW_HEAD_SIZE + 2}
        markerHeight={ARROW_HEAD_SIZE + 2}
        refX={ARROW_HEAD_SIZE}
        refY={(ARROW_HEAD_SIZE + 2) / 2}
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path
          d={`M0,0 L${ARROW_HEAD_SIZE + 2},${(ARROW_HEAD_SIZE + 2) / 2} L0,${ARROW_HEAD_SIZE + 2} Z`}
          fill="#f472b6"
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

function SinglyArrows({ positions, showNull, fadedArrowIndices }) {
  if (positions.length === 0) return null;
  const faded = fadedArrowIndices || new Set();
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const y1 = positions[i].cy;
    const x2 = positions[i + 1].x - 2;
    const y2 = positions[i + 1].cy;
    const isFaded = faded.has(i);
    arrows.push(
      <line
        key={`arrow-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={isFaded ? "#6b7280" : ARROW_COLOR}
        strokeWidth={isFaded ? 1.5 : 2.5}
        markerEnd={isFaded ? "url(#arrowhead-null)" : "url(#arrowhead-forward)"}
        strokeDasharray={isFaded ? "6,4" : "none"}
        opacity={isFaded ? 0.35 : 1}
        className="transition-all duration-400"
      />,
    );
  }
  if (showNull && positions.length > 0) {
    const last = positions[positions.length - 1];
    const x1 = last.x + NODE_W + 2;
    const y1 = last.cy;
    const x2 = last.x + NODE_W + NODE_GAP - 2;
    const y2 = last.cy;
    const isFaded = faded.has(positions.length - 1);
    arrows.push(
      <line
        key="arrow-null"
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#6b7280"
        strokeWidth={isFaded ? 1 : 2}
        markerEnd="url(#arrowhead-null)"
        strokeDasharray="6,3"
        opacity={isFaded ? 0.2 : 0.6}
        className="transition-all duration-400"
      />,
    );
  }
  return <>{arrows}</>;
}

function DoublyArrows({ positions, showNull, fadedArrowIndices }) {
  if (positions.length === 0) return null;
  const faded = fadedArrowIndices || new Set();
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const yForward = positions[i].cy - DOUBLY_OFFSET;
    const x2 = positions[i + 1].x - 2;
    const isFaded = faded.has(i);
    arrows.push(
      <line
        key={`fwd-${i}`}
        x1={x1}
        y1={yForward}
        x2={x2}
        y2={yForward}
        stroke={isFaded ? "#6b7280" : ARROW_COLOR}
        strokeWidth={isFaded ? 1.5 : 2.5}
        markerEnd={isFaded ? "url(#arrowhead-null)" : "url(#arrowhead-forward)"}
        strokeDasharray={isFaded ? "6,4" : "none"}
        opacity={isFaded ? 0.3 : 1}
        className="transition-all duration-400"
      />,
    );
    const bx1 = positions[i + 1].x - 2;
    const yBack = positions[i + 1].cy + DOUBLY_OFFSET;
    const bx2 = positions[i].x + NODE_W + 2;
    const isFadedBack = faded.has(`bwd-${i}`);
    arrows.push(
      <line
        key={`bwd-${i}`}
        x1={bx1}
        y1={yBack}
        x2={bx2}
        y2={yBack}
        stroke={isFadedBack ? "#6b7280" : "#60a5fa"}
        strokeWidth={isFadedBack ? 1.5 : 2}
        markerEnd={
          isFadedBack ? "url(#arrowhead-null)" : "url(#arrowhead-backward)"
        }
        strokeDasharray={isFadedBack ? "6,4" : "none"}
        opacity={isFadedBack ? 0.3 : 1}
        className="transition-all duration-400"
      />,
    );
  }
  if (showNull && positions.length > 0) {
    const last = positions[positions.length - 1];
    const isFadedNullFwd = faded.has(positions.length - 1);
    arrows.push(
      <line
        key="arrow-null-fwd"
        x1={last.x + NODE_W + 2}
        y1={last.cy - DOUBLY_OFFSET}
        x2={last.x + NODE_W + NODE_GAP - 2}
        y2={last.cy - DOUBLY_OFFSET}
        stroke="#6b7280"
        strokeWidth={isFadedNullFwd ? 1 : 2}
        markerEnd="url(#arrowhead-null)"
        strokeDasharray="6,3"
        opacity={isFadedNullFwd ? 0.2 : 0.6}
        className="transition-all duration-400"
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
        opacity={0.6}
        transform={`rotate(180, ${(first.x - 2 + first.x - NODE_GAP + 2) / 2}, ${first.cy + DOUBLY_OFFSET})`}
      />,
    );
  }
  return <>{arrows}</>;
}

function CircularArrows({ positions, fadedArrowIndices }) {
  if (positions.length === 0) return null;
  const faded = fadedArrowIndices || new Set();
  const arrows = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + NODE_W + 2;
    const y1 = positions[i].cy;
    const x2 = positions[i + 1].x - 2;
    const y2 = positions[i + 1].cy;
    const isFaded = faded.has(i);
    arrows.push(
      <line
        key={`arrow-${i}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={isFaded ? "#6b7280" : ARROW_COLOR}
        strokeWidth={isFaded ? 1.5 : 2.5}
        markerEnd={isFaded ? "url(#arrowhead-null)" : "url(#arrowhead-forward)"}
        strokeDasharray={isFaded ? "6,4" : "none"}
        opacity={isFaded ? 0.35 : 1}
        className="transition-all duration-400"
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
    const isFaded = faded.has("circular");
    arrows.push(
      <path
        key="circular-arc"
        d={d}
        fill="none"
        stroke={isFaded ? "#6b7280" : "#f472b6"}
        strokeWidth={isFaded ? 1.5 : 2.5}
        markerEnd={
          isFaded ? "url(#arrowhead-null)" : "url(#arrowhead-circular)"
        }
        strokeDasharray={isFaded ? "6,4" : "none"}
        opacity={isFaded ? 0.3 : 1}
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
    const offsetY = tortoiseIdx === hareIdx ? -34 : 0;
    items.push(
      <g key="hare" className="transition-all duration-500">
        <line
          x1={pos.cx}
          y1={pos.y - 30 + offsetY - 34}
          x2={pos.cx}
          y2={pos.y - 6 + offsetY}
          stroke="#f97316"
          strokeWidth={2.5}
          markerEnd="url(#arrowhead-hare)"
        />
        <rect
          x={pos.cx - 22}
          y={pos.y - 58 + offsetY - 34}
          width={44}
          height={24}
          rx={6}
          fill="#7c2d12"
          stroke="#f97316"
          strokeWidth={1.5}
        />
        <text
          x={pos.cx}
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

// --- Traverse pointer overlay shown during animation ---
function TraversePointer({ positions, idx }) {
  if (idx === null || idx === undefined || idx < 0 || idx >= positions.length)
    return null;
  const pos = positions[idx];
  return (
    <g className="transition-all duration-300">
      <line
        x1={pos.cx}
        y1={pos.y - 28}
        x2={pos.cx}
        y2={pos.y - 6}
        stroke="#22d3ee"
        strokeWidth={2.5}
        markerEnd="url(#arrowhead-new)"
      />
      <rect
        x={pos.cx - 28}
        y={pos.y - 54}
        width={56}
        height={22}
        rx={6}
        fill="#164e63"
        stroke="#22d3ee"
        strokeWidth={1.5}
      />
      <text
        x={pos.cx}
        y={pos.y - 39}
        textAnchor="middle"
        fill="#22d3ee"
        fontSize={10}
        fontWeight="700"
        fontFamily="Poppins, sans-serif"
      >
        current
      </text>
    </g>
  );
}

// --- Compute floating node position ---
function getFloatingNodePos(positions, insertIdx, listLen, topOffset) {
  let fx;
  if (listLen === 0) {
    fx = 200;
  } else if (insertIdx <= 0) {
    fx = positions[0] ? positions[0].x : 200;
  } else if (insertIdx >= listLen) {
    fx = positions[listLen - 1]
      ? positions[listLen - 1].x + NODE_W + NODE_GAP
      : 200;
  } else {
    fx =
      (positions[insertIdx - 1].x + NODE_W + positions[insertIdx].x) / 2 -
      NODE_W / 2 +
      12;
  }
  return { x: fx, y: topOffset - 100 };
}

// --- Animated arrow overlays shown during link/unlink ---
function AnimationArrowOverlay({ arrows, positions, floatingPos, listType }) {
  if (!arrows || arrows.length === 0) return null;
  const elements = [];

  for (let ai = 0; ai < arrows.length; ai++) {
    const a = arrows[ai];
    let x1, y1, x2, y2;
    let curveD = null;
    let color = a.color || "#4ade80";
    let markerUrl = "url(#arrowhead-new)";
    if (color === "#60a5fa") markerUrl = "url(#arrowhead-new-blue)";
    if (color === "#f472b6") markerUrl = "url(#arrowhead-new-pink)";

    if (a.type === "float-to-node") {
      // Arrow from floating node to a list node
      const target = positions[a.targetIdx];
      if (!target || !floatingPos) continue;
      x1 = floatingPos.x + NODE_W / 2;
      y1 = floatingPos.y + NODE_H + 2;
      x2 = target.cx;
      y2 = target.y - 4;
      const midY = (y1 + y2) / 2;
      curveD = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
    } else if (a.type === "node-to-float") {
      // Arrow from a list node to floating node
      const source = positions[a.sourceIdx];
      if (!source || !floatingPos) continue;
      if (a.reverse) {
        // prev pointer: from floating node down-left to node
        x1 = floatingPos.x + NODE_W / 2 - 10;
        y1 = floatingPos.y + NODE_H + 2;
        x2 = source.cx;
        y2 = source.y - 4;
        const midY = (y1 + y2) / 2;
        curveD = `M ${x1} ${y1} C ${x1} ${midY + 10}, ${x2} ${midY}, ${x2} ${y2}`;
      } else {
        x1 = source.x + NODE_W + 2;
        y1 = source.cy - (listType === "doubly" ? DOUBLY_OFFSET : 0);
        x2 = floatingPos.x + NODE_W / 2;
        y2 = floatingPos.y + NODE_H + 2;
        const midX = (x1 + x2) / 2;
        curveD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
      }
    } else if (a.type === "node-to-float-prev") {
      // Arrow from a list node backward to floating node (prev pointer in doubly)
      const source = positions[a.sourceIdx];
      if (!source || !floatingPos) continue;
      x1 = source.x - 2;
      y1 = source.cy + DOUBLY_OFFSET;
      x2 = floatingPos.x + NODE_W / 2 + 10;
      y2 = floatingPos.y + NODE_H + 2;
      const midX = (x1 + x2) / 2;
      curveD = `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
      markerUrl = "url(#arrowhead-new-blue)";
    } else if (a.type === "bypass") {
      // Bypass arrow (for delete): curved arc from prev to next, over deleted node
      const from = positions[a.fromIdx];
      const to = positions[a.toIdx];
      if (!from || !to) continue;
      x1 = from.x + NODE_W + 2;
      y1 = from.cy - (listType === "doubly" ? DOUBLY_OFFSET : 0);
      x2 = to.x - 2;
      y2 = to.cy - (listType === "doubly" ? DOUBLY_OFFSET : 0);
      const arcY = Math.min(y1, y2) - 45;
      curveD = `M ${x1} ${y1} C ${x1 + 20} ${arcY}, ${x2 - 20} ${arcY}, ${x2} ${y2}`;
    } else if (a.type === "bypass-prev") {
      // Bypass prev arrow for doubly: from next node back to prev node
      const from = positions[a.fromIdx];
      const to = positions[a.toIdx];
      if (!from || !to) continue;
      x1 = from.x - 2;
      y1 = from.cy + DOUBLY_OFFSET;
      x2 = to.x + NODE_W + 2;
      y2 = to.cy + DOUBLY_OFFSET;
      const arcY = Math.max(y1, y2) + 45;
      curveD = `M ${x1} ${y1} C ${x1 - 20} ${arcY}, ${x2 + 20} ${arcY}, ${x2} ${y2}`;
      markerUrl = "url(#arrowhead-new-blue-back)";
    } else if (a.type === "circular-back") {
      // Circular arrow from some node to head (or newNode)
      const from = positions[a.fromIdx];
      const toTarget =
        a.toFloat && floatingPos ? floatingPos : positions[a.toIdx || 0];
      if (!from || !toTarget) continue;
      const sX = from.x + NODE_W / 2;
      const sY = from.y + NODE_H + 4;
      const eX = a.toFloat
        ? toTarget.x + NODE_W / 2
        : toTarget.cx || toTarget.x + NODE_W / 2;
      const eY = a.toFloat ? toTarget.y + NODE_H + 4 : toTarget.y + NODE_H + 4;
      const midY2 = Math.max(sY, eY) + CIRCULAR_ARC_Y;
      curveD = `M ${sX} ${sY} C ${sX + 30} ${midY2}, ${eX - 30} ${midY2}, ${eX} ${eY}`;
      markerUrl = "url(#arrowhead-new-pink)";
    }

    if (curveD) {
      elements.push(
        <path
          key={`anim-arrow-${ai}`}
          d={curveD}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          markerEnd={markerUrl}
          strokeDasharray="200"
          strokeDashoffset="200"
          opacity="0"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="200"
            to="0"
            dur="0.4s"
            fill="freeze"
          />
          <animate
            attributeName="opacity"
            from="0"
            to="1"
            dur="0.2s"
            fill="freeze"
          />
        </path>,
      );
    }

    // Label
    if (a.label && curveD) {
      let lx, ly;
      if (
        a.type === "float-to-node" ||
        a.type === "node-to-float" ||
        a.type === "node-to-float-prev"
      ) {
        const src =
          a.type === "float-to-node" && floatingPos
            ? { cx: floatingPos.x + NODE_W / 2, cy: floatingPos.y + NODE_H }
            : positions[a.sourceIdx || 0];
        const tgt =
          a.type !== "float-to-node" && floatingPos
            ? { cx: floatingPos.x + NODE_W / 2, cy: floatingPos.y + NODE_H }
            : positions[a.targetIdx || 0];
        if (src && tgt) {
          lx = ((src.cx || src.x) + (tgt.cx || tgt.x)) / 2;
          ly = ((src.cy || src.y) + (tgt.cy || tgt.y)) / 2 - 10;
        }
      } else if (a.type === "bypass" || a.type === "bypass-prev") {
        const from = positions[a.fromIdx];
        const to = positions[a.toIdx];
        if (from && to) {
          lx = (from.cx + to.cx) / 2;
          ly =
            a.type === "bypass"
              ? Math.min(from.cy, to.cy) - 55
              : Math.max(from.cy, to.cy) + 55;
        }
      }
      if (lx !== undefined && ly !== undefined) {
        elements.push(
          <g key={`anim-label-${ai}`}>
            <rect
              x={lx - 16}
              y={ly - 8}
              width={32}
              height={16}
              rx={4}
              fill="rgba(0,0,0,0.7)"
            />
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              fill={color}
              fontSize={9}
              fontWeight="600"
              fontFamily="Poppins, sans-serif"
            >
              {a.label}
            </text>
          </g>,
        );
      }
    }
  }

  return <>{elements}</>;
}

// --- Animation status message bar ---
function AnimationStatusBar({ message, phase }) {
  if (!message) return null;
  const isComplete = phase === "settle";
  return (
    <div
      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      style={{ maxWidth: "90%" }}
    >
      <div
        className={`px-5 py-2.5 rounded-xl text-sm font-semibold font-[Poppins] backdrop-blur-sm border transition-all duration-300 ${
          isComplete
            ? "bg-green-900/60 border-green-500/40 text-green-200"
            : "bg-gray-900/70 border-purple-500/30 text-gray-100"
        }`}
      >
        <span className="mr-2">
          {isComplete
            ? "✓"
            : phase === "traverse"
              ? "🔍"
              : phase === "create"
                ? "✦"
                : phase === "mark"
                  ? "🎯"
                  : phase === "link" || phase === "unlink"
                    ? "🔗"
                    : phase === "remove"
                      ? "🗑"
                      : "•"}
        </span>
        {message}
      </div>
    </div>
  );
}

export default function LinkedListVisualizationArea({
  data = [],
  isFullscreen,
  onFullscreenChange,
  onReset,
  history = [],
  listType = "singly",
  tortoiseIdx = null,
  hareIdx = null,
  tortoiseMet = false,
  cycleTargetIdx = null,
  animation = null,
  onAnimationComplete = null,
}) {
  const containerRef = useRef(null);
  const nodeRefs = useRef({});
  const floatingNodeRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(800);

  // Animation state
  const [animState, setAnimState] = useState(null);
  const animCancelRef = useRef(false);
  const animTimeoutsRef = useRef([]);

  // ResizeObserver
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

  // Clean up stale node refs
  useEffect(() => {
    const currentIds = new Set(data.map((n) => n.id));
    Object.keys(nodeRefs.current).forEach((id) => {
      if (!currentIds.has(Number(id))) {
        delete nodeRefs.current[id];
      }
    });
  }, [data]);

  // Cancel all pending animation timeouts
  const cancelAnimation = useCallback(() => {
    animCancelRef.current = true;
    animTimeoutsRef.current.forEach((t) => clearTimeout(t));
    animTimeoutsRef.current = [];
    setAnimState(null);
  }, []);

  // Delay helper that respects cancellation
  const delay = useCallback((ms) => {
    return new Promise((resolve) => {
      const t = setTimeout(() => {
        resolve();
      }, ms);
      animTimeoutsRef.current.push(t);
    });
  }, []);

  // ---- Insert Animation ----
  const runInsertAnimation = useCallback(
    async (anim) => {
      const { index, node, listBefore, listType: lt, position } = anim;
      const len = listBefore.length;
      const cancelled = () => animCancelRef.current;

      // Phase 1: Traverse
      const traverseEnd =
        position === "end" ? len - 1 : index > 0 ? index - 1 : -1;
      if (traverseEnd >= 0) {
        for (let i = 0; i <= traverseEnd; i++) {
          if (cancelled()) return;
          setAnimState({
            phase: "traverse",
            traverseIdx: i,
            message:
              position === "end"
                ? `Traversing to tail... current = node[${i}]`
                : `Traversing to position ${index}... current = node[${i}]`,
            fadedArrows: new Set(),
            newArrows: [],
            showFloatingNode: false,
            deleteIdx: null,
          });
          await delay(ANIM_TRAVERSE_DELAY);
        }
      }

      // Phase 2: Create floating node
      if (cancelled()) return;
      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "create",
        message: `Creating new node [${node.value}]`,
        showFloatingNode: true,
        traverseIdx: traverseEnd >= 0 ? traverseEnd : null,
        fadedArrows: new Set(),
        newArrows: [],
        deleteIdx: null,
      }));
      // Animate floating node appearance
      await delay(80);
      if (floatingNodeRef.current && !cancelled()) {
        gsap.fromTo(
          floatingNodeRef.current,
          { opacity: 0, scale: 0.4, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
        );
      }
      await delay(ANIM_CREATE_DELAY);

      // Phase 3: Link pointers
      if (cancelled()) return;

      // Step A: newNode.next → node[idx] (or null/head for end/circular)
      const linkArrows = [];
      const fadedSet = new Set();

      if (lt === "circular") {
        if (index < len) {
          // newNode.next → node[idx]
          linkArrows.push({
            type: "float-to-node",
            targetIdx: index,
            color: "#4ade80",
            label: "next",
          });
        } else {
          // Insert at end: newNode.next → head
          linkArrows.push({
            type: "circular-back",
            fromIdx: -1,
            toIdx: 0,
            toFloat: false,
            color: "#f472b6",
            label: "next",
          });
        }
      } else {
        if (index < len) {
          linkArrows.push({
            type: "float-to-node",
            targetIdx: index,
            color: "#4ade80",
            label: "next",
          });
        }
        // else: newNode.next → null (implicit, no arrow needed)
      }

      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "link",
        message:
          index < len
            ? `Set newNode.next → node[${index}]`
            : lt === "circular"
              ? `Set newNode.next → HEAD`
              : `Set newNode.next → null`,
        newArrows: [...linkArrows],
        fadedArrows: new Set(fadedSet),
      }));
      await delay(ANIM_LINK_STEP_DELAY);

      // Step B: prev.next → newNode
      if (cancelled()) return;
      if (index > 0 && index <= len) {
        const prevIdx = index - 1;
        if (index < len) {
          fadedSet.add(prevIdx); // Fade old arrow from prev → current-at-idx
        }
        if (index === len) {
          // Inserting at end: fade the null arrow (or circular back-arrow)
          if (lt === "circular") {
            fadedSet.add("circular");
          } else {
            fadedSet.add(len - 1); // the null arrow index
          }
        }
        linkArrows.push({
          type: "node-to-float",
          sourceIdx: prevIdx,
          color: "#4ade80",
          label: "next",
        });
        setAnimState((prev) => ({
          ...(prev || {}),
          message: `Set node[${prevIdx}].next → newNode`,
          newArrows: [...linkArrows],
          fadedArrows: new Set(fadedSet),
        }));
        await delay(ANIM_LINK_STEP_DELAY);
      } else if (index === 0 && lt === "circular" && len > 0) {
        // Insert at head of circular: tail.next → newNode
        fadedSet.add("circular");
        linkArrows.push({
          type: "circular-back",
          fromIdx: len - 1,
          toIdx: 0,
          toFloat: true,
          color: "#f472b6",
          label: "next",
        });
        setAnimState((prev) => ({
          ...(prev || {}),
          message: `Set tail.next → newNode (circular)`,
          newArrows: [...linkArrows],
          fadedArrows: new Set(fadedSet),
        }));
        await delay(ANIM_LINK_STEP_DELAY);
      }

      // Doubly: prev pointers
      if (lt === "doubly") {
        if (cancelled()) return;
        if (index < len) {
          // node[idx].prev → newNode
          linkArrows.push({
            type: "node-to-float-prev",
            sourceIdx: index,
            color: "#60a5fa",
            label: "prev",
          });
          if (index > 0) fadedSet.add(`bwd-${index - 1}`);
          setAnimState((prev) => ({
            ...(prev || {}),
            message: `Set node[${index}].prev → newNode`,
            newArrows: [...linkArrows],
            fadedArrows: new Set(fadedSet),
          }));
          await delay(ANIM_LINK_STEP_DELAY);
        }
        if (cancelled()) return;
        if (index > 0) {
          // newNode.prev → node[idx-1]
          linkArrows.push({
            type: "float-to-node",
            targetIdx: index - 1,
            color: "#60a5fa",
            label: "prev",
          });
          setAnimState((prev) => ({
            ...(prev || {}),
            message: `Set newNode.prev → node[${index - 1}]`,
            newArrows: [...linkArrows],
            fadedArrows: new Set(fadedSet),
          }));
          await delay(ANIM_LINK_STEP_DELAY);
        }
      }

      // Phase 4: Settle
      if (cancelled()) return;
      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "settle",
        message: `Inserted ${node.value} at ${index === 0 ? "head" : index >= len ? "tail" : `index ${index}`}`,
        newArrows: [],
        fadedArrows: new Set(),
        showFloatingNode: false,
        traverseIdx: null,
      }));
      await delay(ANIM_SETTLE_DELAY);

      if (!cancelled() && onAnimationComplete) {
        setAnimState(null);
        onAnimationComplete(anim);
      }
    },
    [delay, onAnimationComplete],
  );

  // ---- Delete Animation ----
  const runDeleteAnimation = useCallback(
    async (anim) => {
      const { index, node, listBefore, listType: lt, position } = anim;
      const len = listBefore.length;
      const cancelled = () => animCancelRef.current;

      // Phase 1: Traverse
      if (index > 0) {
        for (let i = 0; i < index; i++) {
          if (cancelled()) return;
          setAnimState({
            phase: "traverse",
            traverseIdx: i,
            message: `Traversing to position ${index}... current = node[${i}]`,
            fadedArrows: new Set(),
            newArrows: [],
            showFloatingNode: false,
            deleteIdx: null,
          });
          await delay(ANIM_TRAVERSE_DELAY);
        }
      }

      // Phase 2: Mark target
      if (cancelled()) return;
      setAnimState({
        phase: "mark",
        traverseIdx: null,
        message: `Found target node [${node.value}] at index ${index}`,
        fadedArrows: new Set(),
        newArrows: [],
        showFloatingNode: false,
        deleteIdx: index,
      });
      await delay(ANIM_MARK_DELAY);

      // Phase 3: Unlink - show bypass arrow
      if (cancelled()) return;
      const fadedSet = new Set();
      const unlinkArrows = [];

      if (index > 0) fadedSet.add(index - 1); // fade prev→target
      if (index < len - 1) fadedSet.add(index); // fade target→next

      // For singly/doubly: bypass arrow
      if (index > 0 && index < len - 1) {
        // Middle node: prev→next bypass
        unlinkArrows.push({
          type: "bypass",
          fromIdx: index - 1,
          toIdx: index + 1,
          color: "#4ade80",
          label: "next",
        });
      } else if (index === 0 && len > 1) {
        // Head deletion: HEAD moves to node[1] (no bypass arrow, just fade arrow from 0→1)
        // We show this implicitly
      } else if (index === len - 1 && index > 0) {
        // Tail deletion: prev node becomes new tail
        // Fade the arrow from prev→target, prev now points to null
        fadedSet.add(index - 1);
      }

      // Circular special: rewire tail→head
      if (lt === "circular") {
        fadedSet.add("circular");
        if (index === 0 && len > 1) {
          // Deleting head: tail→node[1]
          unlinkArrows.push({
            type: "circular-back",
            fromIdx: len - 1,
            toIdx: 1,
            toFloat: false,
            color: "#f472b6",
            label: "next",
          });
        } else if (index === len - 1 && len > 1) {
          // Deleting tail: node[idx-1] becomes new tail, points to head
          unlinkArrows.push({
            type: "circular-back",
            fromIdx: index - 1,
            toIdx: 0,
            toFloat: false,
            color: "#f472b6",
            label: "next",
          });
        }
      }

      // Doubly: bypass prev
      if (lt === "doubly") {
        if (index > 0) fadedSet.add(`bwd-${index - 1}`);
        if (index < len - 1) fadedSet.add(`bwd-${index}`);
        if (index > 0 && index < len - 1) {
          unlinkArrows.push({
            type: "bypass-prev",
            fromIdx: index + 1,
            toIdx: index - 1,
            color: "#60a5fa",
            label: "prev",
          });
        }
      }

      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "unlink",
        message:
          index > 0 && index < len - 1
            ? `Set node[${index - 1}].next → node[${index + 1}], bypassing node[${index}]`
            : index === 0
              ? len > 1
                ? `Set HEAD → node[1]`
                : `Set HEAD → null`
              : `Set node[${index - 1}].next → ${lt === "circular" ? "HEAD" : "null"}`,
        fadedArrows: new Set(fadedSet),
        newArrows: [...unlinkArrows],
        deleteIdx: index,
      }));
      await delay(ANIM_LINK_STEP_DELAY + (lt === "doubly" ? 200 : 0));

      // Phase 4: Remove - animate node fading out
      if (cancelled()) return;
      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "remove",
        message: `Removing node [${node.value}]...`,
      }));

      // GSAP animate the node out
      const nodeEl = nodeRefs.current[node.id];
      if (nodeEl) {
        gsap.to(nodeEl, {
          opacity: 0,
          scale: 0.4,
          y: -40,
          duration: 0.7,
          ease: "power2.in",
        });
      }
      await delay(ANIM_REMOVE_DELAY);

      // Phase 5: Settle
      if (cancelled()) return;
      setAnimState((prev) => ({
        ...(prev || {}),
        phase: "settle",
        message: `Deleted ${node.value} from ${index === 0 ? "head" : index >= len - 1 ? "tail" : `index ${index}`}`,
        newArrows: [],
        fadedArrows: new Set(),
        deleteIdx: null,
        traverseIdx: null,
      }));
      await delay(ANIM_SETTLE_DELAY);

      if (!cancelled() && onAnimationComplete) {
        setAnimState(null);
        onAnimationComplete(anim);
      }
    },
    [delay, onAnimationComplete],
  );

  // ---- Start/cancel animation on prop change ----
  useEffect(() => {
    if (!animation) {
      cancelAnimation();
      return;
    }

    // Start new animation
    animCancelRef.current = false;
    animTimeoutsRef.current = [];

    if (animation.type === "insert") {
      runInsertAnimation(animation);
    } else if (animation.type === "delete") {
      runDeleteAnimation(animation);
    }

    return () => {
      cancelAnimation();
    };
  }, [animation]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      animCancelRef.current = true;
      animTimeoutsRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  // ---- Highlights ----
  function getNodeHighlight(nodeId, idx) {
    if (!animState)
      return "bg-[#212237] border-[#746EE5]/30 hover:border-[#746EE5]/60";
    if (animState.deleteIdx === idx) {
      if (
        animState.phase === "mark" ||
        animState.phase === "unlink" ||
        animState.phase === "remove"
      ) {
        return "ring-2 ring-red-400 bg-red-900/40 border-red-400";
      }
    }
    if (animState.traverseIdx === idx) {
      return "ring-2 ring-cyan-400 bg-cyan-900/30 border-cyan-400";
    }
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

  // ---- Layout computations ----
  const topOffset = listType === "tortoise-hare" ? 110 : animState ? 120 : 50;
  const positions = getNodePositions(data.length, containerWidth, topOffset);
  const showNullBox = listType === "singly" || listType === "doubly";

  const svgHeight = Math.max(
    280,
    topOffset +
      NODE_H +
      (listType === "circular" || listType === "tortoise-hare"
        ? CIRCULAR_ARC_Y + 80
        : 80),
  );

  const getMinHeight = () => (isFullscreen ? "85vh" : "700px");

  // Floating node position
  const floatingPos =
    animState && animState.showFloatingNode && animation
      ? getFloatingNodePos(positions, animation.index, data.length, topOffset)
      : null;

  // Faded arrows from animation state
  const fadedArrowIndices = animState
    ? animState.fadedArrows || new Set()
    : new Set();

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
          className="flex-1 p-6 flex flex-col justify-center overflow-x-auto scrollbar-hide relative"
          ref={containerRef}
        >
          {data.length === 0 && !animState ? (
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
                  <SinglyArrows
                    positions={positions}
                    showNull={true}
                    fadedArrowIndices={fadedArrowIndices}
                  />
                )}
                {listType === "doubly" && (
                  <DoublyArrows
                    positions={positions}
                    showNull={true}
                    fadedArrowIndices={fadedArrowIndices}
                  />
                )}
                {listType === "circular" && (
                  <CircularArrows
                    positions={positions}
                    fadedArrowIndices={fadedArrowIndices}
                  />
                )}
                {listType === "tortoise-hare" && (
                  <>
                    <SinglyArrows
                      positions={positions}
                      showNull={
                        cycleTargetIdx === null || cycleTargetIdx === undefined
                      }
                      fadedArrowIndices={fadedArrowIndices}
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

                {/* Animation overlay: traverse pointer */}
                {animState &&
                  animState.traverseIdx !== null &&
                  animState.traverseIdx !== undefined &&
                  animState.traverseIdx >= 0 && (
                    <TraversePointer
                      positions={positions}
                      idx={animState.traverseIdx}
                    />
                  )}

                {/* Animation overlay: animated arrows */}
                {animState &&
                  animState.newArrows &&
                  animState.newArrows.length > 0 && (
                    <AnimationArrowOverlay
                      arrows={animState.newArrows}
                      positions={positions}
                      floatingPos={floatingPos}
                      listType={listType}
                    />
                  )}
              </svg>

              {/* Node Elements */}
              {data.map((node, idx) => {
                const pos = positions[idx];
                if (!pos) return null;
                const thHighlight = getTortoiseHareHighlight(node.id, idx);
                const actionHighlight = getNodeHighlight(node.id, idx);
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
                      transition: "left 0.5s ease, top 0.5s ease",
                    }}
                  >
                    <div
                      className="mb-1 text-gray-400 font-medium text-xs select-none"
                      style={{ marginTop: -20 }}
                    >
                      {idx}
                    </div>
                    <div
                      className={`rounded-2xl flex flex-col items-center justify-center font-bold text-xl border-2 transition-all duration-300 text-white shadow-lg shadow-purple-900/10 ${highlight}`}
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

              {/* Floating Node (during insert animation) */}
              {animState &&
                animState.showFloatingNode &&
                floatingPos &&
                animation && (
                  <div
                    ref={floatingNodeRef}
                    className="absolute flex flex-col items-center font-[Poppins] z-20"
                    style={{
                      left: floatingPos.x,
                      top: floatingPos.y,
                      width: NODE_W,
                    }}
                  >
                    <div
                      className="mb-1 text-green-400 font-bold text-xs select-none"
                      style={{ marginTop: -20 }}
                    >
                      new
                    </div>
                    <div
                      className="rounded-2xl flex flex-col items-center justify-center font-bold text-xl border-2 border-green-400 bg-green-900/40 text-white shadow-lg shadow-green-900/30 ring-2 ring-green-400/50"
                      style={{ width: NODE_W, height: NODE_H }}
                    >
                      <span className="text-2xl leading-none">
                        {animation.node.value}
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
                )}

              {/* Null box for singly and doubly */}
              {showNullBox && data.length > 0 && (
                <div
                  className="absolute flex flex-col items-center font-[Poppins]"
                  style={{
                    left: positions[positions.length - 1].x + NODE_W + NODE_GAP,
                    top: topOffset,
                    width: NODE_W,
                    transition: "left 0.5s ease",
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
                    transition: "left 0.5s ease",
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
              {listType === "circular" && data.length > 0 && !animState && (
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

          {/* Animation Status Bar */}
          {animState && animState.message && (
            <AnimationStatusBar
              message={animState.message}
              phase={animState.phase}
            />
          )}
        </div>
      </div>
    </div>
  );
}
