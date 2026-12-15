export function PageErrorIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustrasi halaman gagal dimuat dengan koneksi layar yang terputus sementara"
      className={className}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <g stroke="#142544" strokeOpacity="0.06" strokeWidth="1">
        <path d="M36 28V196M96 28V196M156 28V196M216 28V196M276 28V196M324 28V196" />
        <path d="M24 52H336M24 100H336M24 148H336M24 196H336" />
      </g>

      {/* Blueprint Corner Registration Marks */}
      <g stroke="#8DA2C6" strokeWidth="1.25" strokeLinecap="round">
        <path d="M24 36V28H32" />
        <path d="M336 36V28H328" />
        <path d="M24 188V196H32" />
        <path d="M336 188V196H328" />
      </g>

      {/* Main HRIS Web Window Frame (Left: x 28..218) */}
      <g>
        <rect
          x="28"
          y="46"
          width="190"
          height="130"
          rx="8"
          fill="#FFFFFF"
          stroke="#142544"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
        {/* Dark Navy Window Top Bar */}
        <path
          d="M28.75 54C28.75 49.9959 31.9959 46.75 36 46.75H210C214.004 46.75 217.25 49.9959 217.25 54V68H28.75V54Z"
          fill="#0B162C"
        />
        <circle cx="42" cy="57.5" r="2.5" fill="#8DA2C6" fillOpacity="0.55" />
        <circle cx="51" cy="57.5" r="2.5" fill="#8DA2C6" fillOpacity="0.55" />
        <circle cx="60" cy="57.5" r="2.5" fill="#8DA2C6" fillOpacity="0.55" />
        <rect
          x="86"
          y="54.5"
          width="74"
          height="6"
          rx="3"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />

        {/* Sidebar Strip */}
        <rect x="29.5" y="68" width="40" height="106.5" fill="#F5F7FA" />
        <line
          x1="69.5"
          y1="68"
          x2="69.5"
          y2="174.5"
          stroke="#142544"
          strokeOpacity="0.1"
        />
        <rect x="37" y="80" width="24" height="5" rx="2.5" fill="#142544" />
        <rect
          x="37"
          y="92"
          width="19"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.5"
        />
        <rect
          x="37"
          y="103"
          width="24"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.5"
        />
        <rect
          x="37"
          y="114"
          width="16"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.5"
        />

        {/* Skeleton KPI Cards Inside Dashboard */}
        <rect
          x="80"
          y="78"
          width="60"
          height="28"
          rx="5"
          fill="#F5F7FA"
          stroke="#142544"
          strokeOpacity="0.09"
        />
        <rect x="87" y="85" width="24" height="4" rx="2" fill="#8DA2C6" />
        <rect x="87" y="93" width="36" height="6" rx="2" fill="#142544" />

        <rect
          x="147"
          y="78"
          width="60"
          height="28"
          rx="5"
          fill="#F5F7FA"
          stroke="#142544"
          strokeOpacity="0.09"
        />
        <rect x="154" y="85" width="20" height="4" rx="2" fill="#8DA2C6" />
        <rect
          x="154"
          y="93"
          width="32"
          height="6"
          rx="2"
          fill="#8DA2C6"
          fillOpacity="0.65"
        />

        {/* Paused / Interrupted Chart Panel */}
        <rect
          x="80"
          y="114"
          width="127"
          height="50"
          rx="5"
          fill="#F8FAFC"
          stroke="#142544"
          strokeOpacity="0.09"
        />
        <path
          d="M90 150L109 136L125 142L141 128"
          stroke="#142544"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M149 128H178L196 136"
          stroke="#C63951"
          strokeOpacity="0.55"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <circle cx="141" cy="128" r="3.5" fill="#142544" />
      </g>

      {/* Disconnected Signal Bridge Between Web (218) & Mobile (278) */}
      <g strokeLinecap="round">
        <path
          d="M218 112H235"
          stroke="#142544"
          strokeOpacity="0.55"
          strokeWidth="1.75"
          strokeDasharray="3 3"
        />
        <path
          d="M261 112H278"
          stroke="#142544"
          strokeOpacity="0.55"
          strokeWidth="1.75"
          strokeDasharray="3 3"
        />
        {/* Clean Crimson Break Node */}
        <circle
          cx="248"
          cy="112"
          r="12"
          fill="#FDECEF"
          stroke="#C63951"
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
        <path d="M244 108L252 116" stroke="#C63951" strokeWidth="2" />
        <path d="M252 108L244 116" stroke="#C63951" strokeWidth="2" />
      </g>

      {/* Floating Dark Telemetry / Mobile Status Module (Right: x 278..334) */}
      <g>
        <rect
          x="278"
          y="64"
          width="56"
          height="96"
          rx="9"
          fill="#0B162C"
          stroke="#8DA2C6"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        {/* Dynamic Island Notch */}
        <rect
          x="297"
          y="71"
          width="18"
          height="4"
          rx="2"
          fill="#FFFFFF"
          fillOpacity="0.2"
        />
        {/* Status Alert Badge Inside Phone */}
        <circle
          cx="306"
          cy="104"
          r="15"
          fill="#C63951"
          fillOpacity="0.18"
          stroke="#DF5C72"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <path
          d="M306 97V105"
          stroke="#F79AA9"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="306" cy="110.5" r="1.4" fill="#F79AA9" />
        {/* Mini Skeleton Lines */}
        <rect
          x="289"
          y="128"
          width="34"
          height="4.5"
          rx="2.25"
          fill="#FFFFFF"
          fillOpacity="0.22"
        />
        <rect
          x="294"
          y="137"
          width="24"
          height="4"
          rx="2"
          fill="#8DA2C6"
          fillOpacity="0.4"
        />
        <rect
          x="290"
          y="147"
          width="32"
          height="5"
          rx="2.5"
          fill="#7AD6AD"
          fillOpacity="0.32"
        />
      </g>

      {/* Ground Anchor Line */}
      <line
        x1="36"
        y1="186"
        x2="324"
        y2="186"
        stroke="#142544"
        strokeOpacity="0.14"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export function NotFoundIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustrasi halaman tidak ditemukan dengan slot modul kosong bertanda 404"
      className={className}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <g stroke="#142544" strokeOpacity="0.06" strokeWidth="1">
        <path d="M36 28V196M96 28V196M156 28V196M216 28V196M276 28V196M324 28V196" />
        <path d="M24 52H336M24 100H336M24 148H336M24 196H336" />
      </g>

      {/* Blueprint Corner Registration Marks */}
      <g stroke="#8DA2C6" strokeWidth="1.25" strokeLinecap="round">
        <path d="M24 36V28H32" />
        <path d="M336 36V28H328" />
        <path d="M24 188V196H32" />
        <path d="M336 188V196H328" />
      </g>

      {/* Left Existing Module Card */}
      <g>
        <rect
          x="38"
          y="64"
          width="74"
          height="98"
          rx="7"
          fill="#FFFFFF"
          stroke="#142544"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <rect x="50" y="78" width="22" height="22" rx="5" fill="#EEF2F8" />
        <path
          d="M57 89L60 92L66 86"
          stroke="#2F7D5B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="50" y="114" width="46" height="5" rx="2.5" fill="#142544" />
        <rect
          x="50"
          y="125"
          width="36"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.6"
        />
        <rect
          x="50"
          y="135"
          width="42"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.4"
        />
      </g>

      {/* Right Existing Dark Module Card */}
      <g>
        <rect
          x="248"
          y="64"
          width="74"
          height="98"
          rx="7"
          fill="#0B162C"
          stroke="#1E335A"
          strokeWidth="1.5"
        />
        <rect
          x="260"
          y="78"
          width="22"
          height="22"
          rx="5"
          fill="#FFFFFF"
          fillOpacity="0.09"
        />
        <rect
          x="266"
          y="85"
          width="10"
          height="8"
          rx="1.5"
          stroke="#8DA2C6"
          strokeWidth="1.5"
        />
        <rect
          x="260"
          y="114"
          width="46"
          height="5"
          rx="2.5"
          fill="#FFFFFF"
          fillOpacity="0.85"
        />
        <rect
          x="260"
          y="125"
          width="34"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.55"
        />
        <rect
          x="260"
          y="135"
          width="40"
          height="4.5"
          rx="2.25"
          fill="#8DA2C6"
          fillOpacity="0.35"
        />
      </g>

      {/* Center Missing / Empty Architectural Slot (404) */}
      <g>
        <rect
          x="126"
          y="46"
          width="108"
          height="130"
          rx="8"
          fill="#F5F7FA"
          stroke="#142544"
          strokeOpacity="0.35"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />
        {/* Subtle Corner Crosshairs on Empty Slot */}
        <circle cx="126" cy="46" r="2.5" fill="#142544" />
        <circle cx="234" cy="46" r="2.5" fill="#142544" />
        <circle cx="126" cy="176" r="2.5" fill="#142544" />
        <circle cx="234" cy="176" r="2.5" fill="#142544" />

        {/* 404 Monospace Badge */}
        <rect
          x="151"
          y="70"
          width="58"
          height="26"
          rx="5"
          fill="#0B162C"
        />
        <text
          x="180"
          y="88"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fontSize="14"
          fontWeight="600"
          letterSpacing="1.5"
        >
          404
        </text>

        {/* Magnifier / Missing Route Symbol */}
        <circle
          cx="176"
          cy="128"
          r="15"
          fill="#FFFFFF"
          stroke="#142544"
          strokeWidth="1.8"
        />
        <path
          d="M187 139L196 148"
          stroke="#142544"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M171.5 128H180.5"
          stroke="#8DA2C6"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Ground Anchor Line */}
      <line
        x1="36"
        y1="186"
        x2="324"
        y2="186"
        stroke="#142544"
        strokeOpacity="0.14"
        strokeWidth="1.25"
      />
    </svg>
  );
}
