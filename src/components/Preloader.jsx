import { motion } from "framer-motion";

function Robot() {
  return (
    <svg viewBox="0 0 200 240" className="w-40 h-48">
      <defs>
        <linearGradient id="headGrad" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b6f5a0" />
          <stop offset="100%" stopColor="#12c4dc" />
        </linearGradient>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>

      {/* Antenna */}
      <line x1="100" y1="22" x2="100" y2="44" stroke="#6ee7b7" strokeWidth="3" />
      <circle cx="100" cy="18" r="5" fill="#6ee7b7" />

      {/* Left arm (waving) */}
      <path
        d="M74 152 Q50 156 38 140"
        stroke="#12c4dc"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />

      {/* Body */}
      <ellipse cx="100" cy="168" rx="30" ry="38" fill="url(#bodyGrad)" />
      <ellipse cx="128" cy="168" rx="6" ry="20" fill="#99f6e4" />

      {/* Head */}
      <rect x="88" y="38" width="24" height="10" rx="4" fill="#0e9bb0" />
      <rect x="50" y="46" width="100" height="86" rx="42" fill="url(#headGrad)" />

      {/* Visor */}
      <rect x="62" y="68" width="76" height="38" rx="19" fill="#06202e" />

      {/* Eyes */}
      <circle cx="82" cy="87" r="8" fill="#fff" />
      <circle cx="118" cy="87" r="8" fill="#fff" />
      <circle cx="82" cy="87" r="3.5" fill="#06202e" />
      <circle cx="118" cy="87" r="3.5" fill="#06202e" />

      {/* Smile */}
      <path
        d="M92 114 Q100 121 108 114"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 backdrop-blur-xl"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative flex flex-col items-center">
        {/* Speech bubble */}
        <motion.div
          className="absolute top-6 -left-28 bg-linear-to-br from-white to-emerald-100 text-teal-500 font-extrabold text-3xl px-6 py-2 rounded-3xl rounded-br-none shadow-lg"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring" }}
        >
          Hello!
        </motion.div>

        {/* Robot floating */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Robot />
        </motion.div>

        {/* Shadow under robot */}
        <motion.div
          className="mt-2 w-24 h-4 rounded-full bg-white/40 blur-sm"
          animate={{ scaleX: [1, 0.7, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
    </motion.div>
  );
}

export default Preloader;