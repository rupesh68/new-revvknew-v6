// // 'use client';

// // import * as React from 'react';
// // import { cn } from '@/lib/cn';
// // import { AnimatePresence, MotionConfig, motion } from 'motion/react';

// // import {
// //   IconArrowUpRight,
// //   IconCheck,
// //   IconHeart,
// //   IconStack2, // or IconLayersIntersect
// //   IconMessage,
// //   IconShoppingCart,
// //   IconThumbUp,
// //   IconTrendingUp,
// // } from '@tabler/icons-react';

// // export const TWENTY_FIRST_REFERRAL_URL = '#';

// // function renderIcon(icon, defaultClassName) {
// //   if (!icon) return null;
// //   if (React.isValidElement(icon)) return icon;
// //   if (
// //     typeof icon === 'function' ||
// //     (typeof icon === 'object' && icon !== null && '$$typeof' in icon)
// //   ) {
// //     const IconComponent = icon;
// //     return <IconComponent className={defaultClassName} aria-hidden="true" />;
// //   }
// //   return null;
// // }

// // function CurlyCreatorAvatar({ className }) {
// //   return (
// //     <svg
// //       viewBox="0 0 80 80"
// //       className={cn('h-full w-full', className)}
// //       role="img"
// //       aria-label="Creator portrait with curly hair"
// //     >
// //       <rect width="80" height="80" className="fill-amber-50 dark:fill-amber-950" />
// //       <path d="M18 80c0-15 10-23 22-23s22 8 22 23" className="fill-stone-700 dark:fill-stone-600" />
// //       <path d="M31 58l9 10 9-10" className="fill-amber-100 dark:fill-amber-200" />
// //       <circle cx="25" cy="30" r="10" className="fill-amber-950 dark:fill-amber-900" />
// //       <circle cx="55" cy="30" r="10" className="fill-amber-950 dark:fill-amber-900" />
// //       <circle cx="22" cy="42" r="9" className="fill-amber-950 dark:fill-amber-900" />
// //       <circle cx="58" cy="42" r="9" className="fill-amber-950 dark:fill-amber-900" />
// //       <circle cx="40" cy="22" r="14" className="fill-amber-950 dark:fill-amber-900" />
// //       <rect x="34" y="47" width="12" height="12" rx="5" className="fill-amber-200" />
// //       <circle cx="40" cy="36" r="15" className="fill-amber-200" />
// //       <path
// //         d="M25 32c3-9 10-12 15-12s12 3 15 12c-4-4-10-5-15-5s-11 1-15 5z"
// //         className="fill-amber-950 dark:fill-amber-900"
// //       />
// //       <circle cx="34.5" cy="36.5" r="2" className="fill-stone-900" />
// //       <circle cx="45.5" cy="36.5" r="2" className="fill-stone-900" />
// //       <circle cx="31" cy="40" r="2.2" className="fill-rose-300/70" />
// //       <circle cx="49" cy="40" r="2.2" className="fill-rose-300/70" />
// //       <path
// //         d="M36 43.5q4 3 8 0"
// //         fill="none"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         className="stroke-stone-800"
// //       />
// //     </svg>
// //   );
// // }

// // function CenterCreatorAvatar({ className }) {
// //   return (
// //     <svg
// //       viewBox="0 0 80 80"
// //       className={cn('h-full w-full', className)}
// //       role="img"
// //       aria-label="Creator portrait with short hair"
// //     >
// //       <rect width="80" height="80" className="fill-sky-100 dark:fill-sky-950" />
// //       <path d="M17 80c0-15 11-23 23-23s23 8 23 23" className="fill-sky-700 dark:fill-sky-600" />
// //       <rect x="34" y="47" width="12" height="12" rx="5" className="fill-orange-200" />
// //       <circle cx="40" cy="35" r="16" className="fill-orange-200" />
// //       <path
// //         d="M23 33c0-11 8-18 17-18s17 7 17 18c-3-6-9-9-17-9s-14 3-17 9z"
// //         className="fill-stone-800 dark:fill-stone-900"
// //       />
// //       <circle cx="34" cy="36" r="2" className="fill-stone-900" />
// //       <circle cx="46" cy="36" r="2" className="fill-stone-900" />
// //       <path
// //         d="M35.5 43.5q4.5 3.5 9 0"
// //         fill="none"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         className="stroke-stone-800"
// //       />
// //     </svg>
// //   );
// // }

// // function CapCreatorAvatar({ className }) {
// //   return (
// //     <svg
// //       viewBox="0 0 80 80"
// //       className={cn('h-full w-full', className)}
// //       role="img"
// //       aria-label="Creator portrait wearing a cap"
// //     >
// //       <rect width="80" height="80" className="fill-violet-100 dark:fill-violet-950" />
// //       <path
// //         d="M17 80c0-15 11-23 23-23s23 8 23 23"
// //         className="fill-indigo-600 dark:fill-indigo-500"
// //       />
// //       <rect x="34" y="47" width="12" height="12" rx="5" className="fill-amber-700" />
// //       <circle cx="40" cy="37" r="15.5" className="fill-amber-700" />
// //       <path
// //         d="M23 30c1-11 9-17 18-17s17 6 17 16l-35 1z"
// //         className="fill-indigo-900 dark:fill-indigo-800"
// //       />
// //       <path
// //         d="M22 29h38c2 0 3 2 1 3H21c-2-1-1-3 1-3z"
// //         className="fill-indigo-950 dark:fill-indigo-700"
// //       />
// //       <circle cx="34.5" cy="38" r="2" className="fill-stone-950" />
// //       <circle cx="45.5" cy="38" r="2" className="fill-stone-950" />
// //       <path
// //         d="M36 45q4 3 8 0"
// //         fill="none"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         className="stroke-amber-100"
// //       />
// //     </svg>
// //   );
// // }

// // function MiniCreatorAvatar({ className }) {
// //   return (
// //     <svg
// //       viewBox="0 0 40 40"
// //       className={cn('h-full w-full', className)}
// //       role="img"
// //       aria-label="Community member avatar"
// //     >
// //       <rect width="40" height="40" className="fill-teal-100 dark:fill-teal-950" />
// //       <path d="M9 40c0-8 5-12 11-12s11 4 11 12" className="fill-rose-500" />
// //       <circle cx="20" cy="18" r="9" className="fill-stone-900" />
// //       <circle cx="20" cy="19" r="7.5" className="fill-amber-200" />
// //       <path
// //         d="M12.5 17c1-5 5-7 8-7s6 2 7 7c-2-2-5-3-7.5-3s-5.5 1-7.5 3z"
// //         className="fill-stone-900"
// //       />
// //       <circle cx="17.5" cy="19" r="1" className="fill-stone-900" />
// //       <circle cx="22.5" cy="19" r="1" className="fill-stone-900" />
// //     </svg>
// //   );
// // }

// // function BeachPreviewIllustration() {
// //   return (
// //     <svg
// //       viewBox="0 0 48 48"
// //       className="h-full w-full"
// //       role="img"
// //       aria-label="Summer campaign thumbnail"
// //     >
// //       <rect width="48" height="48" rx="8" className="fill-sky-100 dark:fill-sky-950" />
// //       <circle cx="36" cy="12" r="4" className="fill-amber-400" />
// //       <path d="M0 31c12-3 24 2 48-2v19H0V31z" className="fill-sky-300 dark:fill-sky-700" />
// //       <path d="M0 36c14-4 28 1 48-2v14H0V36z" className="fill-amber-200 dark:fill-amber-600/80" />
// //       <line
// //         x1="21"
// //         y1="38"
// //         x2="24"
// //         y2="16"
// //         strokeWidth="2"
// //         strokeLinecap="round"
// //         className="stroke-stone-700 dark:stroke-stone-200"
// //       />
// //       <path d="M12 20c3-7 21-7 24 0H12z" className="fill-rose-500" />
// //       <path d="M19 20c2-7 8-7 10 0H19z" className="fill-amber-100" />
// //     </svg>
// //   );
// // }

// // function StorefrontPreviewIllustration() {
// //   return (
// //     <svg
// //       viewBox="0 0 48 48"
// //       className="h-full w-full"
// //       role="img"
// //       aria-label="Storefront card thumbnail"
// //     >
// //       <rect width="48" height="48" rx="8" className="fill-amber-50 dark:fill-stone-900" />
// //       <rect
// //         x="10"
// //         y="18"
// //         width="28"
// //         height="21"
// //         rx="2"
// //         className="fill-stone-200 dark:fill-stone-700"
// //       />
// //       <path d="M8 19l4-7h24l4 7H8z" className="fill-orange-600 dark:fill-orange-500" />
// //       <path d="M16 12h6l-1 7h-6l1-7z" className="fill-amber-100" />
// //       <path d="M27 12h6l1 7h-6l-1-7z" className="fill-amber-100" />
// //       <rect
// //         x="21"
// //         y="27"
// //         width="6"
// //         height="12"
// //         rx="1"
// //         className="fill-stone-700 dark:fill-stone-200"
// //       />
// //       <rect x="13" y="24" width="5" height="6" rx="1" className="fill-sky-200 dark:fill-sky-800" />
// //       <rect x="30" y="24" width="5" height="6" rx="1" className="fill-sky-200 dark:fill-sky-800" />
// //     </svg>
// //   );
// // }

// // export const DEFAULT_CREATOR_CATEGORIES = [
// //   {
// //     id: 'ecommerce',
// //     label: 'E-commerce brand',
// //     icon: IconShoppingCart,
// //     stats: [
// //       { value: '97M+', label: 'Total Views' },
// //       { value: '33+', label: 'Influencers' },
// //       { value: '$2M+', label: 'Deals closed' },
// //     ],
// //     activity: {
// //       statusBadge: 'Voting Completed',
// //       newPostsLabel: '12 New Posts',
// //       thumbCount: 12,
// //       stackCount: '+4',
// //       heartCount: 12,
// //       commentCount: 12,
// //       highlightGroup: 'voting',
// //     },
// //   },
// //   {
// //     id: 'items',
// //     label: 'Multiple items',
// //     icon: IconStack2,
// //     stats: [
// //       { value: '142M+', label: 'Catalog Views' },
// //       { value: '48+', label: 'Curators' },
// //       { value: '$3.4M+', label: 'Bundle Sales' },
// //     ],
// //     activity: {
// //       statusBadge: 'Drop Approved',
// //       newPostsLabel: '18 New Posts',
// //       thumbCount: 24,
// //       stackCount: '+8',
// //       heartCount: 31,
// //       commentCount: 19,
// //       highlightGroup: 'catalog',
// //     },
// //   },
// //   {
// //     id: 'pricing',
// //     label: 'Pricing',
// //     icon: IconTrendingUp,
// //     stats: [
// //       { value: '64K+', label: 'Active Tiers' },
// //       { value: '19+', label: 'Partner Brands' },
// //       { value: '$1.8M+', label: 'Recurring MRR' },
// //     ],
// //     activity: {
// //       statusBadge: 'Tier Verified',
// //       newPostsLabel: '9 New Posts',
// //       thumbCount: 16,
// //       stackCount: '+5',
// //       heartCount: 22,
// //       commentCount: 14,
// //       highlightGroup: 'storefront',
// //     },
// //   },
// //   {
// //     id: 'support',
// //     label: 'Support',
// //     icon: IconMessage,
// //     stats: [
// //       { value: '99.4%', label: 'Response SLA' },
// //       { value: '28+', label: 'Community Hosts' },
// //       { value: '4m', label: 'Avg Reply' },
// //     ],
// //     activity: {
// //       statusBadge: 'Ticket Resolved',
// //       newPostsLabel: '27 New Posts',
// //       thumbCount: 34,
// //       stackCount: '+6',
// //       heartCount: 41,
// //       commentCount: 29,
// //       highlightGroup: 'support',
// //     },
// //   },
// // ];

// // export function CreatorCommunityArc({
// //   headline = 'Built for creator communities that convert',
// //   categories = DEFAULT_CREATOR_CATEGORIES,
// //   defaultCategory = 'ecommerce',
// //   ctaLabel = 'Launch your community',
// //   ctaHref = TWENTY_FIRST_REFERRAL_URL,
// //   showOrbitalNodes = true,
// //   showReactions = true,
// //   onCategoryChange,
// //   onCtaClick,
// //   className,
// // }) {
// //   const safeCategories = categories.length > 0 ? categories : DEFAULT_CREATOR_CATEGORIES;

// //   const resolveCategoryId = React.useCallback(
// //     (candidate) =>
// //       safeCategories.some((item) => item.id === candidate) ? candidate : safeCategories[0].id,
// //     [safeCategories],
// //   );

// //   const [activeId, setActiveId] = React.useState(() => resolveCategoryId(defaultCategory));

// //   React.useEffect(() => {
// //     // eslint-disable-next-line react-hooks/set-state-in-effect
// //     setActiveId(resolveCategoryId(defaultCategory));
// //   }, [defaultCategory, resolveCategoryId]);

// //   const activeCategory = React.useMemo(
// //     () => safeCategories.find((item) => item.id === activeId) ?? safeCategories[0],
// //     [safeCategories, activeId],
// //   );

// //   const arcGradientId = React.useId();
// //   const mobileArcGradientId = React.useId();
// //   const tabRefs = React.useRef([]);

// //   const handleSelectCategory = (id) => {
// //     setActiveId(id);
// //     onCategoryChange?.(id);
// //   };

// //   const handleTabKeyDown = (event, index) => {
// //     let nextIndex = -1;
// //     if (event.key === 'ArrowRight') {
// //       nextIndex = (index + 1) % safeCategories.length;
// //     } else if (event.key === 'ArrowLeft') {
// //       nextIndex = (index - 1 + safeCategories.length) % safeCategories.length;
// //     } else if (event.key === 'Home') {
// //       nextIndex = 0;
// //     } else if (event.key === 'End') {
// //       nextIndex = safeCategories.length - 1;
// //     }

// //     if (nextIndex >= 0) {
// //       event.preventDefault();
// //       const target = safeCategories[nextIndex];
// //       handleSelectCategory(target.id);
// //       tabRefs.current[nextIndex]?.focus();
// //     }
// //   };

// //   const { activity } = activeCategory;
// //   const highlightGroup = activity.highlightGroup;

// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <section
// //         aria-label="Creator community overview"
// //         className={cn(
// //           'relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-border/70 bg-background px-4 py-8 shadow-sm sm:px-8 sm:py-12',
// //           className,
// //         )}
// //       >
// //         {/* Desktop and tablet concentric orbital stage */}
// //         <div className="relative mx-auto hidden aspect-820/400 w-full max-w-3xl sm:block">
// //           <svg
// //             viewBox="0 0 820 400"
// //             aria-hidden="true"
// //             className="pointer-events-none absolute inset-0 h-full w-full text-foreground/15 dark:text-foreground/20"
// //           >
// //             <defs>
// //               <linearGradient id={arcGradientId} x1="0" y1="0" x2="0" y2="1">
// //                 <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
// //                 <stop offset="68%" stopColor="currentColor" stopOpacity="0.9" />
// //                 <stop offset="86%" stopColor="currentColor" stopOpacity="0.45" />
// //                 <stop offset="99%" stopColor="currentColor" stopOpacity="0" />
// //               </linearGradient>
// //             </defs>
// //             <circle
// //               cx="410"
// //               cy="410"
// //               r="356"
// //               fill="none"
// //               stroke={`url(#${arcGradientId})`}
// //               strokeWidth="1.5"
// //             />
// //             <circle
// //               cx="410"
// //               cy="410"
// //               r="256"
// //               fill="none"
// //               stroke={`url(#${arcGradientId})`}
// //               strokeWidth="1.5"
// //             />
// //           </svg>

// //           {showOrbitalNodes && (
// //             <div className="absolute inset-0">
// //               {/* Outer top apex: New posts pill */}
// //               <div
// //                 style={{ left: '50%', top: '13.5%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <motion.div
// //                   animate={{ scale: highlightGroup === 'support' ? 1.05 : 1 }}
// //                   transition={{ duration: 0.2, ease: 'easeOut' }}
// //                   className={cn(
// //                     'inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pr-3.5 pl-1.5 text-xs font-medium whitespace-nowrap text-foreground shadow-sm transition-[border-color,box-shadow] duration-200',
// //                     highlightGroup === 'support' && 'border-primary/40 ring-2 ring-primary/15',
// //                   )}
// //                 >
// //                   <span className="h-6 w-6 shrink-0 overflow-hidden rounded-full border border-border">
// //                     <MiniCreatorAvatar />
// //                   </span>
// //                   <span className="tabular-nums">{activity.newPostsLabel}</span>
// //                 </motion.div>
// //               </div>

// //               {/* Outer upper-left: Beach card with +N badge */}
// //               {showReactions && (
// //                 <div
// //                   style={{ left: '25.1%', top: '29.6%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <motion.div
// //                     animate={{ scale: highlightGroup === 'catalog' ? 1.06 : 1 }}
// //                     transition={{ duration: 0.2, ease: 'easeOut' }}
// //                     className={cn(
// //                       'relative h-12 w-12 rounded-xl border border-border bg-card p-1 shadow-sm transition-[border-color,box-shadow] duration-200',
// //                       highlightGroup === 'catalog' && 'border-primary/40 ring-2 ring-primary/15',
// //                     )}
// //                   >
// //                     <BeachPreviewIllustration />
// //                     <span className="absolute -right-2.5 -bottom-2 rounded-md border border-border bg-card px-1.5 py-0.5 text-[10px] leading-none font-semibold text-foreground tabular-nums shadow-sm">
// //                       {activity.stackCount}
// //                     </span>
// //                   </motion.div>
// //                 </div>
// //               )}

// //               {/* Outer mid-left: Voting Completed emerald status badge */}
// //               <div
// //                 style={{ left: '12.4%', top: '58%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <motion.div
// //                   animate={{ scale: highlightGroup === 'voting' ? 1.03 : 1 }}
// //                   transition={{ duration: 0.2, ease: 'easeOut' }}
// //                   className={cn(
// //                     'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-sm transition-[border-color,box-shadow] duration-200',
// //                     'border-emerald-600/35 bg-emerald-50 text-emerald-800 dark:border-emerald-500/45 dark:bg-emerald-950/90 dark:text-emerald-200',
// //                     highlightGroup === 'voting' && 'ring-2 ring-emerald-500/25',
// //                   )}
// //                 >
// //                   <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white dark:bg-emerald-500">
// //                     <IconCheck className="h-2.5 w-2.5 stroke-3" aria-hidden="true" />
// //                   </span>
// //                   <span>{activity.statusBadge}</span>
// //                 </motion.div>
// //               </div>

// //               {/* Outer upper-right: Heart reaction pill */}
// //               {showReactions && (
// //                 <div
// //                   style={{ left: '73%', top: '27%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <motion.div
// //                     animate={{ scale: highlightGroup === 'catalog' ? 1.06 : 1 }}
// //                     transition={{ duration: 0.2, ease: 'easeOut' }}
// //                     className={cn(
// //                       'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground tabular-nums shadow-sm transition-colors duration-200',
// //                       highlightGroup === 'catalog' && 'border-rose-500/40',
// //                     )}
// //                   >
// //                     <IconHeart
// //                       className="h-3.5 w-3.5 fill-rose-500 text-rose-500"
// //                       aria-hidden="true"
// //                     />
// //                     <span>{activity.heartCount}</span>
// //                   </motion.div>
// //                 </div>
// //               )}

// //               {/* Outer mid-right: Cap creator avatar */}
// //               <div
// //                 style={{ left: '84.2%', top: '47.7%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <motion.div
// //                   animate={{ scale: highlightGroup === 'support' ? 1.06 : 1 }}
// //                   transition={{ duration: 0.2, ease: 'easeOut' }}
// //                   className={cn(
// //                     'h-12 w-12 overflow-hidden rounded-full border-2 border-card bg-card shadow-md ring-1 ring-border transition-shadow duration-200',
// //                     highlightGroup === 'support' && 'ring-primary/40',
// //                   )}
// //                 >
// //                   <CapCreatorAvatar />
// //                 </motion.div>
// //               </div>

// //               {/* Outer lower-right: Comment count pill */}
// //               {showReactions && (
// //                 <div
// //                   style={{ left: '91.3%', top: '75%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <motion.div
// //                     animate={{ scale: highlightGroup === 'support' ? 1.06 : 1 }}
// //                     transition={{ duration: 0.2, ease: 'easeOut' }}
// //                     className={cn(
// //                       'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground tabular-nums shadow-sm transition-[border-color,box-shadow] duration-200',
// //                       highlightGroup === 'support' && 'border-primary/40 ring-2 ring-primary/15',
// //                     )}
// //                   >
// //                     <IconMessage className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
// //                     <span>{activity.commentCount}</span>
// //                   </motion.div>
// //                 </div>
// //               )}

// //               {/* Inner top apex: Center creator avatar */}
// //               <div
// //                 style={{ left: '50%', top: '38.5%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <div className="h-11 w-11 overflow-hidden rounded-full border-2 border-card bg-card shadow-md ring-1 ring-border">
// //                   <CenterCreatorAvatar />
// //                 </div>
// //               </div>

// //               {/* Inner upper-left: Thumbs up reaction pill */}
// //               {showReactions && (
// //                 <div
// //                   style={{ left: '29.1%', top: '54.9%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <motion.div
// //                     animate={{ scale: highlightGroup === 'voting' ? 1.03 : 1 }}
// //                     transition={{ duration: 0.2, ease: 'easeOut' }}
// //                     className={cn(
// //                       'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground tabular-nums shadow-sm transition-colors duration-200',
// //                       highlightGroup === 'voting' && 'border-amber-500/40',
// //                     )}
// //                   >
// //                     <IconThumbUp
// //                       className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
// //                       aria-hidden="true"
// //                     />
// //                     <span>{activity.thumbCount}</span>
// //                   </motion.div>
// //                 </div>
// //               )}

// //               {/* Inner lower-left: Curly hair creator avatar */}
// //               <div
// //                 style={{ left: '21.5%', top: '76.5%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <motion.div
// //                   animate={{ scale: highlightGroup === 'voting' ? 1.03 : 1 }}
// //                   transition={{ duration: 0.2, ease: 'easeOut' }}
// //                   className={cn(
// //                     'h-12 w-12 overflow-hidden rounded-full border-2 border-card bg-card shadow-md ring-1 ring-border transition-shadow duration-200',
// //                     highlightGroup === 'voting' && 'ring-emerald-500/40',
// //                   )}
// //                 >
// //                   <CurlyCreatorAvatar />
// //                 </motion.div>
// //               </div>

// //               {/* Inner upper-right: Storefront preview card */}
// //               {showReactions && (
// //                 <div
// //                   style={{ left: '70.9%', top: '54.9%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <motion.div
// //                     animate={{ scale: highlightGroup === 'storefront' ? 1.06 : 1 }}
// //                     transition={{ duration: 0.2, ease: 'easeOut' }}
// //                     className={cn(
// //                       'h-12 w-12 rounded-xl border border-border bg-card p-1 shadow-sm transition-[border-color,box-shadow] duration-200',
// //                       highlightGroup === 'storefront' && 'border-primary/40 ring-2 ring-primary/15',
// //                     )}
// //                   >
// //                     <StorefrontPreviewIllustration />
// //                   </motion.div>
// //                 </div>
// //               )}

// //               {/* Inner lower-right: Emerald check circle */}
// //               <div
// //                 style={{ left: '78.5%', top: '76.5%' }}
// //                 className="absolute -translate-x-1/2 -translate-y-1/2"
// //               >
// //                 <motion.div
// //                   animate={{ scale: highlightGroup === 'storefront' ? 1.06 : 1 }}
// //                   transition={{ duration: 0.2, ease: 'easeOut' }}
// //                   className={cn(
// //                     'flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-shadow duration-200',
// //                     'border-emerald-600/35 bg-emerald-50 dark:border-emerald-500/45 dark:bg-emerald-950/90',
// //                     highlightGroup === 'storefront' && 'ring-2 ring-emerald-500/25',
// //                   )}
// //                 >
// //                   <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white dark:bg-emerald-500">
// //                     <IconCheck className="h-3 w-3 stroke-3" aria-hidden="true" />
// //                   </span>
// //                 </motion.div>
// //               </div>
// //             </div>
// //           )}

// //           {/* Centered KPI stats inside the inner orbital dome */}
// //           <div
// //             role="tabpanel"
// //             id={`panel-${activeCategory.id}`}
// //             aria-labelledby={`tab-${activeCategory.id}`}
// //             aria-live="polite"
// //             className="absolute bottom-5 left-1/2 w-full max-w-sm -translate-x-1/2 px-2"
// //           >
// //             <AnimatePresence mode="wait">
// //               <motion.dl
// //                 key={activeCategory.id}
// //                 initial={{ opacity: 0, y: 6 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, y: -6 }}
// //                 transition={{ duration: 0.18, ease: 'easeOut' }}
// //                 className="grid grid-cols-3 gap-4 text-center"
// //               >
// //                 {activeCategory.stats.slice(0, 3).map((stat) => (
// //                   <div key={stat.label} className="flex flex-col items-center">
// //                     <dt className="order-2 mt-1 text-xs font-medium text-muted-foreground">
// //                       {stat.label}
// //                     </dt>
// //                     <dd className="order-1 text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">
// //                       {stat.value}
// //                     </dd>
// //                   </div>
// //                 ))}
// //               </motion.dl>
// //             </AnimatePresence>
// //           </div>
// //         </div>

// //         {/* Responsive compact orbital arc header below sm */}
// //         <div className="sm:hidden">
// //           <div className="relative mx-auto aspect-360/165 w-full max-w-sm">
// //             <svg
// //               viewBox="0 0 360 165"
// //               aria-hidden="true"
// //               className="pointer-events-none absolute inset-0 h-full w-full text-foreground/15 dark:text-foreground/20"
// //             >
// //               <defs>
// //                 <linearGradient id={mobileArcGradientId} x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
// //                   <stop offset="72%" stopColor="currentColor" stopOpacity="0.7" />
// //                   <stop offset="99%" stopColor="currentColor" stopOpacity="0" />
// //                 </linearGradient>
// //               </defs>
// //               <circle
// //                 cx="180"
// //                 cy="182"
// //                 r="150"
// //                 fill="none"
// //                 stroke={`url(#${mobileArcGradientId})`}
// //                 strokeWidth="1.5"
// //               />
// //               <circle
// //                 cx="180"
// //                 cy="182"
// //                 r="102"
// //                 fill="none"
// //                 stroke={`url(#${mobileArcGradientId})`}
// //                 strokeWidth="1.5"
// //               />
// //             </svg>

// //             {showOrbitalNodes && (
// //               <div className="absolute inset-0">
// //                 <div
// //                   style={{ left: '50%', top: '20%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-1 pr-2.5 pl-1 text-[11px] font-medium whitespace-nowrap text-foreground tabular-nums shadow-sm">
// //                     <span className="h-5 w-5 overflow-hidden rounded-full border border-border">
// //                       <MiniCreatorAvatar />
// //                     </span>
// //                     <span>{activity.newPostsLabel}</span>
// //                   </div>
// //                 </div>

// //                 <div
// //                   style={{ left: '22%', top: '68%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/35 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-emerald-800 shadow-sm dark:border-emerald-500/45 dark:bg-emerald-950/90 dark:text-emerald-200">
// //                     <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-600 text-white dark:bg-emerald-500">
// //                       <IconCheck className="h-2 w-2 stroke-3" aria-hidden="true" />
// //                     </span>
// //                     <span>{activity.statusBadge}</span>
// //                   </div>
// //                 </div>

// //                 <div
// //                   style={{ left: '50%', top: '52%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-card bg-card shadow-sm ring-1 ring-border">
// //                     <CenterCreatorAvatar />
// //                   </div>
// //                 </div>

// //                 <div
// //                   style={{ left: '78%', top: '68%' }}
// //                   className="absolute -translate-x-1/2 -translate-y-1/2"
// //                 >
// //                   <div className="h-9 w-9 overflow-hidden rounded-full border-2 border-card bg-card shadow-sm ring-1 ring-border">
// //                     <CapCreatorAvatar />
// //                   </div>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           <div aria-live="polite" className="mt-2 grid grid-cols-3 gap-2 text-center">
// //             {activeCategory.stats.slice(0, 3).map((stat) => (
// //               <div
// //                 key={stat.label}
// //                 className="rounded-xl border border-border/60 bg-card/70 px-2 py-3"
// //               >
// //                 <div className="text-xl font-bold tracking-tight text-foreground tabular-nums">
// //                   {stat.value}
// //                 </div>
// //                 <div className="mt-0.5 text-[11px] font-medium text-muted-foreground">
// //                   {stat.label}
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         {/* Centered headline, interactive category tabs, and launch action */}
// //         <div className="mt-4 flex flex-col items-center text-center sm:mt-2">
// //           <h2 className="max-w-xl text-2xl leading-[1.2] font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
// //             {headline}
// //           </h2>

// //           <div
// //             role="tablist"
// //             aria-label="Community categories"
// //             className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:gap-3"
// //           >
// //             {safeCategories.map((category, index) => {
// //               const isActive = category.id === activeCategory.id;
// //               return (
// //                 <button
// //                   key={category.id}
// //                   ref={(el) => {
// //                     tabRefs.current[index] = el;
// //                   }}
// //                   id={`tab-${category.id}`}
// //                   type="button"
// //                   role="tab"
// //                   aria-selected={isActive}
// //                   aria-controls={`panel-${category.id}`}
// //                   tabIndex={isActive ? 0 : -1}
// //                   onClick={() => handleSelectCategory(category.id)}
// //                   onKeyDown={(event) => handleTabKeyDown(event, index)}
// //                   className={cn(
// //                     'inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-[background-color,border-color,color,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:text-sm',
// //                     isActive
// //                       ? 'border-foreground/30 bg-secondary text-foreground shadow-sm ring-1 ring-foreground/10'
// //                       : 'border-border bg-card text-muted-foreground hover:bg-muted/60 hover:text-foreground',
// //                   )}
// //                 >
// //                   {renderIcon(
// //                     category.icon,
// //                     cn(
// //                       'h-4 w-4 shrink-0 stroke-[1.75]',
// //                       isActive ? 'text-foreground' : 'text-muted-foreground',
// //                     ),
// //                   )}
// //                   <span>{category.label}</span>
// //                 </button>
// //               );
// //             })}
// //           </div>

// //           {ctaLabel && ctaHref && (
// //             <div className="mt-6 flex items-center justify-center">
// //               <a
// //                 href={ctaHref}
// //                 target={ctaHref.startsWith('http') ? '_blank' : undefined}
// //                 rel={ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
// //                 onClick={() => onCtaClick?.(activeCategory.id)}
// //                 className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
// //               >
// //                 <span>{ctaLabel}</span>
// //                 <IconArrowUpRight
// //                   className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
// //                   aria-hidden="true"
// //                 />
// //               </a>
// //             </div>
// //           )}
// //         </div>
// //       </section>
// //     </MotionConfig>
// //   );
// // }

// // const settings = {
// //   headline: 'Built for creator communities that convert',
// //   defaultCategory: 'ecommerce',
// //   showOrbitalNodes: true,
// //   showReactions: true,
// //   ctaLabel: 'Launch your community',
// //   ctaHref: 'https://21st.dev/@wrapcoders?ref=mdruhulhasan',
// // };

// // export  function StatsSection(props) {
// //   const s = { ...settings, ...props };

// //   React.useEffect(() => {
// //     if (typeof window === 'undefined') return;
// //     const themeParam = new URLSearchParams(window.location.search).get('theme');
// //     if (themeParam === 'dark') {
// //       document.documentElement.classList.add('dark');
// //     } else if (themeParam === 'light') {
// //       document.documentElement.classList.remove('dark');
// //     }
// //   }, []);

// //   return (
// //     <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 text-foreground sm:p-8">
// //       <CreatorCommunityArc
// //         headline={s.headline}
// //         defaultCategory={s.defaultCategory}
// //         showOrbitalNodes={s.showOrbitalNodes}
// //         showReactions={s.showReactions}
// //         ctaLabel={s.ctaLabel}
// //         ctaHref={s.ctaHref}
// //       />
// //     </div>
// //   );
// // }
// 'use client';

// import * as React from 'react';
// import { AnimatePresence, MotionConfig, motion } from 'motion/react';
// import {
//   IconArrowUpRight,
//   IconAward,
//   IconBolt,
//   IconChartBar,
//   IconHeartHandshake,
//   IconLeaf,
//   IconMail,
//   IconNews,
//   IconUsers,
//   IconWorld,
// } from '@tabler/icons-react';
// import { cn } from '@/lib/cn';

// // Replace these placeholder figures with your real media kit numbers.
// export const MEDIA_KIT_CATEGORIES = [
//   {
//     id: 'audience',
//     label: 'Audience',
//     icon: IconUsers,
//     stats: [
//       { value: '15,000+', label: 'Teams connected' },
//       { value: '48K', label: 'Newsletter readers' },
//       { value: '62%', label: 'Decision makers' },
//     ],
//     highlights: [
//       { icon: IconMail, label: '48K subscribers' },
//       { icon: IconUsers, label: 'Operations leads' },
//       { icon: IconChartBar, label: '41% open rate' },
//       { icon: IconBolt, label: 'Energy managers' },
//       { icon: IconWorld, label: '18 countries' },
//     ],
//   },
//   {
//     id: 'reach',
//     label: 'Reach',
//     icon: IconWorld,
//     stats: [
//       { value: '2.4M', label: 'Yearly site visits' },
//       { value: '120+', label: 'Press features' },
//       { value: '18', label: 'Countries' },
//     ],
//     highlights: [
//       { icon: IconNews, label: '120+ articles' },
//       { icon: IconWorld, label: '2.4M visits' },
//       { icon: IconChartBar, label: '3.1 min on site' },
//       { icon: IconMail, label: '48K inboxes' },
//       { icon: IconUsers, label: '310K followers' },
//     ],
//   },
//   {
//     id: 'impact',
//     label: 'Impact',
//     icon: IconLeaf,
//     stats: [
//       { value: '340 MW', label: 'Clean capacity' },
//       { value: '1.2M t', label: 'CO₂ avoided' },
//       { value: '210+', label: 'Projects delivered' },
//     ],
//     highlights: [
//       { icon: IconBolt, label: '340 MW installed' },
//       { icon: IconLeaf, label: '1.2M t CO₂ avoided' },
//       { icon: IconChartBar, label: '210+ projects' },
//       { icon: IconWorld, label: '18 countries' },
//       { icon: IconUsers, label: 'Communities served' },
//     ],
//   },
//   {
//     id: 'partners',
//     label: 'Partners',
//     icon: IconHeartHandshake,
//     stats: [
//       { value: '85+', label: 'Active partners' },
//       { value: '12', label: 'Industry awards' },
//       { value: '94%', label: 'Repeat clients' },
//     ],
//     highlights: [
//       { icon: IconHeartHandshake, label: '85+ partners' },
//       { icon: IconAward, label: '12 awards' },
//       { icon: IconChartBar, label: '94% repeat' },
//       { icon: IconNews, label: 'Co-authored reports' },
//       { icon: IconUsers, label: 'Joint events' },
//     ],
//   },
// ];

// // Arc geometry (matches the 820 x 400 SVG viewBox below)
// const W = 820;
// const H = 400;
// const CX = 410;
// const CY = 410;
// const OUTER = 356;
// const INNER = 256;

// function roundPct(value, decimals = 4) {
//   return `${Number(value.toFixed(decimals))}%`;
// }

// function orbit(r, deg) {
//   const rad = (deg * Math.PI) / 180;
//   return {
//     left: roundPct(((CX + r * Math.cos(rad)) / W) * 100),
//     top: roundPct(((CY - r * Math.sin(rad)) / H) * 100),
//   };
// }

// // function orbit(r, deg) {
// //   const rad = (deg * Math.PI) / 180;
// //   return {
// //     left: `${((CX + r * Math.cos(rad)) / W) * 100}%`,
// //     top: `${((CY - r * Math.sin(rad)) / H) * 100}%`,
// //   };
// // }

// // Where the five highlight chips sit on the two arcs
// const SLOTS = [
//   orbit(OUTER, 152),
//   orbit(INNER, 122),
//   orbit(OUTER, 90),
//   orbit(INNER, 58),
//   orbit(OUTER, 28),
// ];

// function Chip({ icon: Icon, label, featured }) {
//   return (
//     <span
//       className={cn(
//         'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap shadow-sm',
//         featured
//           ? 'border-primary/30 bg-accent text-accent-foreground'
//           : 'border-border bg-card text-foreground',
//       )}
//     >
//       <Icon aria-hidden="true" className="size-3.5 shrink-0" />
//       {label}
//     </span>
//   );
// }

// export function MediaKitStats({
//   headline = 'The numbers behind the work',
//   categories = MEDIA_KIT_CATEGORIES,
//   defaultCategory,
//   ctaLabel = 'Get the full media kit',
//   ctaHref = '#download',
//   className,
// }) {
//   const list = categories.length > 0 ? categories : MEDIA_KIT_CATEGORIES;
//   const [activeId, setActiveId] = React.useState(defaultCategory ?? list[0].id);
//   const active = list.find((c) => c.id === activeId) ?? list[0];

//   const gradientId = React.useId();
//   const tabRefs = React.useRef([]);

//   const select = (id) => setActiveId(id);

//   const onTabKeyDown = (event, index) => {
//     const last = list.length - 1;
//     const map = {
//       ArrowRight: index === last ? 0 : index + 1,
//       ArrowLeft: index === 0 ? last : index - 1,
//       Home: 0,
//       End: last,
//     };
//     if (!(event.key in map)) return;
//     event.preventDefault();
//     const next = map[event.key];
//     select(list[next].id);
//     tabRefs.current[next]?.focus();
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <section aria-label="Media kit statistics" className="section-padding">
//         <div className="content-container">
//           <div
//             className={cn(
//               'relative mx-auto w-full overflow-hidden px-4 py-10 sm:px-8 sm:py-14',
//               className,
//             )}
//           >
//             {/* Stats + orbital arcs */}
//             <div className="relative mx-auto w-full max-w-3xl sm:aspect-820/400">
//               <svg
//                 viewBox={`0 0 ${W} ${H}`}
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 hidden h-full w-full text-foreground/15 sm:block"
//               >
//                 <defs>
//                   <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
//                     <stop offset="68%" stopColor="currentColor" stopOpacity="0.9" />
//                     <stop offset="86%" stopColor="currentColor" stopOpacity="0.45" />
//                     <stop offset="99%" stopColor="currentColor" stopOpacity="0" />
//                   </linearGradient>
//                 </defs>
//                 {[OUTER, INNER].map((r) => (
//                   <circle
//                     key={r}
//                     cx={CX}
//                     cy={CY}
//                     r={r}
//                     fill="none"
//                     stroke={`url(#${gradientId})`}
//                     strokeWidth="1.5"
//                   />
//                 ))}
//               </svg>

//               {/* Highlight chips on the arcs (tablet and up) */}
//               <div className="absolute inset-0 hidden sm:block" aria-hidden="true">
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={active.id}
//                     className="absolute inset-0"
//                     initial="hidden"
//                     animate="show"
//                     exit="hidden"
//                     variants={{
//                       hidden: { opacity: 0, transition: { duration: 0.12 } },
//                       show: { opacity: 1, transition: { staggerChildren: 0.05 } },
//                     }}
//                   >
//                     {active.highlights.slice(0, SLOTS.length).map((item, i) => (
//                       <div
//                         key={item.label}
//                         style={SLOTS[i]}
//                         className="absolute -translate-x-1/2 -translate-y-1/2"
//                       >
//                         <motion.div
//                           variants={{
//                             hidden: { opacity: 0, scale: 0.92 },
//                             show: { opacity: 1, scale: 1 },
//                           }}
//                           transition={{ duration: 0.2, ease: 'easeOut' }}
//                         >
//                           <Chip icon={item.icon} label={item.label} featured={i === 2} />
//                         </motion.div>
//                       </div>
//                     ))}
//                   </motion.div>
//                 </AnimatePresence>
//               </div>

//               {/* KPI stats: inside the dome on tablet+, stacked cards on mobile */}
//               <div
//                 role="tabpanel"
//                 id={`panel-${active.id}`}
//                 aria-labelledby={`tab-${active.id}`}
//                 aria-live="polite"
//                 className="w-full sm:absolute sm:bottom-5 sm:left-1/2 sm:max-w-sm sm:-translate-x-1/2 sm:px-2"
//               >
//                 <AnimatePresence mode="wait" initial={false}>
//                   <motion.dl
//                     key={active.id}
//                     initial={{ opacity: 0, y: 6 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -6 }}
//                     transition={{ duration: 0.18, ease: 'easeOut' }}
//                     className="grid grid-cols-3 gap-2 text-center sm:gap-4"
//                   >
//                     {active.stats.slice(0, 3).map((stat) => (
//                       <div
//                         key={stat.label}
//                         className="flex flex-col items-center rounded-lg border border-border bg-background px-2 py-3 sm:border-0 sm:bg-transparent sm:p-0"
//                       >
//                         <dt className="order-2 mt-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
//                           {stat.label}
//                         </dt>
//                         <dd className="order-1 text-xl font-semibold tracking-tight text-foreground tabular-nums sm:text-3xl">
//                           {stat.value}
//                         </dd>
//                       </div>
//                     ))}
//                   </motion.dl>
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* Mobile highlights (no arc below sm) */}
//             <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
//               {active.highlights.map((item, i) => (
//                 <li key={item.label}>
//                   <Chip icon={item.icon} label={item.label} featured={i === 2} />
//                 </li>
//               ))}
//             </ul>

//             {/* Headline, tabs, CTA */}
//             <div className="mt-8 flex flex-col items-center text-center sm:mt-4">
//               <h2 className="max-w-xl text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
//                 {headline}
//               </h2>

//               <div
//                 role="tablist"
//                 aria-label="Media kit categories"
//                 className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8"
//               >
//                 {list.map((category, index) => {
//                   const isActive = category.id === active.id;
//                   const Icon = category.icon;
//                   return (
//                     <button
//                       key={category.id}
//                       ref={(el) => {
//                         tabRefs.current[index] = el;
//                       }}
//                       id={`tab-${category.id}`}
//                       type="button"
//                       role="tab"
//                       aria-selected={isActive}
//                       aria-controls={`panel-${category.id}`}
//                       tabIndex={isActive ? 0 : -1}
//                       onClick={() => select(category.id)}
//                       onKeyDown={(e) => onTabKeyDown(e, index)}
//                       className={cn(
//                         'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:text-sm',
//                         isActive
//                           ? 'border-primary bg-primary text-primary-foreground'
//                           : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
//                       )}
//                     >
//                       {Icon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
//                       {category.label}
//                     </button>
//                   );
//                 })}
//               </div>

//               {ctaLabel && ctaHref && (
//                 <a
//                   href={ctaHref}
//                   className="group mt-6 inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-medium text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
//                 >
//                   {ctaLabel}
//                   <IconArrowUpRight
//                     aria-hidden="true"
//                     className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                   />
//                 </a>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }

// export { MediaKitStats as StatsSection };
