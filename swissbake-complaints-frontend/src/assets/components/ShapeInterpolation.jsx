import React, { useEffect } from "react";
import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { interpolate } from "flubber";

// 1) These should be the flattened path data for your icons:
//    - default bar
//    - hovered & collapsed X
//    - hovered & expanded X
const barPath       = "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z";
const collapsedXPath = "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"; // replace with the path for your first X
const expandedXPath  = "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"; // replace with the path for your second X

const paths = [barPath, collapsedXPath, expandedXPath];

 function CollapseIcon({ isHovered, isCollapsed, size = 24 }) {
  // 2) A motion value that will drive which path we show
  const progress = useMotionValue(0);

  // 3) Interpolate between the three paths, using Flubber under the hood
  const d = useTransform(
    progress,
    // input domain: indices of our `paths` array
    paths.map((_, i) => i),
    // output domain: the actual path strings
    paths,
    {
      mixer: (a, b) => interpolate(a, b, { maxSegmentLength: 0.1 }),
    }
  );

  // 4) Whenever hover or collapsed state changes, animate `progress`
  useEffect(() => {
    // pick target index: 0 = bar, 1 = collapsed-X, 2 = expanded-X
    const targetIndex = isHovered
      ? isCollapsed
        ? 1
        : 2
      : 0;

    const controls = animate(progress, targetIndex, {
      duration: 0.2,
      ease: "easeInOut",
    });

    return () => controls.stop();
  }, [isHovered, isCollapsed, progress]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path d={d} fill="#888" />
    </svg>
  );
}


// const CollapseIcon = ({isHovered, isCollapsed}) => {
//   return (
//     <svg
//             xmlns="http://www.w3.org/2000/svg"
//             viewBox="0 0 24 24"
//             fill="#888"
//             className={`w-6 h-6 text-gray-800 transition-transform duration-300 ${
//               isHovered ? "rotate-[-360deg]" : ""
//             }`}
//           >
//             {isHovered ? (
//               <>
//                 {isCollapsed ? (
//                   <g transform="matrix(-.042677 0 0 0.082233 14.800527-2.346849)">
//                     <rect
//                       width="86.804276"
//                       height="275.340951"
//                       rx="18"
//                       ry="18"
//                       transform="matrix(.46268 0.446962-.431773 0.446957 151.211515 28.539012)"
//                       stroke-width="0"
//                     />
//                     <rect
//                       width="86.804276"
//                       height="275.340951"
//                       rx="18"
//                       ry="18"
//                       transform="matrix(.446647-.462984 0.447251 0.431469 31.526416 152.659898)"
//                       stroke-width="0"
//                     />
//                   </g>
//                 ) : (
//                   <g transform="matrix(.042677 0 0 0.082233 5.199473-2.346849)">
//                     <rect
//                       width="86.804276"
//                       height="275.340951"
//                       rx="18"
//                       ry="18"
//                       transform="matrix(.46268 0.446962-.431773 0.446957 151.211515 28.539012)"
//                       stroke-width="0"
//                     />
//                     <rect
//                       width="86.804276"
//                       height="275.340951"
//                       rx="18"
//                       ry="18"
//                       transform="matrix(.446647-.462984 0.447251 0.431469 31.526416 152.659898)"
//                       stroke-width="0"
//                     />
//                   </g>
//                 )}
//               </>
//             ) : (
//               <rect x="8" y="0" width="3" height="20" rx="1" />
//             )}
//           </svg>
//   )
// }
// <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bookmark-icon lucide-bookmark"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
// <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-save-icon lucide-save"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>
// <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart-icon lucide-heart"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
export default CollapseIcon