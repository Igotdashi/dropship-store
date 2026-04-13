// Shared style constants for consistent UI
export const styles = {
  btnPrimary: 'bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-150 shadow-sm hover:shadow-md',
  btnSecondary: 'bg-slate-800 hover:bg-slate-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-all duration-150',
  btnGhost: 'hover:bg-slate-100 text-slate-600 font-medium px-3 py-2 rounded-lg transition-colors text-sm',
  btnOutline: 'border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium px-4 py-2 rounded-lg transition-all text-sm',
  card: 'bg-white rounded-xl border border-slate-200 shadow-sm',
  cardHover: 'bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200',
  statCard: 'bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col gap-1',
  sidebarLink: 'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150',
  sidebarLinkActive: 'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 bg-blue-50 text-blue-700',
  sidebarLinkInactive: 'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  badge: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium',
  badgeGreen: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200',
  badgeBlue: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200',
  badgeAmber: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200',
  badgeRed: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-red-50 text-red-700 border border-red-200',
  badgePurple: 'inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200',
} as const;
