import React from "react";
import logoImage from "../../assets/logo.png";

const icons = [
  {
    label: "X (Twitter)",
    href: "#",
    path: "M18.244 2H21l-6.52 7.455L22 22h-6.766l-5.29-6.91L3.8 22H1l6.98-7.974L2 2h6.85l4.76 6.3L18.244 2zm-2.37 18h1.317L7.213 4H5.83l10.044 16z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0H12v2.18h.06c.63-1.2 2.17-2.46 4.47-2.46 4.78 0 5.66 3.15 5.66 7.24V24h-5v-7.06c0-1.68-.03-3.84-2.34-3.84-2.35 0-2.71 1.83-2.71 3.72V24h-5V8z",
  },
  {
    label: "Facebook",
    href: "#",
    path: "M22 12a10 10 0 1 0-11.563 9.875v-6.985H7.898V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.462h-1.26c-1.242 0-1.63.77-1.63 1.559V12h2.773l-.443 2.89h-2.33v6.985A10.001 10.001 0 0 0 22 12z",
  },
];

const SocialIcon = ({ href, label, path }) => (
  <a
    href={href}
    aria-label={label}
    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition hover:border-white/40 hover:bg-white/5"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  </a>
);

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#041C2C] text-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Top: logo at left, right column has heading above icons */}
        <div className="flex items-start justify-between py-6">
          <a href="/" className="inline-flex items-center gap-3">
            <img
              src={logoImage}
              alt="HERO.IO logo"
              className="h-8 w-auto object-contain"
            />
            <span className="text-lg font-semibold tracking-wide">HERO.IO</span>
          </a>

          {/* Right column */}
          <div className="flex flex-col items-end gap-2">
            <span className="text-lg font-semibold tracking-wide">
              Social Links
            </span>
            <nav aria-label="Social Links" className="flex items-center gap-3">
              {icons.map((icon) => (
                <SocialIcon key={icon.label} {...icon} />
              ))}
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10" />

        {/* Copyright */}
        <div className="py-6">
          <p className="text-center text-sm text-slate-300">
            Copyright © {year} - All right reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
