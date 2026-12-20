import React from 'react';
import type { ScienceDiagramKey } from '../data/scienceGrade5Data';
import type { SocialMapFocus } from '../data/socialGrade5Data';
import type { IctSimType } from '../data/ictGrade5Data';

export interface ScienceSimParams {
  sunlightLevel?: number;
  waterLevel?: number;
  temperatureC?: number;
  gravityScale?: number;
  removeProducers?: boolean;
}

export interface SocialMapOptions {
  showNileDelta?: boolean;
  showDeserts?: boolean;
  showMinerals?: boolean;
  showTradeRoutes?: boolean;
}

export interface IctDiagramParams {
  decimalValue?: number;
  useEthernet?: boolean;
}

/**
 * Pure ASCII/English SVG builders for WeasyPrint PDF generation
 * (Arabic prose & labels sit cleanly outside <svg> in HTML to preserve perfect Arabic ligatures).
 */
export function buildScienceDiagramSvg(
  diagramKey: ScienceDiagramKey,
  params: ScienceSimParams = {}
): string {
  if (diagramKey === 'plant_needs') {
    const sun = params.sunlightLevel ?? 80;
    const water = params.waterLevel ?? 75;
    const growth = Math.round((sun + water) / 2);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="460" height="240" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
      <rect x="0" y="0" width="460" height="240" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
      <circle cx="62" cy="52" r="24" fill="#F59E0B" opacity="${0.4 + (sun / 100) * 0.6}"/>
      <text x="62" y="56" font-size="11" font-weight="700" text-anchor="middle" fill="#78350F">SUN ${sun}%</text>
      <path d="M90 62 L185 95" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="5,4"/>
      <text x="132" y="70" font-size="10" font-weight="700" fill="#B45309">Light + CO2</text>
      <rect x="140" y="182" width="180" height="36" rx="8" fill="#92400E"/>
      <text x="230" y="204" font-size="11" font-weight="700" text-anchor="middle" fill="#FEF3C7">SOIL + H2O (${water}%)</text>
      <rect x="223" y="96" width="14" height="88" rx="4" fill="#059669"/>
      <line x1="227" y1="180" x2="227" y2="102" stroke="#38BDF8" stroke-width="3"/>
      <line x1="233" y1="102" x2="233" y2="180" stroke="#FDE68A" stroke-width="2.5"/>
      <ellipse cx="195" cy="110" rx="34" ry="15" transform="rotate(-18 195 110)" fill="#10B981"/>
      <ellipse cx="265" cy="110" rx="34" ry="15" transform="rotate(18 265 110)" fill="#10B981"/>
      <ellipse cx="230" cy="78" rx="28" ry="16" fill="#047857"/>
      <text x="230" y="82" font-size="10" font-weight="700" text-anchor="middle" fill="#FFFFFF">LEAF</text>
      <rect x="330" y="28" width="112" height="132" rx="10" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="1.5"/>
      <text x="386" y="48" font-size="10" font-weight="700" text-anchor="middle" fill="#065F46">VASCULAR FLOW</text>
      <text x="342" y="72" font-size="10" fill="#0284C7">Xylem UP: H2O</text>
      <text x="342" y="94" font-size="10" fill="#B45309">Phloem: Glucose</text>
      <text x="342" y="116" font-size="10" fill="#047857">Out: O2 Gas</text>
      <text x="342" y="140" font-size="11" font-weight="700" fill="#064E3B">Health: ${growth}%</text>
    </svg>`;
  }

  if (diagramKey === 'food_web') {
    const collapsed = Boolean(params.removeProducers);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 240" width="460" height="240" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
      <rect x="0" y="0" width="460" height="240" rx="14" fill="#F0FDF4" stroke="#059669" stroke-width="2"/>
      <circle cx="60" cy="120" r="28" fill="#F59E0B"/>
      <text x="60" y="124" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF">SUN</text>
      <line x1="90" y1="120" x2="128" y2="120" stroke="#059669" stroke-width="2.5"/>
      <rect x="130" y="94" width="84" height="52" rx="10" fill="${collapsed ? '#FEE2E2' : '#10B981'}" stroke="#047857" stroke-width="1.5"/>
      <text x="172" y="116" font-size="10" font-weight="700" text-anchor="middle" fill="${collapsed ? '#991B1B' : '#FFFFFF'}">PRODUCERS</text>
      <text x="172" y="132" font-size="9" text-anchor="middle" fill="${collapsed ? '#991B1B' : '#ECFDF5'}">${collapsed ? 'MISSING 0%' : 'Algae / Plants'}</text>
      <line x1="214" y1="108" x2="258" y2="66" stroke="#084F5A" stroke-width="2"/>
      <line x1="214" y1="132" x2="258" y2="174" stroke="#084F5A" stroke-width="2"/>
      <rect x="260" y="38" width="82" height="44" rx="9" fill="#E0F2FE" stroke="#0284C7"/>
      <text x="301" y="57" font-size="10" font-weight="700" text-anchor="middle" fill="#0369A1">PRIMARY</text>
      <text x="301" y="72" font-size="9" text-anchor="middle" fill="#0C4A6E">Fish / Rabbit</text>
      <rect x="260" y="156" width="82" height="44" rx="9" fill="#FEF3C7" stroke="#D97706"/>
      <text x="301" y="175" font-size="10" font-weight="700" text-anchor="middle" fill="#92400E">DECOMPOSER</text>
      <text x="301" y="190" font-size="9" text-anchor="middle" fill="#78350F">Fungi / Bacteria</text>
      <line x1="342" y1="60" x2="368" y2="112" stroke="#084F5A" stroke-width="2"/>
      <rect x="358" y="96" width="86" height="48" rx="9" fill="#EDE9FE" stroke="#6D28D9"/>
      <text x="401" y="117" font-size="10" font-weight="700" text-anchor="middle" fill="#5B21B6">APEX</text>
      <text x="401" y="132" font-size="9" text-anchor="middle" fill="#4C1D95">Hawk / Heron</text>
    </svg>`;
  }

  if (diagramKey === 'matter_states') {
    const temp = params.temperatureC ?? 25;
    const state = temp <= 0 ? 'SOLID' : temp < 100 ? 'LIQUID' : 'GAS';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 220" width="460" height="220" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
      <rect x="0" y="0" width="460" height="220" rx="14" fill="#F8FAFC" stroke="#0284C7" stroke-width="2"/>
      <rect x="20" y="34" width="124" height="148" rx="10" fill="${state === 'SOLID' ? '#E0F2FE' : '#FFFFFF'}" stroke="#0284C7" stroke-width="${state === 'SOLID' ? 3 : 1.5}"/>
      <text x="82" y="54" font-size="11" font-weight="700" text-anchor="middle" fill="#0369A1">SOLID (&lt;= 0 C)</text>
      <circle cx="58" cy="96" r="8" fill="#0284C7"/><circle cx="82" cy="96" r="8" fill="#0284C7"/><circle cx="106" cy="96" r="8" fill="#0284C7"/>
      <circle cx="58" cy="120" r="8" fill="#0284C7"/><circle cx="82" cy="120" r="8" fill="#0284C7"/><circle cx="106" cy="120" r="8" fill="#0284C7"/>
      <circle cx="58" cy="144" r="8" fill="#0284C7"/><circle cx="82" cy="144" r="8" fill="#0284C7"/><circle cx="106" cy="144" r="8" fill="#0284C7"/>
      <rect x="168" y="34" width="124" height="148" rx="10" fill="${state === 'LIQUID' ? '#CCFBF1' : '#FFFFFF'}" stroke="#0D9488" stroke-width="${state === 'LIQUID' ? 3 : 1.5}"/>
      <text x="230" y="54" font-size="11" font-weight="700" text-anchor="middle" fill="#0F766E">LIQUID (1-99 C)</text>
      <circle cx="196" cy="112" r="8" fill="#0D9488"/><circle cx="224" cy="122" r="8" fill="#0D9488"/><circle cx="256" cy="108" r="8" fill="#0D9488"/>
      <circle cx="204" cy="146" r="8" fill="#0D9488"/><circle cx="238" cy="150" r="8" fill="#0D9488"/><circle cx="268" cy="142" r="8" fill="#0D9488"/>
      <rect x="316" y="34" width="124" height="148" rx="10" fill="${state === 'GAS' ? '#FEF3C7' : '#FFFFFF'}" stroke="#D97706" stroke-width="${state === 'GAS' ? 3 : 1.5}"/>
      <text x="378" y="54" font-size="11" font-weight="700" text-anchor="middle" fill="#92400E">GAS (&gt;= 100 C)</text>
      <circle cx="342" cy="84" r="7" fill="#D97706"/><circle cx="408" cy="96" r="7" fill="#D97706"/><circle cx="364" cy="134" r="7" fill="#D97706"/>
      <circle cx="416" cy="156" r="7" fill="#D97706"/><circle cx="340" cy="160" r="7" fill="#D97706"/>
      <text x="230" y="204" font-size="11" font-weight="700" text-anchor="middle" fill="#0F172A">Current Temp: ${temp} C | State: ${state}</text>
    </svg>`;
  }

  if (diagramKey === 'earth_spheres') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 220" width="460" height="220" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
      <rect x="0" y="0" width="460" height="220" rx="14" fill="#F0F9FF" stroke="#0369A1" stroke-width="2"/>
      <circle cx="150" cy="74" r="46" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <text x="150" y="72" font-size="11" font-weight="700" text-anchor="middle" fill="#1E40AF">ATMOSPHERE</text>
      <text x="150" y="88" font-size="9" text-anchor="middle" fill="#1D4ED8">Air &amp; Winds</text>
      <circle cx="310" cy="74" r="46" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
      <text x="310" y="72" font-size="11" font-weight="700" text-anchor="middle" fill="#0F766E">HYDROSPHERE</text>
      <text x="310" y="88" font-size="9" text-anchor="middle" fill="#115E59">96.5% Salt / 3.5% Fresh</text>
      <circle cx="150" cy="154" r="46" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
      <text x="150" y="152" font-size="11" font-weight="700" text-anchor="middle" fill="#92400E">GEOSPHERE</text>
      <text x="150" y="168" font-size="9" text-anchor="middle" fill="#78350F">Rocks &amp; Soil</text>
      <circle cx="310" cy="154" r="46" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
      <text x="310" y="152" font-size="11" font-weight="700" text-anchor="middle" fill="#065F46">BIOSPHERE</text>
      <text x="310" y="168" font-size="9" text-anchor="middle" fill="#047857">Living Things</text>
      <line x1="196" y1="74" x2="264" y2="74" stroke="#0F172A" stroke-width="2"/>
      <line x1="196" y1="154" x2="264" y2="154" stroke="#0F172A" stroke-width="2"/>
      <line x1="150" y1="118" x2="150" y2="110" stroke="#0F172A" stroke-width="2"/>
      <line x1="310" y1="118" x2="310" y2="110" stroke="#0F172A" stroke-width="2"/>
    </svg>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 220" width="460" height="220" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
    <rect x="0" y="0" width="460" height="220" rx="14" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
    <ellipse cx="230" cy="110" rx="185" ry="74" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="5,4"/>
    <ellipse cx="230" cy="110" rx="115" ry="48" fill="none" stroke="#38BDF8" stroke-width="1.5"/>
    <circle cx="230" cy="110" r="28" fill="#F59E0B"/>
    <text x="230" y="114" font-size="11" font-weight="700" text-anchor="middle" fill="#FFFFFF">SUN</text>
    <circle cx="345" cy="110" r="11" fill="#0284C7"/>
    <circle cx="364" cy="98" r="4" fill="#E2E8F0"/>
    <text x="345" y="135" font-size="10" font-weight="700" text-anchor="middle" fill="#7DD3FC">EARTH (365.25d)</text>
    <circle cx="52" cy="110" r="8" fill="#F87171"/>
    <text x="72" y="142" font-size="9" font-weight="700" fill="#FCA5A5">Outer Orbit (Less Gravity)</text>
    <text x="230" y="202" font-size="10" font-weight="700" text-anchor="middle" fill="#FDE68A">Rotation: 24h Day/Night | Gravity Scale: ${(params.gravityScale ?? 1).toFixed(1)}x</text>
  </svg>`;
}

export function buildSocialMapSvg(
  focus: SocialMapFocus,
  options: SocialMapOptions = {}
): string {
  const showNile = options.showNileDelta ?? true;
  const showDeserts = options.showDeserts ?? true;
  const showMinerals = options.showMinerals ?? (focus === 'resources_minerals');
  const showTrade = options.showTradeRoutes ?? (focus === 'trade_routes');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 270" width="460" height="270" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
    <rect x="0" y="0" width="460" height="270" rx="14" fill="#F0F9FF" stroke="#B45309" stroke-width="2"/>
    <rect x="70" y="42" width="240" height="190" rx="8" fill="${showDeserts ? '#FEF3C7' : '#F8FAFC'}" stroke="#B45309" stroke-width="2"/>
    <polygon points="310,64 345,56 364,104 334,132 308,92" fill="${showDeserts ? '#FDE68A' : '#E2E8F0'}" stroke="#B45309" stroke-width="1.5"/>
    <text x="336" y="96" font-size="9" font-weight="700" text-anchor="middle" fill="#78350F">SINAI</text>
    <polygon points="348,118 408,228 360,232 308,118" fill="#BAE6FD" opacity="0.8"/>
    <text x="372" y="196" font-size="10" font-weight="700" text-anchor="middle" fill="#0369A1" transform="rotate(64 372 196)">RED SEA</text>
    <rect x="70" y="14" width="286" height="28" rx="6" fill="#BAE6FD"/>
    <text x="213" y="32" font-size="11" font-weight="700" text-anchor="middle" fill="#0369A1">MEDITERRANEAN SEA</text>
    ${
      showNile
        ? `<polygon points="212,44 264,44 238,88" fill="#86EFAC" stroke="#059669" stroke-width="1.5"/>
           <path d="M238,88 Q232,145 256,192 L248,232" fill="none" stroke="#0284C7" stroke-width="5"/>
           <path d="M238,88 Q232,145 256,192 L248,232" fill="none" stroke="#22C55E" stroke-width="10" opacity="0.28"/>
           <circle cx="240" cy="88" r="4.5" fill="#111827"/>
           <text x="216" y="90" font-size="9" font-weight="700" text-anchor="end" fill="#0F172A">CAIRO</text>
           <line x1="308" y1="48" x2="312" y2="96" stroke="#0284C7" stroke-width="3.5"/>
           <text x="304" y="68" font-size="8" font-weight="700" text-anchor="end" fill="#0369A1">SUEZ</text>
           <circle cx="250" cy="218" r="4.5" fill="#111827"/>
           <text x="236" y="220" font-size="9" font-weight="700" text-anchor="end" fill="#0F172A">ASWAN</text>`
        : ''
    }
    ${
      showMinerals
        ? `<circle cx="138" cy="116" r="6" fill="#7C3AED"/><text x="138" y="130" font-size="8" font-weight="700" text-anchor="middle" fill="#4C1D95">Fe (Bahariya)</text>
           <circle cx="294" cy="176" r="6" fill="#D97706"/><text x="294" y="190" font-size="8" font-weight="700" text-anchor="middle" fill="#92400E">Au (Sukari)</text>
           <circle cx="235" cy="208" r="6" fill="#EAB308"/><text x="210" y="206" font-size="8" font-weight="700" text-anchor="end" fill="#854D0E">Benban Solar</text>`
        : ''
    }
    ${
      showTrade
        ? `<path d="M225,44 Q200,26 162,24" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>
           <path d="M312,84 Q344,124 384,186" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/>
           <text x="120" y="26" font-size="9" font-weight="700" fill="#991B1B">Phoenicia / Med</text>
           <text x="382" y="152" font-size="9" font-weight="700" fill="#991B1B">Punt Route</text>`
        : ''
    }
    <g transform="translate(415,48)">
      <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#B45309" stroke-width="1.5"/>
      <polygon points="0,-13 -4,0 4,0" fill="#DC2626"/>
      <polygon points="0,13 -4,0 4,0" fill="#94A3B8"/>
      <text x="0" y="-15" font-size="8" font-weight="700" text-anchor="middle" fill="#0F172A">N</text>
    </g>
    <text x="150" y="168" font-size="10" font-weight="700" text-anchor="middle" fill="#92400E">WESTERN DESERT</text>
    <text x="285" y="142" font-size="9" font-weight="700" text-anchor="middle" fill="#92400E">EASTERN</text>
    <text x="230" y="256" font-size="10" font-weight="700" text-anchor="middle" fill="#0F172A">Egypt Geographic Compass (22N - 31.36N) | Scale 1:10M</text>
  </svg>`;
}

export function buildIctDiagramSvg(
  simType: IctSimType,
  params: IctDiagramParams = {}
): string {
  if (simType === 'binary' || simType === 'html') {
    const num = Math.max(0, Math.min(255, Math.round(params.decimalValue ?? 13)));
    const bits = num.toString(2).padStart(8, '0').split('');
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const boxes = bits
      .map((b, idx) => {
        const x = 26 + idx * 51;
        const active = b === '1';
        return `<rect x="${x}" y="68" width="44" height="58" rx="8" fill="${active ? '#0284C7' : '#F1F5F9'}" stroke="${active ? '#0369A1' : '#94A3B8'}" stroke-width="2"/>
          <text x="${x + 22}" y="58" font-size="10" font-weight="700" text-anchor="middle" fill="#475569">${weights[idx]}</text>
          <text x="${x + 22}" y="106" font-size="20" font-weight="800" text-anchor="middle" fill="${active ? '#FFFFFF' : '#334155'}">${b}</text>`;
      })
      .join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 180" width="460" height="180" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
      <rect x="0" y="0" width="460" height="180" rx="14" fill="#F8FAFC" stroke="#0284C7" stroke-width="2"/>
      <text x="230" y="30" font-size="12" font-weight="700" text-anchor="middle" fill="#0F172A">8-BIT BINARY REGISTER: DECIMAL ${num} = ${bits.join('')}</text>
      ${boxes}
      <text x="230" y="156" font-size="10" font-weight="700" text-anchor="middle" fill="#0369A1">1 Byte = 8 Bits (Power of 2 Place Values)</text>
    </svg>`;
  }

  const ethernet = params.useEthernet ?? true;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 200" width="460" height="200" style="font-family: 'DejaVu Sans', sans-serif; direction: ltr;">
    <rect x="0" y="0" width="460" height="200" rx="14" fill="#F8FAFC" stroke="#0891B2" stroke-width="2"/>
    <rect x="26" y="70" width="90" height="56" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
    <text x="71" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="#0369A1">PC / LAB</text>
    <text x="71" y="112" font-size="9" text-anchor="middle" fill="#0C4A6E">Local Device</text>
    <line x1="116" y1="98" x2="188" y2="98" stroke="${ethernet ? '#059669' : '#F59E0B'}" stroke-width="${ethernet ? '4' : '2'}" ${ethernet ? '' : 'stroke-dasharray="5,4"'}/>
    <text x="152" y="88" font-size="9" font-weight="700" text-anchor="middle" fill="${ethernet ? '#047857' : '#B45309'}">${ethernet ? 'ETHERNET (Fast)' : 'Wi-Fi (Wireless)'}</text>
    <rect x="190" y="64" width="84" height="68" rx="10" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
    <text x="232" y="96" font-size="11" font-weight="700" text-anchor="middle" fill="#0F766E">ROUTER</text>
    <text x="232" y="114" font-size="9" text-anchor="middle" fill="#115E59">LAN Gateway</text>
    <line x1="274" y1="98" x2="342" y2="98" stroke="#6366F1" stroke-width="3"/>
    <rect x="342" y="68" width="92" height="60" rx="22" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.8"/>
    <text x="388" y="96" font-size="10" font-weight="700" text-anchor="middle" fill="#5B21B6">WAN / WEB</text>
    <text x="388" y="112" font-size="9" text-anchor="middle" fill="#4C1D95">EKB (.eg)</text>
    <text x="230" y="176" font-size="10" font-weight="700" text-anchor="middle" fill="#334155">LAN (Home/School Network) --&gt; Router --&gt; WAN (Global Internet)</text>
  </svg>`;
}

export const ScienceVisualDiagram: React.FC<{
  diagramKey: ScienceDiagramKey;
  params?: ScienceSimParams;
  caption?: string;
}> = ({ diagramKey, params = {}, caption }) => {
  if (diagramKey === 'plant_needs') {
    const sun = params.sunlightLevel ?? 80;
    const water = params.waterLevel ?? 75;
    const health = Math.round((sun + water) / 2);
    return (
      <figure className="space-y-2">
        <svg viewBox="0 0 460 230" className="w-full h-auto rounded-xl border border-[#A7F3D0] dark:border-[#1E6B52] bg-[#ECFDF5] dark:bg-[#0D2821]" style={{ direction: 'ltr' }}>
          <circle cx="62" cy="52" r="24" fill="#F59E0B" opacity={0.4 + (sun / 100) * 0.6} />
          <text x="62" y="56" fontSize="11" fontWeight="700" textAnchor="middle" fill="#78350F">SUN {sun}%</text>
          <path d="M90 62 L185 95" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="5,4" />
          <text x="132" y="70" fontSize="10" fontWeight="700" fill="#B45309">Light + CO₂</text>
          <rect x="140" y="178" width="180" height="36" rx="8" fill="#78350F" />
          <text x="230" y="200" fontSize="11" fontWeight="700" textAnchor="middle" fill="#FEF3C7">SOIL + WATER ({water}%)</text>
          <rect x="223" y="92" width="14" height="88" rx="4" fill="#059669" />
          <line x1="227" y1="174" x2="227" y2="98" stroke="#38BDF8" strokeWidth="3" />
          <line x1="233" y1="98" x2="233" y2="174" stroke="#FDE68A" strokeWidth="2.5" />
          <ellipse cx="195" cy="108" rx="34" ry="15" transform="rotate(-18 195 108)" fill="#10B981" />
          <ellipse cx="265" cy="108" rx="34" ry="15" transform="rotate(18 265 108)" fill="#10B981" />
          <ellipse cx="230" cy="76" rx="28" ry="16" fill="#047857" />
          <text x="230" y="80" fontSize="10" fontWeight="700" textAnchor="middle" fill="#FFFFFF">LEAF</text>
          <rect x="330" y="24" width="114" height="132" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
          <text x="387" y="44" fontSize="10" fontWeight="700" textAnchor="middle" fill="#065F46">PLANT FLOW</text>
          <text x="342" y="68" fontSize="10" fill="#0284C7">Xylem UP: Water</text>
          <text x="342" y="90" fontSize="10" fill="#B45309">Phloem: Glucose</text>
          <text x="342" y="112" fontSize="10" fill="#047857">Out: O₂ Gas</text>
          <text x="342" y="138" fontSize="11" fontWeight="700" fill="#064E3B">Vitality: {health}%</text>
        </svg>
        {caption && <figcaption className="text-xs text-[#274F57] dark:text-[#B4D3D8]">{caption}</figcaption>}
      </figure>
    );
  }

  if (diagramKey === 'food_web') {
    const collapsed = Boolean(params.removeProducers);
    return (
      <figure className="space-y-2">
        <svg viewBox="0 0 460 230" className="w-full h-auto rounded-xl border border-[#A7F3D0] dark:border-[#1E6B52] bg-[#F0FDF4] dark:bg-[#0D241E]" style={{ direction: 'ltr' }}>
          <circle cx="60" cy="115" r="28" fill="#F59E0B" />
          <text x="60" y="119" fontSize="11" fontWeight="700" textAnchor="middle" fill="#FFFFFF">SUN</text>
          <line x1="90" y1="115" x2="128" y2="115" stroke="#059669" strokeWidth="2.5" />
          <rect x="130" y="89" width="84" height="52" rx="10" fill={collapsed ? '#FEE2E2' : '#10B981'} stroke="#047857" strokeWidth="1.5" />
          <text x="172" y="111" fontSize="10" fontWeight="700" textAnchor="middle" fill={collapsed ? '#991B1B' : '#FFFFFF'}>PRODUCERS</text>
          <text x="172" y="127" fontSize="9" textAnchor="middle" fill={collapsed ? '#991B1B' : '#ECFDF5'}>{collapsed ? 'REMOVED 0%' : 'Plants / Algae'}</text>
          <line x1="214" y1="103" x2="258" y2="62" stroke="#084F5A" strokeWidth="2" />
          <line x1="214" y1="127" x2="258" y2="168" stroke="#084F5A" strokeWidth="2" />
          <rect x="260" y="34" width="84" height="44" rx="9" fill="#E0F2FE" stroke="#0284C7" />
          <text x="302" y="53" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0369A1">PRIMARY</text>
          <text x="302" y="68" fontSize="9" textAnchor="middle" fill="#0C4A6E">{collapsed ? 'Starving' : 'Fish / Rabbit'}</text>
          <rect x="260" y="152" width="84" height="44" rx="9" fill="#FEF3C7" stroke="#D97706" />
          <text x="302" y="171" fontSize="10" fontWeight="700" textAnchor="middle" fill="#92400E">DECOMPOSER</text>
          <text x="302" y="186" fontSize="9" textAnchor="middle" fill="#78350F">Fungi / Bacteria</text>
          <line x1="344" y1="56" x2="370" y2="108" stroke="#084F5A" strokeWidth="2" />
          <rect x="358" y="92" width="88" height="48" rx="9" fill="#EDE9FE" stroke="#6D28D9" />
          <text x="402" y="113" fontSize="10" fontWeight="700" textAnchor="middle" fill="#5B21B6">APEX</text>
          <text x="402" y="128" fontSize="9" textAnchor="middle" fill="#4C1D95">{collapsed ? 'Migrates Out' : 'Hawk / Heron'}</text>
        </svg>
        {caption && <figcaption className="text-xs text-[#274F57] dark:text-[#B4D3D8]">{caption}</figcaption>}
      </figure>
    );
  }

  if (diagramKey === 'matter_states') {
    const temp = params.temperatureC ?? 25;
    const state = temp <= 0 ? 'SOLID' : temp < 100 ? 'LIQUID' : 'GAS';
    return (
      <figure className="space-y-2">
        <svg viewBox="0 0 460 215" className="w-full h-auto rounded-xl border border-[#BAE6FD] dark:border-[#1E404C] bg-[#F8FAFC] dark:bg-[#0B1C24]" style={{ direction: 'ltr' }}>
          <rect x="20" y="28" width="124" height="145" rx="10" fill={state === 'SOLID' ? '#E0F2FE' : '#FFFFFF'} stroke="#0284C7" strokeWidth={state === 'SOLID' ? 3 : 1.5} />
          <text x="82" y="48" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0369A1">SOLID (≤ 0°C)</text>
          <circle cx="58" cy="88" r="8" fill="#0284C7" /><circle cx="82" cy="88" r="8" fill="#0284C7" /><circle cx="106" cy="88" r="8" fill="#0284C7" />
          <circle cx="58" cy="112" r="8" fill="#0284C7" /><circle cx="82" cy="112" r="8" fill="#0284C7" /><circle cx="106" cy="112" r="8" fill="#0284C7" />
          <circle cx="58" cy="136" r="8" fill="#0284C7" /><circle cx="82" cy="136" r="8" fill="#0284C7" /><circle cx="106" cy="136" r="8" fill="#0284C7" />
          <rect x="168" y="28" width="124" height="145" rx="10" fill={state === 'LIQUID' ? '#CCFBF1' : '#FFFFFF'} stroke="#0D9488" strokeWidth={state === 'LIQUID' ? 3 : 1.5} />
          <text x="230" y="48" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0F766E">LIQUID (1–99°C)</text>
          <circle cx="196" cy="105" r="8" fill="#0D9488" /><circle cx="224" cy="116" r="8" fill="#0D9488" /><circle cx="256" cy="102" r="8" fill="#0D9488" />
          <circle cx="204" cy="140" r="8" fill="#0D9488" /><circle cx="238" cy="144" r="8" fill="#0D9488" /><circle cx="268" cy="136" r="8" fill="#0D9488" />
          <rect x="316" y="28" width="124" height="145" rx="10" fill={state === 'GAS' ? '#FEF3C7' : '#FFFFFF'} stroke="#D97706" strokeWidth={state === 'GAS' ? 3 : 1.5} />
          <text x="378" y="48" fontSize="11" fontWeight="700" textAnchor="middle" fill="#92400E">GAS (≥ 100°C)</text>
          <circle cx="342" cy="78" r="7" fill="#D97706" /><circle cx="408" cy="90" r="7" fill="#D97706" /><circle cx="364" cy="128" r="7" fill="#D97706" />
          <circle cx="416" cy="150" r="7" fill="#D97706" /><circle cx="340" cy="154" r="7" fill="#D97706" />
          <text x="230" y="196" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0284C7">Temp: {temp}°C | Active Phase: {state}</text>
        </svg>
        {caption && <figcaption className="text-xs text-[#274F57] dark:text-[#B4D3D8]">{caption}</figcaption>}
      </figure>
    );
  }

  if (diagramKey === 'earth_spheres') {
    return (
      <figure className="space-y-2">
        <svg viewBox="0 0 460 220" className="w-full h-auto rounded-xl border border-[#BAE6FD] dark:border-[#1E404C] bg-[#F0F9FF] dark:bg-[#0B1C24]" style={{ direction: 'ltr' }}>
          <circle cx="150" cy="70" r="45" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="150" y="68" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1E40AF">ATMOSPHERE</text>
          <text x="150" y="84" fontSize="9" textAnchor="middle" fill="#1D4ED8">Winds &amp; Oxygen</text>
          <circle cx="310" cy="70" r="45" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
          <text x="310" y="68" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0F766E">HYDROSPHERE</text>
          <text x="310" y="84" fontSize="9" textAnchor="middle" fill="#115E59">96.5% Salt | 3.5% Fresh</text>
          <circle cx="150" cy="152" r="45" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <text x="150" y="150" fontSize="11" fontWeight="700" textAnchor="middle" fill="#92400E">GEOSPHERE</text>
          <text x="150" y="166" fontSize="9" textAnchor="middle" fill="#78350F">Rocks &amp; Soil</text>
          <circle cx="310" cy="152" r="45" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <text x="310" y="150" fontSize="11" fontWeight="700" textAnchor="middle" fill="#065F46">BIOSPHERE</text>
          <text x="310" y="166" fontSize="9" textAnchor="middle" fill="#047857">Plants &amp; Animals</text>
          <line x1="196" y1="70" x2="264" y2="70" stroke="#0284C7" strokeWidth="2" />
          <line x1="196" y1="152" x2="264" y2="152" stroke="#0284C7" strokeWidth="2" />
        </svg>
        {caption && <figcaption className="text-xs text-[#274F57] dark:text-[#B4D3D8]">{caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className="space-y-2">
      <svg viewBox="0 0 460 215" className="w-full h-auto rounded-xl border border-[#38BDF8] bg-[#0F172A]" style={{ direction: 'ltr' }}>
        <ellipse cx="230" cy="105" rx="185" ry="70" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="5,4" />
        <ellipse cx="230" cy="105" rx="115" ry="46" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
        <circle cx="230" cy="105" r="26" fill="#F59E0B" />
        <text x="230" y="109" fontSize="11" fontWeight="700" textAnchor="middle" fill="#FFFFFF">SUN</text>
        <circle cx="345" cy="105" r="11" fill="#0284C7" />
        <circle cx="364" cy="92" r="4" fill="#E2E8F0" />
        <text x="345" y="130" fontSize="10" fontWeight="700" textAnchor="middle" fill="#7DD3FC">EARTH (365.25d)</text>
        <circle cx="52" cy="105" r="8" fill="#F87171" />
        <text x="90" y="138" fontSize="9" fontWeight="700" fill="#FCA5A5">Outer Planet (Weaker Gravity)</text>
        <text x="230" y="198" fontSize="10" fontWeight="700" textAnchor="middle" fill="#FDE68A">
          Axis Rotation: 24h | Relative Gravity: {(params.gravityScale ?? 1).toFixed(1)}x
        </text>
      </svg>
      {caption && <figcaption className="text-xs text-[#274F57] dark:text-[#B4D3D8]">{caption}</figcaption>}
    </figure>
  );
};

export const SocialMapDiagram: React.FC<{
  focus: SocialMapFocus;
  options?: SocialMapOptions;
  onSelectRegion?: (region: string) => void;
}> = ({ focus, options = {}, onSelectRegion }) => {
  const showNile = options.showNileDelta ?? true;
  const showDeserts = options.showDeserts ?? true;
  const showMinerals = options.showMinerals ?? (focus === 'resources_minerals');
  const showTrade = options.showTradeRoutes ?? (focus === 'trade_routes');

  return (
    <svg viewBox="0 0 460 270" className="w-full h-auto rounded-xl border border-[#D97706]/50 bg-[#F0F9FF] dark:bg-[#0D2029]" style={{ direction: 'ltr' }}>
      <rect x="70" y="42" width="240" height="190" rx="8" fill={showDeserts ? '#FEF3C7' : '#F8FAFC'} stroke="#B45309" strokeWidth="2" />
      <polygon
        points="310,64 345,56 364,104 334,132 308,92"
        fill={showDeserts ? '#FDE68A' : '#E2E8F0'}
        stroke="#B45309"
        strokeWidth="1.5"
        className={onSelectRegion ? 'cursor-pointer hover:opacity-80' : undefined}
        onClick={() => onSelectRegion?.('sinai')}
      />
      <text x="336" y="96" fontSize="9" fontWeight="700" textAnchor="middle" fill="#78350F">SINAI</text>
      <polygon points="348,118 408,228 360,232 308,118" fill="#BAE6FD" opacity="0.85" />
      <text x="372" y="196" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0369A1" transform="rotate(64 372 196)">RED SEA</text>
      <rect x="70" y="14" width="286" height="28" rx="6" fill="#BAE6FD" />
      <text x="213" y="32" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0369A1">MEDITERRANEAN SEA</text>
      {showNile && (
        <g>
          <polygon
            points="212,44 264,44 238,88"
            fill="#86EFAC"
            stroke="#059669"
            strokeWidth="1.5"
            className={onSelectRegion ? 'cursor-pointer hover:opacity-80' : undefined}
            onClick={() => onSelectRegion?.('delta')}
          />
          <path d="M238,88 Q232,145 256,192 L248,232" fill="none" stroke="#0284C7" strokeWidth="5" />
          <path d="M238,88 Q232,145 256,192 L248,232" fill="none" stroke="#22C55E" strokeWidth="10" opacity="0.28" />
          <circle cx="240" cy="88" r="4.5" fill="#111827" />
          <text x="216" y="90" fontSize="9" fontWeight="700" textAnchor="end" fill="#0F172A">CAIRO</text>
          <line x1="308" y1="48" x2="312" y2="96" stroke="#0284C7" strokeWidth="3.5" />
          <text x="304" y="68" fontSize="8" fontWeight="700" textAnchor="end" fill="#0369A1">SUEZ</text>
          <circle cx="250" cy="218" r="4.5" fill="#111827" />
          <text x="236" y="220" fontSize="9" fontWeight="700" textAnchor="end" fill="#0F172A">ASWAN</text>
        </g>
      )}
      {showMinerals && (
        <g>
          <circle cx="138" cy="116" r="6" fill="#7C3AED" />
          <text x="138" y="130" fontSize="8" fontWeight="700" textAnchor="middle" fill="#4C1D95">Fe (Bahariya)</text>
          <circle cx="294" cy="176" r="6" fill="#D97706" />
          <text x="294" y="190" fontSize="8" fontWeight="700" textAnchor="middle" fill="#92400E">Au (Sukari)</text>
          <circle cx="235" cy="208" r="6" fill="#EAB308" />
          <text x="210" y="206" fontSize="8" fontWeight="700" textAnchor="end" fill="#854D0E">Benban Solar</text>
        </g>
      )}
      {showTrade && (
        <g>
          <path d="M225,44 Q200,26 162,24" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4,3" />
          <path d="M312,84 Q344,124 384,186" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="4,3" />
          <text x="120" y="26" fontSize="9" fontWeight="700" fill="#991B1B">Med / Phoenicia</text>
          <text x="382" y="152" fontSize="9" fontWeight="700" fill="#991B1B">Punt Route</text>
        </g>
      )}
      <g transform="translate(415,48)">
        <circle cx="0" cy="0" r="18" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.5" />
        <polygon points="0,-13 -4,0 4,0" fill="#DC2626" />
        <polygon points="0,13 -4,0 4,0" fill="#94A3B8" />
        <text x="0" y="-15" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F172A">N</text>
      </g>
      <text
        x="150"
        y="168"
        fontSize="10"
        fontWeight="700"
        textAnchor="middle"
        fill="#92400E"
        className={onSelectRegion ? 'cursor-pointer' : undefined}
        onClick={() => onSelectRegion?.('western')}
      >
        WESTERN DESERT
      </text>
      <text
        x="285"
        y="142"
        fontSize="9"
        fontWeight="700"
        textAnchor="middle"
        fill="#92400E"
        className={onSelectRegion ? 'cursor-pointer' : undefined}
        onClick={() => onSelectRegion?.('eastern')}
      >
        EASTERN
      </text>
      <text x="230" y="256" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0369A1">
        Egypt Compass Map (22°N – 31°36'N) · Click Regions to Inspect
      </text>
    </svg>
  );
};

export const IctDiagramVisual: React.FC<{
  simType: IctSimType;
  params?: IctDiagramParams;
}> = ({ simType, params = {} }) => {
  if (simType === 'binary' || simType === 'html') {
    const num = Math.max(0, Math.min(255, Math.round(params.decimalValue ?? 13)));
    const bits = num.toString(2).padStart(8, '0').split('');
    const weights = [128, 64, 32, 16, 8, 4, 2, 1];
    return (
      <svg viewBox="0 0 460 175" className="w-full h-auto rounded-xl border border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1C24]" style={{ direction: 'ltr' }}>
        <text x="230" y="28" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0284C7">
          8-BIT BINARY REGISTER: {num} = {bits.join('')}
        </text>
        {bits.map((b, idx) => {
          const x = 26 + idx * 51;
          const active = b === '1';
          return (
            <g key={weights[idx]}>
              <text x={x + 22} y="54" fontSize="10" fontWeight="700" textAnchor="middle" fill="#64748B">
                {weights[idx]}
              </text>
              <rect
                x={x}
                y="62"
                width="44"
                height="56"
                rx="8"
                fill={active ? '#0284C7' : '#E2E8F0'}
                stroke={active ? '#0369A1' : '#94A3B8'}
                strokeWidth="2"
              />
              <text
                x={x + 22}
                y="98"
                fontSize="20"
                fontWeight="800"
                textAnchor="middle"
                fill={active ? '#FFFFFF' : '#334155'}
              >
                {b}
              </text>
            </g>
          );
        })}
        <text x="230" y="150" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0369A1">
          1 Byte = 8 Bits (On = 1, Off = 0)
        </text>
      </svg>
    );
  }

  const ethernet = params.useEthernet ?? true;
  return (
    <svg viewBox="0 0 460 190" className="w-full h-auto rounded-xl border border-[#38BDF8] bg-[#F8FAFC] dark:bg-[#0B1C24]" style={{ direction: 'ltr' }}>
      <rect x="26" y="64" width="90" height="56" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
      <text x="71" y="90" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0369A1">PC / LAB</text>
      <text x="71" y="106" fontSize="9" textAnchor="middle" fill="#0C4A6E">Local Device</text>
      <line
        x1="116"
        y1="92"
        x2="188"
        y2="92"
        stroke={ethernet ? '#059669' : '#F59E0B'}
        strokeWidth={ethernet ? 4 : 2}
        strokeDasharray={ethernet ? undefined : '5,4'}
      />
      <text x="152" y="82" fontSize="9" fontWeight="700" textAnchor="middle" fill={ethernet ? '#047857' : '#B45309'}>
        {ethernet ? 'ETHERNET (Fast)' : 'Wi-Fi (Wireless)'}
      </text>
      <rect x="190" y="58" width="84" height="68" rx="10" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
      <text x="232" y="90" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0F766E">ROUTER</text>
      <text x="232" y="108" fontSize="9" textAnchor="middle" fill="#115E59">LAN Gateway</text>
      <line x1="274" y1="92" x2="342" y2="92" stroke="#6366F1" strokeWidth="3" />
      <rect x="342" y="62" width="92" height="60" rx="22" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.8" />
      <text x="388" y="90" fontSize="10" fontWeight="700" textAnchor="middle" fill="#5B21B6">WAN / WEB</text>
      <text x="388" y="106" fontSize="9" textAnchor="middle" fill="#4C1D95">EKB (.eg)</text>
      <text x="230" y="166" fontSize="10" fontWeight="700" textAnchor="middle" fill="#0284C7">
        LAN (Home / School) → Router → WAN (Global Internet)
      </text>
    </svg>
  );
};
