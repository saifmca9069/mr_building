import { Phone, Mail } from "lucide-react";

export default function Topbar() {
  return (
    <div className="bg-[#0A192F] text-white text-sm py-2 px-4 flex justify-between items-center">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-2">
          <Phone size={14} className="text-[#FFD700]" />
          +91 9876543210
        </span>
        <span className="flex items-center gap-2">
          <Mail size={14} className="text-[#FFD700]" />
          info@mrbuildings.com
        </span>
      </div>
      <div className="flex items-center gap-4">
        <a href="#" className="hover:text-[#FFD700]">FB</a>
        <a href="#" className="hover:text-[#FFD700]">IG</a>
        <a href="#" className="hover:text-[#FFD700]">LN</a>
      </div>
    </div>
  );
}
