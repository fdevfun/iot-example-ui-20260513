"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: HomeIcon, label: "首页", active: false },
  {
    icon: BellIcon,
    label: "通知管理",
    active: false,
    expandable: true,
  },
  {
    icon: DeviceIcon,
    label: "设备管理",
    active: true,
    expandable: true,
    children: [
      { label: "仪表盘", active: false },
      { label: "产品", active: false },
      { label: "设备", active: true },
      { label: "产品分类", active: false },
      { label: "固件管理", active: false },
    ],
  },
  {
    icon: LinkIcon,
    label: "设备接入",
    active: false,
    expandable: true,
  },
  {
    icon: AlertIcon,
    label: "告警中心",
    active: false,
    expandable: true,
  },
  {
    icon: RulesIcon,
    label: "规则引擎",
    active: false,
    expandable: true,
  },
  {
    icon: OperationsIcon,
    label: "运维中心",
    active: false,
    expandable: true,
  },
];

export function Sidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>(["设备管理"]);

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <aside className="w-60 bg-sidebar border-r border-sidebar-border flex flex-col relative">
      {/* 顶部装饰光带 */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sidebar-primary to-transparent" />

      {/* Logo 区域 */}
      <div className="h-16 flex items-center gap-3 px-5 border-b border-sidebar-border relative">
        <div className="relative w-9 h-9 bg-sidebar-primary/15 border border-sidebar-primary/40 flex items-center justify-center rounded-sm">
          <HydrogenIcon className="w-5 h-5 text-sidebar-primary" />
          {/* 角标装饰 */}
          <div className="absolute -top-px -right-px w-1.5 h-1.5 bg-sidebar-primary" />
          <div className="absolute -bottom-px -left-px w-1.5 h-1.5 bg-sidebar-primary" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-semibold text-sidebar-foreground text-[13px] tracking-wide">
            氢航科技
          </span>
          <span className="text-[10px] text-sidebar-foreground/50 tracking-[0.15em] uppercase">
            IoT Platform
          </span>
        </div>
      </div>

      {/* 系统状态指示器 */}
      <div className="px-5 py-3 border-b border-sidebar-border/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full bg-success rounded-full opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 bg-success rounded-full" />
            </span>
            <span className="text-[11px] text-sidebar-foreground/70 tracking-wider">
              系统运行中
            </span>
          </div>
          <span className="text-[10px] text-sidebar-foreground/40 font-mono">
            v2.4.1
          </span>
        </div>
      </div>

      {/* 导航 */}
      <nav className="flex-1 py-3 px-3 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => (
          <div key={item.label}>
            <button
              onClick={() => item.expandable && toggleExpand(item.label)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 text-[13px] transition-all duration-150 rounded-sm group relative",
                item.active
                  ? "bg-sidebar-primary/15 text-sidebar-primary border-l-2 border-sidebar-primary"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-l-2 border-transparent"
              )}
            >
              <item.icon
                className={cn(
                  "w-[18px] h-[18px] shrink-0",
                  item.active
                    ? "text-sidebar-primary"
                    : "text-sidebar-foreground/60 group-hover:text-sidebar-accent-foreground"
                )}
              />
              <span className="flex-1 text-left tracking-wide">
                {item.label}
              </span>
              {item.expandable && (
                <ChevronIcon
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200 opacity-60",
                    expandedItems.includes(item.label) && "rotate-180"
                  )}
                />
              )}
            </button>

            {/* 子菜单 */}
            {item.children && expandedItems.includes(item.label) && (
              <div className="ml-5 mt-0.5 mb-1 space-y-0.5 border-l border-sidebar-border/60 pl-3">
                {item.children.map((child) => (
                  <button
                    key={child.label}
                    className={cn(
                      "w-full text-left px-3 py-1.5 text-[12.5px] tracking-wide transition-all duration-150 rounded-sm flex items-center gap-2",
                      child.active
                        ? "text-sidebar-primary bg-sidebar-primary/10 font-medium"
                        : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1 h-1 transition-all",
                        child.active
                          ? "bg-sidebar-primary"
                          : "bg-sidebar-foreground/30"
                      )}
                    />
                    {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* 底部信息 */}
      <div className="px-5 py-3 border-t border-sidebar-border">
        <div className="flex items-center justify-between text-[10px] text-sidebar-foreground/40 font-mono tracking-wider">
          <span>HYDROGEN.IOT</span>
          <span>© 2026</span>
        </div>
      </div>
    </aside>
  );
}

// Icons
function HydrogenIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M6 4v16M18 4v16M6 12h12" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function HomeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
  );
}

function BellIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  );
}

function DeviceIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
      />
    </svg>
  );
}

function LinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
      />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  );
}

function RulesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function OperationsIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"
      />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}
