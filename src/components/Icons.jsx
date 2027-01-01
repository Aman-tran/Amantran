import React from "react";

export const Toran = () => (
  <svg className="toran" viewBox="0 0 600 42" fill="none" preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M0,4 Q37.5,32 75,4 Q112.5,32 150,4 Q187.5,32 225,4 Q262.5,32 300,4 Q337.5,32 375,4 Q412.5,32 450,4 Q487.5,32 525,4 Q562.5,32 600,4"
      stroke="#e8b962"
      strokeWidth="1.8"
      opacity=".7"
    />
    <g fill="#e98a15" opacity=".9">
      {[37.5, 112.5, 187.5, 262.5, 337.5, 412.5, 487.5, 562.5].map((cx) => (
        <circle key={cx} cx={cx} cy="25" r="4.5" />
      ))}
    </g>
    <g fill="#ffd894" opacity=".85">
      {[75, 150, 225, 300, 375, 450, 525].map((cx) => (
        <circle key={cx} cx={cx} cy="8" r="2.6" />
      ))}
    </g>
  </svg>
);

export const Lotus = ({ className = "" }) => (
  <svg
    className={`lotus ${className}`}
    viewBox="0 0 80 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M40 26c-5-6-5-14 0-20 5 6 5 14 0 20z" />
    <path d="M40 26c-9-2-14-8-14-15 6 2 11 6 14 15zm0 0c9-2 14-8 14-15-6 2-11 6-14 15z" />
    <path d="M40 26c-13 0-21-3-25-10 8-1 18 3 25 10zm0 0c13 0 21-3 25-10-8-1-18 3-25 10z" />
    <path d="M22 28h36" opacity=".6" />
    <circle cx="40" cy="3" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

export const Orn = ({ className = "" }) => (
  <svg
    className={`orn ${className}`}
    viewBox="0 0 180 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M8 10h58M114 10h58" opacity=".6" />
    <path
      d="M74 10c4-4 8-4 11 0-3 4-7 4-11 0zm32 0c-4-4-8-4-11 0 3 4 7 4 11 0z"
      fill="currentColor"
      stroke="none"
      opacity=".8"
    />
    <path d="M90 3l5 7-5 7-5-7z" fill="currentColor" />
    <circle cx="66" cy="10" r="1.5" fill="currentColor" />
    <circle cx="114" cy="10" r="1.5" fill="currentColor" />
  </svg>
);

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export const TelIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9.1 11a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9z" />
  </svg>
);

export const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

const PATHS = {
  kalash: (
    <>
      <path d="M8.5 11h7c1.6 1.6 2 3.6 1.2 6-.7 1.9-2.2 3.2-4.7 3.2s-4-1.3-4.7-3.2c-.8-2.4-.4-4.4 1.2-6z" />
      <path d="M9.5 11V9h5v2" />
      <path d="M12 9c-1.8-2.2-1.2-4.5 0-5.5 1.2 1 1.8 3.3 0 5.5z" fill="currentColor" opacity=".8" />
      <path d="M9.5 9.5C7 8.5 6 7 6 7m8.5 2.5C17 8.5 18 7 18 7" />
    </>
  ),
  diya: (
    <>
      <path d="M12 4c2.2 2.4 2.8 4.4 1.5 6.4-.8 1.2-2.2 1.2-3 0C9.2 8.4 9.8 6.4 12 4z" fill="currentColor" opacity=".85" />
      <path d="M4 14h16c-.6 4-4 6-8 6s-7.4-2-8-6z" />
      <path d="M8 20h8" />
    </>
  ),
  rings: (
    <>
      <circle cx="9.5" cy="14" r="4.8" />
      <circle cx="14.5" cy="14" r="4.8" />
      <path d="M12 4l1.2 2.4L15.6 7l-2.4.8L12 10.2 10.8 7.8 8.4 7l2.4-.6z" fill="currentColor" stroke="none" />
    </>
  ),
  lotus: (
    <>
      <path d="M12 19c-2.5-3-2.5-7 0-11 2.5 4 2.5 8 0 11z" />
      <path d="M12 19c-4.5-1-7-4-7-7.5 3 1 5.5 3.5 7 7.5zm0 0c4.5-1 7-4 7-7.5-3 1-5.5 3.5-7 7.5z" />
      <path d="M5 19h14" opacity=".6" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.7-9.2-9C1.4 7.3 4.2 4 7.8 4c1.9 0 3.4 1 4.2 2.4C12.8 5 14.3 4 16.2 4c3.6 0 6.4 3.3 5 7-1.7 4.3-9.2 9-9.2 9z" />,
  star: <path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9z" />,
  film: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9l5 3-5 3z" />
    </>
  ),
  map: (
    <>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  music: (
    <>
      <path d="M9 17V6l10-2v11" />
      <circle cx="7" cy="17.5" r="2.5" />
      <circle cx="17" cy="15.5" r="2.5" />
    </>
  ),
};

export const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {PATHS[name] || PATHS.lotus}
  </svg>
);
