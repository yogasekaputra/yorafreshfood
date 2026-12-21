import stores from "./marketplaces.json";

const marks = {
  Shopee: (
    <g fill="#ee4323">
      <path d="M4 17h38l-2 30H6Z" />
      <path
        d="M13 18C13-3 33-3 33 18"
        stroke="#ee4323"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M29 24C17 17 13 29 23 31S30 45 16 39"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
      />
      <text x="48" y="39" fontSize="34">
        Shopee
      </text>
    </g>
  ),
  Tokopedia: (
    <g fill="#199d20">
      <g stroke="#111" strokeWidth="1.9">
        <path d="M12 13C12 0 30 0 30 13" fill="none" />
        <path
          d="M3 12Q14 11 21 15Q29 11 39 12V33Q39 44 29 44H3Z"
          fill="#65e524"
        />
        <circle cx="13" cy="26" r="8" fill="white" />
        <circle cx="29" cy="26" r="8" fill="white" />
        <path d="M18 33L21 37L24 33L21 31Z" fill="#fed720" strokeWidth="1" />
      </g>
      {[13, 29].map((x) => (
        <g key={x}>
          <circle cx={x} cy="26" r="5" fill="#111" />
          <circle cx={x - 2} cy="23" r="2" fill="white" />
        </g>
      ))}
      <text x="45" y="36" fontSize="27" letterSpacing="-1.25">
        tokopedia
      </text>
    </g>
  ),
  Bukalapak: (
    <g fill="#eb0063">
      <g transform="rotate(-17 20 25)">
        <rect x="5" y="5" width="10" height="25" rx="3" />
        <circle cx="10" cy="38" r="5" />
        <path d="M19 13C40 13 40 40 19 40V31C28 31 28 22 19 22Z" />
      </g>
      <text x="41" y="34" fontSize="24" fontWeight="800" letterSpacing="-.9">
        bukalapak
      </text>
    </g>
  ),
  Lazada: (
    <g>
      <defs>
        <linearGradient id="laz">
          <stop stopColor="#ff9a00" />
          <stop offset=".47" stopColor="#ff5010" />
          <stop offset=".55" stopColor="#ff006e" />
          <stop offset="1" stopColor="#ed00ed" />
        </linearGradient>
      </defs>
      <path
        fill="url(#laz)"
        d="M2 12L13 5L23 11H28L38 5L49 12V34L25 47L2 34Z"
      />
      <path fill="#ff4020" opacity=".38" d="M2 12L25 24V47L2 34Z" />
      <text
        x="55"
        y="37"
        fill="#10069f"
        fontWeight="700"
        fontSize="30"
        letterSpacing="-1"
      >
        Lazada
      </text>
    </g>
  ),
  Blibli: (
    <g fill="#009aeb">
      <path fill="#ff6800" d="M10 19L6 9L20 6L24 20Z" />
      <path fill="#7bcc15" d="M19 19V3H31V19Z" />
      <path fill="#ff2081" d="M29 17L32 7L43 10L39 21Z" />
      <path d="M5 16H44L42 45H7Z" />
      <path
        d="M14 23C14 39 35 39 35 23"
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
      <text x="50" y="40" fontSize="42" fontWeight="700" letterSpacing="-2">
        blibli
      </text>
      <text x="136" y="21" fontSize="14" fontWeight="700">
        .com
      </text>
    </g>
  ),
};
export function Marketplaces() {
  return (
    <section className="markets" aria-labelledby="markets-title">
      <h2 id="markets-title">Toko marketplace</h2>
      <div className="store-list">
        {(Object.keys(marks) as (keyof typeof marks)[]).map((name) => {
          const url = stores[name];
          const logo = (
            <svg
              role="img"
              aria-label={name}
              viewBox="0 0 172 52"
              fontFamily="Arial, sans-serif"
            >
              {marks[name]}
            </svg>
          );
          return (
            <div key={name}>
              {url ? (
                <a
                  className="store"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Buka toko Yora di " + name}
                >
                  {logo}
                </a>
              ) : (
                <div className="store">{logo}</div>
              )}
              <small>{url ? "Kunjungi toko →" : "Tautan belum tersedia"}</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}
