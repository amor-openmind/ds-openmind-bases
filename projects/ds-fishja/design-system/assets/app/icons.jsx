/* Lucide-style icons, stroke only, 1.75 stroke weight.
   Named I<Noun> per the brief. */

const I = ({ d, size = 16, sw = 1.75, viewBox = "0 0 24 24", children, ...rest }) => (
  <svg
    width={size} height={size} viewBox={viewBox}
    fill="none" stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
    aria-hidden="true" {...rest}
  >
    {d ? <path d={d} /> : children}
  </svg>
);

const IHome = (p)=> <I {...p}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></I>;
const IPlay = (p)=> <I {...p}><polygon points="6 3 20 12 6 21 6 3"/></I>;
const IBookOpen = (p)=> <I {...p}><path d="M3 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H3z"/><path d="M21 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/></I>;
const IExam = (p)=> <I {...p}><path d="M5 3h11l3 3v15H5z"/><path d="M9 11l2 2 4-4"/><path d="M9 16h6"/></I>;
const IChat = (p)=> <I {...p}><path d="M4 5h16v11H9l-5 4z"/></I>;
const IAdmin = (p)=> <I {...p}><path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/></I>;
const IBookmark = (p)=> <I {...p}><path d="M6 3h12v18l-6-4-6 4z"/></I>;
const IBookmarkFill = (p)=> (
  <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M6 3h12v18l-6-4-6 4z"/>
  </svg>
);
const IArrowRight = (p)=> <I {...p}><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></I>;
const IArrowLeft = (p)=> <I {...p}><path d="M19 12H5"/><path d="m11 19-7-7 7-7"/></I>;
const IChevronDown = (p)=> <I {...p}><path d="m6 9 6 6 6-6"/></I>;
const IChevronRight = (p)=> <I {...p}><path d="m9 6 6 6-6 6"/></I>;
const IChevronLeft = (p)=> <I {...p}><path d="m15 6-6 6 6 6"/></I>;
const IClock = (p)=> <I {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></I>;
const IShield = (p)=> <I {...p}><path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z"/></I>;
const ISearch = (p)=> <I {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></I>;
const ISend = (p)=> <I {...p}><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></I>;
const ICheck = (p)=> <I {...p}><path d="M20 6 9 17l-5-5"/></I>;
const IX = (p)=> <I {...p}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></I>;
const ISparkle = (p)=> <I {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M18 6l-4 4M10 14l-4 4"/></I>;
const IMenu = (p)=> <I {...p}><path d="M3 6h18M3 12h18M3 18h18"/></I>;
const ILogOut = (p)=> <I {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></I>;
const IFilter = (p)=> <I {...p}><path d="M3 5h18l-7 9v5l-4 2v-7z"/></I>;
const ISort = (p)=> <I {...p}><path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/></I>;
const IFlag = (p)=> <I {...p}><path d="M4 21V4"/><path d="M4 5h14l-3 4 3 4H4"/></I>;
const IPlus = (p)=> <I {...p}><path d="M12 5v14M5 12h14"/></I>;
const IInfo = (p)=> <I {...p}><circle cx="12" cy="12" r="9"/><path d="M12 8h.01"/><path d="M11 12h1v4h1"/></I>;
const IRefresh = (p)=> <I {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></I>;
const IExternal = (p)=> <I {...p}><path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M20 14v6H4V4h6"/></I>;
const ITrash = (p)=> <I {...p}><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M6 6v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6"/></I>;
const ICircle = (p)=> <I {...p}><circle cx="12" cy="12" r="9"/></I>;
const IDot = (p)=> (
  <svg width={p.size||16} height={p.size||16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="4"/>
  </svg>
);
const ILang = (p)=> <I {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/></I>;
const IKey = (p)=> <I {...p}><circle cx="7" cy="15" r="3"/><path d="m9 13 9-9"/><path d="m14 8 3 3"/></I>;
const IActivity = (p)=> <I {...p}><path d="M3 12h4l3-8 4 16 3-8h4"/></I>;
const IDatabase = (p)=> <I {...p}><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></I>;
const IZap = (p)=> <I {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></I>;
const IUser = (p)=> <I {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></I>;

Object.assign(window, {
  IHome, IPlay, IBookOpen, IExam, IChat, IAdmin,
  IBookmark, IBookmarkFill, IArrowRight, IArrowLeft,
  IChevronDown, IChevronRight, IChevronLeft,
  IClock, IShield, ISearch, ISend, ICheck, IX,
  ISparkle, IMenu, ILogOut, IFilter, ISort, IFlag, IPlus,
  IInfo, IRefresh, IExternal, ITrash, ICircle, IDot, ILang, IKey,
  IActivity, IDatabase, IZap, IUser,
});
