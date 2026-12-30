"use client";

import { useState } from "react";
import { Database, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { TabsContent, TabsList, TabsRoot } from "@/components/ui/Tabs";
import { RaviQueryDemo } from "@/components/products/ravi/RaviQueryDemo";
import { wsDatabases, wsRaviControlsNote } from "@/content/workspace/ravi";
import { DemoNotice, ServiceHeader, ServicePageContainer, WsPanel } from "../ServiceHeader";

type TabId = "ask" | "databases";

const TAB_ITEMS = [
  { id: "ask", label: "پرسش و تحلیل" },
  { id: "databases", label: "پایگاه‌های داده" },
] as const;

export function RaviWorkspace() {
  const [tab, setTab] = useState<TabId>("ask");

  return (
    <ServicePageContainer>
      <ServiceHeader service="ravi" />

      <TabsRoot value={tab} onValueChange={(next) => setTab(next as TabId)} className="mt-6">
        <TabsList items={TAB_ITEMS} ariaLabel="بخش‌های راوی" />

        <TabsContent value="ask">
          <RaviQueryDemo />
        </TabsContent>

        <TabsContent value="databases">
          <div className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(250px,1fr))]">
            {wsDatabases.map((db) => (
              <WsPanel key={db.id}>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-ravi-50 text-ravi-700 ring-1 ring-ravi-200">
                    <Database aria-hidden="true" className="size-5" />
                  </span>
                  <Badge tone="success" size="sm" dot>
                    {db.statusLabel}
                  </Badge>
                </div>
                <h2 className="mt-3.5 text-h4 font-medium text-ink-900">{db.name}</h2>
                <p className="mt-1 text-body-xs font-medium text-ravi-700" dir="ltr">
                  {db.engine}
                </p>
                <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{db.purpose}</p>
                <p className="mt-4 text-[11px] font-medium text-ink-500">جدول‌های نمونه:</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {db.tables.map((table) => (
                    <span
                      key={table}
                      dir="ltr"
                      className="rounded-[7px] bg-canvas-soft px-2 py-1 font-mono text-[10.5px] text-ink-600 ring-1 ring-ink-200"
                    >
                      {table}
                    </span>
                  ))}
                </div>
              </WsPanel>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-[16px] border border-ravi-200 bg-ravi-50/70 px-4 py-3.5 text-body-xs leading-relaxed text-ink-700">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ravi-700" />
            <span>{wsRaviControlsNote}</span>
          </div>

          <DemoNotice>
            پایگاه‌های داده و جدول‌های این صفحه نمایشی‌اند؛ هیچ اتصال واقعی یا اطلاعات ورود واقعی در کار نیست.
          </DemoNotice>
        </TabsContent>
      </TabsRoot>
    </ServicePageContainer>
  );
}
