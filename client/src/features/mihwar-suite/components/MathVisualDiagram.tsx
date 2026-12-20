import React from 'react';
import type { MathVisualType } from '../data/mathGrade5Data';

export interface MathDiagramParams {
  decimalDigits?: string; // e.g., '24.375'
  factorA?: number; // 11..99
  factorB?: number; // 11..99
  fracANum?: number;
  fracADen?: number;
  fracBNum?: number;
  fracBDen?: number;
  coordX?: number; // 0..10
  coordY?: number; // 0..10
  cuboidL?: number; // 1..6
  cuboidW?: number; // 1..5
  cuboidH?: number; // 1..5
  shiftMode?: 'mul10' | 'mul100' | 'div10';
}

type SvgNode =
  | {
      kind: 'rect';
      x: number;
      y: number;
      w: number;
      h: number;
      rx?: number;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      stroke: string;
      strokeWidth?: number;
      dash?: string;
    }
  | {
      kind: 'circle';
      cx: number;
      cy: number;
      r: number;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
    }
  | {
      kind: 'polygon';
      points: string;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
      opacity?: number;
    }
  | {
      kind: 'path';
      d: string;
      fill: string;
      stroke?: string;
      strokeWidth?: number;
    }
  | {
      kind: 'text';
      x: number;
      y: number;
      text: string;
      size?: number;
      weight?: '400' | '700';
      fill?: string;
      anchor?: 'start' | 'middle' | 'end';
    };

interface DiagramSpec {
  width: number;
  height: number;
  nodes: SvgNode[];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

function buildPlaceValueDecimal(decimalStr = '24.375'): DiagramSpec {
  const nodes: SvgNode[] = [];
  const cols = [
    { hdr: '100', sub: 'Hundreds', bg: '#E0F2FE', border: '#0284C7' },
    { hdr: '10', sub: 'Tens', bg: '#E0F2FE', border: '#0284C7' },
    { hdr: '1', sub: 'Ones', bg: '#CCFBF1', border: '#0F766E' },
    { hdr: '.', sub: 'Point', bg: '#FEF3C7', border: '#D97706' },
    { hdr: '0.1', sub: '1/10', bg: '#ECFDF5', border: '#059669' },
    { hdr: '0.01', sub: '1/100', bg: '#ECFDF5', border: '#059669' },
    { hdr: '0.001', sub: '1/1000', bg: '#ECFDF5', border: '#059669' },
  ];

  const [intRaw = '24', decRaw = '375'] = decimalStr.split('.');
  const intPad = intRaw.replace(/\D/g, '').slice(-3).padStart(3, '0');
  const decPad = decRaw.replace(/\D/g, '').slice(0, 3).padEnd(3, '0');
  const values = [
    intPad[0] === '0' ? '' : intPad[0],
    intPad[0] === '0' && intPad[1] === '0' ? '' : intPad[1],
    intPad[2],
    '.',
    decPad[0],
    decPad[1],
    decPad[2],
  ];

  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 36, text: `Place Value Chart: ${decimalStr}`, size: 15, weight: '700', fill: '#084F5A', anchor: 'middle' });

  const startX = 28;
  const colWidths = [84, 84, 84, 42, 92, 92, 92];
  let cx = startX;

  cols.forEach((c, idx) => {
    const w = colWidths[idx];
    nodes.push({ kind: 'rect', x: cx, y: 54, w: w - 6, h: 52, rx: 8, fill: c.bg, stroke: c.border, strokeWidth: 1.4 });
    nodes.push({ kind: 'text', x: cx + (w - 6) / 2, y: 76, text: c.hdr, size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
    nodes.push({ kind: 'text', x: cx + (w - 6) / 2, y: 95, text: c.sub, size: 10, weight: '400', fill: '#35565E', anchor: 'middle' });

    nodes.push({ kind: 'rect', x: cx, y: 114, w: w - 6, h: 72, rx: 8, fill: '#FFFFFF', stroke: c.border, strokeWidth: 1.6 });
    nodes.push({
      kind: 'text',
      x: cx + (w - 6) / 2,
      y: 161,
      text: values[idx] || '-',
      size: values[idx] === '.' ? 34 : 28,
      weight: '700',
      fill: idx === 3 ? '#D97706' : '#084F5A',
      anchor: 'middle',
    });
    cx += w;
  });

  // Expanded form bar at bottom
  const parts: string[] = [];
  if (Number(intPad[0]) > 0) parts.push(`${Number(intPad[0]) * 100}`);
  if (Number(intPad[1]) > 0) parts.push(`${Number(intPad[1]) * 10}`);
  parts.push(`${Number(intPad[2])}`);
  if (Number(decPad[0]) > 0) parts.push(`0.${decPad[0]}`);
  if (Number(decPad[1]) > 0) parts.push(`0.0${decPad[1]}`);
  if (Number(decPad[2]) > 0) parts.push(`0.00${decPad[2]}`);

  nodes.push({ kind: 'rect', x: 28, y: 202, w: 584, h: 42, rx: 8, fill: '#E6F7F8', stroke: '#0B6E7A', strokeWidth: 1.2 });
  nodes.push({
    kind: 'text',
    x: 320,
    y: 228,
    text: `Expanded: ${parts.join(' + ')}`,
    size: 13,
    weight: '700',
    fill: '#084F5A',
    anchor: 'middle',
  });

  return { width: 640, height: 270, nodes };
}

function buildFactorGcfLcm(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 34, text: 'Prime Factors & Venn Diagram: 18 and 24', size: 15, weight: '700', fill: '#084F5A', anchor: 'middle' });

  // Left factor tree for 18 = 2 x 3 x 3
  nodes.push({ kind: 'line', x1: 110, y1: 72, x2: 72, y2: 120, stroke: '#0B6E7A', strokeWidth: 1.8 });
  nodes.push({ kind: 'line', x1: 110, y1: 72, x2: 148, y2: 120, stroke: '#0B6E7A', strokeWidth: 1.8 });
  nodes.push({ kind: 'line', x1: 148, y1: 120, x2: 122, y2: 172, stroke: '#0B6E7A', strokeWidth: 1.8 });
  nodes.push({ kind: 'line', x1: 148, y1: 120, x2: 174, y2: 172, stroke: '#0B6E7A', strokeWidth: 1.8 });

  const treeNodes = [
    { x: 110, y: 72, t: '18', prime: false },
    { x: 72, y: 120, t: '2', prime: true },
    { x: 148, y: 120, t: '9', prime: false },
    { x: 122, y: 172, t: '3', prime: true },
    { x: 174, y: 172, t: '3', prime: true },
  ];
  treeNodes.forEach((n) => {
    nodes.push({
      kind: 'circle',
      cx: n.x,
      cy: n.y,
      r: 16,
      fill: n.prime ? '#D1FAE5' : '#FFFFFF',
      stroke: n.prime ? '#059669' : '#084F5A',
      strokeWidth: 1.6,
    });
    nodes.push({ kind: 'text', x: n.x, y: n.y + 5, text: n.t, size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  });
  nodes.push({ kind: 'text', x: 125, y: 224, text: '18 = 2 x 3 x 3', size: 12, weight: '700', fill: '#084F5A', anchor: 'middle' });

  // Venn Diagram on Right: 18 (2, 3, 3) & 24 (2, 2, 2, 3) -> shared (2, 3)
  nodes.push({ kind: 'circle', cx: 390, cy: 135, r: 72, fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: 2 });
  nodes.push({ kind: 'circle', cx: 495, cy: 135, r: 72, fill: '#FEF3C7', stroke: '#D97706', strokeWidth: 2 });
  nodes.push({ kind: 'rect', x: 418, y: 86, w: 50, h: 98, rx: 22, fill: '#D1FAE5', stroke: '#059669', strokeWidth: 1.8 });

  nodes.push({ kind: 'text', x: 356, y: 60, text: '18', size: 13, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 528, y: 60, text: '24', size: 13, weight: '700', fill: '#B45309', anchor: 'middle' });

  nodes.push({ kind: 'text', x: 372, y: 140, text: '3', size: 20, weight: '700', fill: '#0369A1', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 514, y: 124, text: '2', size: 19, weight: '700', fill: '#B45309', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 514, y: 158, text: '2', size: 19, weight: '700', fill: '#B45309', anchor: 'middle' });

  nodes.push({ kind: 'text', x: 443, y: 120, text: '2', size: 18, weight: '700', fill: '#065F46', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 443, y: 156, text: '3', size: 18, weight: '700', fill: '#065F46', anchor: 'middle' });

  nodes.push({ kind: 'rect', x: 295, y: 218, w: 310, h: 28, rx: 6, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.2 });
  nodes.push({ kind: 'text', x: 450, y: 237, text: 'GCF = 2 x 3 = 6   |   LCM = 3 x 6 x 4 = 72', size: 12, weight: '700', fill: '#065F46', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildAreaModelMult(a = 24, b = 15): DiagramSpec {
  const safeA = Math.max(10, Math.min(99, Math.round(a)));
  const safeB = Math.max(10, Math.min(99, Math.round(b)));
  const aT = Math.floor(safeA / 10) * 10;
  const aO = safeA % 10;
  const bT = Math.floor(safeB / 10) * 10;
  const bO = safeB % 10;

  const p1 = aT * bT;
  const p2 = aO * bT;
  const p3 = aT * bO;
  const p4 = aO * bO;
  const total = safeA * safeB;

  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({
    kind: 'text',
    x: 320,
    y: 34,
    text: `Area Model: ${safeA} x ${safeB} = (${aT} + ${aO}) x (${bT} + ${bO})`,
    size: 15,
    weight: '700',
    fill: '#084F5A',
    anchor: 'middle',
  });

  const leftX = 95;
  const topY = 66;
  const w1 = 220;
  const w2 = 120;
  const h1 = 88;
  const h2 = 60;

  // Headers
  nodes.push({ kind: 'text', x: leftX + w1 / 2, y: 57, text: `${aT}`, size: 15, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: leftX + w1 + w2 / 2, y: 57, text: `${aO}`, size: 15, weight: '700', fill: '#059669', anchor: 'middle' });
  nodes.push({ kind: 'text', x: leftX - 18, y: topY + h1 / 2 + 5, text: `${bT}`, size: 15, weight: '700', fill: '#084F5A', anchor: 'end' });
  nodes.push({ kind: 'text', x: leftX - 18, y: topY + h1 + h2 / 2 + 5, text: `${bO}`, size: 15, weight: '700', fill: '#D97706', anchor: 'end' });

  // Four area boxes
  nodes.push({ kind: 'rect', x: leftX, y: topY, w: w1, h: h1, fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: 1.8 });
  nodes.push({ kind: 'text', x: leftX + w1 / 2, y: topY + h1 / 2 + 6, text: `${aT} x ${bT} = ${p1}`, size: 16, weight: '700', fill: '#0369A1', anchor: 'middle' });

  nodes.push({ kind: 'rect', x: leftX + w1, y: topY, w: w2, h: h1, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.8 });
  nodes.push({ kind: 'text', x: leftX + w1 + w2 / 2, y: topY + h1 / 2 + 6, text: `${aO} x ${bT} = ${p2}`, size: 14, weight: '700', fill: '#047857', anchor: 'middle' });

  nodes.push({ kind: 'rect', x: leftX, y: topY + h1, w: w1, h: h2, fill: '#FEF3C7', stroke: '#D97706', strokeWidth: 1.8 });
  nodes.push({ kind: 'text', x: leftX + w1 / 2, y: topY + h1 + h2 / 2 + 5, text: `${aT} x ${bO} = ${p3}`, size: 14, weight: '700', fill: '#B45309', anchor: 'middle' });

  nodes.push({ kind: 'rect', x: leftX + w1, y: topY + h1, w: w2, h: h2, fill: '#EDE9FE', stroke: '#7C3AED', strokeWidth: 1.8 });
  nodes.push({ kind: 'text', x: leftX + w1 + w2 / 2, y: topY + h1 + h2 / 2 + 5, text: `${aO} x ${bO} = ${p4}`, size: 14, weight: '700', fill: '#5B21B6', anchor: 'middle' });

  // Right total summary box
  nodes.push({ kind: 'rect', x: 455, y: 66, w: 155, h: 148, rx: 10, fill: '#FFFFFF', stroke: '#0B6E7A', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 532, y: 90, text: 'Partial Sums', size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 532, y: 116, text: `${p1}`, size: 14, weight: '700', fill: '#0369A1', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 532, y: 136, text: `+ ${p2}`, size: 14, weight: '700', fill: '#047857', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 532, y: 156, text: `+ ${p3}`, size: 14, weight: '700', fill: '#B45309', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 532, y: 176, text: `+ ${p4}`, size: 14, weight: '700', fill: '#5B21B6', anchor: 'middle' });
  nodes.push({ kind: 'line', x1: 480, y1: 185, x2: 585, y2: 185, stroke: '#084F5A', strokeWidth: 1.6 });
  nodes.push({ kind: 'text', x: 532, y: 205, text: `= ${total}`, size: 17, weight: '700', fill: '#084F5A', anchor: 'middle' });

  nodes.push({ kind: 'text', x: 265, y: 242, text: `Total Area = ${p1} + ${p2} + ${p3} + ${p4} = ${total}`, size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  return { width: 640, height: 270, nodes };
}

function buildDivisionPartial(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 36, text: 'Area Division Model: 390 / 15 = 26', size: 15, weight: '700', fill: '#084F5A', anchor: 'middle' });

  nodes.push({ kind: 'text', x: 56, y: 135, text: '15', size: 18, weight: '700', fill: '#084F5A', anchor: 'middle' });

  // Chunk 1: 15 x 20 = 300
  nodes.push({ kind: 'rect', x: 82, y: 74, w: 340, h: 112, fill: '#E0F2FE', stroke: '#0284C7', strokeWidth: 2 });
  nodes.push({ kind: 'text', x: 252, y: 64, text: '20', size: 16, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 252, y: 126, text: '15 x 20 = 300', size: 18, weight: '700', fill: '#0369A1', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 252, y: 150, text: 'Leftover: 390 - 300 = 90', size: 12, weight: '400', fill: '#12363E', anchor: 'middle' });

  // Chunk 2: 15 x 6 = 90
  nodes.push({ kind: 'rect', x: 422, y: 74, w: 160, h: 112, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 2 });
  nodes.push({ kind: 'text', x: 502, y: 64, text: '6', size: 16, weight: '700', fill: '#059669', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 502, y: 126, text: '15 x 6 = 90', size: 16, weight: '700', fill: '#047857', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 502, y: 150, text: 'Remainder: 0', size: 12, weight: '400', fill: '#047857', anchor: 'middle' });

  nodes.push({ kind: 'rect', x: 82, y: 204, w: 500, h: 36, rx: 8, fill: '#FFFFFF', stroke: '#0B6E7A', strokeWidth: 1.4 });
  nodes.push({ kind: 'text', x: 332, y: 227, text: 'Quotient = 20 + 6 = 26    (Check: 26 x 15 = 300 + 90 = 390)', size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildDecimalShift(shiftMode: 'mul10' | 'mul100' | 'div10' = 'mul10'): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  const label =
    shiftMode === 'mul10'
      ? '3.45 x 10 = 34.5 (Digits shift 1 place LEFT)'
      : shiftMode === 'mul100'
        ? '3.45 x 100 = 345 (Digits shift 2 places LEFT)'
        : '34.5 / 10 = 3.45 (Digits shift 1 place RIGHT)';
  nodes.push({ kind: 'text', x: 320, y: 34, text: label, size: 14, weight: '700', fill: '#084F5A', anchor: 'middle' });

  const headers = ['100', '10', '1', '.', '0.1', '0.01'];
  const xs = [60, 150, 240, 326, 372, 462];
  const ws = [86, 86, 86, 42, 86, 86];

  headers.forEach((h, i) => {
    nodes.push({ kind: 'rect', x: xs[i], y: 52, w: ws[i], h: 32, rx: 6, fill: i === 3 ? '#FEF3C7' : '#E0F2FE', stroke: '#0B6E7A', strokeWidth: 1.2 });
    nodes.push({ kind: 'text', x: xs[i] + ws[i] / 2, y: 73, text: h, size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  });

  // Top row before
  const before = shiftMode === 'div10' ? ['', '3', '4', '.', '5', ''] : ['', '', '3', '.', '4', '5'];
  const after = shiftMode === 'mul10' ? ['', '3', '4', '.', '5', ''] : shiftMode === 'mul100' ? ['3', '4', '5', '.', '0', ''] : ['', '', '3', '.', '4', '5'];

  before.forEach((v, i) => {
    nodes.push({ kind: 'rect', x: xs[i], y: 92, w: ws[i], h: 48, rx: 6, fill: '#FFFFFF', stroke: '#CFE4E6', strokeWidth: 1.4 });
    nodes.push({ kind: 'text', x: xs[i] + ws[i] / 2, y: 124, text: v, size: 22, weight: '700', fill: '#084F5A', anchor: 'middle' });
  });

  nodes.push({ kind: 'rect', x: 180, y: 152, w: 280, h: 26, rx: 6, fill: '#FEF3C7', stroke: '#D97706', strokeWidth: 1.2 });
  nodes.push({
    kind: 'text',
    x: 320,
    y: 170,
    text: shiftMode === 'mul10' ? 'x 10  (Shift Left 1)' : shiftMode === 'mul100' ? 'x 100  (Shift Left 2)' : '/ 10  (Shift Right 1)',
    size: 12,
    weight: '700',
    fill: '#B45309',
    anchor: 'middle',
  });

  after.forEach((v, i) => {
    nodes.push({ kind: 'rect', x: xs[i], y: 188, w: ws[i], h: 48, rx: 6, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.6 });
    nodes.push({ kind: 'text', x: xs[i] + ws[i] / 2, y: 220, text: v, size: 22, weight: '700', fill: '#065F46', anchor: 'middle' });
  });

  return { width: 640, height: 270, nodes };
}

function buildOrderOperations(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 34, text: 'Order of Operations: 4 + 3 x (6 - 2) = 16', size: 15, weight: '700', fill: '#084F5A', anchor: 'middle' });

  const steps = [
    { y: 54, badge: '1. Brackets', expr: '4 + 3 x (6 - 2)  ->  (6 - 2) = 4', bg: '#FEF3C7', border: '#D97706', txt: '#B45309' },
    { y: 112, badge: '2. Multiply', expr: '4 + 3 x 4  ->  3 x 4 = 12', bg: '#E0F2FE', border: '#0284C7', txt: '#0369A1' },
    { y: 170, badge: '3. Add', expr: '4 + 12  =  16', bg: '#ECFDF5', border: '#059669', txt: '#065F46' },
  ];

  steps.forEach((s) => {
    nodes.push({ kind: 'rect', x: 46, y: s.y, w: 132, h: 42, rx: 8, fill: s.bg, stroke: s.border, strokeWidth: 1.6 });
    nodes.push({ kind: 'text', x: 112, y: s.y + 26, text: s.badge, size: 13, weight: '700', fill: s.txt, anchor: 'middle' });
    nodes.push({ kind: 'rect', x: 194, y: s.y, w: 400, h: 42, rx: 8, fill: '#FFFFFF', stroke: s.border, strokeWidth: 1.6 });
    nodes.push({ kind: 'text', x: 394, y: s.y + 26, text: s.expr, size: 14, weight: '700', fill: '#084F5A', anchor: 'middle' });
  });

  nodes.push({ kind: 'text', x: 320, y: 240, text: 'Priority: ( ) Brackets  >  x or / Left-to-Right  >  + or - Left-to-Right', size: 12, weight: '700', fill: '#0B6E7A', anchor: 'middle' });
  return { width: 640, height: 270, nodes };
}

function buildFractionBars(n1 = 1, d1 = 3, n2 = 1, d2 = 4): DiagramSpec {
  const safeD1 = Math.max(2, Math.min(12, d1));
  const safeD2 = Math.max(2, Math.min(12, d2));
  const safeN1 = Math.max(1, Math.min(safeD1 - 1, n1));
  const safeN2 = Math.max(1, Math.min(safeD2 - 1, n2));

  const common = lcm(safeD1, safeD2);
  const eq1 = safeN1 * (common / safeD1);
  const eq2 = safeN2 * (common / safeD2);
  const sumNum = eq1 + eq2;

  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({
    kind: 'text',
    x: 320,
    y: 34,
    text: `Unlike Fractions Model: ${safeN1}/${safeD1} + ${safeN2}/${safeD2} = ${eq1}/${common} + ${eq2}/${common} = ${sumNum}/${common}`,
    size: 14,
    weight: '700',
    fill: '#084F5A',
    anchor: 'middle',
  });

  const barX = 110;
  const barW = 490;

  // Bar 1
  nodes.push({ kind: 'text', x: 94, y: 80, text: `${safeN1}/${safeD1}`, size: 15, weight: '700', fill: '#0284C7', anchor: 'end' });
  for (let i = 0; i < safeD1; i++) {
    nodes.push({
      kind: 'rect',
      x: barX + (barW / safeD1) * i,
      y: 56,
      w: barW / safeD1 - 2,
      h: 36,
      rx: 4,
      fill: i < safeN1 ? '#38BDF8' : '#FFFFFF',
      stroke: '#0284C7',
      strokeWidth: 1.4,
    });
  }

  // Bar 2
  nodes.push({ kind: 'text', x: 94, y: 132, text: `${safeN2}/${safeD2}`, size: 15, weight: '700', fill: '#D97706', anchor: 'end' });
  for (let i = 0; i < safeD2; i++) {
    nodes.push({
      kind: 'rect',
      x: barX + (barW / safeD2) * i,
      y: 108,
      w: barW / safeD2 - 2,
      h: 36,
      rx: 4,
      fill: i < safeN2 ? '#FBBF24' : '#FFFFFF',
      stroke: '#D97706',
      strokeWidth: 1.4,
    });
  }

  // Combined Common Denominator Bar (capped visual slots if sum > common -> 2 bars or proportional)
  const totalSlots = Math.max(common, sumNum);
  nodes.push({ kind: 'text', x: 94, y: 186, text: `LCM=${common}`, size: 13, weight: '700', fill: '#059669', anchor: 'end' });
  for (let i = 0; i < totalSlots; i++) {
    const fill = i < eq1 ? '#38BDF8' : i < sumNum ? '#FBBF24' : '#FFFFFF';
    nodes.push({
      kind: 'rect',
      x: barX + (barW / totalSlots) * i,
      y: 162,
      w: Math.max(4, barW / totalSlots - 1.5),
      h: 40,
      rx: 3,
      fill,
      stroke: '#084F5A',
      strokeWidth: 1.2,
    });
  }

  nodes.push({ kind: 'rect', x: 110, y: 218, w: 490, h: 28, rx: 6, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.2 });
  nodes.push({
    kind: 'text',
    x: 355,
    y: 237,
    text: `Sum = ${sumNum}/${common}   (${eq1} blue parts + ${eq2} gold parts out of ${common})`,
    size: 12,
    weight: '700',
    fill: '#065F46',
    anchor: 'middle',
  });

  return { width: 640, height: 270, nodes };
}

function buildMixedRegroup(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 34, text: 'Regrouping Mixed Numbers: 4 1/3 - 1 2/3 = 3 4/3 - 1 2/3 = 2 2/3', size: 14, weight: '700', fill: '#084F5A', anchor: 'middle' });

  // Before regrouping: 4 wholes + 1/3
  nodes.push({ kind: 'text', x: 28, y: 88, text: '4 1/3:', size: 15, weight: '700', fill: '#084F5A', anchor: 'start' });
  [0, 1, 2, 3].forEach((b) => {
    nodes.push({ kind: 'rect', x: 95 + b * 96, y: 62, w: 86, h: 36, rx: 6, fill: '#38BDF8', stroke: '#0284C7', strokeWidth: 1.5 });
    nodes.push({ kind: 'text', x: 138 + b * 96, y: 85, text: '1 Whole', size: 11, weight: '700', fill: '#FFFFFF', anchor: 'middle' });
  });
  for (let i = 0; i < 3; i++) {
    nodes.push({
      kind: 'rect',
      x: 484 + i * 36,
      y: 62,
      w: 32,
      h: 36,
      rx: 4,
      fill: i === 0 ? '#38BDF8' : '#FFFFFF',
      stroke: '#0284C7',
      strokeWidth: 1.4,
    });
  }

  // After regrouping 1 whole -> 3/3: 3 wholes + 4/3
  nodes.push({ kind: 'text', x: 28, y: 154, text: '3 4/3:', size: 15, weight: '700', fill: '#059669', anchor: 'start' });
  [0, 1, 2].forEach((b) => {
    nodes.push({ kind: 'rect', x: 95 + b * 96, y: 128, w: 86, h: 36, rx: 6, fill: '#38BDF8', stroke: '#0284C7', strokeWidth: 1.5 });
    nodes.push({ kind: 'text', x: 138 + b * 96, y: 151, text: '1 Whole', size: 11, weight: '700', fill: '#FFFFFF', anchor: 'middle' });
  });
  for (let i = 0; i < 3; i++) {
    nodes.push({
      kind: 'rect',
      x: 383 + i * 30,
      y: 128,
      w: 27,
      h: 36,
      rx: 4,
      fill: '#FBBF24',
      stroke: '#D97706',
      strokeWidth: 1.4,
    });
  }
  for (let i = 0; i < 3; i++) {
    nodes.push({
      kind: 'rect',
      x: 484 + i * 36,
      y: 128,
      w: 32,
      h: 36,
      rx: 4,
      fill: i === 0 ? '#FBBF24' : '#FFFFFF',
      stroke: '#D97706',
      strokeWidth: 1.4,
    });
  }

  nodes.push({ kind: 'rect', x: 80, y: 194, w: 480, h: 44, rx: 8, fill: '#ECFDF5', stroke: '#059669', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 221, text: 'Now Subtract 1 2/3:  (3 - 1) + (4/3 - 2/3) = 2 2/3', size: 14, weight: '700', fill: '#065F46', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildFractionMultDiv(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 165, y: 36, text: 'Multiply: 1/2 x 1/3 = 1/6', size: 14, weight: '700', fill: '#084F5A', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 475, y: 36, text: 'Divide: 3 / (1/4) = 12 quarters', size: 14, weight: '700', fill: '#084F5A', anchor: 'middle' });

  // Left 2x3 overlap grid
  const gx = 65;
  const gy = 54;
  const cw = 66;
  const ch = 78;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const both = r === 0 && c === 0;
      const onlyRow = r === 0 && c > 0;
      const onlyCol = r === 1 && c === 0;
      nodes.push({
        kind: 'rect',
        x: gx + c * cw,
        y: gy + r * ch,
        w: cw - 3,
        h: ch - 3,
        rx: 4,
        fill: both ? '#059669' : onlyRow ? '#BAE6FD' : onlyCol ? '#FDE68A' : '#FFFFFF',
        stroke: '#084F5A',
        strokeWidth: 1.4,
      });
      if (both) {
        nodes.push({ kind: 'text', x: gx + cw / 2, y: gy + ch / 2 + 5, text: '1/6', size: 16, weight: '700', fill: '#FFFFFF', anchor: 'middle' });
      }
    }
  }
  nodes.push({ kind: 'text', x: 165, y: 238, text: 'Overlap = 1 out of 6 equal parts', size: 12, weight: '700', fill: '#065F46', anchor: 'middle' });

  // Divider line
  nodes.push({ kind: 'line', x1: 320, y1: 32, x2: 320, y2: 244, stroke: '#CFE4E6', strokeWidth: 1.5, dash: '5 4' });

  // Right: 3 bars each split into 4 quarters
  [0, 1, 2].forEach((bar) => {
    const by = 60 + bar * 54;
    for (let q = 0; q < 4; q++) {
      nodes.push({
        kind: 'rect',
        x: 356 + q * 60,
        y: by,
        w: 56,
        h: 38,
        rx: 5,
        fill: '#E0F2FE',
        stroke: '#0284C7',
        strokeWidth: 1.5,
      });
      nodes.push({ kind: 'text', x: 384 + q * 60, y: by + 24, text: '1/4', size: 12, weight: '700', fill: '#0369A1', anchor: 'middle' });
    }
  });
  nodes.push({ kind: 'text', x: 475, y: 238, text: '3 wholes = 3 x 4 = 12 pieces', size: 12, weight: '700', fill: '#0369A1', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildCoordinatePlane(px?: number, py?: number): DiagramSpec {
  const isCustom = px !== undefined && py !== undefined;
  const safeX = Math.max(0, Math.min(8, Math.round(px ?? 6)));
  const safeY = Math.max(0, Math.min(6, Math.round(py ?? 3)));
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });

  const ox = 84;
  const oy = 222;
  const stepX = 36;
  const stepY = 28;

  // Grid lines
  for (let gx = 0; gx <= 8; gx++) {
    const x = ox + gx * stepX;
    nodes.push({ kind: 'line', x1: x, y1: 42, x2: x, y2: oy, stroke: gx === 0 ? '#084F5A' : '#DCEBEB', strokeWidth: gx === 0 ? 2.2 : 1 });
    nodes.push({ kind: 'text', x, y: oy + 16, text: `${gx}`, size: 11, weight: '700', fill: '#084F5A', anchor: 'middle' });
  }
  for (let gy = 0; gy <= 6; gy++) {
    const y = oy - gy * stepY;
    nodes.push({ kind: 'line', x1: ox, y1: y, x2: ox + 8 * stepX, y2: y, stroke: gy === 0 ? '#084F5A' : '#DCEBEB', strokeWidth: gy === 0 ? 2.2 : 1 });
    nodes.push({ kind: 'text', x: ox - 12, y: y + 4, text: `${gy}`, size: 11, weight: '700', fill: '#084F5A', anchor: 'end' });
  }

  nodes.push({ kind: 'text', x: ox + 8 * stepX + 14, y: oy + 4, text: 'X', size: 13, weight: '700', fill: '#0284C7', anchor: 'start' });
  nodes.push({ kind: 'text', x: ox, y: 32, text: 'Y', size: 13, weight: '700', fill: '#059669', anchor: 'middle' });

  if (!isCustom) {
    // Official Lesson Points: A(2, 5), B(6, 3), C(8, 1)
    const pts = [
      { label: 'A(2, 5)', x: 2, y: 5, color: '#0284C7' },
      { label: 'B(6, 3)', x: 6, y: 3, color: '#D97706' },
      { label: 'C(8, 1)', x: 8, y: 1, color: '#059669' },
    ];
    nodes.push({
      kind: 'line',
      x1: ox + 2 * stepX,
      y1: oy - 5 * stepY,
      x2: ox + 6 * stepX,
      y2: oy - 3 * stepY,
      stroke: '#0B6E7A',
      strokeWidth: 1.8,
      dash: '4 3',
    });
    nodes.push({
      kind: 'line',
      x1: ox + 6 * stepX,
      y1: oy - 3 * stepY,
      x2: ox + 8 * stepX,
      y2: oy - 1 * stepY,
      stroke: '#0B6E7A',
      strokeWidth: 1.8,
      dash: '4 3',
    });
    pts.forEach((p) => {
      const cx = ox + p.x * stepX;
      const cy = oy - p.y * stepY;
      nodes.push({ kind: 'circle', cx, cy, r: 6.5, fill: p.color, stroke: '#084F5A', strokeWidth: 1.8 });
      const alignLeft = p.x >= 7;
      nodes.push({
        kind: 'text',
        x: alignLeft ? cx - 9 : cx + 8,
        y: cy - 8,
        text: p.label,
        size: 11.5,
        weight: '700',
        fill: '#084F5A',
        anchor: alignLeft ? 'end' : 'start',
      });
    });
  } else {
    const tx = ox + safeX * stepX;
    const ty = oy - safeY * stepY;
    nodes.push({ kind: 'line', x1: tx, y1: oy, x2: tx, y2: ty, stroke: '#D97706', strokeWidth: 1.6, dash: '4 3' });
    nodes.push({ kind: 'line', x1: ox, y1: ty, x2: tx, y2: ty, stroke: '#D97706', strokeWidth: 1.6, dash: '4 3' });
    nodes.push({ kind: 'circle', cx: tx, cy: ty, r: 7, fill: '#F59E0B', stroke: '#084F5A', strokeWidth: 2 });
    const alignLeft = safeX >= 7;
    nodes.push({
      kind: 'text',
      x: alignLeft ? tx - 10 : tx + 10,
      y: ty - 8,
      text: `P(${safeX}, ${safeY})`,
      size: 12,
      weight: '700',
      fill: '#B45309',
      anchor: alignLeft ? 'end' : 'start',
    });
  }

  // Side explanation box
  nodes.push({ kind: 'rect', x: 420, y: 46, w: 192, h: 174, rx: 10, fill: '#FFFFFF', stroke: '#0B6E7A', strokeWidth: 1.4 });
  nodes.push({ kind: 'text', x: 516, y: 74, text: 'First Quadrant (x, y)', size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  nodes.push({
    kind: 'text',
    x: 516,
    y: 104,
    text: isCustom ? `Point P = (${safeX}, ${safeY})` : 'A(2,5)  B(6,3)  C(8,1)',
    size: 13.5,
    weight: '700',
    fill: '#D97706',
    anchor: 'middle',
  });
  nodes.push({ kind: 'text', x: 516, y: 134, text: `Move Right X = ${safeX}`, size: 12, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 516, y: 158, text: `Move Up Y = ${safeY}`, size: 12, weight: '700', fill: '#059669', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 516, y: 194, text: 'Origin O = (0, 0)', size: 11, weight: '400', fill: '#35565E', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildCuboidVolume(L = 5, W = 4, H = 3): DiagramSpec {
  const safeL = Math.max(1, Math.min(6, Math.round(L)));
  const safeW = Math.max(1, Math.min(5, Math.round(W)));
  const safeH = Math.max(1, Math.min(5, Math.round(H)));

  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({
    kind: 'text',
    x: 320,
    y: 34,
    text: `3D Volume Layers: V = ${safeL} x ${safeW} x ${safeH} = ${safeL * safeW * safeH} cubic units`,
    size: 14,
    weight: '700',
    fill: '#084F5A',
    anchor: 'middle',
  });

  // Isometric projection helper for unit cubes
  const u = 26;
  const dxW = 14;
  const dyW = -10;
  const originX = 110;
  const originY = 216;

  function drawUnitCube(ix: number, iy: number, iz: number) {
    const x = originX + ix * u + iy * dxW;
    const y = originY - iz * u + iy * dyW;
    // Front face
    nodes.push({ kind: 'rect', x, y: y - u, w: u, h: u, fill: '#E0F2FE', stroke: '#084F5A', strokeWidth: 1.1 });
    // Top face
    nodes.push({
      kind: 'polygon',
      points: `${x},${y - u} ${x + dxW},${y - u + dyW} ${x + u + dxW},${y - u + dyW} ${x + u},${y - u}`,
      fill: '#7DD3FC',
      stroke: '#084F5A',
      strokeWidth: 1.1,
    });
    // Right face
    nodes.push({
      kind: 'polygon',
      points: `${x + u},${y - u} ${x + u + dxW},${y - u + dyW} ${x + u + dxW},${y + dyW} ${x + u},${y}`,
      fill: '#0B6E7A',
      stroke: '#084F5A',
      strokeWidth: 1.1,
    });
  }

  // Painter's order: back-to-front (iy descending), bottom-to-top (iz ascending), left-to-right (ix ascending)
  for (let iz = 0; iz < safeH; iz++) {
    for (let iy = safeW - 1; iy >= 0; iy--) {
      for (let ix = 0; ix < safeL; ix++) {
        drawUnitCube(ix, iy, iz);
      }
    }
  }

  // Labels on cuboid
  nodes.push({ kind: 'text', x: originX + (safeL * u) / 2, y: 240, text: `L = ${safeL}`, size: 13, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: originX - 24, y: originY - (safeH * u) / 2, text: `H = ${safeH}`, size: 13, weight: '700', fill: '#059669', anchor: 'middle' });
  nodes.push({ kind: 'text', x: originX + safeL * u + safeW * dxW + 24, y: originY - safeW * 5, text: `W = ${safeW}`, size: 13, weight: '700', fill: '#D97706', anchor: 'start' });

  // Formula Card on right
  nodes.push({ kind: 'rect', x: 392, y: 64, w: 214, h: 162, rx: 10, fill: '#FFFFFF', stroke: '#0B6E7A', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 499, y: 92, text: `1 Layer = ${safeL} x ${safeW} = ${safeL * safeW}`, size: 13, weight: '700', fill: '#0284C7', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 499, y: 122, text: `Layers (H) = ${safeH}`, size: 13, weight: '700', fill: '#059669', anchor: 'middle' });
  nodes.push({ kind: 'line', x1: 420, y1: 140, x2: 578, y2: 140, stroke: '#CFE4E6', strokeWidth: 1.4 });
  nodes.push({ kind: 'text', x: 499, y: 170, text: `V = B x h = ${safeL * safeW} x ${safeH}`, size: 13, weight: '700', fill: '#084F5A', anchor: 'middle' });
  nodes.push({ kind: 'text', x: 499, y: 204, text: `Volume = ${safeL * safeW * safeH}`, size: 18, weight: '700', fill: '#0B6E7A', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

function buildPieChart(): DiagramSpec {
  const nodes: SvgNode[] = [];
  nodes.push({ kind: 'rect', x: 10, y: 10, w: 620, h: 250, rx: 14, fill: '#FAF7F0', stroke: '#CFE4E6', strokeWidth: 1.5 });
  nodes.push({ kind: 'text', x: 320, y: 34, text: 'Pie Chart Fractions (Total = 40 Students)', size: 15, weight: '700', fill: '#084F5A', anchor: 'middle' });

  const cx = 185;
  const cy = 145;
  const r = 84;
  const slices = [
    { label: '1/2 (20)', color: '#0B6E7A', angleStart: -Math.PI / 2, angleEnd: Math.PI / 2 },
    { label: '1/4 (10)', color: '#F59E0B', angleStart: Math.PI / 2, angleEnd: Math.PI },
    { label: '1/8 (5)', color: '#10B981', angleStart: Math.PI, angleEnd: (5 * Math.PI) / 4 },
    { label: '1/8 (5)', color: '#0284C7', angleStart: (5 * Math.PI) / 4, angleEnd: (3 * Math.PI) / 2 },
  ];

  slices.forEach((s) => {
    const x1 = cx + r * Math.cos(s.angleStart);
    const y1 = cy + r * Math.sin(s.angleStart);
    const x2 = cx + r * Math.cos(s.angleEnd);
    const y2 = cy + r * Math.sin(s.angleEnd);
    const largeArc = s.angleEnd - s.angleStart > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
    nodes.push({ kind: 'path', d, fill: s.color, stroke: '#FFFFFF', strokeWidth: 2 });

    const mid = (s.angleStart + s.angleEnd) / 2;
    const lx = cx + r * 0.62 * Math.cos(mid);
    const ly = cy + r * 0.62 * Math.sin(mid) + 4;
    nodes.push({ kind: 'text', x: lx, y: ly, text: s.label, size: 10.5, weight: '700', fill: '#FFFFFF', anchor: 'middle' });
  });

  // Legend
  nodes.push({ kind: 'rect', x: 335, y: 58, w: 268, h: 174, rx: 10, fill: '#FFFFFF', stroke: '#CFE4E6', strokeWidth: 1.4 });
  const legend = [
    { y: 88, color: '#0B6E7A', txt: 'Football: 1/2 = 50% = 20' },
    { y: 120, color: '#F59E0B', txt: 'Swimming: 1/4 = 25% = 10' },
    { y: 152, color: '#10B981', txt: 'Tennis: 1/8 = 12.5% = 5' },
    { y: 184, color: '#0284C7', txt: 'Basketball: 1/8 = 12.5% = 5' },
  ];
  legend.forEach((item) => {
    nodes.push({ kind: 'rect', x: 356, y: item.y - 12, w: 15, h: 15, rx: 4, fill: item.color });
    nodes.push({ kind: 'text', x: 382, y: item.y + 1, text: item.txt, size: 12.5, weight: '700', fill: '#084F5A', anchor: 'start' });
  });
  nodes.push({ kind: 'text', x: 468, y: 218, text: 'Sum = 1/2 + 1/4 + 1/8 + 1/8 = 1 Whole', size: 11, weight: '700', fill: '#0B6E7A', anchor: 'middle' });

  return { width: 640, height: 270, nodes };
}

export function getMathDiagramSpec(
  visualType: MathVisualType,
  params?: MathDiagramParams
): DiagramSpec {
  switch (visualType) {
    case 'place_value_decimal':
      return buildPlaceValueDecimal(params?.decimalDigits ?? '24.375');
    case 'factor_gcf_lcm':
      return buildFactorGcfLcm();
    case 'area_model_mult':
      return buildAreaModelMult(params?.factorA ?? 24, params?.factorB ?? 15);
    case 'division_partial':
      return buildDivisionPartial();
    case 'decimal_shift':
      return buildDecimalShift(params?.shiftMode ?? 'mul10');
    case 'order_operations':
      return buildOrderOperations();
    case 'fraction_bars':
      return buildFractionBars(
        params?.fracANum ?? 1,
        params?.fracADen ?? 3,
        params?.fracBNum ?? 1,
        params?.fracBDen ?? 4
      );
    case 'mixed_regroup':
      return buildMixedRegroup();
    case 'fraction_mult_div':
      return buildFractionMultDiv();
    case 'coordinate_plane':
      return buildCoordinatePlane(params?.coordX, params?.coordY);
    case 'cuboid_volume':
      return buildCuboidVolume(
        params?.cuboidL ?? 5,
        params?.cuboidW ?? 4,
        params?.cuboidH ?? 3
      );
    case 'pie_chart':
      return buildPieChart();
    default:
      return buildAreaModelMult();
  }
}

export function buildMathDiagramSvg(
  visualType: MathVisualType,
  params?: MathDiagramParams
): string {
  const spec = getMathDiagramSpec(visualType, params);
  const body = spec.nodes
    .map((n) => {
      if (n.kind === 'rect') {
        const op = n.opacity !== undefined ? ` fill-opacity="${n.opacity}"` : '';
        return `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx ?? 0}" fill="${n.fill}"${n.stroke ? ` stroke="${n.stroke}" stroke-width="${n.strokeWidth ?? 1}"` : ''}${op} />`;
      }
      if (n.kind === 'line') {
        const da = n.dash ? ` stroke-dasharray="${n.dash}"` : '';
        return `<line x1="${n.x1}" y1="${n.y1}" x2="${n.x2}" y2="${n.y2}" stroke="${n.stroke}" stroke-width="${n.strokeWidth ?? 1}"${da} />`;
      }
      if (n.kind === 'circle') {
        return `<circle cx="${n.cx}" cy="${n.cy}" r="${n.r}" fill="${n.fill}"${n.stroke ? ` stroke="${n.stroke}" stroke-width="${n.strokeWidth ?? 1}"` : ''} />`;
      }
      if (n.kind === 'polygon') {
        return `<polygon points="${n.points}" fill="${n.fill}"${n.stroke ? ` stroke="${n.stroke}" stroke-width="${n.strokeWidth ?? 1}"` : ''} />`;
      }
      if (n.kind === 'path') {
        return `<path d="${n.d}" fill="${n.fill}"${n.stroke ? ` stroke="${n.stroke}" stroke-width="${n.strokeWidth ?? 1}"` : ''} />`;
      }
      const escaped = n.text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<text x="${n.x}" y="${n.y}" font-family="DejaVu Sans, Arial, sans-serif" font-size="${n.size ?? 12}" font-weight="${n.weight ?? '400'}" fill="${n.fill ?? '#084F5A'}" text-anchor="${n.anchor ?? 'start'}">${escaped}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${spec.width} ${spec.height}" width="100%" style="max-width:640px;height:auto;display:block;margin:0 auto;">${body}</svg>`;
}

export const MathVisualDiagram: React.FC<{
  visualType: MathVisualType;
  caption?: string;
  params?: MathDiagramParams;
}> = ({ visualType, caption, params }) => {
  const spec = getMathDiagramSpec(visualType, params);

  return (
    <figure className="rounded-2xl bg-white dark:bg-[#0B1C22] border border-[#CFE4E6] dark:border-[#1E404C] p-3 sm:p-4 space-y-2.5">
      <div className="w-full overflow-x-auto" dir="ltr">
        <svg
          viewBox={`0 0 ${spec.width} ${spec.height}`}
          className="w-full max-w-[640px] mx-auto h-auto block"
          role="img"
          aria-label={caption ?? visualType}
        >
          {spec.nodes.map((n, idx) => {
            if (n.kind === 'rect') {
              return (
                <rect
                  key={idx}
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={n.rx ?? 0}
                  fill={n.fill}
                  fillOpacity={n.opacity}
                  stroke={n.stroke}
                  strokeWidth={n.strokeWidth ?? 1}
                />
              );
            }
            if (n.kind === 'line') {
              return (
                <line
                  key={idx}
                  x1={n.x1}
                  y1={n.y1}
                  x2={n.x2}
                  y2={n.y2}
                  stroke={n.stroke}
                  strokeWidth={n.strokeWidth ?? 1}
                  strokeDasharray={n.dash}
                />
              );
            }
            if (n.kind === 'circle') {
              return (
                <circle
                  key={idx}
                  cx={n.cx}
                  cy={n.cy}
                  r={n.r}
                  fill={n.fill}
                  stroke={n.stroke}
                  strokeWidth={n.strokeWidth ?? 1}
                />
              );
            }
            if (n.kind === 'polygon') {
              return (
                <polygon
                  key={idx}
                  points={n.points}
                  fill={n.fill}
                  stroke={n.stroke}
                  strokeWidth={n.strokeWidth ?? 1}
                />
              );
            }
            if (n.kind === 'path') {
              return (
                <path
                  key={idx}
                  d={n.d}
                  fill={n.fill}
                  stroke={n.stroke}
                  strokeWidth={n.strokeWidth ?? 1}
                />
              );
            }
            return (
              <text
                key={idx}
                x={n.x}
                y={n.y}
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize={n.size ?? 12}
                fontWeight={n.weight ?? '400'}
                fill={n.fill ?? '#084F5A'}
                textAnchor={n.anchor ?? 'start'}
              >
                {n.text}
              </text>
            );
          })}
        </svg>
      </div>
      {caption && (
        <figcaption
          dir="rtl"
          className="text-xs sm:text-sm font-bold text-[#0B6E7A] dark:text-[#7AD7DC] text-center"
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
