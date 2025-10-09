export default function DoodleBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-10">
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="doodle-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <text x="15" y="25" fontSize="16" fill="black" fontFamily="monospace" fontWeight="bold">&lt;/&gt;</text>
            <text x="60" y="25" fontSize="14" fill="black" fontFamily="monospace">function</text>
            <path d="M140,15 L145,10 L150,15 M145,10 L145,25" fill="none" stroke="black" strokeWidth="2.5" />

            <circle cx="25" cy="50" r="4" fill="black" />
            <circle cx="35" cy="50" r="4" fill="black" />
            <circle cx="45" cy="50" r="4" fill="black" />
            <text x="65" y="55" fontSize="15" fill="black" fontFamily="monospace">{}</text>
            <path d="M100,45 L110,45 L110,55 L100,55 L100,45 M105,50 L120,50" fill="none" stroke="black" strokeWidth="2.5" />
            <text x="140" y="55" fontSize="13" fill="black" fontFamily="monospace">const</text>

            <circle cx="25" cy="85" r="14" fill="none" stroke="black" strokeWidth="2.5" />
            <path d="M20,80 L25,85 L20,90" fill="none" stroke="black" strokeWidth="2.5" />
            <rect x="55" y="70" width="35" height="30" rx="4" fill="none" stroke="black" strokeWidth="2.5" />
            <line x1="62" y1="78" x2="83" y2="78" stroke="black" strokeWidth="2.5" />
            <line x1="62" y1="85" x2="78" y2="85" stroke="black" strokeWidth="2.5" />
            <line x1="62" y1="92" x2="83" y2="92" stroke="black" strokeWidth="2.5" />
            <text x="105" y="90" fontSize="14" fill="black" fontFamily="monospace">class</text>
            <path d="M155,75 Q165,70 175,75 L175,95 Q165,100 155,95 Z" fill="none" stroke="black" strokeWidth="2.5" />
            <line x1="162" y1="85" x2="168" y2="85" stroke="black" strokeWidth="2" />
            <line x1="165" y1="82" x2="165" y2="88" stroke="black" strokeWidth="2" />

            <text x="15" y="125" fontSize="16" fill="black" fontFamily="monospace">fn()</text>
            <path d="M60,110 L75,110 M60,120 L80,120 M60,130 L75,130" stroke="black" strokeWidth="2.5" />
            <path d="M105,115 Q115,110 125,115 Q135,120 125,125 Q115,130 105,125 Q95,120 105,115" fill="none" stroke="black" strokeWidth="2.5" />
            <text x="150" y="125" fontSize="12" fill="black" fontFamily="monospace">let</text>

            <rect x="15" y="145" width="25" height="25" fill="none" stroke="black" strokeWidth="2.5" />
            <line x1="20" y1="150" x2="35" y2="165" stroke="black" strokeWidth="2.5" />
            <line x1="35" y1="150" x2="20" y2="165" stroke="black" strokeWidth="2.5" />
            <circle cx="70" cy="160" r="10" fill="none" stroke="black" strokeWidth="2.5" />
            <circle cx="70" cy="160" r="5" fill="black" />
            <text x="95" y="167" fontSize="13" fill="black" fontFamily="monospace">var</text>
            <path d="M135,152 L142,157 L135,162 L142,167" fill="none" stroke="black" strokeWidth="2.5" />
            <rect x="160" y="150" width="30" height="22" rx="11" fill="none" stroke="black" strokeWidth="2.5" />
            <circle cx="170" cy="161" r="3" fill="black" />
            <circle cx="180" cy="161" r="3" fill="black" />

            <path d="M20,185 L32,175 L44,185 L32,195 Z" fill="none" stroke="black" strokeWidth="2.5" />
            <text x="55" y="193" fontSize="13" fill="black" fontFamily="monospace">if</text>
            <circle cx="100" cy="188" r="12" fill="none" stroke="black" strokeWidth="2.5" />
            <path d="M100,182 L100,194 M94,188 L106,188" stroke="black" strokeWidth="2.5" />
            <path d="M130,183 Q138,178 146,183 T162,183" fill="none" stroke="black" strokeWidth="2.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#doodle-pattern)" />
      </svg>
    </div>
  );
}
