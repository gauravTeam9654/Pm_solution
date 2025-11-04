// app/components/blog/TableOfContents.js
// "use client";

// import { useEffect, useState } from "react";

// export default function TableOfContents({ content }) {
//   const [headings, setHeadings] = useState([]);
//   const [activeId, setActiveId] = useState("");

//   useEffect(() => {
//     // Extract headings from content
//     const headingRegex = /^(#{1,3})\s+(.+)$/gm;
//     const matches = [];
//     let match;

//     while ((match = headingRegex.exec(content)) !== null) {
//       const level = match[1].length;
//       const text = match[2];
//       const id = text
//         .toLowerCase()
//         .replace(/[^a-z0-9]+/g, "-")
//         .replace(/(^-|-$)/g, "");

//       matches.push({
//         level,
//         text,
//         id,
//       });
//     }

//     setHeadings(matches);
//   }, [content]);

//   useEffect(() => {
//     // Observe headings for active state
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setActiveId(entry.target.id);
//           }
//         });
//       },
//       {
//         rootMargin: "-20% 0% -35% 0%",
//         threshold: 0,
//       }
//     );

//     // Observe all headings
//     headings.forEach(({ id }) => {
//       const element = document.getElementById(id);
//       if (element) {
//         observer.observe(element);
//       }
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, [headings]);

//   const scrollToHeading = (id) => {
//     const element = document.getElementById(id);
//     if (element) {
//       element.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   };

//   return (
//     <nav className="space-y-2">
//       {headings.map(({ level, text, id }) => (
//         <button
//           key={id}
//           onClick={() => scrollToHeading(id)}
//           className={`
//             block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors
//             ${
//               activeId === id
//                 ? "bg-blue-100 text-blue-700 font-medium"
//                 : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//             }
//             ${level === 1 ? "font-semibold" : ""}
//             ${level === 2 ? "ml-4" : ""}
//             ${level === 3 ? "ml-8" : ""}
//           `}
//         >
//           {text}
//         </button>
//       ))}

//       {headings.length === 0 && (
//         <div className="text-gray-500 text-sm">
//           No headings found in content
//         </div>
//       )}
//     </nav>
//   );
// }

import React from "react";

const TableOfContents = () => {
  return <div>TableOfContents</div>;
};

export default TableOfContents;
