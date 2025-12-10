import React from "react";
import { Instagram, Twitter, Linkedin, Send } from "lucide-react";

interface FooterProps {
  onNewsletterSubmit?: (email: string) => void;
}

/**
 * Footer Component
 *
 * A responsive footer with RTL support (Persian/Arabic).
 * Features:
 * - Newsletter subscription section
 * - Social media links
 * - Navigation links
 * - Copyright information
 */
export function Footer({ onNewsletterSubmit }: FooterProps) {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && onNewsletterSubmit) {
      onNewsletterSubmit(email);
      setEmail("");
    }
  };

  const footerLinks = {
    services: [
      { label: "طراحی وب", href: "#" },
      { label: "توسعه اپلیکیشن", href: "#" },
      { label: "مشاوره فنی", href: "#" },
      { label: "پشتیبانی", href: "#" },
    ],
    company: [
      { label: "درباره ما", href: "#about" },
      { label: "تماس با ما", href: "#contact" },
      { label: "بلاگ", href: "#blog" },
      { label: "کارها", href: "#portfolio" },
    ],
    legal: [
      { label: "حریم خصوصی", href: "#" },
      { label: "شرایط استفاده", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Send, href: "#", label: "Telegram" },
  ];

  return (
    <footer className="w-full h-[808px]" dir="rtl">
      {/* Newsletter Section */}
      <div className="max-w-5xl mx-auto mb-12">
        <div className="rounded-[20px] px-12 py-12 bg-white/5 backdrop-blur-md border border-white/10">
          <div className="text-center">
            <h2 className="text-white text-4xl md:text-5xl font-black font-peyda leading-tight mb-6">
              در خبرنامه سورنانت مشترک شوید
            </h2>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ایمیل خود را وارد کنید..."
                className="w-full sm:flex-1 px-6 py-4 bg-white/10 border border-white/30 rounded-xl text-white placeholder-white/60 font-kalameh text-base focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                dir="rtl"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-xl font-kalameh font-bold text-base hover:bg-white/90 transition-all flex items-center justify-center gap-2"
              >
                <span>عضویت</span>
                <Send size={18} className="rotate-180" />
              </button>
            </form>
          </div>
        </div>
      </div>
      {/* Main Footer Content */}
      <div className="backdrop-blur-md rounded-2xl border border-white/10 max-w-7xl mx-auto px-8 py-12 bg-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_36aCeR3NGQVtDZODa63Ry6Gi2gk-1765356646085-node-58%3A10333-1765356642314.png"
                alt="Sornant Logo"
                className="w-12 h-12 object-contain"
              />
              <h3 className="text-white text-2xl font-bold font-kalameh">
                سورنانت
              </h3>
            </div>
            <p className="text-gray-400 text-sm font-kalameh leading-relaxed mb-6">
              سورنانت، پلتفرم جامع خدمات دیجیتال برای کسب‌وکارهای ایرانی. ما به
              شما کمک می‌کنیم تا در دنیای دیجیتال بدرخشید.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg text-white hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white text-lg font-bold font-kalameh mb-5">
              خدمات
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm font-kalameh hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white text-lg font-bold font-kalameh mb-5">
              شرکت
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm font-kalameh hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white text-lg font-bold font-kalameh mb-5">
              قوانین
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 text-sm font-kalameh hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm font-kalameh">
              © ۱۴۰۳ سورنانت. تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-gray-500 text-sm font-kalameh hover:text-white transition-colors"
              >
                حریم خصوصی
              </a>
              <a
                href="#"
                className="text-gray-500 text-sm font-kalameh hover:text-white transition-colors"
              >
                شرایط استفاده
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
