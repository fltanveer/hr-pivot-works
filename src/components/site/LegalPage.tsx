import type { ReactNode } from "react";
import { Breadcrumbs, JsonLd } from "./ui";
import { breadcrumbLd } from "@/lib/seo";

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: title, path }])} />
      <div className="container-site max-w-[820px] pb-20 pt-10 lg:pb-28 lg:pt-14">
        <Breadcrumbs trail={[{ name: title }]} />
        <h1 className="display mt-10 text-5xl md:text-6xl">{title}</h1>
        <div className="prose-site mt-10">{children}</div>
      </div>
    </>
  );
}
