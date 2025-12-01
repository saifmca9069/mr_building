import { Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";

export default function Topbar() {
  return (
    <div className="hidden md:block bg-[#0A192F] text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 hover:text-[#FFD700] transition-colors"
          >
            <Phone size={14} />
            +91 9876543210
          </a>
          <a
            href="mailto:info@mrbuildings.com"
            className="flex items-center gap-2 hover:text-[#FFD700] transition-colors"
          >
            <Mail size={14} />
            info@mrbuildings.com
          </a>
        </div>

        <div className="flex items-center gap-5">
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook" className="hover:text-[#FFD700] transition-colors">
            <Facebook size={16} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-[#FFD700] transition-colors">
            <Instagram size={16} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-[#FFD700] transition-colors">
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}