import { j as jsxRuntimeExports } from "./index-DHsrm9W2.js";
function SmartHomeLogo({
  className = "",
  size = 32
}) {
  const id = "shl";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 64 64",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className,
      "aria-label": "SmartHome logo",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("defs", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
          @keyframes ${id}-ring1 {
            0%   { opacity: 0.7; r: 10; }
            100% { opacity: 0; r: 28; }
          }
          @keyframes ${id}-ring2 {
            0%   { opacity: 0.5; r: 10; }
            100% { opacity: 0; r: 28; }
          }
          @keyframes ${id}-ring3 {
            0%   { opacity: 0.35; r: 10; }
            100% { opacity: 0; r: 28; }
          }
          @keyframes ${id}-pulse {
            0%, 100% { opacity: 1; r: 5; }
            50%       { opacity: 0.6; r: 6.5; }
          }
          @keyframes ${id}-glow {
            0%, 100% { stop-opacity: 0.55; }
            50%       { stop-opacity: 0.9; }
          }
          .${id}-r1 {
            animation: ${id}-ring1 2.4s ease-out infinite;
          }
          .${id}-r2 {
            animation: ${id}-ring2 2.4s ease-out infinite;
            animation-delay: 0.8s;
          }
          .${id}-r3 {
            animation: ${id}-ring3 2.4s ease-out infinite;
            animation-delay: 1.6s;
          }
          .${id}-hub {
            animation: ${id}-pulse 2s ease-in-out infinite;
          }
          .${id}-gs1 { animation: ${id}-glow 2s ease-in-out infinite; }
          .${id}-gs2 { animation: ${id}-glow 2s ease-in-out infinite; animation-delay: 1s; }
          @media (prefers-reduced-motion: reduce) {
            .${id}-r1, .${id}-r2, .${id}-r3, .${id}-hub, .${id}-gs1, .${id}-gs2 {
              animation: none;
            }
          }
        ` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: `${id}-hg`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#0ea5e9" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#0284c7" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("radialGradient", { id: `${id}-rg`, cx: "50%", cy: "50%", r: "50%", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "stop",
              {
                offset: "0%",
                stopColor: "#5eead4",
                className: `${id}-gs1`,
                stopOpacity: "0.9"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "stop",
              {
                offset: "100%",
                stopColor: "#14b8a6",
                className: `${id}-gs2`,
                stopOpacity: "0.2"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("clipPath", { id: `${id}-clip`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "32,6 58,28 54,28 54,58 10,58 10,28 6,28" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polygon",
          {
            points: "32,6 58,28 54,28 54,58 10,58 10,28 6,28",
            fill: `url(#${id}-hg)`,
            opacity: "0.92"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "polyline",
          {
            points: "10,28 32,8 54,28",
            stroke: "#7dd3fc",
            strokeWidth: "1.5",
            fill: "none",
            opacity: "0.6"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "26",
            y: "42",
            width: "12",
            height: "16",
            rx: "6",
            fill: "#0c4a6e",
            opacity: "0.7"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "14",
            y: "34",
            width: "10",
            height: "9",
            rx: "2",
            fill: "#bae6fd",
            opacity: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "40",
            y: "34",
            width: "10",
            height: "9",
            rx: "2",
            fill: "#bae6fd",
            opacity: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: "10",
            stroke: "#14b8a6",
            strokeWidth: "1.5",
            fill: "none",
            className: `${id}-r1`,
            style: { transformOrigin: "32px 32px" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: "10",
            stroke: "#2dd4bf",
            strokeWidth: "1",
            fill: "none",
            className: `${id}-r2`,
            style: { transformOrigin: "32px 32px" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: "10",
            stroke: "#5eead4",
            strokeWidth: "0.75",
            fill: "none",
            className: `${id}-r3`,
            style: { transformOrigin: "32px 32px" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "32", cy: "32", r: "9", fill: `url(#${id}-rg)` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "circle",
          {
            cx: "32",
            cy: "32",
            r: "5",
            fill: "#14b8a6",
            className: `${id}-hub`,
            style: { transformOrigin: "32px 32px" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "30.5", cy: "30.5", r: "1.5", fill: "#ccfbf1", opacity: "0.75" })
      ]
    }
  );
}
export {
  SmartHomeLogo as S
};
