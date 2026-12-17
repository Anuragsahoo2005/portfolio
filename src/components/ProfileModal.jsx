import { useEffect } from "react";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { profile } from "../data/profile";

function ProfileModal({ onClose }) {
  // Close the popup when the Esc key is pressed
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey); // cleanup
  }, [onClose]);

   const rows = [
    { label: "DOB", value: profile.dob },
    { label: "At", value: profile.at },
    { label: "PO", value: profile.po },
    { label: "Dist", value: profile.dist },
    { label: "PIN", value: profile.pin },
  ].filter((row) => row.value);

  return (
    <motion.div
      className="fixed inset-0 z-90 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-md bg-linear-to-br from-slate-900 to-black rounded-3xl p-8 text-center"
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-2xl text-red-500 hover:text-red-400"
        >
          <FiX />
        </button>

        <img
          src={profile.photo}
          alt={profile.name}
          className="w-40 h-40 mx-auto rounded-full border-4 border-purple-500 object-cover"
        />
        <h2 className="mt-6 text-3xl font-bold text-purple-400">{profile.name}</h2>

        <div className="mt-6 space-y-3 text-lg">
          {rows.map(({ label, value }) => (
            <p key={label}>
              <span className="text-purple-300 font-semibold">{label}: </span>
              {value}
            </p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ProfileModal;