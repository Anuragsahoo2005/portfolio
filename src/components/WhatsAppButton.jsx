import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/profile";

function WhatsAppButton() {
  const message = encodeURIComponent(`Hi ${profile.firstName}, I saw your portfolio!`);

  return (
    <motion.a
      href={`https://wa.me/${profile.whatsapp}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-3xl shadow-lg"
      whileHover={{ scale: 1.15 }}
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <FaWhatsapp />
    </motion.a>
  );
}

export default WhatsAppButton;