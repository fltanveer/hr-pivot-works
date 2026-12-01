"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/content/services";
import { SERVICE_IMG, v2 } from "@/content/v2";
import { ArrowUpRight } from "./ui";

/** Big typographic service index. On pointer devices a tilted photo follows the cursor. */
export function ServiceList({ exclude }: { exclude?: string }) {
  const list = SERVICES.filter((s) => s.slug !== exclude);
  const [active, setActive] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
    };
    const tick = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      if (preview.current) preview.current.style.left = `${p.x}px`;
      if (preview.current) preview.current.style.top = `${p.y}px`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <ul className="svc-list" onPointerLeave={() => setActive(null)}>
        {list.map((s) => (
          <li key={s.slug}>
            <Link
              href={v2(`/services/${s.slug}`)}
              className="svc-row"
              onPointerEnter={() => setActive(s.slug)}
              onFocus={() => setActive(null)}
            >
              <span>
                <span className="svc-name d d-m block">{s.name}</span>
                <span className="mt-3 block max-w-[52ch] text-[var(--ink-2)]">{s.short}</span>
              </span>
              <span className="svc-arrow" aria-hidden="true">
                <ArrowUpRight size={22} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={preview} className="svc-preview" data-show={active !== null} aria-hidden="true">
        {list.map((s) => {
          const img = SERVICE_IMG[s.slug];
          return (
            <Image
              key={s.slug}
              src={img.src}
              alt=""
              width={img.w}
              height={img.h}
              sizes="360px"
              data-active={active === s.slug}
            />
          );
        })}
      </div>
    </>
  );
}
