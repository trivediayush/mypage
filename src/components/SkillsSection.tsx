import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { skillDomains, skills, type SkillDomain, type SkillId } from '../data/portfolio';
import { countUniqueSkills, filterSkillsByDomain, formatInlineMetadata } from '../utils/portfolioLogic';
import {
  RADAR_CENTER,
  RADAR_SIZE,
  SKILL_DETAILS,
  STACK_LAYERS,
  computeActiveLinks,
  computeOrbitalNodes,
  getLayerMeta,
  groupSkillsByLayer,
  pickFallbackSkillId,
} from '../utils/skillsTopology';
import { SkillIcon } from './SkillIcon';
import { KineticReveal } from './MotionChoreography';

const DEGREE_TICKS = Array.from({ length: 24 }, (_, idx) => idx * 15);

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomain>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<SkillId>('kubernetes');
  const [hoveredSkillId, setHoveredSkillId] = useState<SkillId | null>(null);
  const prefersReduced = useReducedMotion();

  const totalUnique = countUniqueSkills(skills);
  const filteredSkills = useMemo(
    () => filterSkillsByDomain(skills, selectedDomain),
    [selectedDomain]
  );

  const orbitalNodes = useMemo(
    () => computeOrbitalNodes(skills, selectedDomain),
    [selectedDomain]
  );

  const layerGroups = useMemo(() => groupSkillsByLayer(skills), []);

  const activeSkillId = hoveredSkillId ?? selectedSkillId;
  const activeNode =
    orbitalNodes.find((n) => n.skill.id === activeSkillId) ?? orbitalNodes[0];
  const activeSkill = activeNode.skill;
  const activeDetail = SKILL_DETAILS[activeSkill.id];
  const activeLayer = getLayerMeta(activeDetail.layer);

  const activeLinks = useMemo(
    () => computeActiveLinks(activeSkill.id, orbitalNodes),
    [activeSkill.id, orbitalNodes]
  );

  const relatedIdsSet = useMemo(
    () => new Set(activeDetail.relatedIds),
    [activeDetail.relatedIds]
  );

  const handleDomainChange = (domain: SkillDomain) => {
    setSelectedDomain(domain);
    setHoveredSkillId(null);
    setSelectedSkillId((prev) => pickFallbackSkillId(skills, prev, domain));
  };

  const handleJumpToSkill = (id: SkillId) => {
    const target = skills.find((s) => s.id === id);
    if (!target) return;
    if (selectedDomain !== 'All' && target.domain !== selectedDomain) {
      setSelectedDomain('All');
    }
    setSelectedSkillId(id);
    setHoveredSkillId(null);
  };

  return (
    <section
      id="skills"
      className="bg-[var(--canvas)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Clean editorial header + single-line animated domain filter bar */}
        <div className="flex flex-col gap-6 border-b border-[var(--line)] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold text-[var(--coral)]">
              Technical Stack · {totalUnique} Tools · 3 Layers
            </p>
            <KineticReveal>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
                Tools operated in production.
              </h2>
            </KineticReveal>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by domain"
            className="grid grid-cols-4 sm:flex sm:flex-wrap items-center border border-[var(--line)] bg-[var(--surface)] lg:flex-nowrap lg:shrink-0"
          >
            {skillDomains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleDomainChange(domain)}
                  className={`relative px-1.5 py-2.5 text-[11px] sm:px-3 sm:py-2 sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--coral)] ${
                    active
                      ? 'text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-domain-indicator"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 bg-[#24141D] dark:bg-[#FF5436]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{domain}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chamfered futuristic warm-plum orchestration console (zero glass, zero tilt, zero blue/green/black) */}
        <div className="mt-10 chamfer-shadow-warm">
          <div className="chamfer-frame-dark">
            <div className="chamfer-panel overflow-hidden bg-[#21121A] text-[#FAF3ED]">
              {/* Top console datum strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FFE4B8]/14 bg-[#180D13] px-5 py-3 md:px-7">
                <div className="flex items-center gap-3 font-mono text-[11px] font-semibold text-[#FFE4B8]/90">
                  <span className="inline-block h-2 w-2 rotate-45 bg-[#FF5A36]" aria-hidden="true" />
                  <span>Production Stack Topology</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] text-[#E6D4C6]/75">
                  {STACK_LAYERS.map((layer) => (
                    <span
                      key={layer.id}
                      className={`tabular-nums transition-colors ${
                        activeLayer.id === layer.id ? 'text-[#FFE4B8] font-semibold' : ''
                      }`}
                    >
                      {layer.index} {layer.shortLabel}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* DESKTOP LEFT: Interactive Orbital Stack Constellation (lg+) */}
                <div className="hidden lg:flex lg:col-span-7 items-center justify-center p-7 xl:p-9 relative">
                  {/* Subtle concentric warm architectural backdrop radial */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 50%, rgba(255, 90, 54, 0.14) 0%, rgba(217, 27, 92, 0.05) 38%, transparent 70%)',
                    }}
                  />

                  <div
                    className="relative aspect-square w-full max-w-[590px]"
                    data-testid="skills-orbital-radar"
                    data-active-skill={activeSkill.id}
                  >
                    {/* Base SVG rings, axes, live signal links, and rotating aperture */}
                    <svg
                      viewBox={`0 0 ${RADAR_SIZE} ${RADAR_SIZE}`}
                      className="h-full w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="radar-link-primary" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFE4B8" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#FF5436" stopOpacity="0.85" />
                        </linearGradient>
                        <linearGradient id="radar-beam" x1="0%" y1="50%" x2="100%" y2="50%">
                          <stop offset="0%" stopColor="#FF5436" stopOpacity="0.06" />
                          <stop offset="100%" stopColor="#FFE4B8" stopOpacity="0.58" />
                        </linearGradient>
                      </defs>

                      {/* Crosshair datum axes */}
                      <line
                        x1={RADAR_CENTER}
                        y1={16}
                        x2={RADAR_CENTER}
                        y2={RADAR_SIZE - 16}
                        stroke="#FFE4B8"
                        strokeOpacity="0.08"
                        strokeDasharray="3 6"
                      />
                      <line
                        x1={16}
                        y1={RADAR_CENTER}
                        x2={RADAR_SIZE - 16}
                        y2={RADAR_CENTER}
                        stroke="#FFE4B8"
                        strokeOpacity="0.08"
                        strokeDasharray="3 6"
                      />

                      {/* Concentric machined layer rings */}
                      {STACK_LAYERS.map((layer) => {
                        const isLayerFocused = activeLayer.id === layer.id;
                        return (
                          <g key={layer.id}>
                            <circle
                              cx={RADAR_CENTER}
                              cy={RADAR_CENTER}
                              r={layer.radius}
                              fill="none"
                              stroke={isLayerFocused ? '#FF784E' : '#FFE4B8'}
                              strokeOpacity={isLayerFocused ? 0.52 : 0.16}
                              strokeWidth={isLayerFocused ? 1.4 : 1}
                              strokeDasharray={layer.index === '02' ? '8 6' : undefined}
                            />
                            <text
                              x={RADAR_CENTER + 6}
                              y={RADAR_CENTER - layer.radius - 6}
                              fill={isLayerFocused ? '#FFE4B8' : '#E6D4C6'}
                              fillOpacity={isLayerFocused ? 0.92 : 0.42}
                              fontSize="9"
                              fontFamily="JetBrains Mono, monospace"
                              fontWeight="600"
                            >
                              {layer.index}
                            </text>
                          </g>
                        );
                      })}

                      {/* Outer precision degree calibration ticks */}
                      <g>
                        {DEGREE_TICKS.map((deg) => {
                          const rad = (deg * Math.PI) / 180;
                          const isMajor = deg % 90 === 0;
                          const rIn = isMajor ? 301 : 306;
                          const rOut = 313;
                          return (
                            <line
                              key={deg}
                              x1={RADAR_CENTER + Math.cos(rad) * rIn}
                              y1={RADAR_CENTER + Math.sin(rad) * rIn}
                              x2={RADAR_CENTER + Math.cos(rad) * rOut}
                              y2={RADAR_CENTER + Math.sin(rad) * rOut}
                              stroke="#FFE4B8"
                              strokeOpacity={isMajor ? 0.55 : 0.22}
                              strokeWidth={isMajor ? 1.5 : 1}
                            />
                          );
                        })}
                      </g>

                      {/* Targeting crosshair ray aimed at active node */}
                      <line
                        x1={RADAR_CENTER}
                        y1={RADAR_CENTER}
                        x2={activeNode.x}
                        y2={activeNode.y}
                        stroke="url(#radar-beam)"
                        strokeWidth="1.5"
                      />

                      {/* Live connection arcs to related tools */}
                      {activeLinks.map((link) => (
                        <g key={link.id}>
                          <path
                            d={link.path}
                            fill="none"
                            stroke="#FFE4B8"
                            strokeOpacity={link.primary ? 0.28 : 0.16}
                            strokeWidth={link.primary ? 2.2 : 1.4}
                          />
                          <path
                            d={link.path}
                            fill="none"
                            stroke={link.primary ? 'url(#radar-link-primary)' : '#FF6B42'}
                            strokeOpacity={link.primary ? 0.95 : 0.68}
                            strokeWidth={link.primary ? 1.8 : 1.2}
                            strokeDasharray="6 8"
                            className="animate-flow-dash"
                          />
                        </g>
                      ))}

                      {/* Inner hub housing */}
                      <circle
                        cx={RADAR_CENTER}
                        cy={RADAR_CENTER}
                        r={72}
                        fill="#170C12"
                        stroke="#FFE4B8"
                        strokeOpacity="0.32"
                        strokeWidth="1.2"
                      />
                    </svg>

                    {/* Dedicated concentric rotating inner aperture reticle (zero SVG pivot drift) */}
                    <svg
                      viewBox={`0 0 ${RADAR_SIZE} ${RADAR_SIZE}`}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 h-full w-full ${
                        prefersReduced ? '' : 'animate-orbit-slow'
                      }`}
                    >
                      <circle
                        cx={RADAR_CENTER}
                        cy={RADAR_CENTER}
                        r={88}
                        fill="none"
                        stroke="#FF6B42"
                        strokeOpacity="0.44"
                        strokeWidth="1.25"
                        strokeDasharray="18 12 4 12"
                      />
                      <circle cx={RADAR_CENTER} cy={RADAR_CENTER - 88} r="2.8" fill="#FFE4B8" />
                      <circle cx={RADAR_CENTER} cy={RADAR_CENTER + 88} r="2.2" fill="#FF6B42" />
                    </svg>

                    {/* Center Active Hub Readout */}
                    <div className="pointer-events-none absolute top-1/2 left-1/2 flex h-[136px] w-[136px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-3 text-center">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSkill.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className="flex flex-col items-center"
                        >
                          <span className="flex h-10 w-10 items-center justify-center chamfer-sm bg-[#2D1722] text-[#FFE4B8]">
                            <SkillIcon id={activeSkill.id} className="h-5 w-5" />
                          </span>
                          <p className="mt-2 font-display text-xs font-bold leading-tight text-white">
                            {activeSkill.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[9px] text-[#FF8C66] tabular-nums">
                            {activeLayer.index} · {activeSkill.domain}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* 24 Tactile Positioned Orbital Node Buttons */}
                    {orbitalNodes.map((node) => {
                      const isActive = node.skill.id === activeSkill.id;
                      const isRelated = relatedIdsSet.has(node.skill.id);
                      const showLabel =
                        isActive ||
                        isRelated ||
                        (selectedDomain !== 'All' && node.isHighlighted);
                      const dim = !node.isHighlighted && !isActive && !isRelated;

                      return (
                        <button
                          key={node.skill.id}
                          type="button"
                          aria-label={`${node.skill.name} — ${node.skill.domain}, Layer ${node.layerIndex}`}
                          aria-pressed={isActive}
                          onMouseEnter={() => setHoveredSkillId(node.skill.id)}
                          onMouseLeave={() => setHoveredSkillId(null)}
                          onFocus={() => setHoveredSkillId(node.skill.id)}
                          onBlur={() => setHoveredSkillId(null)}
                          onClick={() => handleJumpToSkill(node.skill.id)}
                          style={{
                            left: `${(node.x / RADAR_SIZE) * 100}%`,
                            top: `${(node.y / RADAR_SIZE) * 100}%`,
                          }}
                          className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4B8] ${
                            isActive
                              ? 'z-30 scale-115'
                              : isRelated
                                ? 'z-20'
                                : node.isHighlighted
                                  ? 'z-10 hover:scale-110'
                                  : 'z-0 opacity-35 hover:opacity-100'
                          } ${dim ? 'opacity-35' : 'opacity-100'}`}
                        >
                          <span
                            className={`chamfer-sm flex h-11 w-11 items-center justify-center transition-colors duration-150 ${
                              isActive
                                ? 'bg-[#FF5436] text-white shadow-[0_0_24px_rgba(255,84,54,0.55)]'
                                : isRelated
                                  ? 'bg-[#3B1D2B] text-[#FFE4B8] ring-1 ring-[#FFE4B8]/65 group-hover:bg-[#FF5436] group-hover:text-white'
                                  : node.isHighlighted
                                    ? 'bg-[#2C1822] text-[#F7E8D8] ring-1 ring-[#FFE4B8]/25 group-hover:bg-[#FF5436] group-hover:text-white'
                                    : 'bg-[#1B0F15] text-[#F7E8D8]/45 ring-1 ring-white/10 group-hover:bg-[#2C1822] group-hover:text-[#FFE4B8]'
                            }`}
                          >
                            <SkillIcon id={node.skill.id} className="h-5 w-5" />
                          </span>

                          {showLabel && (
                            <span
                              className={`pointer-events-none absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-tight ${
                                isActive
                                  ? 'bg-[#FF5436] text-white'
                                  : 'bg-[#150A10]/95 text-[#FFE4B8] ring-1 ring-[#FFE4B8]/25'
                              }`}
                            >
                              {node.skill.name}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT CHAMBER: Active Tool Dossier + Clickable Roster Index */}
                <div className="flex flex-col justify-between border-t border-[#FFE4B8]/14 bg-[#180D13] lg:col-span-5 lg:border-t-0 lg:border-l">
                  {/* Live Active Tool Dossier */}
                  <div className="p-6 md:p-8" aria-live="polite">
                    <div className="flex items-center justify-between gap-3 border-b border-[#FFE4B8]/12 pb-4">
                      <span className="font-mono text-[11px] font-semibold text-[#FF8C66] tabular-nums">
                        Layer {activeLayer.index} · {activeLayer.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#E6D4C6]/65">
                        {activeSkill.domain}
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSkill.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-6"
                      >
                        <div className="flex items-center gap-4">
                          <div className="chamfer-sm flex h-14 w-14 shrink-0 items-center justify-center bg-[#FF5436] text-white">
                            <SkillIcon id={activeSkill.id} className="h-7 w-7" />
                          </div>
                          <div>
                            <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
                              {activeSkill.name}
                            </h3>
                            <p className="mt-1 font-mono text-xs text-[#FFE4B8]/80">
                              {formatInlineMetadata(activeDetail.contexts)}
                            </p>
                          </div>
                        </div>

                        <p className="mt-5 text-[15px] leading-relaxed text-[#EADFD8]">
                          {activeDetail.roleSummary}
                        </p>

                        <div className="mt-6 border-t border-[#FFE4B8]/12 pt-5">
                          <p className="font-mono text-[11px] font-semibold text-[#E6D4C6]/65">
                            Connected in production workflows
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {activeDetail.relatedIds.map((relId) => {
                              const relSkill = skills.find((s) => s.id === relId);
                              if (!relSkill) return null;
                              return (
                                <button
                                  key={relId}
                                  type="button"
                                  onClick={() => handleJumpToSkill(relId)}
                                  className="inline-flex items-center gap-1.5 border border-[#FFE4B8]/24 bg-[#24131D] px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#FFE4B8] transition-colors hover:border-[#FF5436] hover:bg-[#FF5436] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4B8]"
                                >
                                  <SkillIcon id={relId} className="h-3.5 w-3.5" />
                                  <span>{relSkill.name}</span>
                                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Desktop Exposed-Rule Quick Index */}
                  <div className="hidden lg:block border-t border-[#FFE4B8]/14 bg-[#140B10] p-6">
                    <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#E6D4C6]/65">
                      <span>
                        {selectedDomain === 'All' ? 'All production tools' : `${selectedDomain} tools`}
                      </span>
                      <span className="tabular-nums text-[#FFE4B8]">{filteredSkills.length}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-px bg-[#FFE4B8]/12 border border-[#FFE4B8]/12">
                      {filteredSkills.map((skill) => {
                        const isSelected = skill.id === activeSkill.id;
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            onMouseEnter={() => setHoveredSkillId(skill.id)}
                            onMouseLeave={() => setHoveredSkillId(null)}
                            onClick={() => setSelectedSkillId(skill.id)}
                            className={`flex items-center gap-2 px-2.5 py-2 text-left text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4B8] ${
                              isSelected
                                ? 'bg-[#FF5436] text-white'
                                : 'bg-[#190D14] text-[#EADFD8] hover:bg-[#2A1621] hover:text-[#FFE4B8]'
                            }`}
                          >
                            <SkillIcon id={skill.id} className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{skill.name}</span>
                          </button>
                        );
                      })}
                      {Array.from({
                        length: (3 - (filteredSkills.length % 3)) % 3,
                      }).map((_, padIdx) => (
                        <div
                          key={`pad-${padIdx}`}
                          aria-hidden="true"
                          className="bg-[#160C11]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* MOBILE / TABLET (< lg): Thumb-friendly Stacked Architectural Layer Deck */}
              <div className="border-t border-[#FFE4B8]/14 bg-[#140B10] p-5 md:p-7 lg:hidden">
                <div className="space-y-6">
                  {layerGroups.map(({ meta, skills: layerSkills }) => {
                    const visibleSkills =
                      selectedDomain === 'All'
                        ? layerSkills
                        : layerSkills.filter((s) => s.domain === selectedDomain);
                    if (visibleSkills.length === 0) return null;

                    return (
                      <div key={meta.id}>
                        <div className="mb-3 flex items-center justify-between border-b border-[#FFE4B8]/14 pb-2">
                          <p className="font-mono text-xs font-semibold text-[#FFE4B8] tabular-nums">
                            {meta.index} · {meta.label}
                          </p>
                          <span className="font-mono text-[11px] text-[#E6D4C6]/65 tabular-nums">
                            {visibleSkills.length}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {visibleSkills.map((skill) => {
                            const isSelected = skill.id === activeSkill.id;
                            return (
                              <button
                                key={skill.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setSelectedSkillId(skill.id)}
                                className={`flex min-h-[44px] items-center gap-2.5 border px-3 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE4B8] ${
                                  isSelected
                                    ? 'border-[#FF5436] bg-[#FF5436] text-white'
                                    : 'border-[#FFE4B8]/18 bg-[#21121A] text-[#FAF3ED] hover:border-[#FF784E]'
                                }`}
                              >
                                <SkillIcon id={skill.id} className="h-4 w-4 shrink-0" />
                                <span className="truncate">{skill.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
