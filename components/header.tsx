"use client";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "物联网", icon: IotIcon, active: true },
  { label: "系统管理", icon: SettingsIcon, active: false },
];

export function Header() {
  return (
    <header className="h-14 bg-card border-b border-border flex items-center justify-between px-6 relative">
      {/* 底部装饰光带 */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* 左侧导航标签 */}
      <div className="flex items-center h-full">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "h-full px-5 text-[13px] font-medium transition-all duration-150 flex items-center gap-2 border-b-2 tracking-wide",
              item.active
                ? "text-primary border-primary bg-primary/5"
                : "text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/50"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </div>

      {/* 右侧工具栏 */}
      <div className="flex items-center gap-3">
        {/* 实时时间/状态 */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-secondary/50 border border-border rounded-sm">
          <span className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
          <span className="text-[11px] text-muted-foreground font-mono tracking-wider">
            ONLINE · 3208 设备
          </span>
        </div>

        {/* 语言选择 */}
        <div className="relative">
          <select className="bg-card border border-border rounded-sm pl-8 pr-8 py-1.5 text-[12px] text-foreground appearance-none cursor-pointer hover:border-primary/50 transition-colors focus:outline-none focus:border-primary">
            <option>中文</option>
            <option>English</option>
          </select>
          <GlobeIcon className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
          <ChevronDownIcon className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground pointer-events-none" />
        </div>

        {/* 通知铃铛 */}
        <button className="relative p-2 border border-border rounded-sm hover:bg-secondary hover:border-primary/50 transition-all">
          <BellIcon className="w-4 h-4 text-muted-foreground" />
          <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 bg-destructive text-destructive-foreground text-[10px] font-medium rounded-sm flex items-center justify-center">
            3
          </span>
        </button>

        {/* 分隔线 */}
        <div className="w-px h-6 bg-border" />

        {/* 用户信息 */}
        <button className="flex items-center gap-2.5 px-2 py-1 hover:bg-secondary rounded-sm transition-colors">
          <div className="w-7 h-7 bg-primary text-primary-foreground rounded-sm flex items-center justify-center text-[11px] font-semibold">
            A
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="text-[12.5px] font-medium text-foreground">
              Administrator
            </span>
            <span className="text-[10px] text-muted-foreground font-mono">
              超级管理员
            </span>
          </div>
          <ChevronDownIcon className="w-3.5 h-3.5 text-muted-foreground" />
        </button>
      </div>
    </header>
  );
}

function IotIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
      />
    </svg>
  );
}

function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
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

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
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
