import { useState } from "react";

type Page = "dashboard" | "collection" | "market" | "profile";
type CardData = {
  name: string;
  set: string;
  price: number;
  change: number;
  week: number;
  graded: boolean;
  tag: string;
  color: string;
  shape: number;
};

const cards: CardData[] = [
  { name: "Fire Creature #012", set: "Ember Origins", price: 428.5, change: 8.4, week: 12.7, graded: true, tag: "PSA 10", color: "#92400e", shape: 0 },
  { name: "Water Creature #045", set: "Tidal Archive", price: 312.2, change: 5.2, week: 7.8, graded: true, tag: "BGS 9.5", color: "#155e75", shape: 1 },
  { name: "Forest Creature #031", set: "Verdant Age", price: 184.75, change: -4.1, week: -2.4, graded: false, tag: "NM", color: "#166534", shape: 2 },
  { name: "Shadow Creature #088", set: "Midnight Vault", price: 622, change: 3.6, week: 9.2, graded: true, tag: "CGC 9", color: "#4c1d95", shape: 3 },
  { name: "Stone Creature #104", set: "Ancient Peaks", price: 96.4, change: -2.8, week: 1.1, graded: false, tag: "LP", color: "#57534e", shape: 4 },
  { name: "Sky Creature #007", set: "Aerial Firsts", price: 785.3, change: 11.2, week: 18.5, graded: true, tag: "PSA 10", color: "#1e3a8a", shape: 5 },
  { name: "Light Creature #061", set: "Radiant Dawn", price: 245.6, change: -1.9, week: -4.2, graded: false, tag: "NM", color: "#854d0e", shape: 6 },
  { name: "Iron Creature #119", set: "Forged Legacy", price: 154.25, change: 2.7, week: 4.9, graded: false, tag: "NM", color: "#334155", shape: 7 },
  { name: "Frost Creature #023", set: "Frozen Frontier", price: 378.9, change: 6.1, week: 10.4, graded: true, tag: "PSA 9", color: "#0e7490", shape: 1 },
  { name: "Storm Creature #073", set: "Tempest Rising", price: 218.1, change: -6.3, week: -8.1, graded: false, tag: "MP", color: "#3730a3", shape: 3 },
];

const navItems: { id: Page | "add"; label: string; icon: string }[] = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "collection", label: "My Collection", icon: "stack" },
  { id: "market", label: "Open Market", icon: "chart" },
  { id: "add", label: "Add Card", icon: "plus" },
  { id: "profile", label: "Profile", icon: "user" },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    stack: <><rect x="5" y="4" width="14" height="16" rx="2" /><path d="M9 8h6M9 12h6" /><path d="M3 7V3a1 1 0 0 1 1-1h12" /></>,
    chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19V2" /><path d="M2 19h21" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    arrowUp: <path d="m7 17 10-10M7 7h10v10" />,
    arrowDown: <path d="m7 7 10 10M17 7v10H7" />,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    wallet: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M16 10h5v6h-5a3 3 0 0 1 0-6ZM7 6V4h10v2" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="logo"><span className="logo-mark"><i /><i /><i /></span>{!compact && <span>Slab<span>Track</span></span>}</div>;
}

function CardVisual({ card, size = "full" }: { card: CardData; size?: "full" | "thumb" | "large" }) {
  return (
    <div className={`card-visual ${size}`} style={{ "--card-color": card.color } as React.CSSProperties}>
      <div className="card-namebar">{size === "thumb" ? card.name.split(" #")[0] : card.name}</div>
      <div className={`abstract shape-${card.shape % 4}`}>
        <span className="shape-main" /><span className="shape-ring" /><span className="shape-dot" />
      </div>
      <div className="card-footer"><span>{card.set.split(" ")[0]}</span><span>ST</span></div>
      <div className="card-tag">{card.tag}</div>
    </div>
  );
}

function Change({ value, suffix = "%" }: { value: number; suffix?: string }) {
  const positive = value >= 0;
  return <span className={`change ${positive ? "positive" : "negative"}`}><Icon name={positive ? "arrowUp" : "arrowDown"} size={13} />{positive ? "+" : ""}{value}{suffix}</span>;
}

type Range = "1D" | "1M" | "1Y" | "YTD";

const rangeData: Record<Range, { points: number[]; labels: string[]; portfolio: string; percent: string; period: string; card: string }> = {
  "1D": { points: [18, 16, 22, 19, 31, 28, 42, 39, 52, 48, 63, 59, 74, 81], labels: ["10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"], portfolio: "+$342.10", percent: "+2.8%", period: "today", card: "+$18.40" },
  "1M": { points: [14, 22, 18, 29, 34, 31, 45, 42, 55, 61, 58, 68, 75, 84], labels: ["May 1", "May 7", "May 13", "May 19", "May 25", "May 31"], portfolio: "+$1,120.40", percent: "+9.9%", period: "this month", card: "+$46.20" },
  "1Y": { points: [29, 24, 32, 21, 37, 45, 41, 55, 49, 63, 58, 72, 69, 88], labels: ["Jun", "Aug", "Oct", "Dec", "Feb", "Apr"], portfolio: "+$3,864.70", percent: "+44.8%", period: "this year", card: "+$126.80" },
  "YTD": { points: [35, 29, 38, 34, 46, 43, 52, 49, 61, 57, 70, 66, 79, 86], labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"], portfolio: "+$2,442.25", percent: "+24.3%", period: "year to date", card: "+$84.60" },
};

function Chart({ red = false, compact = false, range = "1D", baseValue = 12480.55 }: { red?: boolean; compact?: boolean; range?: Range; baseValue?: number }) {
  const line = red
    ? "M0 32 C22 29 28 20 48 23 S73 42 94 35 S118 17 138 24 S164 45 184 38 S207 30 230 47 S260 39 280 43"
    : "M0 76 C24 68 31 78 54 62 S88 66 109 51 S143 58 164 43 S198 48 219 31 S254 36 280 13";
  if (compact) {
    return <svg className="sparkline" viewBox="0 0 280 90" preserveAspectRatio="none"><path d={line} fill="none" stroke={red ? "#EF4444" : "#22C55E"} strokeWidth="4" /></svg>;
  }
  const data = rangeData[range];
  const [activeIndex, setActiveIndex] = useState(data.points.length - 3);
  const safeIndex = Math.min(activeIndex, data.points.length - 1);
  const coords = data.points.map((point, i) => ({
    x: (i / (data.points.length - 1)) * 900,
    y: 248 - ((point - 8) / 84) * 215,
  }));
  const chartPath = coords.map((point, i) => `${i ? "L" : "M"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
  const fillPath = `${chartPath} L 900 280 L 0 280 Z`;
  const active = coords[safeIndex];
  const displayedValue = baseValue * (0.965 + data.points[safeIndex] / 2400);
  const pointLabel = range === "1D" ? `Today, ${10 + Math.floor(safeIndex * 5 / 13)}:${safeIndex % 2 ? "30" : "00"}` : data.labels[Math.min(Math.floor(safeIndex * data.labels.length / data.points.length), data.labels.length - 1)];
  const moveCrosshair = (event: React.PointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    setActiveIndex(Math.round((x / rect.width) * (data.points.length - 1)));
  };
  return (
    <div className="chart-wrap interactive-chart">
      <div className="y-labels"><span>${(baseValue * 1.02 / 1000).toFixed(1)}k</span><span>${(baseValue / 1000).toFixed(1)}k</span><span>${(baseValue * .98 / 1000).toFixed(1)}k</span><span>${(baseValue * .96 / 1000).toFixed(1)}k</span></div>
      <svg className="main-chart" viewBox="0 0 900 280" preserveAspectRatio="none" onPointerMove={moveCrosshair} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); moveCrosshair(event); }}>
        <defs><linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={red ? "#EF4444" : "#22C55E"} stopOpacity=".18" /><stop offset="1" stopColor={red ? "#EF4444" : "#22C55E"} stopOpacity="0" /></linearGradient></defs>
        {[35, 102, 169, 236].map(y => <line key={y} x1="0" y1={y} x2="900" y2={y} stroke="#2A2F3A" strokeDasharray="4 6" />)}
        <path d={fillPath} fill="url(#chart-fill)" />
        <path d={chartPath} fill="none" stroke={red ? "#EF4444" : "#22C55E"} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <line x1={active.x} y1="18" x2={active.x} y2="266" stroke="#778195" strokeDasharray="3 5" />
        <circle cx={active.x} cy={active.y} r="6" fill={red ? "#EF4444" : "#22C55E"} stroke="#0F1115" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <rect className="chart-hit-area" x="0" y="0" width="900" height="280" fill="transparent" />
      </svg>
      <div className="chart-tooltip" style={{ left: `${Math.max(4, Math.min(84, active.x / 9))}%` }}><small>{pointLabel}</small><strong>${displayedValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div>
      <div className="x-labels">{data.labels.map(label => <span key={label}>{label}</span>)}</div>
    </div>
  );
}

function RangeToggle({ value, onChange }: { value: Range; onChange: (range: Range) => void }) {
  return <div className="range-toggle">{(["1D", "1M", "1Y", "YTD"] as Range[]).map(x => <button className={value === x ? "active" : ""} onClick={() => onChange(x)} key={x}>{x}</button>)}</div>;
}

function Sidebar({ page, setPage, openModal, openAccount }: { page: Page; setPage: (p: Page) => void; openModal: () => void; openAccount: () => void }) {
  return (
    <aside className="sidebar">
      <Logo />
      <nav>
        <span className="nav-label">OVERVIEW</span>
        {navItems.map(item => <button key={item.id} className={page === item.id ? "active" : ""} onClick={() => item.id === "add" ? openModal() : setPage(item.id as Page)}><Icon name={item.icon} /><span>{item.label}</span>{item.id === "market" && <b>Beta</b>}</button>)}
      </nav>
      <button className="sidebar-foot" onClick={openAccount}>
        <div className="mini-avatar">JD</div><div><strong>Jordan Davis</strong><span>Collector</span></div><Icon name="chevron" size={16} />
      </button>
    </aside>
  );
}

function AppHeader({ page }: { page: Page }) {
  const titles = { dashboard: "Dashboard", collection: "My Collection", market: "Open Market", profile: "Profile" };
  return <header className="app-header"><div><span>Portfolio</span><Icon name="chevron" size={12} /><strong>{titles[page]}</strong></div><div className="header-actions"><label className="global-search"><Icon name="search" size={16} /><input placeholder="Search cards..." /><kbd>⌘K</kbd></label><div className="index-chip"><span>SlabIndex</span><strong>1,842</strong><b>+1.2%</b></div><button aria-label="Notifications"><Icon name="bell" size={19} /><i /></button></div></header>;
}

function Login({ onLogin }: { onLogin: () => void }) {
  return (
    <main className="login-screen">
      <div className="login-ambient ambient-one" /><div className="login-ambient ambient-two" />
      <section className="login-panel">
        <Logo />
        <div className="login-copy"><h1>Welcome back</h1><p>Track your collection like a portfolio.</p></div>
        <form onSubmit={e => { e.preventDefault(); onLogin(); }}>
          <label>Email address<input type="email" placeholder="you@example.com" defaultValue="collector@slabtrack.app" /></label>
          <label>Password<div className="password"><input type="password" defaultValue="password123" /><button type="button"><Icon name="eye" size={18} /></button></div></label>
          <div className="form-row"><label className="checkbox"><input type="checkbox" defaultChecked /><span><Icon name="check" size={12} /></span>Remember me</label><button type="button" className="text-link">Forgot password?</button></div>
          <button className="primary-btn login-btn">Log in <Icon name="chevron" size={17} /></button>
        </form>
        <p className="signup">New to SlabTrack? <button>Create account</button></p>
        <div className="secure-note"><span><Icon name="wallet" size={15} /></span>Your portfolio data is private and secure</div>
      </section>
      <p className="login-footer">© 2025 SlabTrack · Demo data only</p>
    </main>
  );
}

function StatTile({ label, value, detail, icon }: { label: string; value: string; detail: React.ReactNode; icon: string }) {
  return <div className="stat-tile"><div className="stat-icon"><Icon name={icon} /></div><div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></div>;
}

function MoverList({ title, items, red = false, onCard }: { title: string; items: CardData[]; red?: boolean; onCard: (c: CardData) => void }) {
  return <section className="panel movers"><div className="section-head"><h2>{title}</h2><button>View all <Icon name="chevron" size={14} /></button></div>{items.map(card => <button className="mover-row" key={card.name} onClick={() => onCard(card)}><CardVisual card={card} size="thumb" /><div><strong>{card.name}</strong><span>{card.set}</span></div><div className="mover-price"><strong>${card.price.toFixed(2)}</strong><Change value={red ? -Math.abs(card.change) : Math.abs(card.change)} /></div></button>)}</section>;
}

function Dashboard({ onCard }: { onCard: (c: CardData) => void }) {
  const [range, setRange] = useState<Range>("1D");
  const performance = rangeData[range];
  return (
    <div className="page">
      <div className="welcome-row"><div><h1>Good morning, Jordan</h1><p>Here’s how your collection is performing today.</p></div><button className="outline-btn">Export report</button></div>
      <section className="portfolio-panel panel">
        <div className="portfolio-top"><div><span className="eyebrow">TOTAL PORTFOLIO VALUE</span><div className="big-value">$12,480.55</div><p><span className="gain-pill"><Icon name="arrowUp" size={13} />{performance.portfolio}</span><strong>{performance.percent}</strong><span>{performance.period}</span></p></div><RangeToggle value={range} onChange={setRange} /></div>
        <Chart range={range} />
      </section>
      <div className="stats-grid">
        <StatTile label="TOTAL GAIN / LOSS" value="+$2,184.20" detail={<span className="positive">+21.2% all time</span>} icon="chart" />
        <StatTile label="CARDS OWNED" value="47" detail="Across 8 unique cards" icon="stack" />
        <StatTile label="GRADED / UNGRADED" value="18 / 29" detail={<span className="split-bar"><i /><i /></span>} icon="grid" />
      </div>
      <div className="movers-grid"><MoverList title="Top Gainers" items={[cards[5], cards[0], cards[8]]} onCard={onCard} /><MoverList title="Top Losers" items={[cards[9], cards[2], cards[4]]} red onCard={onCard} /></div>
      <Holdings onCard={onCard} />
    </div>
  );
}

function Holdings({ onCard }: { onCard: (c: CardData) => void }) {
  return <section className="panel holdings"><div className="section-head"><div><h2>Holdings</h2><p>Your individual card positions</p></div><button>View collection <Icon name="chevron" size={14} /></button></div><div className="table-wrap"><table><thead><tr><th>ASSET</th><th>TYPE</th><th>QTY</th><th>PRICE</th><th>TODAY</th><th>TOTAL VALUE</th><th /></tr></thead><tbody>{cards.slice(0, 5).map((card, i) => <tr key={card.name} onClick={() => onCard(card)}><td><div className="asset-cell"><CardVisual card={card} size="thumb" /><div><strong>{card.name}</strong><span>{card.set}</span></div></div></td><td><span className="tag">{card.graded ? card.tag : "Ungraded · " + card.tag}</span></td><td>{[2, 1, 4, 1, 3][i]}</td><td>${card.price.toFixed(2)}</td><td><Change value={card.change} /></td><td><strong>${(card.price * [2, 1, 4, 1, 3][i]).toFixed(2)}</strong></td><td><Icon name="chevron" size={16} /></td></tr>)}</tbody></table></div></section>;
}

function Collection({ onCard, openModal }: { onCard: (c: CardData) => void; openModal: () => void }) {
  const [filter, setFilter] = useState("All");
  const visible = cards.slice(0, 8).filter(c => filter === "All" || (filter === "Graded" ? c.graded : !c.graded));
  return <div className="page collection-page"><div className="title-row"><div><h1>My Collection</h1><p><strong>47 cards</strong> · Current value $12,480.55</p></div><button className="primary-btn" onClick={openModal}><Icon name="plus" size={18} />Add Card</button></div><div className="filterbar"><div className="chips">{["All", "Graded", "Ungraded"].map(x => <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div><div className="selects"><select defaultValue=""><option value="" disabled>Set: All</option><option>Ember Origins</option></select><select defaultValue=""><option value="" disabled>Rarity: All</option><option>Rare</option></select><select defaultValue="value"><option value="value">Sort: Value high</option><option>Name A–Z</option></select></div></div><div className="collection-grid">{visible.map(card => <button className="collection-card" key={card.name} onClick={() => onCard(card)}><CardVisual card={card} /><div className="collection-meta"><div><strong>{card.name}</strong><span>{card.set}</span></div><div><strong>${card.price.toFixed(2)}</strong><Change value={card.change} /></div></div></button>)}</div></div>;
}

function Market({ onCard }: { onCard: (c: CardData) => void }) {
  const [filter, setFilter] = useState("All");
  const visible = cards.filter(c => filter === "All" || (filter === "Graded" ? c.graded : !c.graded));
  return <div className="page market-page"><div className="title-row"><div><h1>Open Market</h1><p>Discover cards and track market movement.</p></div><div className="market-status"><span />MARKET OPEN <b>Closes 8:00 PM</b></div></div><div className="market-tools"><div className="search"><Icon name="search" /><input placeholder="Search cards by name, set, or number" /><kbd>⌘ K</kbd></div><div className="chips">{["All", "Graded", "Ungraded"].map(x => <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div></div><section className="panel market-table"><table><thead><tr><th>CARD</th><th>TYPE</th><th>PRICE</th><th>24H</th><th>7D</th><th>VOLUME</th><th>POPULARITY</th><th>7D TREND</th><th /></tr></thead><tbody>{visible.map((card, i) => <tr key={card.name} onClick={() => onCard(card)}><td><div className="asset-cell"><CardVisual card={card} size="thumb" /><div><strong>{card.name}</strong><span>{card.set}</span></div></div></td><td><span className="type-dot"><i className={card.graded ? "graded" : ""} />{card.graded ? "Graded" : "Ungraded"}</span></td><td><strong>${card.price.toFixed(2)}</strong></td><td><Change value={card.change} /></td><td><Change value={card.week} /></td><td>${[42.8, 28.4, 18.7, 65.2, 9.4, 81.3, 14.8, 22.6, 36.2, 12.1][i]}k</td><td><div className="popularity"><span><i style={{ width: `${92 - i * 5}%` }} /></span>{92 - i * 5}</div></td><td><Chart compact red={card.week < 0} /></td><td><Icon name="chevron" size={15} /></td></tr>)}</tbody></table></section></div>;
}

function Detail({ card, back }: { card: CardData; back: () => void }) {
  const [range, setRange] = useState<Range>("1D");
  const performance = rangeData[range];
  return <div className="page detail-page"><button className="back-btn" onClick={back}>← Back to market</button><div className="detail-hero"><div className="detail-card-column"><div className="slab-case"><div className="slab-label"><Logo compact /><div><strong>{card.tag}</strong><span>AUTHENTICATED</span></div></div><CardVisual card={card} size="large" /><div className="cert-strip">SLABTRACK VERIFIED · 9482015</div></div><div className="detail-actions"><button className="primary-btn">Add to Collection</button><button className="outline-btn">Add to Watchlist</button></div></div><section className="detail-data"><div className="detail-title"><div><span className="eyebrow">{card.set.toUpperCase()} · #{card.name.split("#")[1]}</span><h1>{card.name.split(" #")[0]}</h1><p>{card.graded ? `${card.tag} · Professionally graded` : `${card.tag} · Ungraded`}</p></div><button className="watch">☆</button></div><div className="detail-price"><span>MARKET PRICE</span><strong>${card.price.toFixed(2)}</strong><p><Change value={Math.abs(card.change)} /> <span>{performance.card} {performance.period}</span></p></div><div className="detail-chart-head"><h2>Price history</h2><RangeToggle value={range} onChange={setRange} /></div><Chart range={range} baseValue={card.price} /><div className="market-stats"><div><span>52-WEEK HIGH</span><strong>${(card.price * 1.28).toFixed(2)}</strong></div><div><span>52-WEEK LOW</span><strong>${(card.price * .64).toFixed(2)}</strong></div><div><span>24H VOLUME</span><strong>$42.8k</strong></div><div><span>POPULARITY</span><strong>92 / 100</strong><div className="meter"><i /></div></div></div></section></div>{card.graded ? <GradedInfo card={card} /> : <UngradedInfo card={card} />}</div>;
}

function GradedInfo({ card }: { card: CardData }) {
  return <div className="detail-lower"><section className="panel info-panel"><div className="section-head"><h2>Grading details</h2><span className="verified"><Icon name="check" size={13} />VERIFIED</span></div><div className="info-grid"><div><span>GRADING COMPANY</span><strong>{card.tag.split(" ")[0]}</strong></div><div><span>GRADE</span><strong>{card.tag.split(" ").slice(1).join(" ")}</strong></div><div><span>CERTIFICATION NO.</span><strong>94820157</strong></div><div><span>POPULATION</span><strong>1,284</strong></div></div></section><section className="panel grade-table"><h2>Price by grade</h2><table><tbody><tr><td>PSA 8</td><td>$182.40</td><td><Change value={1.2} /></td></tr><tr><td>PSA 9</td><td>$286.20</td><td><Change value={3.8} /></td></tr><tr className="highlight"><td>PSA 10</td><td>${card.price.toFixed(2)}</td><td><Change value={card.change} /></td></tr></tbody></table></section></div>;
}

function UngradedInfo({ card }: { card: CardData }) {
  return <div className="detail-lower"><section className="panel info-panel"><div className="section-head"><h2>Condition details</h2></div><div className="info-grid"><div><span>CONDITION</span><strong>{card.tag} · Near Mint</strong></div><div><span>RAW MARKET PRICE</span><strong>${card.price.toFixed(2)}</strong></div><div><span>RECENT SALES</span><strong>148</strong></div><div><span>PRICE CONFIDENCE</span><strong>High</strong></div></div></section><section className="panel grading-estimate"><span className="eyebrow">GRADING ESTIMATE</span><h2>Is grading worth it?</h2><div><span>Expected value after grading</span><strong>${(card.price * 2.34).toFixed(2)}</strong></div><div><span>Estimated grading cost</span><strong className="negative">−$45.00</strong></div><hr /><div><span>Potential upside</span><strong className="positive">+${(card.price * 1.34 - 45).toFixed(2)}</strong></div></section></div>;
}

function Profile({ onLogout }: { onLogout: () => void }) {
  return <div className="page profile-page"><div className="title-row"><div><h1>Profile</h1><p>Manage your account and preferences.</p></div></div><section className="panel profile-card"><div className="avatar">JD</div><div className="profile-info"><h2>Jordan Davis</h2><p>collector@slabtrack.app</p><span>Member since March 2023</span></div><button className="outline-btn">Edit profile</button></section><div className="profile-stats"><div><span>TOTAL PORTFOLIO VALUE</span><strong>$12,480.55</strong><Change value={2.8} /></div><div><span>CARDS OWNED</span><strong>47</strong><p>8 unique assets</p></div><div><span>BEST PERFORMER</span><strong>Sky Creature #007</strong><Change value={11.2} /></div></div><section className="panel settings"><h2>Settings</h2><div className="setting-row"><div><span className="setting-icon"><Icon name="bell" /></span><div><strong>Notifications</strong><p>Price alerts and portfolio updates</p></div></div><label className="switch"><input type="checkbox" defaultChecked /><span /></label></div><div className="setting-row"><div><span className="setting-icon">$</span><div><strong>Currency</strong><p>Prices display in your local currency</p></div></div><button>USD <Icon name="chevron" size={15} /></button></div><div className="setting-row"><div><span className="setting-icon">◐</span><div><strong>Theme</strong><p>Choose your interface appearance</p></div></div><button>Dark <Icon name="chevron" size={15} /></button></div><button className="setting-row logout-row" onClick={onLogout}><div><span className="setting-icon"><Icon name="logout" /></span><div><strong>Log out</strong><p>Sign out of your SlabTrack account</p></div></div><Icon name="chevron" size={16} /></button></section></div>;
}

function AccountDrawer({ close, viewProfile, logout }: { close: () => void; viewProfile: () => void; logout: () => void }) {
  return <div className="drawer-backdrop" onMouseDown={event => event.target === event.currentTarget && close()}>
    <aside className="account-drawer">
      <div className="drawer-head"><span>ACCOUNT</span><button onClick={close} aria-label="Close account panel">×</button></div>
      <div className="drawer-profile"><div className="avatar">JD</div><div><h2>Jordan Davis</h2><p>collector@slabtrack.app</p><button onClick={viewProfile}>View profile <Icon name="chevron" size={13} /></button></div></div>
      <div className="drawer-section"><span className="drawer-label">PREFERENCES</span>
        <button><span className="setting-icon"><Icon name="bell" size={17} /></span><div><strong>Notifications</strong><small>Portfolio and price updates</small></div><Icon name="chevron" size={15} /></button>
        <button><span className="setting-icon">$</span><div><strong>Currency</strong><small>USD · US Dollar</small></div><Icon name="chevron" size={15} /></button>
        <button><span className="setting-icon">◐</span><div><strong>Theme</strong><small>Dark</small></div><Icon name="chevron" size={15} /></button>
      </div>
      <div className="drawer-section"><span className="drawer-label">COLLECTION</span>
        <button><span className="setting-icon">☆</span><div><strong>Watchlist</strong><small>Cards you’re following</small></div><b className="count-badge">12</b></button>
        <div className="drawer-toggle-row"><span className="setting-icon"><Icon name="chart" size={17} /></span><div><strong>Price Alerts</strong><small>Notify on major price moves</small></div><label className="switch"><input type="checkbox" defaultChecked /><span /></label></div>
      </div>
      <div className="drawer-section"><button><span className="setting-icon">?</span><div><strong>Help &amp; Support</strong><small>Guides and contact support</small></div><Icon name="chevron" size={15} /></button></div>
      <button className="drawer-logout" onClick={logout}><Icon name="logout" size={18} />Log out</button>
    </aside>
  </div>;
}

function AddModal({ close }: { close: () => void }) {
  const [graded, setGraded] = useState(true);
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && close()}><div className="modal"><div className="modal-head"><div><span className="eyebrow">NEW POSITION</span><h2>Add card to portfolio</h2></div><button onClick={close}>×</button></div><div className="modal-body"><label className="search modal-search"><Icon name="search" /><input placeholder="Search by card name, set, or number" autoFocus /></label><div className="search-result"><CardVisual card={cards[0]} size="thumb" /><div><strong>Fire Creature #012</strong><span>Ember Origins · Rare</span></div><Icon name="check" size={18} /></div><div className="field-label">CARD TYPE</div><div className="segmented"><button className={graded ? "active" : ""} onClick={() => setGraded(true)}>Graded</button><button className={!graded ? "active" : ""} onClick={() => setGraded(false)}>Ungraded</button></div>{graded ? <div className="form-grid three"><label>Grading company<select><option>PSA</option><option>BGS</option><option>CGC</option></select></label><label>Grade<select><option>10</option><option>9.5</option><option>9</option><option>8</option></select></label><label>Cert number<input placeholder="e.g. 94820157" /></label></div> : <div className="form-grid"><label>Condition<select><option>NM — Near Mint</option><option>LP — Lightly Played</option><option>MP — Moderately Played</option></select></label></div>}<div className="form-grid three"><label>Purchase price<div className="money-input"><span>$</span><input placeholder="0.00" /></div></label><label>Purchase date<input type="date" /></label><label>Quantity<input type="number" defaultValue="1" min="1" /></label></div></div><div className="modal-foot"><button className="outline-btn" onClick={close}>Cancel</button><button className="primary-btn" onClick={close}>Add to Portfolio</button></div></div></div>;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState<Page>("dashboard");
  const [detail, setDetail] = useState<CardData | null>(null);
  const [modal, setModal] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
  const navigate = (p: Page) => { setDetail(null); setPage(p); };
  const logout = () => { setAccountOpen(false); setLoggedIn(false); };
  return <div className="app-shell"><Sidebar page={page} setPage={navigate} openModal={() => setModal(true)} openAccount={() => setAccountOpen(true)} /><main className="main-area"><AppHeader page={page} />{detail ? <Detail card={detail} back={() => setDetail(null)} /> : page === "dashboard" ? <Dashboard onCard={setDetail} /> : page === "collection" ? <Collection onCard={setDetail} openModal={() => setModal(true)} /> : page === "market" ? <Market onCard={setDetail} /> : <Profile onLogout={logout} />}</main>{modal && <AddModal close={() => setModal(false)} />}{accountOpen && <AccountDrawer close={() => setAccountOpen(false)} viewProfile={() => { navigate("profile"); setAccountOpen(false); }} logout={logout} />}</div>;
}
