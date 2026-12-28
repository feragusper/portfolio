import type { CSSProperties, ReactNode } from "react";
import type { ChapterId } from "@/content/chapters";

/**
 * One SVG rig, four ages. Every age shares the same skeleton and face so it
 * always reads as the same person; only hair, clothes and props are swapped.
 *
 * Motion comes from inherited CSS custom properties (see app/globals.css):
 *   --step  -1..1   leg/arm swing
 *   --look  -1..1   horizontal gaze
 */
export type Age = ChapterId;

const SKIN = "#e9b18a";
const SKIN_SHADE = "#d6946b";
const INK = "#2b1b1e";

type Look = {
  hair: string;
  top: string;
  topShade: string;
  sleeve: "long" | "short";
  pants: string;
  pantsShade: string;
  shorts?: boolean;
  shoe: string;
  sole: string;
};

const LOOKS: Record<Age, Look> = {
  aprendiz: {
    hair: "#3b231b", top: "#f7b928", topShade: "#dd9a12", sleeve: "long",
    pants: "#3f5fa8", pantsShade: "#314c8a", shoe: "#e5383b", sole: "#ffffff",
  },
  lider: {
    hair: "#3b231b", top: "#27406f", topShade: "#1c3059", sleeve: "long",
    pants: "#6b7284", pantsShade: "#575d6d", shoe: "#7a4526", sole: "#3a2115",
  },
  nomada: {
    hair: "#43291f", top: "#f4f1e6", topShade: "#d9d3bf", sleeve: "short",
    pants: "#c2452d", pantsShade: "#a13522", shorts: true, shoe: "#3a3f58", sole: "#f7b928",
  },
  experto: {
    hair: "#4a3229", top: "#2f9e8f", topShade: "#237e72", sleeve: "short",
    pants: "#e8d3a8", pantsShade: "#d1b985", shoe: "#ffffff", sole: "#9aa3b5",
  },
};

function Leg({ look, side }: { look: Look; side: "near" | "far" }) {
  const cloth = side === "near" ? look.pants : look.pantsShade;
  const shin = look.shorts ? (side === "near" ? SKIN : SKIN_SHADE) : cloth;
  return (
    <g className={`rig-leg rig-leg--${side}`}>
      <g className="rig-shin">
        <path d="M108 306 h26 l-3 74 h-20 z" fill={shin} />
        {look.shorts && <path d="M110 360 h22 l-1 18 h-20 z" fill="#ffffff" />}
        <path d="M107 374 h25 c4 6 20 5 22 16 h-47 z" fill={look.shoe} />
        <rect x="106" y="387" width="49" height="6" rx="3" fill={look.sole} />
      </g>
      <path d={look.shorts ? "M103 236 h36 l2 66 h-38 z" : "M104 236 h35 l-4 80 a13 13 0 0 1 -26 0 z"} fill={cloth} />
    </g>
  );
}

function Arm({ look, side, children }: { look: Look; side: "near" | "far"; children?: ReactNode }) {
  const cloth = side === "near" ? look.top : look.topShade;
  const skin = side === "near" ? SKIN : SKIN_SHADE;
  const fore = look.sleeve === "long" ? cloth : skin;
  return (
    <g className={`rig-arm rig-arm--${side}`}>
      <g className="rig-fore">
        <path d="M107 204 L118 240" stroke={fore} strokeWidth="19" strokeLinecap="round" />
        <circle cx="121" cy="250" r="11" fill={skin} />
        {children}
      </g>
      <path d="M105 164 L107 204" stroke={fore} strokeWidth="21" strokeLinecap="round" />
      <path d="M105 164 L106 188" stroke={cloth} strokeWidth="25" strokeLinecap="round" />
    </g>
  );
}

function Back({ age }: { age: Age }) {
  if (age === "aprendiz")
    return (
      <g>
        <rect x="58" y="154" width="46" height="74" rx="16" fill="#e5383b" />
        <rect x="54" y="192" width="30" height="32" rx="9" fill="#b9262b" />
      </g>
    );
  if (age === "nomada")
    return (
      <g>
        <rect x="42" y="120" width="62" height="118" rx="20" fill="#1f7a5c" />
        <rect x="36" y="176" width="36" height="48" rx="11" fill="#165c45" />
        <rect x="38" y="104" width="68" height="24" rx="12" fill="#f58a1f" />
        <circle cx="50" cy="116" r="7" fill="#c96a0d" />
        <path d="M48 150 h42" stroke="#f7b928" strokeWidth="5" strokeLinecap="round" />
        <path d="M56 238 v16" stroke="#8b5a2b" strokeWidth="4" />
        <path d="M46 254 h20 v10 a8 8 0 0 1 -8 8 h-4 a8 8 0 0 1 -8 -8 z" fill="#d7dce5" />
      </g>
    );
  return null;
}

function Torso({ age, look }: { age: Age; look: Look }) {
  return (
    <g>
      <path d="M92 160 C94 146 108 142 122 142 C138 142 150 148 152 162 L148 250 C134 256 112 256 98 250 Z" fill={look.top} />
      {age === "aprendiz" && (
        <g>
          <path d="M96 150 C104 166 140 168 148 152 C142 140 104 138 96 150 Z" fill={look.topShade} />
          <path d="M118 212 h28 l2 26 h-34 z" fill={look.topShade} />
          <path d="M126 162 v20 M138 161 v16" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {age === "lider" && (
        <g>
          <path d="M118 142 L150 152 L148 248 L128 252 Z" fill="#ffffff" />
          <path d="M118 142 L132 204 L128 253 L112 254 Z" fill={look.topShade} />
          <path d="M126 146 L140 196 L149 152" fill="none" stroke="#e5383b" strokeWidth="4" />
          <rect x="132" y="194" width="16" height="22" rx="3" fill="#f7b928" />
        </g>
      )}
      {age === "nomada" && (
        <g>
          <path d="M94 182 L151 182 M95 200 L150 200 M96 218 L150 218 M97 236 L149 236" stroke="#2a5fd0" strokeWidth="7" />
          <path d="M104 146 C110 176 110 200 98 226" fill="none" stroke="#165c45" strokeWidth="9" />
        </g>
      )}
      {age === "experto" && <path d="M114 142 L128 164 L144 146" fill="none" stroke="#fff" strokeWidth="6" />}
    </g>
  );
}

function BabyCarrier() {
  return (
    <g className="rig-baby">
      <path d="M102 146 L122 190 M148 150 L142 186" stroke="#c2452d" strokeWidth="9" strokeLinecap="round" />
      <path d="M128 236 q-2 18 -12 20 M156 236 q4 16 14 16" stroke="#f7b928" strokeWidth="12" strokeLinecap="round" fill="none" />
      <circle cx="146" cy="176" r="23" fill="#f2c3a0" />
      <path d="M124 172 C124 150 140 146 150 150 C164 152 170 162 169 172 C156 162 138 164 124 172 Z" fill="#7a4e36" />
      <path d="M150 150 q2 -9 9 -8" stroke="#7a4e36" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="149" cy="178" r="2.6" fill={INK} />
      <circle cx="161" cy="178" r="2.6" fill={INK} />
      <path d="M151 186 q5 5 9 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M116 192 C130 200 156 200 168 190 L166 230 C160 246 126 246 118 232 Z" fill="#c2452d" />
    </g>
  );
}

function Head({ age, look }: { age: Age; look: Look }) {
  const bearded = age === "nomada" || age === "experto";
  return (
    <g className="rig-head">
      {age === "aprendiz" && <path d="M76 92 C70 120 78 142 94 144 L104 96 Z" fill="#2c1913" />}
      <path d="M108 128 h28 v20 a14 10 0 0 1 -28 0 z" fill={SKIN_SHADE} />
      <rect x="82" y="44" width="84" height="98" rx="40" fill={SKIN} />
      <ellipse cx="88" cy="98" rx="10" ry="13" fill={SKIN} />
      <path d="M86 93 q7 4 3 12" stroke={SKIN_SHADE} strokeWidth="3" fill="none" strokeLinecap="round" />

      {age === "lider" && (
        <path d="M90 108 C92 132 104 143 124 143 C148 143 164 130 165 106 C158 116 148 114 138 114 C122 114 108 122 98 104 Z" fill="#8a5a45" opacity=".32" />
      )}
      {bearded && (
        <path
          d={age === "nomada"
            ? "M88 92 C84 134 102 162 128 160 C156 158 170 130 166 98 C162 112 156 112 146 109 C136 107 128 110 120 116 C108 120 100 110 98 90 Z"
            : "M89 92 C88 128 102 150 126 149 C152 148 168 126 166 98 C162 112 156 112 146 110 C136 108 128 111 120 117 C108 120 100 110 97 90 Z"}
          fill={look.hair}
        />
      )}
      {age === "experto" && (
        <path d="M118 140 q-3 -8 0 -13 M130 143 q-1 -7 1 -11 M143 139 q2 -6 1 -10" stroke="#b9aaa0" strokeWidth="3.4" strokeLinecap="round" fill="none" />
      )}

      <path
        d={bearded ? "M130 122 q12 11 23 -1 q-11 3 -23 1 z" : "M130 119 q12 12 24 -1"}
        fill={bearded ? "#ffffff" : "none"}
        stroke={bearded ? "#ffffff" : INK}
        strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
      />
      {!bearded && <ellipse cx="116" cy="112" rx="8" ry="5" fill="#e5745a" opacity=".45" />}
      <path d="M145 90 q13 11 1 15" stroke={SKIN_SHADE} strokeWidth="4.5" fill="none" strokeLinecap="round" />

      <g className="rig-eyes">
        <ellipse cx="129" cy="90" rx="4.4" ry="6" fill={INK} />
        <ellipse cx="156" cy="90" rx="4" ry="6" fill={INK} />
      </g>
      <path d="M119 77 q9 -7 18 -2 M149 75 q8 -4 13 2" stroke={look.hair} strokeWidth="5" fill="none" strokeLinecap="round" />

      {age === "aprendiz" && (
        <path d="M76 100 C64 48 98 24 130 28 C164 26 182 54 170 84 C164 72 158 66 150 64 C152 70 150 74 146 76 C140 64 128 60 118 62 C120 70 114 80 104 84 C102 96 98 106 92 112 C84 112 78 108 76 100 Z" fill={look.hair} />
      )}
      {age === "lider" && (
        <path d="M82 94 C74 54 92 34 122 34 C132 22 164 26 170 46 C174 60 170 70 166 76 C160 64 148 60 134 62 C118 64 106 64 100 74 L96 92 C90 86 84 88 82 94 Z" fill={look.hair} />
      )}
      {age === "nomada" && (
        <g>
          <circle cx="92" cy="34" r="17" fill={look.hair} />
          <path d="M80 96 C74 52 96 32 126 32 C158 32 172 52 167 76 C156 62 140 60 126 60 C110 60 100 68 97 92 C90 86 84 88 80 96 Z" fill={look.hair} />
          <g transform="rotate(-6 130 52)">
            <path d="M94 50 h76" stroke="#14213d" strokeWidth="4" />
            <rect x="112" y="42" width="27" height="19" rx="8" fill="#14213d" />
            <rect x="145" y="42" width="27" height="19" rx="8" fill="#14213d" />
            <path d="M118 47 l6 0 M151 47 l6 0" stroke="#6fd3e0" strokeWidth="4" strokeLinecap="round" />
          </g>
        </g>
      )}
      {age === "experto" && (
        <g>
          <path d="M82 94 C74 54 94 34 126 34 C156 34 172 50 167 72 C158 60 150 58 140 58 C122 60 108 60 100 72 L97 92 C90 86 84 88 82 94 Z" fill={look.hair} />
          <path d="M87 82 q1 -14 8 -22 M95 80 q1 -9 5 -14" stroke="#b9aaa0" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        </g>
      )}
      {age === "aprendiz" && (
        <g fill="none">
          <path d="M94 146 C106 164 140 164 152 148" stroke="#14213d" strokeWidth="7" strokeLinecap="round" />
          <rect x="86" y="136" width="16" height="24" rx="7" fill="#14213d" />
          <rect x="146" y="138" width="14" height="22" rx="6" fill="#14213d" />
        </g>
      )}
    </g>
  );
}

function HandProp({ age }: { age: Age }) {
  if (age === "lider")
    return (
      <g>
        <path d="M118 232 h24 l-3 30 h-18 z" fill="#ffffff" />
        <rect x="116" y="227" width="28" height="7" rx="3" fill="#7a4526" />
        <rect x="119" y="242" width="22" height="10" fill="#2f9e8f" />
      </g>
    );
  if (age === "nomada")
    return (
      <g transform="rotate(-14 124 250)">
        <rect x="100" y="240" width="58" height="38" rx="5" fill="#cfd6e4" />
        <circle cx="129" cy="259" r="6" fill="#f7b928" />
      </g>
    );
  return null;
}

/** Just the head, in the rig's own coordinates, for scenes that draw another body. */
export const AvatarHead = ({ age }: { age: Age }) => <Head age={age} look={LOOKS[age]} />;

/** `solo` leaves the baby out, for when he needs both hands. */
export default function Avatar({
  age, title, solo = false, className = "", style,
}: { age: Age; title?: string; solo?: boolean; className?: string; style?: CSSProperties }) {
  const look = LOOKS[age];
  return (
    <svg
      viewBox="20 10 190 388"
      className={`rig ${className}`}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <ellipse cx="124" cy="391" rx="58" ry="6" fill="#14213d" opacity=".22" />
      <g className="rig-body">
        <Arm look={look} side="far" />
        <Leg look={look} side="far" />
        <Leg look={look} side="near" />
        <Back age={age} />
        <Torso age={age} look={look} />
        <Head age={age} look={look} />
        {age === "experto" && !solo && <BabyCarrier />}
        <Arm look={look} side="near"><HandProp age={age} /></Arm>
      </g>
    </svg>
  );
}
