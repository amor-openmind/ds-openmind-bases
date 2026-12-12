/* @jsx React.createElement */
// Lucide-style 1.5px stroke icons, inline SVG (so we don't need the CDN).

const iconProps = {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const IChevronDown = (p) => (
  <svg {...iconProps} {...p}><path d="m6 9 6 6 6-6"/></svg>
);
const IChevronRight = (p) => (
  <svg {...iconProps} {...p}><path d="m9 6 6 6-6 6"/></svg>
);
const IArrowRight = (p) => (
  <svg {...iconProps} {...p}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
const IArrowLeft = (p) => (
  <svg {...iconProps} {...p}><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
);
const IPlay = (p) => (
  <svg {...iconProps} {...p}><path d="M6 4 20 12 6 20Z" fill="currentColor" stroke="none"/></svg>
);
const ILogIn = (p) => (
  <svg {...iconProps} {...p}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
);
const IGlobe = (p) => (
  <svg {...iconProps} {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>
);
const ICheck = (p) => (
  <svg {...iconProps} {...p}><path d="m5 12 5 5L20 7"/></svg>
);
const IClock = (p) => (
  <svg {...iconProps} {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
);
const IBook = (p) => (
  <svg {...iconProps} {...p}><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19h14"/></svg>
);
const IExternal = (p) => (
  <svg {...iconProps} {...p}><path d="M15 3h6v6"/><path d="m10 14 11-11"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>
);
const IShield = (p) => (
  <svg {...iconProps} {...p}><path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z"/></svg>
);
const IFileText = (p) => (
  <svg {...iconProps} {...p}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/></svg>
);
const IMessage = (p) => (
  <svg {...iconProps} {...p}><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.7-.8L3 21l1.8-5.8A8.5 8.5 0 0 1 12.5 3a8.4 8.4 0 0 1 8.5 8.5z"/></svg>
);
const IUser = (p) => (
  <svg {...iconProps} {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
);
const IPin = (p) => (
  <svg {...iconProps} {...p}><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>
);

Object.assign(window, {
  IChevronDown, IChevronRight, IArrowRight, IArrowLeft,
  IPlay, ILogIn, IGlobe, ICheck, IClock, IBook, IExternal,
  IShield, IFileText, IMessage, IUser, IPin,
});
