const reasons = [
  [
    "Eceran dan grosir",
    "Pilih ukuran kemasan sesuai kebutuhan dapur keluarga, katering, atau restoran.",
    <g key="fish">
      <path
        fill="#59babb"
        d="M21 40Q11 27 6 31l4 12-4 12q8 1 16-9M29 30l6-12 13 9M34 54l8 9 6-11"
      />
      <path fill="white" d="M18 43Q45 10 73 40Q53 70 18 43Z" />
      <path fill="#ff7958" d="M18 43Q35 21 55 28Q44 40 54 54Q36 60 18 43Z" />
      <path stroke="white" d="M34 32q-6 9 0 18m9-21q-7 13 0 25" />
      <circle cx="61" cy="38" r="2" fill="#083e52" />
      <path d="M65 46l5-1" />
    </g>,
  ],
  [
    "Disimpan pada −18°C",
    "Kami menyimpan produk beku di freezer hingga waktunya dikemas.",
    <g key="ice">
      <path fill="#5bb5b5" d="M13 29L32 18l36 5v35L48 69l-35-6Z" />
      <path fill="white" d="M13 29l35 5v35l-35-6Z" />
      <path fill="#ff7958" d="M10 22L31 11l40 6v10L49 39l-39-6Z" />
      <path d="M10 22l39 6 22-11M49 28v11M56 41v13l6-3v-5" />
      <path
        stroke="#168789"
        d="M31 41v21m-9-16 18 11m0-11L22 57m6-14 3 3 3-3m-6 17 3-3 3 3"
      />
    </g>,
  ],
  [
    "Pengiriman lokal",
    "Tanyakan pilihan kurir dan jadwal pengiriman ke alamat Anda di Bekasi.",
    <g key="van">
      <path fill="white" d="M44 32h17l12 15v12H42Z" />
      <path fill="#62c6c4" d="M55 32v15h18L61 32Z" />
      <path fill="#ff7958" d="M11 56V22h38v34Z" />
      <path stroke="white" d="M20 40q11-13 20 0-9 11-20 0Zm0 0-4-4v8Z" />
      <path d="M4 31h13M1 38h9M5 46h10M9 56h64v5H9Z" fill="white" />
      {[21, 60].map((x) => (
        <circle key={x} cx={x} cy="60" r="7" fill="#65c4c3" />
      ))}
    </g>,
  ],
];
export function Benefits() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl tracking-tight font-extrabold text-navy">
          Kenapa harus Yora Fresh Food?
        </h2>
        <p className="section-description">
          Dari pilihan porsi hingga jadwal antar, kami menyesuaikan pesanan
          dengan kebutuhan Anda.
        </p>
        <ul className="grid lg:grid-cols-3 gap-8">
          {reasons.map(([title, body, art]) => (
            <li key={title} className="flex gap-4">
              <svg
                className="shrink-0 w-16 sm:w-20"
                height="80"
                viewBox="0 0 80 80"
                aria-hidden="true"
                fill="none"
                stroke="#0a3d52"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="40" cy="41" r="35" fill="#eaf7f6" stroke="none" />
                <path
                  stroke="#43a6a8"
                  d="M11 11h7m-3.5-3.5v7M64 67h7m-3.5-3.5v7"
                />
                <circle cx="55" cy="8" r="2" stroke="#ff7958" />
                {art}
              </svg>
              <div>
                <h3 className="font-bold text-lg text-navy">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-body">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
