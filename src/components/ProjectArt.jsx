function ZainabSeafoodsPreview({ title }) {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" role="img" aria-label={`${title} interface preview`}>
      <defs>
        <linearGradient id="zs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#051326" />
          <stop offset="55%" stopColor="#0A2540" />
          <stop offset="100%" stopColor="#040b18" />
        </linearGradient>
        <radialGradient id="zs-glow" cx="76%" cy="28%" r="52%">
          <stop offset="0%" stopColor="rgba(56,189,248,0.28)" />
          <stop offset="55%" stopColor="rgba(224,122,95,0.12)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="zs-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#zs-bg)" />
      <rect width="800" height="500" fill="url(#zs-glow)" />

      {/* Subtle maritime grid */}
      <g stroke="rgba(56,189,248,0.06)" strokeWidth="1">
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={`zv-${x}`} x1={x} y1="0" x2={x} y2="500" />
        ))}
        {[100, 200, 300, 400].map((y) => (
          <line key={`zh-${y}`} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* Top navigation bar */}
      <rect x="36" y="28" width="728" height="44" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(56,189,248,0.16)" />
      <text x="58" y="55" fill="#eef1fa" fontSize="12" fontWeight="700" letterSpacing="2.4" fontFamily="Syne, sans-serif">
        ZAINAB SEAFOODS
      </text>
      <text x="275" y="54" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
        Products (39)
      </text>
      <text x="370" y="54" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
        Quality &amp; HACCP
      </text>
      <rect x="618" y="37" width="130" height="26" rx="13" fill="rgba(224,122,95,0.18)" stroke="rgba(224,122,95,0.55)" />
      <text x="683" y="54" textAnchor="middle" fill="#ffd8ce" fontSize="10" letterSpacing="1" fontFamily="Outfit, sans-serif">
        EXPORT QUOTE
      </text>

      {/* Hero export banner */}
      <rect x="36" y="90" width="466" height="214" rx="18" fill="url(#zs-card)" stroke="rgba(56,189,248,0.24)" />
      <rect x="60" y="112" width="234" height="20" rx="10" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.32)" />
      <text x="74" y="125" fill="#38BDF8" fontSize="8.5" letterSpacing="1.6" fontFamily="JetBrains Mono, monospace">
        EU APPROVED · HACCP · FAO AREA 51
      </text>
      <text x="60" y="164" fill="#eef1fa" fontSize="24" fontWeight="700" fontFamily="Syne, sans-serif">
        Frozen Seafood Export
      </text>
      <text x="60" y="194" fill="#38BDF8" fontSize="22" fontWeight="600" fontFamily="Syne, sans-serif">
        Veraval, India
      </text>
      <text x="60" y="224" fill="#9ba3bc" fontSize="11.5" fontFamily="Outfit, sans-serif">
        IQF &amp; Block Frozen Fin Fish, Cephalopods, and Shrimps.
      </text>
      <rect x="60" y="246" width="142" height="34" rx="17" fill="#38BDF8" />
      <text x="131" y="267" textAnchor="middle" fill="#04101f" fontSize="11" fontWeight="600" fontFamily="Outfit, sans-serif">
        Explore Catalog
      </text>
      <rect x="214" y="246" width="136" height="34" rx="17" fill="rgba(224,122,95,0.9)" />
      <text x="282" y="267" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="Outfit, sans-serif">
        Request RFQ
      </text>

      {/* Cold-chain / container telemetry card */}
      <rect x="520" y="90" width="244" height="214" rx="18" fill="url(#zs-card)" stroke="rgba(56,189,248,0.22)" />
      <text x="542" y="122" fill="#38BDF8" fontSize="9.5" letterSpacing="1.8" fontFamily="JetBrains Mono, monospace">
        EXPORT TELEMETRY
      </text>
      {[
        { y: 146, label: 'COLD CHAIN', val: '-18°C / -40°C' },
        { y: 194, label: 'CONTAINER', val: '20ft / 40ft FCL' },
        { y: 242, label: 'INQUIRY API', val: 'POST /api/inquiry' },
      ].map((row) => (
        <g key={row.label}>
          <rect x="540" y={row.y} width="204" height="38" rx="10" fill="rgba(4,12,28,0.55)" stroke="rgba(255,255,255,0.08)" />
          <text x="554" y={row.y + 15} fill="#9ba3bc" fontSize="8" letterSpacing="1.3" fontFamily="JetBrains Mono, monospace">
            {row.label}
          </text>
          <text x="554" y={row.y + 30} fill="#eef1fa" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {row.val}
          </text>
        </g>
      ))}

      {/* Product category cards */}
      {[
        { x: 36, name: 'Fin Fish (28)', spec: 'Ribbon Fish · Pomfret', badge: 'BLOCK / PLATE', accent: '#38BDF8' },
        { x: 286, name: 'Cephalopods (3)', spec: 'Whole Squid · Cuttlefish', badge: 'IQF / BLOCK', accent: '#9ad7e4' },
        { x: 536, name: 'Crustaceans (4)', spec: 'Blanched IQF Shrimps', badge: 'IQF / IWP', accent: '#E07A5F' },
      ].map((item) => (
        <g key={item.name}>
          <rect
            x={item.x}
            y="322"
            width="228"
            height="146"
            rx="16"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.09)"
          />
          <rect x={item.x + 18} y="340" width="96" height="18" rx="9" fill="rgba(56,189,248,0.12)" />
          <text x={item.x + 28} y="352" fill={item.accent} fontSize="8.5" letterSpacing="1.1" fontFamily="JetBrains Mono, monospace">
            {item.badge}
          </text>
          <text x={item.x + 18} y="392" fill="#eef1fa" fontSize="15" fontWeight="600" fontFamily="Syne, sans-serif">
            {item.name}
          </text>
          <text x={item.x + 18} y="416" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
            {item.spec}
          </text>
          <text x={item.x + 18} y="446" fill={item.accent} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            /products/[slug]
          </text>
        </g>
      ))}
    </svg>
  )
}

function MobileXPreview({ title }) {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" role="img" aria-label={`${title} interface preview`}>
      <defs>
        <linearGradient id="mx-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#070b1a" />
          <stop offset="55%" stopColor="#0b1330" />
          <stop offset="100%" stopColor="#060814" />
        </linearGradient>
        <radialGradient id="mx-glow" cx="72%" cy="32%" r="48%">
          <stop offset="0%" stopColor="rgba(124,155,255,0.34)" />
          <stop offset="55%" stopColor="rgba(139,92,246,0.16)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="mx-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#mx-bg)" />
      <rect width="800" height="500" fill="url(#mx-glow)" />

      {/* Subtle grid */}
      <g stroke="rgba(124,155,255,0.06)" strokeWidth="1">
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="500" />
        ))}
        {[100, 200, 300, 400].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* Storefront top bar */}
      <rect x="36" y="28" width="728" height="44" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      <text x="58" y="55" fill="#eef1fa" fontSize="13" fontWeight="700" letterSpacing="3" fontFamily="Syne, sans-serif">
        MOBILEX
      </text>
      <text x="230" y="54" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
        Cases
      </text>
      <text x="295" y="54" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
        Audio
      </text>
      <text x="358" y="54" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
        MagSafe
      </text>
      <rect x="646" y="37" width="102" height="26" rx="13" fill="rgba(124,155,255,0.18)" stroke="rgba(124,155,255,0.45)" />
      <text x="697" y="54" textAnchor="middle" fill="#eef1fa" fontSize="10" letterSpacing="1.2" fontFamily="Outfit, sans-serif">
        CART (2)
      </text>

      {/* Hero featured product banner */}
      <rect x="36" y="90" width="440" height="214" rx="18" fill="url(#mx-card)" stroke="rgba(124,155,255,0.22)" />
      <text x="62" y="128" fill="#7c9bff" fontSize="10" letterSpacing="2.4" fontFamily="JetBrains Mono, monospace">
        NEW DROP · SERIES 04
      </text>
      <text x="62" y="164" fill="#eef1fa" fontSize="26" fontWeight="700" fontFamily="Syne, sans-serif">
        Carbon Armor
      </text>
      <text x="62" y="194" fill="#eef1fa" fontSize="26" fontWeight="700" fontFamily="Syne, sans-serif">
        &amp; MagSafe Gear
      </text>
      <text x="62" y="224" fill="#9ba3bc" fontSize="12" fontFamily="Outfit, sans-serif">
        Precision-molded cases, GaN chargers &amp; wireless audio.
      </text>
      <rect x="62" y="246" width="128" height="34" rx="17" fill="#7c9bff" />
      <text x="126" y="267" textAnchor="middle" fill="#04050b" fontSize="11" fontWeight="600" fontFamily="Outfit, sans-serif">
        Explore Catalog
      </text>

      {/* Right floating smartphone hardware visual */}
      <rect x="502" y="90" width="262" height="214" rx="18" fill="url(#mx-card)" stroke="rgba(139,92,246,0.28)" />
      <circle cx="633" cy="197" r="78" fill="none" stroke="rgba(124,155,255,0.25)" strokeDasharray="4 6" />
      <rect x="583" y="114" width="100" height="168" rx="20" fill="#090f26" stroke="#9eb4ff" strokeWidth="1.5" />
      <rect x="615" y="124" width="36" height="6" rx="3" fill="#1d284d" />
      <circle cx="633" cy="194" r="24" fill="none" stroke="#8b5cf6" strokeWidth="2.2" />
      <rect x="630" y="224" width="6" height="16" rx="3" fill="#9ad7e4" />

      {/* Product row */}
      {[
        { x: 36, name: 'MagCharge 65W', price: '$49', tag: 'FAST CHARGE', accent: '#7c9bff' },
        { x: 286, name: 'Nova Buds Pro', price: '$89', tag: 'ANC AUDIO', accent: '#9ad7e4' },
        { x: 536, name: 'Aramid Shield', price: '$34', tag: 'PROTECTION', accent: '#8b5cf6' },
      ].map((item) => (
        <g key={item.name}>
          <rect
            x={item.x}
            y="322"
            width="228"
            height="146"
            rx="16"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.09)"
          />
          <rect x={item.x + 18} y="340" width="84" height="18" rx="9" fill="rgba(124,155,255,0.12)" />
          <text x={item.x + 28} y="352" fill={item.accent} fontSize="8.5" letterSpacing="1.2" fontFamily="JetBrains Mono, monospace">
            {item.tag}
          </text>
          <text x={item.x + 18} y="392" fill="#eef1fa" fontSize="15" fontWeight="600" fontFamily="Syne, sans-serif">
            {item.name}
          </text>
          <text x={item.x + 18} y="416" fill="#9ba3bc" fontSize="11" fontFamily="Outfit, sans-serif">
            In stock · Ships today
          </text>
          <text x={item.x + 18} y="448" fill="#eef1fa" fontSize="16" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {item.price}
          </text>
          <circle cx={item.x + 196} cy="442" r="14" fill="rgba(124,155,255,0.16)" stroke={item.accent} strokeWidth="1" />
          <path d={`M${item.x + 191} 442h10M${item.x + 196} 437v10`} stroke="#eef1fa" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

function EcoTrackPreview({ title }) {
  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" role="img" aria-label={`${title} telemetry preview`}>
      <defs>
        <linearGradient id="gc-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#050915" />
          <stop offset="55%" stopColor="#08142b" />
          <stop offset="100%" stopColor="#060814" />
        </linearGradient>
        <radialGradient id="gc-glow" cx="35%" cy="48%" r="52%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.24)" />
          <stop offset="55%" stopColor="rgba(154,215,228,0.14)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      <rect width="800" height="500" fill="url(#gc-bg)" />
      <rect width="800" height="500" fill="url(#gc-glow)" />

      {/* Top dashboard header */}
      <rect x="34" y="28" width="732" height="44" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
      <circle cx="56" cy="50" r="5" fill="#9ad7e4" />
      <text x="72" y="54" fill="#eef1fa" fontSize="12" fontWeight="600" letterSpacing="1.8" fontFamily="Syne, sans-serif">
        ECOTRACK · SMART SLA DISPATCH
      </text>
      <rect x="596" y="38" width="152" height="24" rx="12" fill="rgba(139,92,246,0.16)" stroke="rgba(139,92,246,0.42)" />
      <text x="672" y="54" textAnchor="middle" fill="#c4b5fd" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        LEAFLET + RECHARTS
      </text>

      {/* Left live Leaflet ward map */}
      <rect x="34" y="88" width="466" height="380" rx="18" fill="rgba(255,255,255,0.025)" stroke="rgba(154,215,228,0.2)" />
      <g stroke="rgba(154,215,228,0.07)" strokeWidth="1">
        {[114, 194, 274, 354, 434].map((x) => (
          <line key={`mv-${x}`} x1={x} y1="88" x2={x} y2="468" />
        ))}
        {[164, 240, 316, 392].map((y) => (
          <line key={`mh-${y}`} x1="34" y1={y} x2="500" y2={y} />
        ))}
      </g>

      {/* Route curves */}
      <path
        d="M 118 358 C 175 240, 250 182, 336 226 C 392 254, 420 186, 444 152"
        fill="none"
        stroke="#9ad7e4"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M 118 358 C 195 384, 300 374, 418 318"
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="1.6"
        strokeDasharray="6 6"
      />

      {/* Map Nodes */}
      {[
        { cx: 118, cy: 358, label: 'GPS PIN · +10 PTS', color: '#7c9bff' },
        { cx: 256, cy: 204, label: 'WARD 02 DEPOT', color: '#9ad7e4' },
        { cx: 444, cy: 152, label: 'AUTO-ASSIGNED', color: '#8b5cf6' },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.cx} cy={node.cy} r="22" fill={node.color} fillOpacity="0.14" stroke={node.color} strokeOpacity="0.45" />
          <circle cx={node.cx} cy={node.cy} r="7" fill={node.color} />
          <rect x={node.cx - 60} y={node.cy + 28} width="120" height="22" rx="6" fill="#060a18" stroke="rgba(255,255,255,0.12)" />
          <text x={node.cx} y={node.cy + 43} textAnchor="middle" fill="#eef1fa" fontSize="8.5" letterSpacing="0.9" fontFamily="JetBrains Mono, monospace">
            {node.label}
          </text>
        </g>
      ))}

      {/* Right queue & status panels */}
      <rect x="518" y="88" width="248" height="114" rx="16" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" />
      <text x="538" y="116" fill="#9ba3bc" fontSize="10" letterSpacing="1.8" fontFamily="JetBrains Mono, monospace">
        ROLE PORTALS · JWT AUTH
      </text>
      <text x="538" y="156" fill="#eef1fa" fontSize="24" fontWeight="700" fontFamily="Syne, sans-serif">
        Citizen · Collector
      </text>
      <text x="538" y="181" fill="#9ad7e4" fontSize="10" fontFamily="JetBrains Mono, monospace">
        24H / 48H / 72H SLA · PROOF UPLOAD
      </text>

      {/* Active requests feed */}
      {[
        { y: 218, id: '#ECO-104', zone: 'Ward 02 · Cleanup Proof', badge: 'RESOLVED', color: '#9ad7e4' },
        { y: 304, id: '#ECO-103', zone: 'Ward 01 · High Severity', badge: 'IN PROGRESS', color: '#7c9bff' },
        { y: 390, id: '#ECO-102', zone: 'Ward 03 · Smart Dispatch', badge: 'ASSIGNED', color: '#8b5cf6' },
      ].map((ticket) => (
        <g key={ticket.id}>
          <rect
            x="518"
            y={ticket.y}
            width="248"
            height="76"
            rx="14"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.08)"
          />
          <text x="536" y={ticket.y + 28} fill="#eef1fa" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {ticket.id}
          </text>
          <rect x="660" y={ticket.y + 14} width="88" height="20" rx="10" fill="rgba(255,255,255,0.05)" stroke={ticket.color} strokeOpacity="0.5" />
          <text x="704" y={ticket.y + 27} textAnchor="middle" fill={ticket.color} fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            {ticket.badge}
          </text>
          <text x="536" y={ticket.y + 54} fill="#9ba3bc" fontSize="11.5" fontFamily="Outfit, sans-serif">
            {ticket.zone}
          </text>
        </g>
      ))}
    </svg>
  )
}

function PlaceholderPreview({ title }) {
  const nodes = [
    [160, 130],
    [260, 95],
    [540, 120],
    [640, 210],
    [590, 360],
    [220, 370],
    [130, 270],
  ]

  return (
    <svg viewBox="0 0 800 500" className="h-full w-full" role="img" aria-label={`${title} customizable blueprint`}>
      <defs>
        <radialGradient id="pl-glow" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="rgba(139,92,246,0.28)" />
          <stop offset="55%" stopColor="rgba(124,155,255,0.12)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      <rect width="800" height="500" fill="#060813" />
      <rect width="800" height="500" fill="url(#pl-glow)" />

      {/* Coordinate grid */}
      <g stroke="rgba(139,92,246,0.08)" strokeWidth="1">
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line key={`pv-${x}`} x1={x} y1="0" x2={x} y2="500" />
        ))}
        {[100, 200, 300, 400].map((y) => (
          <line key={`ph-${y}`} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* Concentric orbital blueprint */}
      <g fill="none" strokeLinecap="round">
        <circle cx="400" cy="250" r="158" stroke="rgba(139,92,246,0.32)" strokeDasharray="5 8" />
        <circle cx="400" cy="250" r="112" stroke="rgba(124,155,255,0.38)" />
        <circle cx="400" cy="250" r="64" stroke="rgba(154,215,228,0.45)" strokeDasharray="2 6" />
        <line x1="210" y1="250" x2="590" y2="250" stroke="rgba(255,255,255,0.1)" />
        <line x1="400" y1="70" x2="400" y2="430" stroke="rgba(255,255,255,0.1)" />
      </g>

      {/* Center plus emblem */}
      <circle cx="400" cy="250" r="24" fill="rgba(139,92,246,0.16)" stroke="#a78bfa" strokeWidth="1.2" />
      <path d="M391 250h18M400 241v18" stroke="#eef1fa" strokeWidth="1.8" strokeLinecap="round" />

      {nodes.map(([cx, cy], index) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="3.5" fill={index % 2 === 0 ? '#7c9bff' : '#a78bfa'} />
          <circle cx={cx} cy={cy} r="10" fill="none" stroke="rgba(167,139,250,0.28)" />
        </g>
      ))}

      <rect x="256" y="408" width="288" height="32" rx="16" fill="rgba(255,255,255,0.04)" stroke="rgba(139,92,246,0.35)" />
      <text x="400" y="428" textAnchor="middle" fill="#c4b5fd" fontSize="10.5" letterSpacing="2" fontFamily="JetBrains Mono, monospace">
        SLOT 03 // CUSTOMIZABLE TEMPLATE
      </text>
    </svg>
  )
}

export default function ProjectArt({ id, title }) {
  if (id === 'ecotrack') return <EcoTrackPreview title={title} />
  if (id === 'zainab-seafoods') return <ZainabSeafoodsPreview title={title} />
  if (id === 'mobilex') return <MobileXPreview title={title} />
  return <PlaceholderPreview title={title} />
}
