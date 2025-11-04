// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { navItems } from "@/data/navData";
// import ThemeToggle from "@/utils/ThemeToggle";
// import {
//   ChevronDown,
//   ChevronRight,
//   X,
//   Menu,
//   Rocket,
//   Building,
//   Briefcase,
//   Settings,
//   Code,
//   HelpCircle,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const iconMap = {
//   "startup-icon": <Rocket className="w-5 h-5 text-yellow-500" />,
//   "enterprise-icon": <Building className="w-5 h-5 text-yellow-500" />,
//   "agency-icon": <Briefcase className="w-5 h-5 text-yellow-500" />,
// };

// export default function Header() {
//   const [openMenu, setOpenMenu] = useState(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);
//   const [hoveredSideItem, setHoveredSideItem] = useState(null);
//   const [activeMobileSideItem, setActiveMobileSideItem] = useState(null);
//   const dropdownRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpenMenu(null);
//         setHoveredSideItem(null);
//       }
//     };

//     const handleEscapeKey = (event) => {
//       if (event.key === "Escape") {
//         setOpenMenu(null);
//         setMobileMenuOpen(false);
//         setHoveredSideItem(null);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("keydown", handleEscapeKey);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("keydown", handleEscapeKey);
//     };
//   }, []);

//   useEffect(() => {
//     if (mobileMenuOpen) {
//       document.body.style.overflow = "hidden";
//       mobileMenuRef.current?.querySelector("a, button")?.focus();
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenuOpen]);

//   const handleHover = (menu) => {
//     setOpenMenu(menu);
//     const submenu = navItems.find((item) => item.title === menu)?.submenu;
//     if (submenu && submenu[0]?.sideitems) {
//       const defaultSideItem =
//         submenu[0].sideitems.find((item) => item.active) ||
//         submenu[0].sideitems[0];
//       setHoveredSideItem(defaultSideItem?.title);
//     }
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//     setActiveMobileSubmenu(null);
//     setActiveMobileSideItem(null);
//   };

//   const toggleMobileSubmenu = (title) => {
//     setActiveMobileSubmenu(activeMobileSubmenu === title ? null : title);
//     setActiveMobileSideItem(null);
//   };

//   const closeAllMenus = () => {
//     setOpenMenu(null);
//     setMobileMenuOpen(false);
//     setActiveMobileSubmenu(null);
//     setHoveredSideItem(null);
//     setActiveMobileSideItem(null);
//   };

//   const dropdownVariants = {
//     hidden: {
//       opacity: 0,
//       height: 0,
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//   };

//   const mobileMenuVariants = {
//     closed: {
//       x: "100%",
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//     open: {
//       x: 0,
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//   };

//   const mobileSubmenuVariants = {
//     collapsed: { height: 0, opacity: 0, transition: { duration: 0.3 } },
//     expanded: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
//   };

//   return (
//     <nav
//       className="w-full shadow-sm z-50"
//       style={{ backgroundColor: "var(--background-main)" }}
//       aria-label="Main navigation"
//     >
//       <div className="container mx-auto px-2">
//         <div className="flex justify-between items-center py-4">
//           <Link
//             href="/"
//             className="focus:outline-none focus:ring-2 rounded"
//             style={{ outlineColor: "var(--primary-color)" }}
//           >
//             <img
//               src="/Katchin-Tech-logo.webp"
//               alt="Katchin Tech Logo"
//               className="h-10"
//               width={120}
//               height={40}
//               loading="eager"
//             />
//           </Link>

//           <div className="hidden lg:flex space-x-8" ref={dropdownRef}>
//             {navItems.map((item) => (
//               <div
//                 key={item.title}
//                 className="relative group"
//                 onMouseEnter={() => item.submenu && handleHover(item.title)}
//                 onFocus={() => item.submenu && handleHover(item.title)}
//               >
//                 {item.submenu ? (
//                   <button
//                     className="px-2 py-4 font-medium flex items-center focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     aria-expanded={openMenu === item.title}
//                     aria-haspopup="true"
//                     aria-controls={`dropdown-${item.title}`}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                     <motion.div
//                       animate={{ rotate: openMenu === item.title ? 180 : 0 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <ChevronDown
//                         className="ml-1 w-4 h-4"
//                         style={{ color: "var(--primary-color)" }}
//                       />
//                     </motion.div>
//                   </button>
//                 ) : (
//                   <Link
//                     href={item.path || "#"}
//                     className="px-2 py-4 font-medium block focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     onClick={closeAllMenus}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="hidden lg:flex items-center gap-4">
//             <ThemeToggle />
//             <Link
//               href="/contact"
//               className="text-white bg-primary-dark px-4 py-2 rounded-md flex items-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//               onClick={closeAllMenus}
//             >
//               CONTACT US
//               <ChevronRight className="ml-1 w-4 h-4" />
//             </Link>
//           </div>

//           <div className="lg:hidden flex items-center space-x-4">
//             <ThemeToggle />
//             <button
//               onClick={toggleMobileMenu}
//               className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//               style={{
//                 color: "var(--text-dark)",
//                 outlineColor: "var(--primary-color)",
//               }}
//               aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileMenuOpen}
//             >
//               {mobileMenuOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       <AnimatePresence>
//         {openMenu && (
//           <motion.div
//             className="dropdown-container  bg-main absolute top-[88px] left-0 w-full shadow-lg overflow-hidden border-t z-50"
//             style={{
//               borderColor: "var(--border-light)",
//               boxShadow: "var(--shadow)",
//             }}
//             initial="hidden"
//             animate="visible"
//             exit="hidden"
//             variants={dropdownVariants}
//             onMouseLeave={() => {
//               setOpenMenu(null);
//               setHoveredSideItem(null);
//             }}
//           >
//             <div className="max-w-7xl mx-auto px-4">
//               {navItems.map(
//                 (item) =>
//                   item.submenu &&
//                   openMenu === item.title && (
//                     <div
//                       key={`dropdown-${item.title}`}
//                       id={`dropdown-${item.title}`}
//                       className="grid grid-cols-4 gap-6 py-6"
//                       aria-hidden={openMenu !== item.title}
//                     >
//                       {item.submenu.some((section) => section.sideitems) && (
//                         <div className="col-span-1">
//                           <ul className="space-y-2">
//                             {item.submenu.map((section) =>
//                               section.sideitems
//                                 ? section.sideitems.map((sideitem) => (
//                                     <li key={sideitem.title}>
//                                       <Link
//                                         href={sideitem.path}
//                                         className={`block py-2 px-3 rounded-md font-medium transition-colors duration-150 focus:outline-none focus:ring-2 ${
//                                           hoveredSideItem === sideitem.title
//                                             ? "bg-primary-lighter text-primary-dark"
//                                             : "text-primary hover:bg-gray-100"
//                                         }`}
//                                         style={{
//                                           outlineColor: "var(--primary-color)",
//                                         }}
//                                         onMouseEnter={() =>
//                                           setHoveredSideItem(sideitem.title)
//                                         }
//                                         onClick={closeAllMenus}
//                                       >
//                                         {sideitem.title}
//                                       </Link>
//                                     </li>
//                                   ))
//                                 : null
//                             )}
//                           </ul>
//                         </div>
//                       )}

//                       <div
//                         className={`${
//                           item.submenu.some((section) => section.sideitems)
//                             ? "col-span-3"
//                             : "col-span-4"
//                         } space-y-6`}
//                       >
//                         {item.submenu.map((section) => {
//                           const tiles =
//                             section.tilesBySideitem?.[hoveredSideItem] ||
//                             section.tiles;
//                           const columns =
//                             section.columnsBySideitem?.[hoveredSideItem] ||
//                             section.columns;
//                           const showClientTypes =
//                             section.clientTypes &&
//                             (section.sideitems
//                               ? section.sideitems.some(
//                                   (side) => side.title === hoveredSideItem
//                                 )
//                               : true);
//                           const isSoftwareDevelopment =
//                             section.title === "Software Development Services";

//                           if (
//                             section.sideitems &&
//                             !section.sideitems.some(
//                               (side) => side.title === hoveredSideItem
//                             )
//                           ) {
//                             return null;
//                           }

//                           return (
//                             <div key={section.title} className="space-y-6">
//                               {tiles && (
//                                 <div>
//                                   <h3
//                                     className="text-lg font-semibold mb-2"
//                                     style={{ color: "var(--text-dark)" }}
//                                   >
//                                     {tiles.heading}
//                                   </h3>
//                                   <p
//                                     className="text-sm mb-4"
//                                     style={{ color: "var(--text-medium)" }}
//                                   >
//                                     {tiles.subheading}
//                                   </p>
//                                 </div>
//                               )}

//                               {isSoftwareDevelopment ? (
//                                 <div className="space-y-6">
//                                   {columns && columns.length > 0 && (
//                                     <div className="grid grid-cols-4 gap-6">
//                                       {columns.map((column) => (
//                                         <div
//                                           key={column.title}
//                                           className="space-y-4"
//                                         >
//                                           <h4
//                                             className="text-sm font-medium uppercase tracking-wider"
//                                             style={{
//                                               color: "var(--text-medium)",
//                                             }}
//                                           >
//                                             {column.title}
//                                           </h4>
//                                           <ul className="space-y-3">
//                                             {column.items.map((subitem) => (
//                                               <li
//                                                 key={subitem.title}
//                                                 className="group"
//                                               >
//                                                 <Link
//                                                   href={subitem.path}
//                                                   className={`font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded ${
//                                                     subitem.isViewMore
//                                                       ? "text-yellow-600 hover:underline"
//                                                       : ""
//                                                   }`}
//                                                   style={{
//                                                     color: subitem.isViewMore
//                                                       ? "inherit"
//                                                       : "var(--text-dark)",
//                                                     outlineColor:
//                                                       "var(--primary-color)",
//                                                   }}
//                                                   onClick={closeAllMenus}
//                                                 >
//                                                   <span
//                                                     className={
//                                                       !subitem.isViewMore
//                                                         ? "hover-effect"
//                                                         : ""
//                                                     }
//                                                   >
//                                                     {subitem.title}
//                                                   </span>
//                                                 </Link>
//                                                 {subitem.description && (
//                                                   <p
//                                                     className="text-sm mt-1"
//                                                     style={{
//                                                       color:
//                                                         "var(--text-medium)",
//                                                     }}
//                                                   >
//                                                     {subitem.description}
//                                                   </p>
//                                                 )}
//                                               </li>
//                                             ))}
//                                           </ul>
//                                         </div>
//                                       ))}
//                                     </div>
//                                   )}

//                                   {showClientTypes && (
//                                     <div
//                                       className="border-t pt-6"
//                                       style={{
//                                         borderColor: "var(--border-light)",
//                                       }}
//                                     >
//                                       <h4
//                                         className="text-sm font-medium uppercase tracking-wider mb-3"
//                                         style={{ color: "var(--text-medium)" }}
//                                       >
//                                         CLIENT TYPE
//                                       </h4>
//                                       <h5
//                                         className="text-sm font-medium mb-4"
//                                         style={{ color: "var(--text-dark)" }}
//                                       >
//                                         Tailored solutions for all businesses
//                                       </h5>
//                                       <ul className="space-y-4">
//                                         {section.clientTypes.map((client) => (
//                                           <li key={client.title}>
//                                             <Link
//                                               href={client.path}
//                                               className="flex items-start space-x-3 focus:outline-none focus:ring-2 rounded"
//                                               style={{
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                               onClick={closeAllMenus}
//                                             >
//                                               <div className="w-5 h-5">
//                                                 {iconMap[client.icon]}
//                                               </div>
//                                               <div>
//                                                 <p
//                                                   className="font-medium"
//                                                   style={{
//                                                     color: "var(--text-dark)",
//                                                   }}
//                                                 >
//                                                   {client.title}
//                                                 </p>
//                                                 <p
//                                                   className="text-sm"
//                                                   style={{
//                                                     color: "var(--text-medium)",
//                                                   }}
//                                                 >
//                                                   {client.description}
//                                                 </p>
//                                               </div>
//                                             </Link>
//                                           </li>
//                                         ))}
//                                       </ul>
//                                     </div>
//                                   )}
//                                 </div>
//                               ) : (
//                                 <div className="grid grid-cols-3 gap-6">
//                                   {columns && columns.length > 0 && (
//                                     <div
//                                       className={`col-span-2 grid ${
//                                         columns.length === 3
//                                           ? "grid-cols-3"
//                                           : "grid-cols-2"
//                                       } gap-6`}
//                                     >
//                                       {columns.map((column) => (
//                                         <div
//                                           key={column.title}
//                                           className="space-y-4"
//                                         >
//                                           <h4
//                                             className="text-sm font-medium uppercase tracking-wider"
//                                             style={{
//                                               color: "var(--text-medium)",
//                                             }}
//                                           >
//                                             {column.title}
//                                           </h4>
//                                           <ul className="space-y-3">
//                                             {column.items.map((subitem) => (
//                                               <li
//                                                 key={subitem.title}
//                                                 className="group"
//                                               >
//                                                 <Link
//                                                   href={subitem.path}
//                                                   className={`font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded ${
//                                                     subitem.isViewMore
//                                                       ? "text-yellow-600 hover:underline"
//                                                       : ""
//                                                   }`}
//                                                   style={{
//                                                     color: subitem.isViewMore
//                                                       ? "inherit"
//                                                       : "var(--text-dark)",
//                                                     outlineColor:
//                                                       "var(--primary-color)",
//                                                   }}
//                                                   onClick={closeAllMenus}
//                                                 >
//                                                   <span
//                                                     className={
//                                                       !subitem.isViewMore
//                                                         ? "hover-effect"
//                                                         : ""
//                                                     }
//                                                   >
//                                                     {subitem.title}
//                                                   </span>
//                                                 </Link>
//                                                 {subitem.description && (
//                                                   <p
//                                                     className="text-sm mt-1"
//                                                     style={{
//                                                       color:
//                                                         "var(--text-medium)",
//                                                     }}
//                                                   >
//                                                     {subitem.description}
//                                                   </p>
//                                                 )}
//                                               </li>
//                                             ))}
//                                           </ul>
//                                         </div>
//                                       ))}
//                                     </div>
//                                   )}

//                                   {showClientTypes && (
//                                     <div className="col-span-1">
//                                       <h4
//                                         className="text-sm font-medium uppercase tracking-wider mb-3"
//                                         style={{ color: "var(--text-medium)" }}
//                                       >
//                                         CLIENT TYPE
//                                       </h4>
//                                       <h5
//                                         className="text-sm font-medium mb-4"
//                                         style={{ color: "var(--text-dark)" }}
//                                       >
//                                         Tailored solutions for all businesses
//                                       </h5>
//                                       <ul className="space-y-4">
//                                         {section.clientTypes.map((client) => (
//                                           <li key={client.title}>
//                                             <Link
//                                               href={client.path}
//                                               className="flex items-start space-x-3 focus:outline-none focus:ring-2 rounded"
//                                               style={{
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                               onClick={closeAllMenus}
//                                             >
//                                               <div className="w-5 h-5">
//                                                 {iconMap[client.icon]}
//                                               </div>
//                                               <div>
//                                                 <p
//                                                   className="font-medium"
//                                                   style={{
//                                                     color: "var(--text-dark)",
//                                                   }}
//                                                 >
//                                                   {client.title}
//                                                 </p>
//                                                 <p
//                                                   className="text-sm"
//                                                   style={{
//                                                     color: "var(--text-medium)",
//                                                   }}
//                                                 >
//                                                   {client.description}
//                                                 </p>
//                                               </div>
//                                             </Link>
//                                           </li>
//                                         ))}
//                                       </ul>
//                                     </div>
//                                   )}
//                                 </div>
//                               )}
//                             </div>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   )
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             ref={mobileMenuRef}
//             className="lg:hidden nav-mobile fixed inset-0 z-50"
//             style={{ backgroundColor: "var(--background-main)" }}
//             initial="closed"
//             animate="open"
//             exit="closed"
//             variants={mobileMenuVariants}
//             aria-modal="true"
//             role="dialog"
//           >
//             <div className="flex flex-col h-full">
//               <div
//                 className="flex justify-between items-center p-4 border-b"
//                 style={{ borderColor: "var(--border-light)" }}
//               >
//                 <Link
//                   href="/"
//                   onClick={closeAllMenus}
//                   className="focus:outline-none focus:ring-2 rounded"
//                   style={{ outlineColor: "var(--primary-color)" }}
//                 >
//                   <img
//                     src="/Katchin-Tech-logo.webp"
//                     alt="Katchin Tech Logo"
//                     className="h-10"
//                     width={120}
//                     height={40}
//                   />
//                 </Link>
//                 <button
//                   onClick={toggleMobileMenu}
//                   className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//                   style={{
//                     color: "var(--text-dark)",
//                     outlineColor: "var(--primary-color)",
//                   }}
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//               <ul className="flex-1 overflow-y-auto p-4 space-y-2">
//                 {navItems.map((item) => (
//                   <li
//                     key={item.title}
//                     className="border-b"
//                     style={{ borderColor: "var(--border-light)" }}
//                   >
//                     {item.submenu ? (
//                       <>
//                         <button
//                           onClick={() => toggleMobileSubmenu(item.title)}
//                           className="w-full text-left py-3 font-medium flex justify-between items-center focus:outline-none focus:ring-2 rounded"
//                           style={{
//                             color: "var(--text-dark)",
//                             outlineColor: "var(--primary-color)",
//                           }}
//                           aria-expanded={activeMobileSubmenu === item.title}
//                           aria-controls={`mobile-submenu-${item.title}`}
//                         >
//                           <span className="hover-effect">{item.title}</span>
//                           <motion.div
//                             animate={{
//                               rotate:
//                                 activeMobileSubmenu === item.title ? 180 : 0,
//                             }}
//                             transition={{ duration: 0.3 }}
//                           >
//                             <ChevronDown
//                               className="w-5 h-5"
//                               style={{ color: "var(--primary-color)" }}
//                             />
//                           </motion.div>
//                         </button>
//                         <AnimatePresence>
//                           {activeMobileSubmenu === item.title && (
//                             <motion.div
//                               id={`mobile-submenu-${item.title}`}
//                               className="p-4 space-y-3 overflow-hidden"
//                               style={{
//                                 backgroundColor: "var(--background-light)",
//                               }}
//                               initial="collapsed"
//                               animate="expanded"
//                               exit="collapsed"
//                               variants={mobileSubmenuVariants}
//                             >
//                               {item.submenu.map((section) => (
//                                 <div key={section.title} className="mb-4">
//                                   {section.sideitems && (
//                                     <div className="mb-4">
//                                       <h4
//                                         className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                         style={{ color: "var(--text-medium)" }}
//                                       >
//                                         {section.title}
//                                       </h4>
//                                       <ul className="space-y-3 pl-2">
//                                         {section.sideitems.map((sideitem) => (
//                                           <li key={sideitem.title}>
//                                             <button
//                                               onClick={() =>
//                                                 setActiveMobileSideItem(
//                                                   activeMobileSideItem ===
//                                                     sideitem.title
//                                                     ? null
//                                                     : sideitem.title
//                                                 )
//                                               }
//                                               className={`block w-full text-left py-2 px-3 rounded-md font-medium transition-colors duration-150 focus:outline-none focus:ring-2 ${
//                                                 activeMobileSideItem ===
//                                                 sideitem.title
//                                                   ? "bg-yellow-100 text-yellow-600"
//                                                   : "text-gray-800 hover:bg-gray-100"
//                                               }`}
//                                               style={{
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                             >
//                                               {sideitem.title}
//                                             </button>
//                                           </li>
//                                         ))}
//                                       </ul>
//                                     </div>
//                                   )}
//                                   {activeMobileSideItem &&
//                                     section.tilesBySideitem?.[
//                                       activeMobileSideItem
//                                     ] && (
//                                       <div className="mb-4">
//                                         <h4
//                                           className="text-lg font-semibold mb-2"
//                                           style={{ color: "var(--text-dark)" }}
//                                         >
//                                           {
//                                             section.tilesBySideitem[
//                                               activeMobileSideItem
//                                             ].heading
//                                           }
//                                         </h4>
//                                         <p
//                                           className="text-sm mb-4"
//                                           style={{
//                                             color: "var(--text-medium)",
//                                           }}
//                                         >
//                                           {
//                                             section.tilesBySideitem[
//                                               activeMobileSideItem
//                                             ].subheading
//                                           }
//                                         </p>
//                                         {/* <ul className="grid grid-cols-3 gap-3">
//                                           {section.tilesBySideitem[
//                                             activeMobileSideItem
//                                           ].items.map((tile, index) => (
//                                             <li key={index}>
//                                               <Link
//                                                 href={tile.path}
//                                                 className="flex items-center justify-center p-3 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 border"
//                                                 style={{
//                                                   outlineColor:
//                                                     "var(--primary-color)",
//                                                   borderColor:
//                                                     "var(--border-light)",
//                                                 }}
//                                                 onClick={closeAllMenus}
//                                               >
//                                                 <div className="w-6 h-6">
//                                                   {tileIconMap[tile.icon]}
//                                                 </div>
//                                               </Link>
//                                             </li>
//                                           ))}
//                                         </ul> */}
//                                       </div>
//                                     )}
//                                   {section.tiles && !section.sideitems && (
//                                     <div className="mb-4">
//                                       <h4
//                                         className="text-lg font-semibold mb-2"
//                                         style={{ color: "var(--text-dark)" }}
//                                       >
//                                         {section.tiles.heading}
//                                       </h4>
//                                       <p
//                                         className="text-sm mb-4"
//                                         style={{ color: "var(--text-medium)" }}
//                                       >
//                                         {section.tiles.subheading}
//                                       </p>
//                                       <ul className="grid grid-cols-3 gap-3">
//                                         {section.tiles.items.map(
//                                           (tile, index) => (
//                                             <li key={index}>
//                                               <Link
//                                                 href={tile.path}
//                                                 className="flex items-center justify-center p-3 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 border"
//                                                 style={{
//                                                   outlineColor:
//                                                     "var(--primary-color)",
//                                                   borderColor:
//                                                     "var(--border-light)",
//                                                 }}
//                                                 onClick={closeAllMenus}
//                                               >
//                                                 <div className="w-6 h-6">
//                                                   {tileIconMap[tile.icon]}
//                                                 </div>
//                                               </Link>
//                                             </li>
//                                           )
//                                         )}
//                                       </ul>
//                                     </div>
//                                   )}
//                                   {section.columnsBySideitem &&
//                                     activeMobileSideItem &&
//                                     section.sideitems?.some(
//                                       (side) =>
//                                         side.title === activeMobileSideItem
//                                     ) && (
//                                       <div className="mb-4">
//                                         {section.columnsBySideitem[
//                                           activeMobileSideItem
//                                         ]?.map((column) => (
//                                           <div
//                                             key={column.title}
//                                             className="mb-4"
//                                           >
//                                             <h4
//                                               className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                               style={{
//                                                 color: "var(--text-medium)",
//                                               }}
//                                             >
//                                               {column.title}
//                                             </h4>
//                                             <ul className="space-y-3 pl-2">
//                                               {column.items.map((subitem) => (
//                                                 <li key={subitem.title}>
//                                                   <Link
//                                                     href={subitem.path}
//                                                     className={`block font-medium focus:outline-none focus:ring-2 rounded ${
//                                                       subitem.isViewMore
//                                                         ? "text-yellow-600 hover:underline"
//                                                         : ""
//                                                     }`}
//                                                     style={{
//                                                       color: subitem.isViewMore
//                                                         ? "inherit"
//                                                         : "var(--text-dark)",
//                                                       outlineColor:
//                                                         "var(--primary-color)",
//                                                     }}
//                                                     onClick={closeAllMenus}
//                                                   >
//                                                     <span
//                                                       className={
//                                                         !subitem.isViewMore
//                                                           ? "hover-effect"
//                                                           : ""
//                                                       }
//                                                     >
//                                                       {subitem.title}
//                                                     </span>
//                                                   </Link>
//                                                   {subitem.description && (
//                                                     <p
//                                                       className="text-sm mt-1"
//                                                       style={{
//                                                         color:
//                                                           "var(--text-medium)",
//                                                       }}
//                                                     >
//                                                       {subitem.description}
//                                                     </p>
//                                                   )}
//                                                 </li>
//                                               ))}
//                                             </ul>
//                                           </div>
//                                         ))}
//                                       </div>
//                                     )}
//                                   {section.columns && !section.sideitems && (
//                                     <div className="mb-4">
//                                       {section.columns.map((column) => (
//                                         <div
//                                           key={column.title}
//                                           className="mb-4"
//                                         >
//                                           <h5
//                                             className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                             style={{
//                                               color: "var(--text-medium)",
//                                             }}
//                                           >
//                                             {column.title}
//                                           </h5>
//                                           <ul className="space-y-3 pl-2">
//                                             {column.items.map((subitem) => (
//                                               <li key={subitem.title}>
//                                                 <Link
//                                                   href={subitem.path}
//                                                   className={`block font-medium focus:outline-none focus:ring-2 rounded ${
//                                                     subitem.isViewMore
//                                                       ? "text-yellow-600 hover:underline"
//                                                       : ""
//                                                   }`}
//                                                   style={{
//                                                     color: subitem.isViewMore
//                                                       ? "inherit"
//                                                       : "var(--text-dark)",
//                                                     outlineColor:
//                                                       "var(--primary-color)",
//                                                   }}
//                                                   onClick={closeAllMenus}
//                                                 >
//                                                   <span
//                                                     className={
//                                                       !subitem.isViewMore
//                                                         ? "hover-effect"
//                                                         : ""
//                                                     }
//                                                   >
//                                                     {subitem.title}
//                                                   </span>
//                                                 </Link>
//                                                 {subitem.description && (
//                                                   <p
//                                                     className="text-sm mt-1"
//                                                     style={{
//                                                       color:
//                                                         "var(--text-medium)",
//                                                     }}
//                                                   >
//                                                     {subitem.description}
//                                                   </p>
//                                                 )}
//                                               </li>
//                                             ))}
//                                           </ul>
//                                         </div>
//                                       ))}
//                                     </div>
//                                   )}
//                                   {section.clientTypes && (
//                                     <div
//                                       className="mb-4 border-t pt-4"
//                                       style={{
//                                         borderColor: "var(--border-light)",
//                                       }}
//                                     >
//                                       <h4
//                                         className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                         style={{
//                                           color: "var(--text-medium)",
//                                         }}
//                                       >
//                                         Client Type
//                                       </h4>
//                                       <ul className="space-y-3 pl-2">
//                                         {section.clientTypes.map((client) => (
//                                           <li key={client.title}>
//                                             <Link
//                                               href={client.path}
//                                               className="flex items-start space-x-3 focus:outline-none focus:ring-2 rounded"
//                                               style={{
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                               onClick={closeAllMenus}
//                                             >
//                                               <div className="w-5 h-5">
//                                                 {iconMap[client.icon]}
//                                               </div>
//                                               <div>
//                                                 <p
//                                                   className="font-medium"
//                                                   style={{
//                                                     color: "var(--text-dark)",
//                                                   }}
//                                                 >
//                                                   {client.title}
//                                                 </p>
//                                                 <p
//                                                   className="text-sm"
//                                                   style={{
//                                                     color: "var(--text-medium)",
//                                                   }}
//                                                 >
//                                                   {client.description}
//                                                 </p>
//                                               </div>
//                                             </Link>
//                                           </li>
//                                         ))}
//                                       </ul>
//                                     </div>
//                                   )}
//                                 </div>
//                               ))}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </>
//                     ) : (
//                       <Link
//                         href={item.path || "#"}
//                         className="block py-3 font-medium focus:outline-none focus:ring-2 rounded"
//                         style={{
//                           color: "var(--text-dark)",
//                           outlineColor: "var(--primary-color)",
//                         }}
//                         onClick={closeAllMenus}
//                       >
//                         <span className="hover-effect">{item.title}</span>
//                       </Link>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//               <div
//                 className="p-4 border-t"
//                 style={{ borderColor: "var(--border-light)" }}
//               >
//                 <Link
//                   href="/contact"
//                   className="block bg-primary w-full text-center text-white px-4 py-3 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//                   onClick={closeAllMenus}
//                 >
//                   CONTACT US
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style jsx global>{`
//         .hover-effect {
//           position: relative;
//           display: inline-block;
//         }

//         .hover-effect::after {
//           content: "";
//           position: absolute;
//           width: 100%;
//           transform: scaleX(0);
//           height: 2px;
//           bottom: -4px;
//           left: 0;
//           background-color: var(--primary-color);
//           transform-origin: bottom right;
//           transition: transform 0.3s ease-out;
//         }

//         .hover-effect:hover::after,
//         button:focus .hover-effect::after,
//         a:focus .hover-effect::after {
//           transform: scaleX(1);
//           transform-origin: bottom left;
//         }
//       `}</style>
//     </nav>
//   );
// }

// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { navItems } from "@/data/navData";
// import ThemeToggle from "@/utils/ThemeToggle";
// import { ChevronDown, X, Menu } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Header() {
//   const [openMenu, setOpenMenu] = useState(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);
//   const dropdownRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpenMenu(null);
//       }
//     };

//     const handleEscapeKey = (event) => {
//       if (event.key === "Escape") {
//         setOpenMenu(null);
//         setMobileMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("keydown", handleEscapeKey);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("keydown", handleEscapeKey);
//     };
//   }, []);

//   useEffect(() => {
//     if (mobileMenuOpen) {
//       document.body.style.overflow = "hidden";
//       mobileMenuRef.current?.querySelector("a, button")?.focus();
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenuOpen]);

//   const handleHover = (menu) => {
//     setOpenMenu(menu);
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//     setActiveMobileSubmenu(null);
//   };

//   const toggleMobileSubmenu = (title) => {
//     setActiveMobileSubmenu(activeMobileSubmenu === title ? null : title);
//   };

//   const closeAllMenus = () => {
//     setOpenMenu(null);
//     setMobileMenuOpen(false);
//     setActiveMobileSubmenu(null);
//   };

//   const dropdownVariants = {
//     hidden: {
//       opacity: 0,
//       height: 0,
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//   };

//   const mobileMenuVariants = {
//     closed: {
//       x: "100%",
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//     open: {
//       x: 0,
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//   };

//   const mobileSubmenuVariants = {
//     collapsed: { height: 0, opacity: 0, transition: { duration: 0.3 } },
//     expanded: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
//   };

//   return (
//     <nav
//       className="w-full shadow-sm z-50"
//       style={{ backgroundColor: "var(--background-main)" }}
//       aria-label="Main navigation"
//     >
//       <div className="container mx-auto px-2">
//         <div className="flex justify-between items-center py-4">
//           <Link
//             href="/"
//             className="focus:outline-none focus:ring-2 rounded"
//             style={{ outlineColor: "var(--primary-color)" }}
//           >
//             <img
//               src="/Katchin-Tech-logo.webp"
//               alt="Katchin Tech Logo"
//               className="h-10"
//               width={120}
//               height={40}
//               loading="eager"
//             />
//           </Link>

//           <div className="hidden lg:flex space-x-8" ref={dropdownRef}>
//             {navItems.map((item) => (
//               <div
//                 key={item.title}
//                 className="relative group"
//                 onMouseEnter={() => item.submenu && handleHover(item.title)}
//                 onFocus={() => item.submenu && handleHover(item.title)}
//               >
//                 {item.submenu ? (
//                   <button
//                     className="px-2 py-4 font-medium flex items-center focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     aria-expanded={openMenu === item.title}
//                     aria-haspopup="true"
//                     aria-controls={`dropdown-${item.title}`}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                     <motion.div
//                       animate={{ rotate: openMenu === item.title ? 180 : 0 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <ChevronDown
//                         className="ml-1 w-4 h-4"
//                         style={{ color: "var(--primary-color)" }}
//                       />
//                     </motion.div>
//                   </button>
//                 ) : (
//                   <Link
//                     href={item.path || "#"}
//                     className="px-2 py-4 font-medium block focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     onClick={closeAllMenus}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="hidden lg:flex items-center gap-4">
//             {/* <ThemeToggle /> */}
//             <Link
//               href="/contact"
//               className="text-white bg-accent px-4 py-2 rounded-md flex items-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//               onClick={closeAllMenus}
//             >
//               CONTACT US
//             </Link>
//           </div>

//           <div className="lg:hidden flex items-center space-x-4">
//             {/* <ThemeToggle /> */}
//             <button
//               onClick={toggleMobileMenu}
//               className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//               style={{
//                 color: "var(--text-dark)",
//                 outlineColor: "var(--primary-color)",
//               }}
//               aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileMenuOpen}
//             >
//               {mobileMenuOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Company Special Dropdown */}
//       {/* Company Special Dropdown */}
//       <AnimatePresence>
//         {openMenu === "Company" && (
//           <div className="absolute top-[88px] w-full z-50" ref={dropdownRef}>
//             <div className="max-w-7xl mx-auto px-4">
//               {navItems.map(
//                 (item) =>
//                   item.title === "Company" && (
//                     <div key="company-dropdown" className="relative">
//                       <motion.div
//                         className="bg-white rounded-2xl shadow-lg border-t-2 border-gray-50 p-2 min-w-[300px]"
//                         style={{
//                           position: "absolute",
//                           left: "auto",
//                           right: "100px", // Adjust this value based on your layout
//                         }}
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                         transition={{ duration: 0.2 }}
//                         onMouseLeave={() => setOpenMenu(null)}
//                       >
//                         <ul className="space-y-1">
//                           {item.submenu.map((menuItem) => (
//                             <li key={menuItem.title}>
//                               <Link
//                                 href={menuItem.path}
//                                 className="flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2"
//                                 style={{
//                                   outlineColor: "var(--primary-color)",
//                                 }}
//                                 onClick={closeAllMenus}
//                               >
//                                 <span className="w-5 h-5 mr-2 flex items-center justify-center text-lg font-bold">
//                                   {menuItem.title === "Overview"}
//                                   {menuItem.title === "In Media"}
//                                   {menuItem.title === "Clients & Testimonials"}
//                                   {menuItem.title === "Careers"}
//                                   {menuItem.title === "Blog"}
//                                 </span>
//                                 <span className="text-lg font-semibold">
//                                   {menuItem.title}
//                                 </span>
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       </motion.div>
//                     </div>
//                   )
//               )}
//             </div>
//           </div>
//         )}
//       </AnimatePresence>
//       {/* Regular Dropdowns for other menus */}
//       <AnimatePresence>
//         {openMenu && openMenu !== "Company" && (
//           <motion.div
//             className=" bg-main absolute top-[88px] left-0 w-full shadow-lg overflow-hidden border-t border-gray-500 z-50"
//             initial="hidden"
//             animate="visible"
//             exit="hidden"
//             variants={dropdownVariants}
//             onMouseLeave={() => setOpenMenu(null)}
//           >
//             <div className="container mx-auto px-4 py-8">
//               {navItems.map(
//                 (item) =>
//                   item.submenu &&
//                   openMenu === item.title && (
//                     <div
//                       key={`dropdown-${item.title}`}
//                       id={`dropdown-${item.title}`}
//                       className="grid grid-cols-6 gap-4 relative"
//                       aria-hidden={openMenu !== item.title}
//                     >
//                       {item.submenu.map((section, index) => (
//                         <div
//                           key={section.title}
//                           className={`space-y-4 ${
//                             index < item.submenu.length - 1
//                               ? "border-r pr-6"
//                               : ""
//                           }`}
//                           style={{
//                             borderColor:
//                               index < item.submenu.length - 1
//                                 ? "border-gray-500"
//                                 : "transparent",
//                           }}
//                         >
//                           <h3
//                             className="text-lg font-semibold tracking-tight"
//                             style={{ color: "var(--text-dark)" }}
//                           >
//                             {section.title}
//                           </h3>
//                           <ul className="space-y-3">
//                             {section.subitems?.map((subitem) => (
//                               <li key={subitem.title}>
//                                 <Link
//                                   href={subitem.path}
//                                   className="block text-sm font-medium transition-colors duration-200 hover:bg-gray-100 py-2 px-3 rounded-md focus:outline-none focus:ring-2"
//                                   style={{
//                                     color: "var(--text-dark)",
//                                     outlineColor: "var(--primary-color)",
//                                   }}
//                                   onClick={closeAllMenus}
//                                 >
//                                   <span className="hover-effect">
//                                     {subitem.title}
//                                   </span>
//                                 </Link>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       ))}
//                     </div>
//                   )
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             ref={mobileMenuRef}
//             className="lg:hidden nav-mobile fixed inset-0 z-50 bg-main"
//             // style={{ backgroundColor: "var(--background-main)" }}
//             initial="closed"
//             animate="open"
//             exit="closed"
//             variants={mobileMenuVariants}
//             aria-modal="true"
//             role="dialog"
//           >
//             <div className="flex flex-col h-full">
//               <div
//                 className="flex justify-between items-center p-4 border-b border-gray-200"
//                 // style={{ borderColor: "var(--border-light)" }}
//               >
//                 <Link
//                   href="/"
//                   onClick={closeAllMenus}
//                   className="focus:outline-none focus:ring-2 rounded"
//                   style={{ outlineColor: "var(--primary-color)" }}
//                 >
//                   <img
//                     src="/Katchin-Tech-logo.webp"
//                     alt="Katchin Tech Logo"
//                     className="h-10"
//                     width={120}
//                     height={40}
//                   />
//                 </Link>
//                 <button
//                   onClick={toggleMobileMenu}
//                   className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//                   style={{
//                     color: "var(--text-dark)",
//                     outlineColor: "var(--primary-color)",
//                   }}
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//               <ul className="flex-1 overflow-y-auto p-4 space-y-2 border-gray-200">
//                 {navItems.map((item) => (
//                   <li
//                     key={item.title}
//                     className="border-b"
//                     // style={{ borderColor: "var(--border-light)" }}
//                   >
//                     {item.submenu ? (
//                       <>
//                         <button
//                           onClick={() => toggleMobileSubmenu(item.title)}
//                           className="w-full text-left py-3 font-medium flex justify-between items-center focus:outline-none focus:ring-2 rounded"
//                           style={{
//                             color: "var(--text-dark)",
//                             outlineColor: "var(--primary-color)",
//                           }}
//                           aria-expanded={activeMobileSubmenu === item.title}
//                           aria-controls={`mobile-submenu-${item.title}`}
//                         >
//                           <span className="hover-effect">{item.title}</span>
//                           <motion.div
//                             animate={{
//                               rotate:
//                                 activeMobileSubmenu === item.title ? 180 : 0,
//                             }}
//                             transition={{ duration: 0.3 }}
//                           >
//                             <ChevronDown
//                               className="w-5 h-5"
//                               style={{ color: "var(--primary-color)" }}
//                             />
//                           </motion.div>
//                         </button>
//                         <AnimatePresence>
//                           {activeMobileSubmenu === item.title && (
//                             <motion.div
//                               id={`mobile-submenu-${item.title}`}
//                               className="p-4 space-y-3 overflow-hidden"
//                               style={{
//                                 backgroundColor: "var(--background-light)",
//                               }}
//                               initial="collapsed"
//                               animate="expanded"
//                               exit="collapsed"
//                               variants={mobileSubmenuVariants}
//                             >
//                               {/* Check if it's Company menu for mobile */}
//                               {item.title === "Company" ? (
//                                 <div className="space-y-3">
//                                   {item.submenu.map((menuItem) => (
//                                     <Link
//                                       key={menuItem.title}
//                                       href={menuItem.path}
//                                       className="flex items-center py-2 font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded hover:bg-gray-100"
//                                       style={{
//                                         color: "var(--text-dark)",
//                                         outlineColor: "var(--primary-color)",
//                                       }}
//                                       onClick={closeAllMenus}
//                                     >
//                                       <span className="w-6 h-6 mr-3 flex items-center justify-center">
//                                         {menuItem.title === "Overview" && "👑"}
//                                         {menuItem.title === "In Media" && "📰"}
//                                         {menuItem.title ===
//                                           "Clients & Testimonials" && "🎯"}
//                                         {menuItem.title === "Careers" && "💼"}
//                                         {menuItem.title === "Blog" && "📝"}
//                                       </span>
//                                       <span className="hover-effect">
//                                         {menuItem.title}
//                                       </span>
//                                     </Link>
//                                   ))}
//                                 </div>
//                               ) : (
//                                 // Original mobile submenu layout for other menus
//                                 item.submenu.map((section) => (
//                                   <div key={section.title} className="mb-4">
//                                     <h4
//                                       className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                       style={{ color: "var(--text-medium)" }}
//                                     >
//                                       {section.title}
//                                     </h4>
//                                     <ul className="space-y-3 pl-2">
//                                       {section.subitems?.map((subitem) => (
//                                         <li key={subitem.title}>
//                                           <Link
//                                             href={subitem.path}
//                                             className="block font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded hover:bg-gray-100"
//                                             style={{
//                                               color: "var(--text-dark)",
//                                               outlineColor:
//                                                 "var(--primary-color)",
//                                             }}
//                                             onClick={closeAllMenus}
//                                           >
//                                             <span className="hover-effect">
//                                               {subitem.title}
//                                             </span>
//                                           </Link>
//                                         </li>
//                                       ))}
//                                     </ul>
//                                   </div>
//                                 ))
//                               )}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </>
//                     ) : (
//                       <Link
//                         href={item.path || "#"}
//                         className="block py-3 font-medium focus:outline-none focus:ring-2 rounded"
//                         style={{
//                           color: "var(--text-dark)",
//                           outlineColor: "var(--primary-color)",
//                         }}
//                         onClick={closeAllMenus}
//                       >
//                         <span className="hover-effect">{item.title}</span>
//                       </Link>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//               <div
//                 className="p-4 border-t"
//                 style={{ borderColor: "var(--border-light)" }}
//               >
//                 <Link
//                   href="/contact"
//                   className="block bg-accent w-full text-center text-white px-4 py-3 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//                   onClick={closeAllMenus}
//                 >
//                   CONTACT US
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style jsx global>{`
//         .hover-effect {
//           position: relative;
//           display: inline-block;
//         }

//         .hover-effect::after {
//           content: "";
//           position: absolute;
//           width: 100%;
//           transform: scaleX(0);
//           height: 2px;
//           bottom: -4px;
//           left: 0;
//           background-color: var(--primary-color);
//           transform-origin: bottom right;
//           transition: transform 0.3s ease-out;
//         }

//         .hover-effect:hover::after,
//         button:focus .hover-effect::after,
//         a:focus .hover-effect::after {
//           transform: scaleX(1);
//           transform-origin: bottom left;
//         }

//         .dropdown-container {
//           background-color: var(--background-main);
//         }

//         .dropdown-container a:hover {
//           background-color: var(--background-light);
//         }
//       `}</style>
//     </nav>
//   );
// }

//  old one code --------------------
// "use client";

// import { useState, useRef, useEffect } from "react";
// import Link from "next/link";
// import { navItems } from "@/data/navData";
// import ThemeToggle from "@/utils/ThemeToggle";
// import { ChevronDown, X, Menu, ArrowRight } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Header() {
//   const [openMenu, setOpenMenu] = useState(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);
//   const dropdownRef = useRef(null);
//   const mobileMenuRef = useRef(null);

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setOpenMenu(null);
//       }
//     };

//     const handleEscapeKey = (event) => {
//       if (event.key === "Escape") {
//         setOpenMenu(null);
//         setMobileMenuOpen(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     document.addEventListener("keydown", handleEscapeKey);

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//       document.removeEventListener("keydown", handleEscapeKey);
//     };
//   }, []);

//   useEffect(() => {
//     if (mobileMenuOpen) {
//       document.body.style.overflow = "hidden";
//       mobileMenuRef.current?.querySelector("a, button")?.focus();
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileMenuOpen]);

//   const handleHover = (menu) => {
//     setOpenMenu(menu);
//   };

//   const toggleMobileMenu = () => {
//     setMobileMenuOpen(!mobileMenuOpen);
//     setActiveMobileSubmenu(null);
//   };

//   const toggleMobileSubmenu = (title) => {
//     setActiveMobileSubmenu(activeMobileSubmenu === title ? null : title);
//   };

//   const closeAllMenus = () => {
//     setOpenMenu(null);
//     setMobileMenuOpen(false);
//     setActiveMobileSubmenu(null);
//   };

//   // Helper function to get limited subitems with view more option
//   const getLimitedSubitems = (subitems, sectionPath) => {
//     const maxItems = 4;
//     if (!subitems || subitems.length <= maxItems) {
//       return { items: subitems || [], showViewMore: false };
//     }

//     return {
//       items: subitems.slice(0, maxItems),
//       showViewMore: true,
//       viewMorePath: sectionPath,
//     };
//   };

//   const dropdownVariants = {
//     hidden: {
//       opacity: 0,
//       height: 0,
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//     visible: {
//       opacity: 1,
//       height: "auto",
//       transition: { duration: 0.3, ease: "easeInOut" },
//     },
//   };

//   const mobileMenuVariants = {
//     closed: {
//       x: "100%",
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//     open: {
//       x: 0,
//       transition: { type: "spring", stiffness: 300, damping: 30 },
//     },
//   };

//   const mobileSubmenuVariants = {
//     collapsed: { height: 0, opacity: 0, transition: { duration: 0.3 } },
//     expanded: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
//   };

//   return (
//     <nav
//       className="w-full shadow-sm z-50"
//       style={{ backgroundColor: "var(--background-main)" }}
//       aria-label="Main navigation"
//     >
//       <div className="container mx-auto px-2">
//         <div className="flex justify-between items-center py-4">
//           <Link
//             href="/"
//             className="focus:outline-none focus:ring-2 rounded"
//             style={{ outlineColor: "var(--primary-color)" }}
//           >
//             <img
//               src="/Katchin-Tech-logo.webp"
//               alt="Katchin Tech Logo"
//               className="h-10"
//               width={120}
//               height={40}
//               loading="eager"
//             />
//           </Link>

//           <div className="hidden lg:flex space-x-8" ref={dropdownRef}>
//             {navItems.map((item) => (
//               <div
//                 key={item.title}
//                 className="relative group"
//                 onMouseEnter={() => item.submenu && handleHover(item.title)}
//                 onFocus={() => item.submenu && handleHover(item.title)}
//               >
//                 {item.submenu ? (
//                   <button
//                     className="px-2 py-4 font-medium flex items-center focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     aria-expanded={openMenu === item.title}
//                     aria-haspopup="true"
//                     aria-controls={`dropdown-${item.title}`}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                     <motion.div
//                       animate={{ rotate: openMenu === item.title ? 180 : 0 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <ChevronDown
//                         className="ml-1 w-4 h-4"
//                         style={{ color: "var(--primary-color)" }}
//                       />
//                     </motion.div>
//                   </button>
//                 ) : (
//                   <Link
//                     href={item.path || "#"}
//                     className="px-2 py-4 font-medium block focus:outline-none focus:ring-2 rounded"
//                     style={{
//                       color: "var(--text-dark)",
//                       outlineColor: "var(--primary-color)",
//                     }}
//                     onClick={closeAllMenus}
//                   >
//                     <span className="hover-effect">{item.title}</span>
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="hidden lg:flex items-center gap-4">
//             {/* <ThemeToggle /> */}
//             <Link
//               href="/contact-us"
//               className="text-white bg-accent px-4 py-2 rounded-md flex items-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//               onClick={closeAllMenus}
//             >
//               CONTACT US
//             </Link>
//           </div>

//           <div className="lg:hidden flex items-center space-x-4">
//             {/* <ThemeToggle /> */}
//             <button
//               onClick={toggleMobileMenu}
//               className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//               style={{
//                 color: "var(--text-dark)",
//                 outlineColor: "var(--primary-color)",
//               }}
//               aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileMenuOpen}
//             >
//               {mobileMenuOpen ? (
//                 <X className="h-6 w-6" />
//               ) : (
//                 <Menu className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Company Special Dropdown */}
//       <AnimatePresence>
//         {openMenu === "Company" && (
//           <div className="absolute top-[88px] w-full z-50" ref={dropdownRef}>
//             <div className="max-w-7xl mx-auto px-4">
//               {navItems.map(
//                 (item) =>
//                   item.title === "Company" && (
//                     <div key="company-dropdown" className="relative">
//                       <motion.div
//                         className="bg-white rounded-2xl shadow-lg border-t-2 border-gray-50 p-2 min-w-[300px]"
//                         style={{
//                           position: "absolute",
//                           left: "auto",
//                           right: "100px",
//                         }}
//                         initial={{ opacity: 0, y: -10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                         transition={{ duration: 0.2 }}
//                         onMouseLeave={() => setOpenMenu(null)}
//                       >
//                         <ul className="space-y-1">
//                           {item.submenu.map((menuItem) => (
//                             <li key={menuItem.title}>
//                               <Link
//                                 href={menuItem.path}
//                                 className="flex items-center px-3 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2"
//                                 style={{
//                                   outlineColor: "var(--primary-color)",
//                                 }}
//                                 onClick={closeAllMenus}
//                               >
//                                 <span className="w-5 h-5 mr-2 flex items-center justify-center text-lg font-bold">
//                                   {menuItem.title === "Overview"}
//                                   {menuItem.title === "In Media"}
//                                   {menuItem.title === "Clients & Testimonials"}
//                                   {menuItem.title === "Careers"}
//                                   {menuItem.title === "Blog"}
//                                 </span>
//                                 <span className="text-lg font-semibold">
//                                   {menuItem.title}
//                                 </span>
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       </motion.div>
//                     </div>
//                   )
//               )}
//             </div>
//           </div>
//         )}
//       </AnimatePresence>

//       {/* Regular Dropdowns for other menus */}
//       <AnimatePresence>
//         {openMenu && openMenu !== "Company" && (
//           <motion.div
//             className=" bg-main absolute top-[88px] left-0 w-full shadow-lg overflow-hidden border-t border-gray-500 z-50"
//             initial="hidden"
//             animate="visible"
//             exit="hidden"
//             variants={dropdownVariants}
//             onMouseLeave={() => setOpenMenu(null)}
//           >
//             <div className="container mx-auto px-4 py-8">
//               {navItems.map(
//                 (item) =>
//                   item.submenu &&
//                   openMenu === item.title && (
//                     <div
//                       key={`dropdown-${item.title}`}
//                       id={`dropdown-${item.title}`}
//                       className="grid grid-cols-6 gap-4 relative"
//                       aria-hidden={openMenu !== item.title}
//                     >
//                       {item.submenu.map((section, index) => {
//                         const { items, showViewMore, viewMorePath } =
//                           getLimitedSubitems(section.subitems, section.path);

//                         return (
//                           <div
//                             key={section.title}
//                             className={`space-y-4 ${
//                               index < item.submenu.length - 1
//                                 ? "border-r pr-6"
//                                 : ""
//                             }`}
//                             style={{
//                               borderColor:
//                                 index < item.submenu.length - 1
//                                   ? "border-gray-500"
//                                   : "transparent",
//                             }}
//                           >
//                             <h3
//                               className="text-lg font-semibold tracking-tight"
//                               style={{ color: "var(--text-dark)" }}
//                             >
//                               {section.title}
//                             </h3>
//                             <ul className="space-y-3">
//                               {items.map((subitem) => (
//                                 <li key={subitem.title}>
//                                   <Link
//                                     href={subitem.path}
//                                     className="block text-sm font-medium transition-colors duration-200 hover:bg-gray-100 py-2 px-3 rounded-md focus:outline-none focus:ring-2"
//                                     style={{
//                                       color: "var(--text-dark)",
//                                       outlineColor: "var(--primary-color)",
//                                     }}
//                                     onClick={closeAllMenus}
//                                   >
//                                     <span className="hover-effect">
//                                       {subitem.title}
//                                     </span>
//                                   </Link>
//                                 </li>
//                               ))}
//                               {showViewMore && (
//                                 <li>
//                                   <Link
//                                     href={viewMorePath}
//                                     className="flex items-center text-sm font-medium transition-colors duration-200 hover:bg-orange-50 py-2 px-3 rounded-md focus:outline-none focus:ring-2 text-orange-600 hover:text-orange-700"
//                                     style={{
//                                       outlineColor: "var(--primary-color)",
//                                     }}
//                                     onClick={closeAllMenus}
//                                   >
//                                     <span className="hover-effect flex items-center">
//                                       View More
//                                       <ArrowRight className="ml-1 w-3 h-3" />
//                                     </span>
//                                   </Link>
//                                 </li>
//                               )}
//                             </ul>
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileMenuOpen && (
//           <motion.div
//             ref={mobileMenuRef}
//             className="lg:hidden nav-mobile fixed inset-0 z-50 bg-main"
//             initial="closed"
//             animate="open"
//             exit="closed"
//             variants={mobileMenuVariants}
//             aria-modal="true"
//             role="dialog"
//           >
//             <div className="flex flex-col h-full">
//               <div className="flex justify-between items-center p-4 border-b border-gray-200">
//                 <Link
//                   href="/"
//                   onClick={closeAllMenus}
//                   className="focus:outline-none focus:ring-2 rounded"
//                   style={{ outlineColor: "var(--primary-color)" }}
//                 >
//                   <img
//                     src="/Katchin-Tech-logo.webp"
//                     alt="Katchin Tech Logo"
//                     className="h-10"
//                     width={120}
//                     height={40}
//                   />
//                 </Link>
//                 <button
//                   onClick={toggleMobileMenu}
//                   className="p-2 rounded-md hover:text-accent focus:outline-none focus:ring-2"
//                   style={{
//                     color: "var(--text-dark)",
//                     outlineColor: "var(--primary-color)",
//                   }}
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//               <ul className="flex-1 overflow-y-auto p-4 space-y-2 border-gray-200">
//                 {navItems.map((item) => (
//                   <li key={item.title} className="border-b">
//                     {item.submenu ? (
//                       <>
//                         <button
//                           onClick={() => toggleMobileSubmenu(item.title)}
//                           className="w-full text-left py-3 font-medium flex justify-between items-center focus:outline-none focus:ring-2 rounded"
//                           style={{
//                             color: "var(--text-dark)",
//                             outlineColor: "var(--primary-color)",
//                           }}
//                           aria-expanded={activeMobileSubmenu === item.title}
//                           aria-controls={`mobile-submenu-${item.title}`}
//                         >
//                           <span className="hover-effect">{item.title}</span>
//                           <motion.div
//                             animate={{
//                               rotate:
//                                 activeMobileSubmenu === item.title ? 180 : 0,
//                             }}
//                             transition={{ duration: 0.3 }}
//                           >
//                             <ChevronDown
//                               className="w-5 h-5"
//                               style={{ color: "var(--primary-color)" }}
//                             />
//                           </motion.div>
//                         </button>
//                         <AnimatePresence>
//                           {activeMobileSubmenu === item.title && (
//                             <motion.div
//                               id={`mobile-submenu-${item.title}`}
//                               className="p-4 space-y-3 overflow-hidden"
//                               style={{
//                                 backgroundColor: "var(--background-light)",
//                               }}
//                               initial="collapsed"
//                               animate="expanded"
//                               exit="collapsed"
//                               variants={mobileSubmenuVariants}
//                             >
//                               {/* Check if it's Company menu for mobile */}
//                               {item.title === "Company" ? (
//                                 <div className="space-y-3">
//                                   {item.submenu.map((menuItem) => (
//                                     <Link
//                                       key={menuItem.title}
//                                       href={menuItem.path}
//                                       className="flex items-center py-2 font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded hover:bg-gray-100"
//                                       style={{
//                                         color: "var(--text-dark)",
//                                         outlineColor: "var(--primary-color)",
//                                       }}
//                                       onClick={closeAllMenus}
//                                     >
//                                       <span className="w-6 h-6 mr-3 flex items-center justify-center">
//                                         {menuItem.title === "Overview" && "👑"}
//                                         {menuItem.title === "In Media" && "📰"}
//                                         {menuItem.title ===
//                                           "Clients & Testimonials" && "🎯"}
//                                         {menuItem.title === "Careers" && "💼"}
//                                         {menuItem.title === "Blog" && "📝"}
//                                       </span>
//                                       <span className="hover-effect">
//                                         {menuItem.title}
//                                       </span>
//                                     </Link>
//                                   ))}
//                                 </div>
//                               ) : (
//                                 // Mobile submenu layout for other menus with "View More" feature
//                                 item.submenu.map((section) => {
//                                   const { items, showViewMore, viewMorePath } =
//                                     getLimitedSubitems(
//                                       section.subitems,
//                                       section.path
//                                     );

//                                   return (
//                                     <div key={section.title} className="mb-4">
//                                       <h4
//                                         className="text-sm font-medium mb-2 uppercase tracking-wider"
//                                         style={{ color: "var(--text-medium)" }}
//                                       >
//                                         {section.title}
//                                       </h4>
//                                       <ul className="space-y-3 pl-2">
//                                         {items.map((subitem) => (
//                                           <li key={subitem.title}>
//                                             <Link
//                                               href={subitem.path}
//                                               className="block font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded hover:bg-gray-100"
//                                               style={{
//                                                 color: "var(--text-dark)",
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                               onClick={closeAllMenus}
//                                             >
//                                               <span className="hover-effect">
//                                                 {subitem.title}
//                                               </span>
//                                             </Link>
//                                           </li>
//                                         ))}
//                                         {showViewMore && (
//                                           <li>
//                                             <Link
//                                               href={viewMorePath}
//                                               className="flex items-center font-medium transition-colors duration-150 focus:outline-none focus:ring-2 rounded hover:bg-orange-50 text-orange-600 hover:text-orange-700"
//                                               style={{
//                                                 outlineColor:
//                                                   "var(--primary-color)",
//                                               }}
//                                               onClick={closeAllMenus}
//                                             >
//                                               <span className="hover-effect flex items-center">
//                                                 View More
//                                                 <ArrowRight className="ml-1 w-3 h-3" />
//                                               </span>
//                                             </Link>
//                                           </li>
//                                         )}
//                                       </ul>
//                                     </div>
//                                   );
//                                 })
//                               )}
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </>
//                     ) : (
//                       <Link
//                         href={item.path || "#"}
//                         className="block py-3 font-medium focus:outline-none focus:ring-2 rounded"
//                         style={{
//                           color: "var(--text-dark)",
//                           outlineColor: "var(--primary-color)",
//                         }}
//                         onClick={closeAllMenus}
//                       >
//                         <span className="hover-effect">{item.title}</span>
//                       </Link>
//                     )}
//                   </li>
//                 ))}
//               </ul>
//               <div
//                 className="p-4 border-t"
//                 style={{ borderColor: "var(--border-light)" }}
//               >
//                 <Link
//                   href="/contact"
//                   className="block bg-accent w-full text-center text-white px-4 py-3 rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
//                   onClick={closeAllMenus}
//                 >
//                   CONTACT US
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style jsx global>{`
//         .hover-effect {
//           position: relative;
//           display: inline-block;
//         }

//         .hover-effect::after {
//           content: "";
//           position: absolute;
//           width: 100%;
//           transform: scaleX(0);
//           height: 2px;
//           bottom: -4px;
//           left: 0;
//           background-color: var(--primary-color);
//           transform-origin: bottom right;
//           transition: transform 0.3s ease-out;
//         }

//         .hover-effect:hover::after,
//         button:focus .hover-effect::after,
//         a:focus .hover-effect::after {
//           transform: scaleX(1);
//           transform-origin: bottom left;
//         }

//         .dropdown-container {
//           background-color: var(--background-main);
//         }

//         .dropdown-container a:hover {
//           background-color: var(--background-light);
//         }
//       `}</style>
//     </nav>
//   );
// }

"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { navItems } from "@/data/navData";
import { ChevronDown, X, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import GradientButton from "./GradientButton";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState(null);
  const [activeSubitem, setActiveSubitem] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1280); // Matches xl breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 50) {
        setIsScrolled(true);
        if (
          currentScrollY > lastScrollY &&
          currentScrollY > 100 &&
          !openMenu &&
          !isHovered
        ) {
          setIsHeaderVisible(false);
        } else {
          setIsHeaderVisible(true);
        }
      } else {
        setIsScrolled(false);
        setIsHeaderVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    const handleMouseMove = (e) => {
      if (e.clientY < 100 && !mobileMenuOpen) {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [lastScrollY, mobileMenuOpen, openMenu, isHovered]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      mobileMenuRef.current?.querySelector("a, button")?.focus();
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleHover = (menu) => {
    setOpenMenu(menu);
    setIsHeaderVisible(true);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setOpenMenu(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setActiveMobileSubmenu(null);
    setActiveSubitem(null);
  };

  const toggleMobileSubmenu = (title) => {
    setActiveMobileSubmenu(activeMobileSubmenu === title ? null : title);
    setActiveSubitem(null);
  };

  const toggleSubitem = (subitemTitle) => {
    setActiveSubitem(activeSubitem === subitemTitle ? null : subitemTitle);
  };

  const closeAllMenus = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    setActiveMobileSubmenu(null);
    setActiveSubitem(null);
    setIsHovered(false);
  };

  const getLimitedSubitems = (subitems, sectionPath) => {
    const maxItems = 4;
    if (!subitems || subitems.length <= maxItems) {
      return { items: subitems || [], showViewMore: false };
    }

    return {
      items: subitems.slice(0, maxItems),
      showViewMore: true,
      viewMorePath: sectionPath,
    };
  };

  const dropdownVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.2, ease: "easeInOut" },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: { duration: 0.2, ease: "easeInOut" },
    },
  };

  const headerVariants = {
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    hidden: {
      y: "-100%",
      opacity: 0,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  const getTextColor = () => {
    if (isMobile) return "#000000";
    return isScrolled || isHovered || openMenu ? "#000000" : "#ffffff";
  };

  const getBackgroundColor = () => {
    if (isMobile) return "#ffffff";
    return isScrolled || isHovered || openMenu ? "#ffffff" : "transparent";
  };

  const shouldShowBlur = () => {
    if (isMobile) return true;
    return isScrolled || isHovered || openMenu;
  };

  const shouldShowBorder = () => {
    if (isMobile) return true;
    return isScrolled || isHovered || openMenu;
  };

  return (
    <motion.nav
      ref={headerRef}
      className="w-full fixed top-0 z-50"
      style={{
        backgroundColor: getBackgroundColor(),
        backdropFilter: shouldShowBlur() ? "blur(10px)" : "none",
        borderBottom: shouldShowBorder() ? "1px solid rgba(0,0,0,0.1)" : "none",
        transition: "all 0.3s ease",
      }}
      variants={headerVariants}
      initial="visible"
      animate={isHeaderVisible ? "visible" : "hidden"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-2">
        <div className="flex justify-between items-center py-4">
          <div
            // href="/"
            className="focus:outline-none relative z-10"
            onClick={closeAllMenus}
            style={{ outline: "none" }}
          >
            {!isMobile && !isScrolled && !isHovered && !openMenu && (
              <div
                className="absolute inset-0 bg-white/60 rounded-md opacity-90"
                style={{
                  transform: "scale(1.1)",
                  zIndex: -1,
                }}
              />
            )}
            <img
              src="/bg-remove.png"
              alt="pm solution Tech Logo"
              className="relative z-10"
              width={100}
              height={40}
              loading="eager"
            />
          </div>

          <div className="hidden xl:flex space-x-4" ref={dropdownRef}>
            {navItems.map((item) => (
              <div
                key={item.title}
                className="relative group"
                onMouseEnter={() => item.submenu && handleHover(item.title)}
                onFocus={() => item.submenu && handleHover(item.title)}
              >
                {item.submenu ? (
                  <button
                    className="px-2 py-4 font-medium flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 transition-all duration-200"
                    style={{
                      color: getTextColor(),
                      outline: "none",
                    }}
                    aria-expanded={openMenu === item.title}
                    aria-haspopup="true"
                    aria-controls={`dropdown-${item.title}`}
                  >
                    <span className="hover-effect font-bold">{item.title}</span>
                    <motion.div
                      animate={{ rotate: openMenu === item.title ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown
                        className="ml-1 w-4 h-4"
                        style={{ color: getTextColor() }}
                      />
                    </motion.div>
                  </button>
                ) : (
                  <Link
                    href={item.path || "#"}
                    className="px-2 py-4 font-medium block focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 transition-all duration-200"
                    style={{
                      color: getTextColor(),
                      outline: "none",
                    }}
                    onClick={closeAllMenus}
                  >
                    <span className="hover-effect font-bold">{item.title}</span>
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-4">
            <GradientButton text="CONTACT US" />
          </div>

          <div className="xl:hidden flex items-center space-x-4">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 transition-all duration-200"
              style={{
                color: getTextColor(),
                outline: "none",
              }}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Company Special Dropdown */}
      <AnimatePresence>
        {openMenu === "Company" && (
          <div className="absolute top-full w-full z-50">
            <div className="max-w-7xl mx-auto px-4">
              {navItems.map(
                (item) =>
                  item.title === "Company" && (
                    <div key="company-dropdown" className="relative">
                      <motion.div
                        className="rounded-2xl shadow-xl border border-gray-200 p-2 min-w-[300px] bg-white"
                        style={{
                          position: "absolute",
                          left: "auto",
                          right: "100px",
                        }}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ul className="space-y-1">
                          {item.submenu.map((menuItem) => (
                            <li key={menuItem.title}>
                              <Link
                                href={menuItem.path}
                                className="flex items-center px-3 py-2 text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-md transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                                style={{
                                  outline: "none",
                                }}
                                onClick={closeAllMenus}
                              >
                                <span className="w-5 h-5 mr-2 flex items-center justify-center text-lg">
                                  {menuItem.title === "Overview" && "ℹ️"}
                                  {menuItem.title === "Blog" && "📝"}
                                </span>
                                <span className="text-lg font-semibold">
                                  {menuItem.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </div>
                  )
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Regular Dropdowns for other menus */}
      <AnimatePresence>
        {openMenu && openMenu !== "Company" && (
          <motion.div
            className="absolute top-full left-0 w-full shadow-xl overflow-hidden border-t border-gray-200 z-50 bg-white"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={dropdownVariants}
          >
            <div className="container mx-auto px-4 py-4">
              {navItems.map(
                (item) =>
                  item.submenu &&
                  openMenu === item.title && (
                    <div
                      key={`dropdown-${item.title}`}
                      id={`dropdown-${item.title}`}
                      className="grid grid-cols-6 gap-4 relative"
                      aria-hidden={openMenu !== item.title}
                    >
                      {item.submenu.map((section, index) => {
                        const { items, showViewMore, viewMorePath } =
                          getLimitedSubitems(section.subitems, section.path);

                        return (
                          <div
                            key={section.title}
                            className={`space-y-2 ${
                              index < item.submenu.length - 1
                                ? "border-r border-gray-200 pr-4"
                                : ""
                            }`}
                          >
                            <h3 className="text-lg font-semibold tracking-tight text-gray-900">
                              {section.title}
                            </h3>
                            <ul className="space-y-3">
                              {items.map((subitem) => (
                                <li key={subitem.title}>
                                  <div
                                    // href={subitem.path}
                                    className="block text-sm font-medium transition-colors duration-200 hover:bg-gray-50 hover:text-gray-900 py-2 px-2 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 text-gray-700"
                                    style={{
                                      outline: "none",
                                    }}
                                    // onClick={closeAllMenus}
                                  >
                                    <span className="hover-effect">
                                      {subitem.title}
                                    </span>
                                  </div>
                                </li>
                              ))}
                              {/* {showViewMore && (
                                <li>
                                  <Link
                                    href={viewMorePath}
                                    className="flex items-center text-sm font-medium transition-colors duration-200 hover:bg-orange-50 py-2 px-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 text-orange-600 hover:text-orange-700"
                                    onClick={closeAllMenus}
                                  >
                                    <span className="hover-effect inline-flex">
                                      View More
                                    </span>
                                  </Link>
                                </li>
                              )} */}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            className=" fixed inset-0 z-50 bg-white h-[100svh] pb-8 w-full"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex justify-between items-center p-4 border-b">
                <Link href="/" onClick={closeAllMenus}>
                  <img
                    src="/Katchin-Tech-logo.webp"
                    alt="Logo"
                    className="h-10"
                  />
                </Link>
                <button onClick={toggleMobileMenu} className="p-2">
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-4">
                {navItems.map((item) => (
                  <div key={item.title} className="mb-4">
                    {item.submenu ? (
                      <>
                        <button
                          onClick={() => toggleMobileSubmenu(item.title)}
                          className="w-full flex justify-between items-center p-2 text-left font-medium"
                        >
                          <span>{item.title}</span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              activeMobileSubmenu === item.title
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>

                        {activeMobileSubmenu === item.title && (
                          <div className="pl-4 mt-2 space-y-2">
                            {item.submenu.map((subItem) => (
                              <div key={subItem.title}>
                                {subItem.subitems ? (
                                  <>
                                    <button
                                      onClick={() =>
                                        toggleSubitem(subItem.title)
                                      }
                                      className="w-full flex justify-between items-center p-2 text-left hover:bg-gray-50 rounded"
                                    >
                                      <span className="text-gray-700">
                                        {subItem.title}
                                      </span>
                                      <ChevronDown
                                        className={`w-4 h-4 transition-transform ${
                                          activeSubitem === subItem.title
                                            ? "rotate-180"
                                            : ""
                                        }`}
                                      />
                                    </button>

                                    {activeSubitem === subItem.title && (
                                      <div className="pl-4 mt-1 space-y-1">
                                        {subItem.subitems.map((subSubItem) => (
                                          <Link
                                            key={subSubItem.title}
                                            href={subSubItem.path}
                                            className="block p-2 text-sm text-gray-600 hover:bg-gray-100 rounded transition-colors"
                                            onClick={closeAllMenus}
                                          >
                                            {subSubItem.title}
                                          </Link>
                                        ))}
                                      </div>
                                    )}
                                  </>
                                ) : (
                                  <Link
                                    href={subItem.path}
                                    className="block p-2 text-gray-700 hover:bg-gray-100 rounded transition-colors"
                                    onClick={closeAllMenus}
                                  >
                                    {subItem.title}
                                  </Link>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.path}
                        className="block p-2 hover:bg-gray-100 rounded font-medium"
                        onClick={closeAllMenus}
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              {/* Footer CTA */}
              <div className="p-4 border-t">
                <Link
                  href="/contact-us"
                  className="block bg-orange-500 text-white text-center py-3 rounded hover:bg-orange-600 transition-colors"
                  onClick={closeAllMenus}
                >
                  CONTACT US
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hover-effect {
          position: relative;
          display: inline-block;
        }

        .hover-effect::after {
          content: "";
          position: absolute;
          width: 100%;
          transform: scaleX(0);
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #f97316;
          transform-origin: bottom right;
          transition: transform 0.3s ease-out;
        }

        .hover-effect:hover::after,
        button:focus-visible .hover-effect::after,
        a:focus-visible .hover-effect::after {
          transform: scaleX(1);
          transform-origin: bottom left;
        }

        nav {
          transition: all 0.3s ease;
        }

        a,
        button {
          outline: none;
        }

        a:focus-visible,
        button:focus-visible {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
        }
      `}</style>
    </motion.nav>
  );
}
