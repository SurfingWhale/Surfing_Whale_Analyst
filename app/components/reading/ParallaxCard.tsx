// app/components/reading/ParallaxCard.tsx
//
// A parallax card written as a studio block (17 Dec 2026): the study opener
// (app/components/opener/ArticleOpener.tsx) made from any openly licensed
// archive photo picked in the studio, with no script run beforehand. The
// photo prints in two inks at the back, a coloured shape sits behind the
// subject, and the subject stands in front: a cut-out when one was uploaded,
// otherwise a paper clipping of the same photo with a white edge. Three
// speeds as the page scrolls, the same guard against weak phones as the
// opener, and the credit is always under the picture.
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import type { Block, ParallaxSpec } from "@/app/lib/writing";
import { CARD_DEFAULTS, creditText, paletteOf } from "@/app/lib/reading/cards";
import { Shape, canMove, fadeFor, shapeBox } from "@/app/components/opener/ArticleOpener";
import s from "@/app/components/opener/Opener.module.css";
import c from "./ParallaxCard.module.css";

export function ParallaxCard({
  block,
  lang = "en",
  still = false,
  compact = false,
}: {
  block: Block;
  lang?: "en" | "id";
  /** No motion and no links (the studio's preview, which is a button). */
  still?: boolean;
  /** A shorter stage, for the studio's column. */
  compact?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [moving, setMoving] = useState(false);
  const card: ParallaxSpec = block.card ?? {};
  const p = paletteOf(card);
  const side = card.side ?? CARD_DEFAULTS.side;
  const shape = card.shape ?? CARD_DEFAULTS.shape;
  const clip = card.clip ?? CARD_DEFAULTS.clip;
  const other = side === "left" ? "right" : "left";

  useEffect(() => setMoving(!still && canMove()), [still]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const zero = useMotionValue(0.5);
  const prog = moving ? scrollYProgress : zero;
  const photoY = useTransform(prog, [0, 1], ["-7%", "7%"]);
  const shapeY = useTransform(prog, [0, 1], ["5%", "-5%"]);
  const cutY = useTransform(prog, [0, 1], ["9%", "-9%"]);
  const cutRot = useTransform(prog, [0, 1], [side === "right" ? -2 : 2, side === "right" ? 2 : -2]);
  const tagY = useTransform(prog, [0, 1], ["60%", "-60%"]);

  if (!block.url) return null;
  const vars = { "--o-paper": p.paper, "--o-ink": p.ink } as React.CSSProperties;
  const credit = card.credit ? creditText(card.credit, lang) : null;
  const pos = card.pos ?? "50% 35%";

  return (
    <figure className={`${s.wrap} ${compact ? c.compactWrap : c.wrap}`} style={vars}>
      <div ref={ref} className={`${s.stage} ${compact ? c.compact : ""}`}>
        <motion.div className={s.layer} style={{ y: photoY }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.url} alt="" aria-hidden="true" className={`${s.photo} ${c.grey}`} style={{ objectPosition: pos }} decoding="async" loading="lazy" />
        </motion.div>
        <div className={s.inkLift} />
        <div className={s.dots} />
        <div className={s.fade} style={{ background: fadeFor(side, p.paper) }} />

        {shape !== "none" && (
          <motion.div className={s.shape} style={{ ...shapeBox(side, shape), y: shapeY }}>
            <Shape kind={shape} color={p.accent} />
          </motion.div>
        )}

        {card.cut ? (
          <motion.div
            className={`${s.cut} ${s[side]}`}
            style={{ y: cutY, rotate: cutRot, aspectRatio: `${card.cut.width} / ${card.cut.height}`, transformOrigin: "50% 100%" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.cut.url} alt={block.text} width={card.cut.width} height={card.cut.height} className={c.sticker} decoding="async" loading="lazy" />
          </motion.div>
        ) : (
          <motion.div className={`${c.clip} ${c[clip]} ${s[side]}`} style={{ y: cutY, rotate: cutRot }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={block.url} alt={block.text} className={c.grey} style={{ objectPosition: pos }} decoding="async" loading="lazy" />
          </motion.div>
        )}

        {card.tag && (
          <motion.p className={`${s.tag} font-mono`} aria-hidden="true" style={{ y: tagY, [other]: "6%" }}>
            {card.tag}
          </motion.p>
        )}

        <svg className={s.tear} viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 18 V9 L14 6 L27 11 L41 7 L58 12 L72 5 L90 10 L104 8 L121 13 L137 6 L152 10 L170 7 L186 12 L203 5 L219 9 L236 7 L250 12 L268 6 L284 10 L300 8 L317 13 L333 6 L349 11 L366 7 L383 10 L400 6 V18 Z" />
        </svg>
      </div>
      {(credit || block.caption) && (
        <figcaption className={`${s.credit} font-mono`}>
          {block.caption && <span className={c.caption}>{block.caption}</span>}
          {credit && (
            <>
              {credit.lead}:{" "}
              {still ? <span>{credit.who}</span> : <a href={card.credit!.source} target="_blank" rel="noopener noreferrer">{credit.who}</a>}{" "}
              ({credit.licence}){credit.via ? `, ${credit.via}` : ""}.
            </>
          )}
        </figcaption>
      )}
    </figure>
  );
}
