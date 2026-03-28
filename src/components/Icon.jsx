import React from "react";

const ICONS = {
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M13 2L3 14h7v8l10-12h-7V2z"
        fill="currentColor"
      />
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M7 4h-2l-1 2H1v2h2l3.6 7.59-1.35 2.44A1 1 0 0 0 5 18h14v-2H6.42a.25.25 0 0 1-.24-.16L6.1 15h11.45a1 1 0 0 0 .95-.68l1.8-5.4a1 1 0 0 0-.95-1.32H7.21l-.94-2H7z"
        fill="currentColor"
      />
      <circle cx="9" cy="20" r="2" fill="currentColor" />
      <circle cx="17" cy="20" r="2" fill="currentColor" />
    </svg>
  ),
  sun: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" />
      <path d="M12 1v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 21v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.22 4.22l1.42 1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.36 18.36l1.42 1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 12h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4.22 19.78l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  moon: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"
        fill="currentColor"
      />
    </svg>
  ),
  bulb: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 21h6v-1a3 3 0 0 0-3-3 3 3 0 0 0-3 3v1z"
        fill="currentColor"
      />
      <path
        d="M12 2a7 7 0 0 0-7 7c0 2.21 1.12 4.15 2.82 5.29A1 1 0 0 1 8 15h8a1 1 0 0 1 .18-1.71A7 7 0 0 0 19 9a7 7 0 0 0-7-7z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2l7 4v5c0 5.25-3.5 9.74-7 11-3.5-1.26-7-5.75-7-11V6l7-4z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5 13l4 4L19 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  truck: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3 13h14v-6H3v6z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M17 13h4l3 4v3H17v-7z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <circle cx="7" cy="19" r="2" fill="currentColor" />
      <circle cx="19" cy="19" r="2" fill="currentColor" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2" />
      <path
        d="M15 15l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M8 11V7a4 4 0 0 1 8 0v4"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  ),
};

export default function Icon({ name, className, ...props }) {
  const icon = ICONS[name];
  if (!icon) return null;
  const classes = ["icon", className].filter(Boolean).join(" ");
  return (
    <span className={classes} {...props}>
      {icon}
    </span>
  );
}
