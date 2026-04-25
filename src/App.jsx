import { AnimatePresence, motion } from 'framer-motion'
import { Bell, CalendarRange, Compass, FileText, HeartHandshake, Home, Lightbulb, MapPinned, Settings, Sparkles, Users } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

import analyticsSvg from 'undraw-svg/analytics.svg?raw'
import appDataSvg from 'undraw-svg/app-data.svg?raw'
import businessAnalyticsSvg from 'undraw-svg/business-analytics.svg?raw'
import contentTeamSvg from 'undraw-svg/content-team.svg?raw'
import chartsSvg from 'undraw-svg/charts.svg?raw'
import applicationSvg from 'undraw-svg/application.svg?raw'

function UndrawIllustration({ svgContent, color = '#1e1e24', className = '' }) {
  const coloredSvg = svgContent ? svgContent.replace(/#6c63ff/gi, color) : '';
  return (
    <div 
      className={`[&>svg]:w-full [&>svg]:h-full ${className}`}
      dangerouslySetInnerHTML={{ __html: coloredSvg }} 
    />
  );
}

const navItems = [
  { to: '/', label: 'Overview', icon: Home },
  { to: '/strategy', label: 'Strategy', icon: Lightbulb },
  { to: '/operations', label: 'Operations', icon: Compass },
  { to: '/people', label: 'People', icon: Users },
  { to: '/showcase', label: 'Showcase', icon: Sparkles },
  { to: '/insights', label: 'AI Insights', icon: Sparkles },
  { to: '/neighborhoods', label: 'Neighborhoods', icon: MapPinned },
  { to: '/experiences', label: 'Experiences', icon: Sparkles },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const weeklyRevenueData = [
  { day: 'Mon', value: 112 },
  { day: 'Tue', value: 126 },
  { day: 'Wed', value: 141 },
  { day: 'Thu', value: 168 },
  { day: 'Fri', value: 224 },
  { day: 'Sat', value: 238 },
  { day: 'Sun', value: 212 },
]

const zonePerformanceData = [
  { zone: 'Astoria', demand: 86, repeat: 64 },
  { zone: 'Midtown', demand: 58, repeat: 37 },
  { zone: 'LIC', demand: 70, repeat: 52 },
  { zone: 'Brooklyn', demand: 78, repeat: 61 },
]

const readinessData = [
  { name: 'Kitchen', value: 88, color: '#6ddccf' },
  { name: 'Front', value: 76, color: '#ff6f61' },
  { name: 'Bar', value: 68, color: '#7f8bff' },
  { name: 'Floor', value: 82, color: '#f4cf5c' },
]

const chartTooltipProps = {
  contentStyle: {
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(12px)',
    color: '#f8fafc',
    fontSize: '13px',
    fontWeight: '500',
    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
  },
  itemStyle: { color: '#f8fafc', fontWeight: 'bold' },
  labelStyle: { color: '#94a3b8', marginBottom: '4px' },
}

const toneClasses = {
  neutral: 'card-neutral',
  accent: 'card-accent',
  muted: 'card-muted',
  cream: 'card-cream',
  coral: 'card-coral',
  mint: 'card-mint',
  blue: 'card-blue',
  yellow: 'card-yellow',
  purple: 'card-purple',
  charcoal: 'card-charcoal',
}

function DashboardCard({ tone = 'neutral', className = '', children }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`dashboard-card ${className}`}
    >
      <div className={`dashboard-card-inner inner-${tone}`}>
        {children}
      </div>
    </motion.article>
  )
}

function CardTop({ eyebrow, title, description, chip }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="section-title">{eyebrow}</p>
        {chip ? <span className="card-chip">{chip}</span> : null}
      </div>
      <h3 className="card-title">{title}</h3>
      {description ? <p className="card-description">{description}</p> : null}
    </div>
  )
}

function MetricCard({ label, value, delta }) {
  return (
    <DashboardCard className="group h-full" tone="cream">
      <p className="micro-label opacity-70 group-hover:opacity-100 transition-opacity">{label}</p>
      <div className="mt-4 flex-1 flex flex-col justify-end">
        <p className="font-heading text-4xl md:text-5xl font-bold leading-none text-[#1e1e24] transition-transform duration-300 group-hover:-translate-y-1">{value}</p>
        <p className="mt-2 text-xs font-bold uppercase tracking-wide opacity-80 inline-block py-1">{delta}</p>
      </div>
    </DashboardCard>
  )
}

function FeedCard({ eyebrow, title, items, action, tone = 'yellow', details = [] }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <DashboardCard tone={tone} className="flex h-full flex-col group">
      <CardTop eyebrow={eyebrow} title={title} />
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-3xl border-4 border-[#1e1e24] bg-white px-5 py-4 shadow-[4px_4px_0px_#1e1e24] transition-transform hover:-translate-y-1">
            <p className="text-sm font-bold uppercase text-[#1e1e24]">{item.title}</p>
            <p className="mt-1 text-xs font-bold text-[#1e1e24]/70">{item.note}</p>
          </div>
        ))}
      </div>
      {details.length ? (
        <>
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            className="control-btn mt-6 w-fit"
          >
            {expanded ? 'Hide details' : 'View details'}
          </button>
          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 space-y-3 overflow-hidden">
                {details.map((detail) => (
                  <p key={detail} className="rounded-2xl border-2 border-[#1e1e24] bg-white/50 px-4 py-2 text-xs font-bold text-[#1e1e24]">
                    {detail}
                  </p>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </>
      ) : null}
      <p className="card-action mt-auto pt-6 border-t-4 border-current">{action}</p>
    </DashboardCard>
  )
}

function FlipInsightCard() {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flip-card-wrap h-full group">
      <motion.div animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.6, type: "spring", stiffness: 60, damping: 15 }} className="flip-card-inner">
        <div className="flip-card-face">
          <DashboardCard tone="blue" className="flex h-full flex-col cursor-pointer" onClick={() => setFlipped(true)}>
            <div className="relative z-10 flex flex-col h-full">
              <CardTop eyebrow="Deep Insight" title="Midtown decline profile" description="Tap to reveal the underlying conversion pattern and confidence model." chip="interactive" />
              <div className="my-6 flex-1 flex items-center justify-center px-4 py-4 rounded-3xl border-4 border-[#1e1e24] bg-white shadow-[8px_8px_0px_#1e1e24]">
                <UndrawIllustration svgContent={appDataSvg} color="#1e1e24" className="w-full h-32" />
              </div>
              <div className="mt-auto">
                <div className="rounded-3xl border-4 border-[#1e1e24] bg-yellow-400 p-4 transition-transform group-hover:-translate-y-1 shadow-[4px_4px_0px_#1e1e24]">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#1e1e24]">Conversion drop after 9:15 PM</p>
                  <p className="text-3xl font-heading font-extrabold text-[#1e1e24] mt-1">-11.2%</p>
                </div>
                <button type="button" className="control-btn control-btn-primary mt-6 w-full justify-center py-3 text-sm border-2 border-[#1e1e24]">
                  Flip for AI model
                </button>
              </div>
            </div>
          </DashboardCard>
        </div>
        <div className="flip-card-face flip-card-back">
          <DashboardCard tone="mint" className="flex h-full flex-col cursor-pointer" onClick={() => setFlipped(false)}>
            <CardTop eyebrow="Model Readout" title="AI confidence + drivers" description="Primary factors behind the decline in late-wave repeat conversion." chip="82%" />
            <div className="mt-6 space-y-4 flex-1">
              {[
                {text: 'Queue exits above 9 minutes', icon: '⏱️'},
                {text: 'Dessert attach rate -8%', icon: '🍰'},
                {text: 'Late host handoff delay +2 min', icon: '🏃'}
              ].map((driver) => (
                <div key={driver.text} className="flex items-center gap-4 rounded-3xl border-4 border-[#1e1e24] bg-white px-5 py-4 shadow-[4px_4px_0px_#1e1e24]">
                  <span className="text-xl">{driver.icon}</span>
                  <span className="font-bold text-sm text-[#1e1e24]">{driver.text}</span>
                </div>
              ))}
            </div>
            <button type="button" className="control-btn mt-6 w-full justify-center py-3 text-sm">
              Flip back
            </button>
          </DashboardCard>
        </div>
      </motion.div>
    </div>
  )
}

function TimelineCard({ eyebrow, title, items, action, tone = 'yellow' }) {
  return (
    <DashboardCard tone={tone} className="flex h-full flex-col">
      <CardTop eyebrow={eyebrow} title={title} />
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={`${item.time}-${item.label}`} className="flex items-stretch gap-4">
            <div className="w-16 shrink-0 rounded-2xl border-4 border-[#1e1e24] bg-white flex items-center justify-center shadow-[4px_4px_0px_#1e1e24]">
              <p className="text-xs font-bold text-[#1e1e24]">{item.time}</p>
            </div>
            <div className="flex-1 rounded-3xl border-4 border-[#1e1e24] bg-white px-4 py-3 shadow-[4px_4px_0px_#1e1e24]">
              <p className="text-sm font-bold text-[#1e1e24]">{item.label}</p>
              <p className="text-xs font-bold text-[#1e1e24]/70 mt-1">{item.note}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="card-action mt-auto pt-6 border-t-4 border-current">{action}</p>
    </DashboardCard>
  )
}

function DataTableCard({ eyebrow, title, columns, rows, action, tone = 'blue' }) {
  return (
    <DashboardCard tone={tone} className="flex h-full flex-col">
      <CardTop eyebrow={eyebrow} title={title} />
      <div className="mt-6 overflow-x-auto rounded-3xl border-4 border-[#1e1e24] bg-white shadow-[8px_8px_0px_#1e1e24]">
        <div className="min-w-[420px]">
          <div className="grid grid-cols-3 gap-2 border-b-4 border-[#1e1e24] bg-slate-100 px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#1e1e24]">
            {columns.map((column) => (
              <p key={column}>{column}</p>
            ))}
          </div>
          <div className="divide-y-4 divide-[#1e1e24]">
            {rows.map((row) => (
              <div key={`${row[0]}-${row[1]}`} className="grid grid-cols-3 gap-2 px-4 py-3 text-sm font-bold text-[#1e1e24]">
                <p>{row[0]}</p>
                <p className="text-[#1e1e24]/70">{row[1]}</p>
                <p className="text-right">{row[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="card-action mt-auto pt-6 border-t-4 border-current">{action}</p>
    </DashboardCard>
  )
}

function MapSignalsCard() {
  return (
    <DashboardCard className="flex h-full flex-col p-4">
      <CardTop eyebrow="Map Signals" title="Neighborhood pulse" description="Astoria stays strongest while Midtown needs late-night recovery." />
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {[
          { zone: 'Astoria', value: '86', trend: 'up' },
          { zone: 'Brooklyn N', value: '78', trend: 'up' },
          { zone: 'LIC', value: '70', trend: 'flat' },
          { zone: 'Midtown', value: '58', trend: 'down' },
        ].map((zone) => (
          <div key={zone.zone} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <p className="text-xs uppercase tracking-[0.1em] text-[#1e1e24] opacity-60">{zone.zone}</p>
            <p className="mt-1 text-lg font-semibold">{zone.value}</p>
            <p className="text-xs text-slate-300">trend: {zone.trend}</p>
          </div>
        ))}
      </div>
      <p className="card-action mt-auto pt-3">Action: prioritize Midtown recovery campaign and retain Astoria spend.</p>
    </DashboardCard>
  )
}

function TeamCard() {
  return (
    <DashboardCard tone="muted" className="flex h-full flex-col p-4">
      <CardTop eyebrow="Team Status" title="Shift readiness roster" />
      <div className="mt-3 space-y-2">
        {[
          { name: 'Maya Chen', role: 'Floor lead', status: 'Available' },
          { name: 'Daniel Cruz', role: 'Bar captain', status: 'In peak support' },
          { name: 'Asha Roy', role: 'Host mentor', status: 'Training' },
        ].map((member) => (
          <div key={member.name} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2d3444] text-xs font-semibold">{member.name.split(' ').map((part) => part[0]).join('')}</span>
              <div>
                <p className="text-sm font-semibold">{member.name}</p>
                <p className="text-xs text-slate-300">{member.role}</p>
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-200">{member.status}</p>
          </div>
        ))}
      </div>
      <p className="card-action mt-auto pt-3">Action: assign Maya to host coaching during peak window.</p>
    </DashboardCard>
  )
}

function ExecAlertsCard() {
  return (
    <DashboardCard tone="charcoal" className="flex h-full flex-col p-4">
      <CardTop eyebrow="Executive Alerts" title="Risk stack by urgency" description="Prioritized issues requiring same-shift leadership attention." />
      <div className="mt-3 space-y-2">
        {[
          { level: 'P1', issue: 'Midtown late-wave drop', owner: 'Growth lead' },
          { level: 'P1', issue: 'Host queue overload', owner: 'Operations lead' },
          { level: 'P2', issue: 'Menu depth feedback', owner: 'Experience lead' },
        ].map((alert) => (
          <div key={alert.issue} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <div>
              <p className="text-sm font-semibold">{alert.issue}</p>
              <p className="text-xs text-slate-300">Owner: {alert.owner}</p>
            </div>
            <span className="card-chip">{alert.level}</span>
          </div>
        ))}
      </div>
      <p className="card-action mt-auto pt-3">Action: close both P1 items before peak demand window.</p>
    </DashboardCard>
  )
}

function OpportunityMatrixCard() {
  return (
    <DashboardCard tone="mint" className="flex h-full flex-col p-4">
      <CardTop eyebrow="Opportunity Matrix" title="High-impact growth cells" description="Initiatives mapped by expected lift and execution complexity." />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: 'High lift / low effort', item: 'Trivia Tuesdays' },
          { label: 'High lift / high effort', item: 'Neighborhood passport' },
          { label: 'Low lift / low effort', item: 'Menu naming tests' },
          { label: 'Low lift / high effort', item: 'Late-night concept redesign' },
        ].map((cell) => (
          <div key={cell.label} className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-2">
            <p className="text-[10px] uppercase tracking-[0.08em] text-slate-200">{cell.label}</p>
            <p className="mt-1 text-xs font-semibold text-white">{cell.item}</p>
          </div>
        ))}
      </div>
      <p className="card-action mt-auto pt-3">Action: fund top-left cell first for 30-day growth wins.</p>
    </DashboardCard>
  )
}

function DeviceMockupCard() {
  return (
    <DashboardCard tone="coral" className="flex h-full flex-col group">
      <CardTop eyebrow="Device Preview" title="Shift app handoff flow" description="Mobile command surface for queue alerts, staffing swaps, and one-tap approvals." />
      <div className="mt-8 grid place-items-center flex-1">
        {/* Device Wrapper */}
        <div className="relative w-[240px] rounded-[40px] border-8 border-[#1e1e24] bg-white p-2 shadow-[12px_12px_0px_rgba(30,30,36,0.8)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
          <div className="rounded-[28px] bg-[#686de0] p-5 h-[280px] relative overflow-hidden flex flex-col items-center text-center">
            <UndrawIllustration svgContent={applicationSvg} color="#ffffff" className="w-24 h-24 mt-2" />
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-white mt-4">Queue Alert</p>
            <p className="mt-1 text-base font-bold text-white">Host lane overloaded</p>
            
            <button className="mt-auto w-full rounded-full border-4 border-[#1e1e24] bg-yellow-400 py-2.5 text-xs font-bold uppercase text-[#1e1e24] transition-transform hover:-translate-y-1 shadow-[4px_4px_0px_#1e1e24]">
              Apply backup host
            </button>
          </div>
        </div>
      </div>
      <p className="card-action mt-8 pt-4 border-t-4 border-current">Action: make this the default peak-hour mobile view.</p>
    </DashboardCard>
  )
}

function HeroInsightCard() {
  return (
    <DashboardCard tone="coral" className="group">
      <div className="relative z-10 flex flex-col h-full">
        <CardTop
          eyebrow="Revenue + Demand"
          title="Weekly momentum is strongest Friday to Saturday"
          description="Revenue and conversion both rise into weekend peaks with a late-wave drop in Midtown."
          chip="this week"
        />
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr] flex-1">
          <div className="h-48 min-w-0 rounded-3xl border-4 border-[#1e1e24] bg-white p-4 sm:h-64 shadow-[8px_8px_0px_#1e1e24]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#1e1e24" tick={{ fontSize: 12, fill: '#1e1e24', fontWeight: 'bold' }} axisLine={false} tickLine={false} dy={10} />
                <YAxis stroke="#1e1e24" tick={{ fontSize: 12, fill: '#1e1e24', fontWeight: 'bold' }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip {...chartTooltipProps} cursor={{stroke: '#1e1e24', strokeWidth: 2, strokeDasharray: '4 4'}} />
                <Area type="monotone" dataKey="value" stroke="#1e1e24" strokeWidth={4} fillOpacity={1} fill="#ff6b6b" activeDot={{r: 6, fill: '#1e1e24', stroke: '#fff', strokeWidth: 2}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-4 justify-between">
            {[
              { label: 'Revenue', value: '$214.9k', note: '+12% vs last week', tone: 'inner-yellow' },
              { label: 'Repeat Rate', value: '42%', note: 'Best in 8 weeks', tone: 'inner-blue' },
              { label: 'Risk', value: 'Midtown 9:30 PM', note: 'Conversion drop -11%', tone: 'inner-mint' },
            ].map((item) => (
              <div key={item.label} className={`flex flex-col justify-center rounded-3xl border-2 border-[#1e1e24] ${item.tone} px-5 py-3 transition-transform hover:-translate-y-1 shadow-[4px_4px_0px_#1e1e24] flex-1`}>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">{item.label}</p>
                <p className="font-heading text-2xl font-bold leading-tight mt-1">{item.value}</p>
                <p className="mt-1 text-[10px] font-bold uppercase opacity-80">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white border-4 border-[#1e1e24] p-4 shadow-[4px_4px_0px_#1e1e24]">
          <Sparkles className="h-6 w-6 text-[#1e1e24]" />
          <p className="text-sm font-bold uppercase text-[#1e1e24]">Action: add host coverage and dessert prompts in the 7:30 PM to 9:30 PM window.</p>
        </div>
      </div>
    </DashboardCard>
  )
}

function VisualInsightCard({ eyebrow, title, description, action, chip, tone = 'yellow', signal = 'Signal' }) {
  // Select an unDraw illustration based on the signal word roughly
  let illustration = analyticsSvg;
  if (signal.toLowerCase().includes('retention') || signal.toLowerCase().includes('confidence')) illustration = businessAnalyticsSvg;
  if (signal.toLowerCase().includes('flow') || signal.toLowerCase().includes('momentum')) illustration = chartsSvg;
  
  return (
    <DashboardCard tone={tone} className="group">
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <CardTop eyebrow={eyebrow} title={title} description={description} />
          {chip ? <span className="card-chip">{chip}</span> : null}
        </div>
        <div className="my-4 flex-1 flex items-center justify-center px-4 py-6 rounded-3xl border-4 border-[#1e1e24] bg-white shadow-[8px_8px_0px_#1e1e24] transition-transform group-hover:-translate-y-1">
           <UndrawIllustration svgContent={illustration} color="#1e1e24" className="w-full h-32 sm:h-40" />
        </div>
        <p className="card-action mt-auto pt-4 border-t-4 border-[#1e1e24]">{action}</p>
      </div>
    </DashboardCard>
  )
}

function ReadinessChartCard() {
  return (
    <DashboardCard className="flex h-full flex-col p-4">
      <CardTop eyebrow="Readiness Mix" title="Shift health by function" description="Bar throughput needs support while kitchen and floor remain stable." />
      <div className="mt-3 h-40 sm:h-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={readinessData} dataKey="value" innerRadius={36} outerRadius={62}>
              {readinessData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip {...chartTooltipProps} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="card-action mt-auto pt-3">Action: trigger bar recovery playbook and reassign one runner.</p>
    </DashboardCard>
  )
}

function ZoneChartCard() {
  return (
    <DashboardCard className="flex h-full flex-col p-4">
      <CardTop eyebrow="Zone Comparison" title="Footfall and repeat overlap" description="Astoria and Brooklyn maintain strongest demand-repeat profile." />
      <div className="mt-3 h-40 sm:h-44">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={zonePerformanceData}>
            <CartesianGrid strokeDasharray="2 2" stroke="#334155" />
            <XAxis dataKey="zone" stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip {...chartTooltipProps} />
            <Bar dataKey="demand" fill="#6ddccf" radius={[7, 7, 0, 0]} />
            <Bar dataKey="repeat" fill="#7f8bff" radius={[7, 7, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="card-action mt-auto pt-3">Action: shift 60% of geo spend to Astoria and Brooklyn clusters.</p>
    </DashboardCard>
  )
}

function StatStrip({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <MetricCard key={item.label} label={item.label} value={item.value} delta={item.note} />
      ))}
    </div>
  )
}

function PageFrame({ eyebrow, title, subtitle, focus, stats, children }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-8"
    >
      <div className="space-y-3">
        <p className="text-[12px] font-bold uppercase tracking-[0.25em] text-white drop-shadow-[2px_2px_0_#1e1e24]">{eyebrow}</p>
        <h1 className="font-heading text-4xl font-extrabold leading-[0.92] text-white md:text-5xl lg:text-6xl drop-shadow-[4px_4px_0_#1e1e24]">{title}</h1>
        <p className="max-w-4xl text-sm md:text-base text-white font-bold leading-relaxed drop-shadow-[2px_2px_0_#1e1e24]">{subtitle}</p>
        {focus ? (
          <div className="pt-2">
            <p className="inline-flex rounded-full border-4 border-[#1e1e24] bg-yellow-400 px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#1e1e24] shadow-[4px_4px_0px_#1e1e24]">
              Focus: {focus}
            </p>
          </div>
        ) : null}
      </div>
      {stats ? <StatStrip items={stats} /> : null}
      <div className="space-y-4 sm:space-y-5">
        {children}
      </div>
    </motion.div>
  )
}

function OverviewPage() {
  return (
    <PageFrame
      eyebrow="Overview"
      title="Executive Command Center"
      subtitle="Live guest demand, neighborhood momentum, repeat behavior, service pressure, and action-ready leadership recommendations."
      focus="Executive health, risk concentration, and immediate interventions"
      stats={[
        { label: 'Weekly Revenue', value: '$214.9k', note: '+12% vs last week' },
        { label: 'Repeat Visitor Rate', value: '42%', note: 'Best in 8-week window' },
        { label: 'Friday Energy Score', value: '81/100', note: 'Strong event pull' },
        { label: 'Critical Alerts', value: '4', note: '2 need action now' },
      ]}
    >
      <DashboardCard tone="blue" className="mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6 p-4">
          <div className="flex-1 space-y-4">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-[#1e1e24] leading-tight tracking-tight">Welcome to CLTR Command Center</h2>
            <p className="text-sm md:text-base font-bold text-[#1e1e24]/80 leading-relaxed max-w-3xl">
              CLTR is an AI-powered organizational culture and operations dashboard. 
              It provides real-time insights into team sentiment, operational health, and predictive metrics to help you proactively manage workplace culture, staff engagement, and systemic friction before bottlenecks happen.
            </p>
          </div>
          <div className="w-48 shrink-0 hidden md:block">
             <UndrawIllustration svgContent={applicationSvg} color="#1e1e24" className="w-full h-32" />
          </div>
        </div>
      </DashboardCard>

      <div className="dashboard-grid dashboard-grid-hero">
        <HeroInsightCard />
        <VisualInsightCard
          eyebrow="AI Recommendation"
          title="Midtown 9:30 PM drop-off"
          description="Late-wave offers are missed after table close-outs."
          action="Action: launch dessert pairing script and add one host."
          chip="high impact"
          signal="Retention risk"
          tone="coral"
        />
      </div>

      <div className="dashboard-grid dashboard-grid-main">
        <FeedCard
          eyebrow="Leadership Feed"
          title="Tonight's top updates"
          items={[
            { title: 'Queue pressure at 7:30 PM', note: 'Backup host lane recommended.' },
            { title: 'Brunch bundles +16%', note: 'Sunday waitlist likely to fill early.' },
            { title: 'Guest sentiment 4.7/5', note: 'Late-night menu depth still requested.' },
          ]}
          action="Action: execute top two interventions before peak."
          tone="charcoal"
        />
        <TimelineCard
          eyebrow="Operations Timeline"
          title="Peak service pacing"
          items={[
            { time: '6:30', label: 'Pre-peak brief', note: 'Confirm handoffs and host flow.' },
            { time: '7:30', label: 'Queue surge', note: 'Activate backup host lane.' },
            { time: '8:45', label: 'Retention push', note: 'Trigger dessert pairing and follow-up.' },
          ]}
          action="Action: pin to floor lead dashboard."
        />
        <MapSignalsCard />
      </div>

      <div className="dashboard-grid dashboard-grid-utility">
        <DataTableCard
          tone="blue"
          eyebrow="Experience Radar"
          title="Upcoming highlights"
          columns={['Experience', 'Venue', 'Demand']}
          rows={[
            ['Friday Jazz Night', 'Astoria House', 'High'],
            ['Rooftop Brunch', 'Brooklyn Terrace', 'Very High'],
            ['Trivia Tuesday', 'Midtown Lab', 'Medium'],
            ['Chef Pairing', 'LIC Studio', 'Medium'],
          ]}
          action="Action: lock staffing and inventory for top events."
        />
        <ExecAlertsCard />
      </div>
    </PageFrame>
  )
}

function StrategyPage() {
  return (
    <PageFrame
      eyebrow="Strategy"
      title="Growth Planning Lab"
      subtitle="Audience segments, neighborhood whitespace, campaign pipeline, and AI-ranked growth bets."
      focus="Capital-efficient growth bets and segment-level upside"
      stats={[
        { label: 'Active Experiments', value: '7', note: '3 scaling candidates' },
        { label: 'Projected Lift', value: '+18%', note: 'next 30 days' },
        { label: 'Top Segment', value: 'Young Pros', note: 'night conversion leader' },
        { label: 'Budget Allocation', value: '60/25/15', note: 'demand weighted mix' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <ZoneChartCard />
        <VisualInsightCard
          eyebrow="Growth Bet"
          title="Trivia Tuesdays in Midtown"
          description="Young professional cohort shows highest midweek conversion."
          action="Action: launch in two venues this week."
          chip="2.8x ROI"
          signal="Expansion score"
          tone="purple"
        />
        <OpportunityMatrixCard />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <TimelineCard
          tone="charcoal"
          eyebrow="Planning Timeline"
          title="Campaign milestones"
          items={[
            { time: 'Tue', label: 'Creative lock', note: 'Approve copy and visual direction.' },
            { time: 'Wed', label: 'Venue rollout', note: 'Launch in two pilot locations.' },
            { time: 'Fri', label: 'Impact review', note: 'Read first performance snapshot.' },
          ]}
          action="Action: keep Friday governance review fixed."
        />
        <DataTableCard
          tone="cream"
          eyebrow="Audience Segments"
          title="Segment opportunity table"
          columns={['Segment', 'Best format', 'Lift']}
          rows={[
            ['Young professionals', 'Trivia + live music', '+18%'],
            ['Commuter regulars', 'Coffee membership', '+14%'],
            ['Families', 'Sunday brunch', '+12%'],
            ['Date-night cohort', 'Chef tasting', '+9%'],
          ]}
          action="Action: align messaging and offers by segment."
        />
      </div>
    </PageFrame>
  )
}

function OperationsPage() {
  return (
    <PageFrame
      eyebrow="Operations"
      title="Real-Time Service Control Room"
      subtitle="Forecasts, queue pressure, readiness score, alerts, and tactical execution recommendations."
      focus="Throughput stability during live peak windows"
      stats={[
        { label: 'Readiness Score', value: '79/100', note: 'bar pass needs support' },
        { label: 'Peak Window', value: '7:30 PM', note: 'host overload risk' },
        { label: 'Open Tasks', value: '6', note: '3 critical' },
        { label: 'Avg Table Turn', value: '58 min', note: '-4 min improvement' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <VisualInsightCard
          eyebrow="Demand Forecast"
          title="Busy-hour pressure is rising"
          description="Front desk and bar handoff are the two sensitive points for next 90 minutes."
          action="Action: add one host and one runner before 8 PM."
          chip="live"
          signal="Live load"
          tone="cream"
        />
        <ReadinessChartCard />
        <FeedCard
          eyebrow="Live Alerts"
          title="Operational incidents"
          items={[
            { title: 'Front desk load high', note: 'Queue above 14 guests.' },
            { title: 'Bar pass delay', note: 'Two tickets currently over SLA.' },
            { title: 'Kitchen pace healthy', note: 'Prep line recovered after rebalance.' },
          ]}
          action="Action: escalate only unresolved critical incidents."
          tone="accent"
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <TimelineCard
          eyebrow="Shift Timeline"
          title="Next 3 hours"
          items={[
            { time: '7:10', label: 'Host lane split', note: 'Redirect large party arrivals.' },
            { time: '8:00', label: 'Bar runner assist', note: 'Recover cocktail throughput.' },
            { time: '9:15', label: 'Close-loop review', note: 'Recalibrate queue and turn time.' },
          ]}
          action="Action: notify section leads at each milestone."
        />
        <DataTableCard
          tone="cream"
          eyebrow="Service Loads"
          title="Zone pressure table"
          columns={['Zone', 'Load', 'Trend']}
          rows={[
            ['Front desk', 'High', 'Rising'],
            ['Kitchen pass', 'Medium', 'Stable'],
            ['Bar station', 'High', 'Watch'],
            ['Patio', 'Low', 'Stable'],
          ]}
          action="Action: rebalance bar and front desk roles."
        />
      </div>
    </PageFrame>
  )
}

function PeoplePage() {
  return (
    <PageFrame
      eyebrow="People"
      title="Team Performance Hub"
      subtitle="Staff sentiment, recognition, readiness, training progress, coverage health, and coaching actions."
      focus="Coverage quality, wellbeing, and coaching leverage"
      stats={[
        { label: 'Team Pulse', value: '83/100', note: 'up 5 points this week' },
        { label: 'On-Time Rate', value: '92%', note: 'steady across shifts' },
        { label: 'Burnout Risk', value: '2 staff', note: 'near overtime threshold' },
        { label: 'Training Completion', value: '78%', note: 'weekend module pending' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <VisualInsightCard
          eyebrow="Recognition + Coaching"
          title="Maya leads guest praise this week"
          description="Five guest mentions and strong peer handoff quality make her a coaching anchor."
          action="Action: assign Maya as weekend floor mentor."
          chip="human impact"
          signal="Team momentum"
          tone="purple"
        />
        <TeamCard />
        <TimelineCard
          eyebrow="Training Roadmap"
          title="Weekend readiness"
          items={[
            { time: 'Thu', label: 'Host simulation drill', note: 'Scenario-based queue handling.' },
            { time: 'Fri', label: 'Service language refresh', note: 'Hospitality warmth playbook.' },
            { time: 'Sat', label: 'Floor quality audit', note: 'Lead observes and scores shifts.' },
          ]}
          action="Action: complete all modules before Saturday open."
          tone="mint"
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <FeedCard
          eyebrow="Coverage Feed"
          title="Shift staffing updates"
          items={[
            { title: 'Sunday host gap', note: 'Backup host role still open.' },
            { title: 'Overtime watchlist', note: 'Two bartenders near threshold.' },
            { title: 'On-time rate stable', note: '92% across current roster.' },
          ]}
          action="Action: rotate late shifts and trigger volunteer pool."
        />
        <DataTableCard
          tone="cream"
          eyebrow="Performance Board"
          title="Shift contribution snapshot"
          columns={['Team member', 'Signal', 'Status']}
          rows={[
            ['Maya Chen', 'Guest mentions 5', 'Excellent'],
            ['Daniel Cruz', 'Ticket speed +9%', 'Strong'],
            ['Asha Roy', 'Onboarding completion', 'In progress'],
            ['Weekend Hosts', 'Coverage depth', 'Watch'],
          ]}
          action="Action: pair strong performers with onboarding shifts."
        />
      </div>
    </PageFrame>
  )
}

function ShowcasePage() {
  return (
    <PageFrame
      eyebrow="Showcase"
      title="Mobile Ecosystem Preview"
      subtitle="Field-ready apps for shifts, alerts, checklists, chat, waitlist control, and AI guidance."
      focus="Productized mobile execution for shift-critical work"
      stats={[
        { label: 'Daily Active Staff', value: '64', note: 'mobile check-ins' },
        { label: 'Task Completion', value: '86%', note: 'within shift window' },
        { label: 'AI Prompt Usage', value: '14/day', note: 'operational guidance' },
        { label: 'Response Time', value: '42 sec', note: 'team chat median' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <DeviceMockupCard />
        <VisualInsightCard
          tone="blue"
          eyebrow="AI Assistant"
          title="Decision prompts during peak pressure"
          description="Queue prediction and role nudges are delivered in-context to floor leads."
          action="Action: accept AI roster suggestion for 8 PM."
          chip="assistant"
          signal="Assistant model"
        />
        <FeedCard
          eyebrow="Companion Workflows"
          title="In-field playbooks"
          items={[
            { title: 'Waitlist mode', note: 'Auto ETA and table matching.' },
            { title: 'Task huddle', note: 'Role-based push reminders.' },
            { title: 'Guest recovery', note: 'One-tap escalation path.' },
          ]}
          action="Action: standardize these as default launch templates."
          tone="charcoal"
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <TimelineCard
          eyebrow="Mobile Journey"
          title="Shift-to-close flow"
          items={[
            { time: 'Open', label: 'Checklist sync', note: 'Venue setup and staffing checks.' },
            { time: 'Peak', label: 'AI assist + alerts', note: 'Queue and labor optimization prompts.' },
            { time: 'Close', label: 'Daily recap', note: 'Wins and next-day handoff.' },
          ]}
          action="Action: lock this workflow for pilot venues."
          tone="accent"
        />
        <DataTableCard
          tone="cream"
          eyebrow="Device Workflow"
          title="Mobile flows by role"
          columns={['Role', 'Primary flow', 'Adoption']}
          rows={[
            ['Host', 'Waitlist + queue updates', '91%'],
            ['Floor lead', 'Task approvals', '88%'],
            ['Bar captain', 'Alert handling', '84%'],
            ['Manager', 'AI decisions', '79%'],
          ]}
          action="Action: improve manager adoption with quick templates."
        />
      </div>
    </PageFrame>
  )
}

function InsightsPage() {
  return (
    <PageFrame
      eyebrow="AI Insights"
      title="Decision Center"
      subtitle="Prioritized recommendations with expected impact, confidence signals, and execution paths."
      focus="High-confidence recommendations with measurable impact paths"
      stats={[
        { label: 'Recommendations', value: '12', note: '4 high confidence' },
        { label: 'Accepted Today', value: '7', note: '58% acceptance rate' },
        { label: 'Estimated Lift', value: '+7.4%', note: 'next 10 days' },
        { label: 'Risk Flagged', value: '2', note: 'needs manager review' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <VisualInsightCard
          eyebrow="Priority Suggestion"
          title="Midtown recovery campaign"
          description="Late-wave conversion dropped 11% from queue exits and missed upsell moments."
          action="Action: launch dessert pairing and local collab tonight."
          chip="82% confidence"
          signal="Confidence"
        />
        <FeedCard
          tone="purple"
          eyebrow="Recommendation Queue"
          title="Pending decisions"
          items={[
            { title: 'Midtown menu remix', note: 'Guest retention lift model ready.' },
            { title: 'Runner reassignment', note: 'Bar pass throughput recovery available now.' },
            { title: 'Sunday family campaign', note: 'Demand cluster signal pending review.' },
          ]}
          details={['Model confidence holds above 75% in all three scenarios.', 'Greatest downside risk is staffing delays during the 8:30 PM wave.']}
          action="Action: clear top two recommendations this shift."
        />
        <FlipInsightCard />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <DataTableCard
          tone="blue"
          eyebrow="Impact Ledger"
          title="Recommendation outcomes"
          columns={['Recommendation', 'Expected lift', 'Confidence']}
          rows={[
            ['Midtown dessert pairing', '+4.8% repeat', '82%'],
            ['Bar runner swap', '-18% wait', '79%'],
            ['Sunday family bundles', '+3.2% bookings', '74%'],
            ['Host script refresh', '+2.1% CSAT', '76%'],
          ]}
          action="Action: prioritize high-lift and high-confidence actions."
        />
        <TimelineCard
          tone="charcoal"
          eyebrow="Automation Timeline"
          title="AI execution sequence"
          items={[
            { time: 'Now', label: 'Signal ingestion', note: 'Queue, sales, and team data intake.' },
            { time: '+15m', label: 'Opportunity ranking', note: 'Impact and risk modeling.' },
            { time: '+30m', label: 'Action dispatch', note: 'Role-based prompts delivered.' },
          ]}
          action="Action: monitor acceptance and close-loop outcomes."
        />
      </div>
    </PageFrame>
  )
}

function NeighborhoodsPage() {
  return (
    <PageFrame
      eyebrow="Neighborhoods"
      title="Market Intelligence Grid"
      subtitle="Demand by area, local behavior signals, category opportunities, and community performance trends."
      focus="Geo-prioritization and local demand asymmetries"
      stats={[
        { label: 'Top Zone', value: 'Astoria', note: 'highest evening footfall' },
        { label: 'Growth Zone', value: 'Brooklyn', note: '+9% weekly demand' },
        { label: 'Underperforming', value: 'Midtown', note: 'late-night conversion down' },
        { label: 'Campaign Lift', value: '+12%', note: 'localized creative' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <ZoneChartCard />
        <MapSignalsCard />
        <VisualInsightCard
          tone="blue"
          eyebrow="Mobility Pattern"
          title="Transit node surge after 6 PM"
          description="Walk-in momentum rises near transport exits and event corridors."
          action="Action: shift host placement to entry-facing positions."
          chip="flow"
          signal="Geo flow"
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <TimelineCard
          tone="cream"
          eyebrow="Market Calendar"
          title="City pulse moments"
          items={[
            { time: 'Thu', label: 'Concert spillover', note: 'Prepare extended seating capacity.' },
            { time: 'Sat', label: 'Neighborhood market', note: 'Increase brunch staffing.' },
            { time: 'Sun', label: 'Family corridor peak', note: 'Activate kid-friendly format.' },
          ]}
          action="Action: align inventory to city calendar."
        />
        <DataTableCard
          eyebrow="Zone Detail"
          title="Demand cluster table"
          columns={['Cluster', 'Peak', 'Opportunity']}
          rows={[
            ['Astoria core', 'Fri 8-10 PM', 'Event scaling'],
            ['Midtown west', 'Thu 7-9 PM', 'Retention recovery'],
            ['Brooklyn north', 'Sun 11-2 PM', 'Family brunch'],
            ['LIC waterfront', 'Sat 6-9 PM', 'Walk-in capture'],
          ]}
          action="Action: assign campaign owners by cluster."
        />
      </div>
    </PageFrame>
  )
}

function ExperiencesPage() {
  return (
    <PageFrame
      eyebrow="Experiences"
      title="Experience Portfolio Manager"
      subtitle="Performance of events and concepts by demand, repeat lift, margin contribution, and staffing requirements."
      focus="Portfolio mix across retention, demand, and margin"
      stats={[
        { label: 'Active Concepts', value: '11', note: 'across 4 neighborhoods' },
        { label: 'Best ROI', value: 'Trivia Night', note: '2.8x return' },
        { label: 'Repeat Lift', value: '+19%', note: 'rooftop brunch' },
        { label: 'Margin Leader', value: 'Tasting Menu', note: 'highest AOV' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <VisualInsightCard
          eyebrow="Flagship Program"
          title="Friday jazz remains top retention driver"
          description="Demand and return behavior stay strongest in downtown venues."
          action="Action: add one extra seating wave."
          chip="ROI 2.8x"
          signal="Program ROI"
          tone="coral"
        />
        <FeedCard
          tone="mint"
          eyebrow="Concept Feed"
          title="Performance highlights"
          items={[
            { title: 'Rooftop brunch +19%', note: 'Best repeat lift for family + creator overlap.' },
            { title: 'Happy hour +11%', note: 'Commuter conversion remains stable.' },
            { title: 'Chef tasting AOV leader', note: 'Premium segment upsell is healthy.' },
          ]}
          action="Action: protect top two formats in calendar."
        />
        <TimelineCard
          tone="purple"
          eyebrow="Experience Schedule"
          title="Next program cadence"
          items={[
            { time: 'Tue', label: 'Trivia social', note: 'Young professional cohort.' },
            { time: 'Fri', label: 'Jazz night', note: 'Retention flagship format.' },
            { time: 'Sun', label: 'Family brunch', note: 'Repeat conversion anchor.' },
          ]}
          action="Action: sync staffing to each profile."
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <DataTableCard
          tone="cream"
          eyebrow="Program Metrics"
          title="Concept performance"
          columns={['Concept', 'Repeat lift', 'Margin']}
          rows={[
            ['Friday Jazz', '+17%', 'High'],
            ['Rooftop Brunch', '+19%', 'Medium'],
            ['Trivia Tuesday', '+11%', 'High'],
            ['Chef Tasting', '+8%', 'Very High'],
          ]}
          action="Action: protect top-margin concepts in calendar."
        />
        <FeedCard
          eyebrow="Program Backlog"
          title="Concept proposals"
          items={[
            { title: 'Chef table livestream', note: 'Premium storytelling format in review.' },
            { title: 'Neighborhood passport', note: 'Cross-venue loyalty pilot ready.' },
            { title: 'Late-night vinyl set', note: 'Community identity concept in draft.' },
          ]}
          action="Action: shortlist two concepts for next sprint."
        />
      </div>
    </PageFrame>
  )
}

function ReportsPage() {
  return (
    <PageFrame
      eyebrow="Reports"
      title="Analytics Library"
      subtitle="Saved reports, team dashboards, scheduled exports, and template-driven decision packets."
      focus="Decision narratives and distribution governance"
      stats={[
        { label: 'Saved Reports', value: '101', note: 'team accessible' },
        { label: 'Auto Exports', value: '12', note: 'daily and weekly' },
        { label: 'Most Viewed', value: 'Prime Cost', note: 'ops and finance leads' },
        { label: 'Shared This Week', value: '27', note: 'cross-team reviews' },
      ]}
    >
      <div className="dashboard-grid dashboard-grid-main">
        <VisualInsightCard
          eyebrow="Pinned Report"
          title="Prime Cost Tracker"
          description="Tracks food and beverage cost movement against service pressure and event mix."
          action="Action: share with finance and operations leads."
          chip="p1"
          signal="Finance signal"
          tone="blue"
        />
        <FeedCard
          tone="mint"
          eyebrow="Export Queue"
          title="Scheduled deliveries"
          items={[
            { title: 'Leadership digest', note: 'Daily at 8:00 AM.' },
            { title: 'Ops weekend brief', note: 'Friday at 5:00 PM.' },
            { title: 'Board packet', note: 'Monday at 9:30 AM.' },
          ]}
          action="Action: validate recipients and data scope."
        />
        <TimelineCard
          tone="charcoal"
          eyebrow="Storytelling Flow"
          title="Report narrative structure"
          items={[
            { time: 'Step 1', label: 'Context snapshot', note: 'Topline KPI and anomaly.' },
            { time: 'Step 2', label: 'Root-cause view', note: 'Zone, team, and shift factors.' },
            { time: 'Step 3', label: 'Action plan', note: 'Owner and due date attached.' },
          ]}
          action="Action: standardize this flow for all shared reports."
        />
      </div>
      <div className="dashboard-grid dashboard-grid-utility">
        <DataTableCard
          tone="cream"
          eyebrow="Saved Dashboards"
          title="Usage by team"
          columns={['Dashboard', 'Owner', 'Views']}
          rows={[
            ['Prime Cost Monitor', 'Finance', '148'],
            ['Queue + Labor', 'Operations', '132'],
            ['Neighborhood Pulse', 'Growth', '97'],
            ['Experience ROI', 'Strategy', '88'],
          ]}
          action="Action: promote top dashboards to workspace home."
        />
        <VisualInsightCard
          tone="purple"
          eyebrow="Template Library"
          title="Board-ready packets"
          description="Prebuilt bundles for strategy reviews, neighborhood updates, and ops audits."
          action="Action: generate Monday leadership pack."
          chip="template"
          signal="Narrative pack"
        />
      </div>
    </PageFrame>
  )
}

function ToggleSwitch({ enabled, onChange }) {
  return (
    <button
      type="button"
      className={`relative inline-flex h-7 w-14 flex-shrink-0 cursor-pointer rounded-full border-4 border-[#1e1e24] transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e1e24] focus-visible:ring-opacity-75 shadow-[2px_2px_0px_#1e1e24] ${
        enabled ? 'bg-mint-400' : 'bg-slate-200'
      }`}
      style={{ backgroundColor: enabled ? '#6ddccf' : '#e2e8f0' }}
      onClick={() => onChange(!enabled)}
    >
      <span className="sr-only">Toggle setting</span>
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-[#1e1e24] shadow ring-0 transition duration-200 ease-in-out mt-[2px] ml-[2px] ${
          enabled ? 'translate-x-7' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

function SettingsPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [activeSetting, setActiveSetting] = useState(null)
  
  const [toggles, setToggles] = useState({
    "Predictive Staffing Alerts": true,
    "Automated Guest Recovery": false,
    "Email Summaries (Daily)": true,
    "SMS Critical Alerts": true,
    "Push Notifications": false,
    "Dark Mode": false,
    "Compact View": false,
  })

  const handleEdit = (settingName) => {
    setActiveSetting(settingName)
    setModalOpen(true)
  }

  const handleToggle = (name) => {
    setToggles(prev => ({...prev, [name]: !prev[name]}))
  }

  const settingsGroups = [
    {
      groupName: "General Setup",
      tone: "neutral",
      fields: [
        { type: 'text', name: "Restaurant Name", value: "The Daily Grind, NY", description: "Your business legal entity name" },
        { type: 'text', name: "Timezone", value: "America/New_York (EST)", description: "Local time for reporting and alerts" },
      ]
    },
    {
      groupName: "Integrations & Data",
      tone: "charcoal",
      fields: [
        { type: 'text', name: "POS System", value: "Square (Active)", description: "Primary source of truth for transactions" },
        { type: 'text', name: "Payroll", value: "Gusto (Active)", description: "Labor mapping and compliance" },
        { type: 'text', name: "Loyalty CRM", value: "Not Connected", description: "Customer retention profiles" },
      ]
    },
    {
      groupName: "AI Preferences",
      tone: "blue",
      fields: [
        { type: 'text', name: "AI Profile", value: "Ops + Growth (Default)", description: "Core learning objective for the AI" },
        { type: 'toggle', name: "Predictive Staffing Alerts", description: "Notify before queue pressure builds up" },
        { type: 'toggle', name: "Automated Guest Recovery", description: "Trigger follow-ups for negative reviews" },
      ]
    },
    {
      groupName: "Notifications",
      tone: "coral",
      fields: [
        { type: 'toggle', name: "Email Summaries (Daily)", description: "End of day health snapshot" },
        { type: 'toggle', name: "SMS Critical Alerts", description: "Immediate paging for P1 issues" },
        { type: 'toggle', name: "Push Notifications", description: "Mobile app device alerts" },
      ]
    },
    {
      groupName: "Display & Appearance",
      tone: "mint",
      fields: [
        { type: 'toggle', name: "Dark Mode", description: "Enable dark theme across the workspace" },
        { type: 'toggle', name: "Compact View", description: "Increase data density on tables" },
        { type: 'text', name: "Primary Language", value: "English (US)", description: "Interface localization" },
      ]
    }
  ]

  return (
    <PageFrame
      eyebrow="Settings"
      title="Workspace Configuration"
      subtitle="Brand setup, integrations, roles, AI preferences, alerts, and platform controls."
      focus="Operational integrity, access governance, and system reliability"
    >
      <div className="grid gap-6 md:grid-cols-2 w-full">
        <div className="space-y-6">
          {settingsGroups.slice(0, 3).map((group) => (
            <DashboardCard key={group.groupName} tone={group.tone}>
              <div className="mb-6 pb-2 border-b-4 border-current opacity-80">
                <h3 className="font-heading text-xl font-bold uppercase">{group.groupName}</h3>
              </div>
              <div className="space-y-4">
                {group.fields.map((field) => (
                  <div key={field.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl border-4 border-[#1e1e24] bg-white text-[#1e1e24] shadow-[4px_4px_0px_#1e1e24] transition-transform hover:-translate-y-1">
                    <div className="flex-1">
                      <p className="font-bold uppercase text-sm">{field.name}</p>
                      {field.description && <p className="text-xs font-bold text-[#1e1e24]/60 mt-1">{field.description}</p>}
                      {field.type === 'text' && <p className="text-sm font-bold text-[#1e1e24] mt-2 bg-slate-100 inline-block px-3 py-1 rounded-lg border-2 border-transparent">{field.value}</p>}
                    </div>
                    {field.type === 'text' ? (
                      <button onClick={() => handleEdit(field.name)} className="control-btn control-btn-primary shrink-0 self-start sm:self-center">
                        Edit
                      </button>
                    ) : (
                      <div className="shrink-0 self-start sm:self-center">
                        <ToggleSwitch enabled={toggles[field.name]} onChange={() => handleToggle(field.name)} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </DashboardCard>
          ))}
        </div>
        <div className="space-y-6">
          {settingsGroups.slice(3).map((group) => (
            <DashboardCard key={group.groupName} tone={group.tone}>
              <div className="mb-6 pb-2 border-b-4 border-current opacity-80">
                <h3 className="font-heading text-xl font-bold uppercase">{group.groupName}</h3>
              </div>
              <div className="space-y-4">
                {group.fields.map((field) => (
                  <div key={field.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl border-4 border-[#1e1e24] bg-white text-[#1e1e24] shadow-[4px_4px_0px_#1e1e24] transition-transform hover:-translate-y-1">
                    <div className="flex-1">
                      <p className="font-bold uppercase text-sm">{field.name}</p>
                      {field.description && <p className="text-xs font-bold text-[#1e1e24]/60 mt-1">{field.description}</p>}
                      {field.type === 'text' && <p className="text-sm font-bold text-[#1e1e24] mt-2 bg-slate-100 inline-block px-3 py-1 rounded-lg border-2 border-transparent">{field.value}</p>}
                    </div>
                    {field.type === 'text' ? (
                      <button onClick={() => handleEdit(field.name)} className="control-btn control-btn-primary shrink-0 self-start sm:self-center">
                        Edit
                      </button>
                    ) : (
                      <div className="shrink-0 self-start sm:self-center">
                        <ToggleSwitch enabled={toggles[field.name]} onChange={() => handleToggle(field.name)} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </DashboardCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && createPortal(
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1e1e24]/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-md bg-white rounded-[40px] border-4 border-[#1e1e24] shadow-[8px_8px_0px_#1e1e24] p-6 sm:p-8 flex flex-col gap-6"
            >
              <h3 className="font-heading text-2xl font-bold text-[#1e1e24] uppercase leading-tight tracking-tight">Edit {activeSetting}</h3>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-[#1e1e24] tracking-widest opacity-80">New Value</label>
                <input type="text" placeholder="Enter new configuration..." className="input" autoFocus />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button onClick={() => setModalOpen(false)} className="control-btn bg-slate-200">Cancel</button>
                <button onClick={() => setModalOpen(false)} className="control-btn control-btn-primary">Save Changes</button>
              </div>
            </motion.div>
          </motion.div>,
          document.body
        )}
      </AnimatePresence>
    </PageFrame>
  )
}

function App() {
  const location = useLocation()

  return (
    <main className="app-shell">
      <div className="app-shell-inner">
        <aside className="sticky top-8 self-start hidden h-[calc(100vh-4rem)] w-80 overflow-y-auto rounded-[40px] border-4 border-[#1e1e24] bg-white p-6 shadow-[8px_8px_0px_#1e1e24] xl:block scrollbar-hide">
          <div className="mb-10 flex items-center justify-between">
            <h1 className="text-3xl font-heading font-extrabold tracking-tight text-[#1e1e24] flex items-center gap-2">
              <Compass className="h-8 w-8 text-yellow-400" />
              CLTR
            </h1>
          </div>

          <nav className="space-y-3">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''} text-[#1e1e24]`}>
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <section className="main-panel">
          <div className="top-nav-scroll">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `top-nav-chip ${isActive ? 'active' : ''}`}>
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>

          <header className="top-bar">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1e1e24]">
              <Compass size={15} />
              <span>The Daily Grind, NY</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="control-btn control-btn-ghost" aria-label="Data sync in progress">
                <span className="status-dot" />
                Syncing
              </button>
              <button className="control-btn inline-flex items-center gap-1">
                <CalendarRange size={13} />
                This week
              </button>
              <button className="control-btn control-btn-primary inline-flex items-center gap-1">
                <Bell size={13} />
                4 alerts
              </button>
            </div>
          </header>

          <AnimatePresence mode="wait">
            <motion.div 
              key={location.pathname} 
              initial={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }} 
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} 
              exit={{ opacity: 0, scale: 1.02, filter: 'blur(4px)' }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Routes>
                <Route path="/" element={<OverviewPage />} />
                <Route path="/strategy" element={<StrategyPage />} />
                <Route path="/operations" element={<OperationsPage />} />
                <Route path="/people" element={<PeoplePage />} />
                <Route path="/showcase" element={<ShowcasePage />} />
                <Route path="/insights" element={<InsightsPage />} />
                <Route path="/neighborhoods" element={<NeighborhoodsPage />} />
                <Route path="/experiences" element={<ExperiencesPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </main>
  )
}

export default App
