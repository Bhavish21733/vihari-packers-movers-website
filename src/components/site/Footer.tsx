import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-gold grid place-items-center">
              <span className="font-display font-extrabold text-secondary text-lg">V</span>
            </div>
            <div>
              <div className="font-display font-extrabold text-lg">Vihari Packers & Movers</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Trusted relocation experts in Hyderabad — safe packing, reliable transportation
            and hassle-free home & office shifting across India.
          </p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Twitter].map((I, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-primary hover:text-secondary transition">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-extrabold text-white text-base mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              ["/", "Home"], ["/about", "About"], ["/services", "Services"],
              ["/gallery", "Gallery"], ["/blog", "Blog"], ["/contact", "Contact"],
            ].map(([to, label]) => (
              <li key={to}><Link to={to} className="hover:text-primary">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-extrabold text-white text-base mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {["Home Relocation","Office Shifting","Packing & Moving","Loading & Unloading","Goods Transportation","Car Transportation"].map((s) => (
              <li key={s}><Link to="/services" className="hover:text-primary">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-extrabold text-white text-base mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> 2-6-101, Eshwaripuri Colony, Jaipuri Colony, Bandlaguda, Nagole, Hyderabad, Telangana 500068</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> <a href="tel:+919676665549" className="hover:text-primary">+91 96766 65549</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> <a href="mailto:info@viharipackers.com" className="hover:text-primary">info@viharipackers.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row gap-2 items-center justify-between text-xs text-white/60">
          <p>© {new Date().getFullYear()} Vihari Packers and Movers. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
