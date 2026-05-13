"use client";

import { cn } from "@/lib/utils";

interface FilterBarProps {
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

export function FilterBar({ viewMode, onViewModeChange }: FilterBarProps) {
  return (
    <div className="space-y-3 mb-4">
      {/* 过滤条件区 */}
      <div className="bg-card border border-border rounded-sm p-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            {/* 设备名称过滤 */}
            <div className="flex items-stretch border border-border rounded-sm overflow-hidden bg-input">
              <div className="px-3 py-2 bg-secondary border-r border-border text-[12.5px] text-muted-foreground tracking-wide">
                设备名称
              </div>
              <div className="px-3 py-2 text-[12.5px] text-foreground">
                包含
              </div>
              <button className="px-2 border-l border-border hover:bg-secondary transition-colors">
                <CloseIcon className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>

            {/* 添加条件按钮 */}
            <button className="flex items-center gap-1.5 px-3 py-2 border border-dashed border-border rounded-sm text-[12.5px] text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors">
              <PlusIcon className="w-3.5 h-3.5" />
              添加条件
            </button>
          </div>

          {/* 搜索操作区 */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索条件"
                className="bg-input border border-border rounded-sm pl-8 pr-3 py-2 w-56 text-[12.5px] text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
              />
            </div>

            <button className="px-4 py-2 rounded-sm border border-border text-[12.5px] text-foreground hover:bg-secondary hover:border-primary/50 transition-all">
              重置
            </button>
            <button className="px-5 py-2 rounded-sm bg-primary text-primary-foreground text-[12.5px] font-medium hover:bg-primary/90 transition-all shadow-sm">
              搜索
            </button>
            <button className="px-4 py-2 rounded-sm border border-success/30 bg-success/5 text-success text-[12.5px] font-medium hover:bg-success/10 transition-colors">
              保存
            </button>
            <button className="p-2 rounded-sm border border-border text-muted-foreground hover:bg-secondary hover:text-primary transition-all">
              <RefreshIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 操作栏 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-sm bg-primary text-primary-foreground text-[12.5px] font-medium hover:bg-primary/90 transition-all shadow-sm">
            <PlusIcon className="w-3.5 h-3.5" />
            新增设备
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-sm border border-border bg-card text-[12.5px] text-foreground hover:bg-secondary hover:border-primary/50 transition-all">
            批量操作
            <ChevronDownIcon className="w-3.5 h-3.5" />
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-sm border border-border bg-card text-[12.5px] text-foreground hover:bg-secondary hover:border-primary/50 transition-all">
            <ExportIcon className="w-3.5 h-3.5" />
            导出
          </button>

          {/* 统计信息 */}
          <div className="ml-2 flex items-center gap-3 pl-3 border-l border-border text-[11.5px] font-mono tracking-wider">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-success rounded-full" />
              <span className="text-muted-foreground">在线</span>
              <span className="text-success font-semibold">2,847</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-destructive rounded-full" />
              <span className="text-muted-foreground">离线</span>
              <span className="text-destructive font-semibold">361</span>
            </div>
          </div>
        </div>

        {/* 视图切换 */}
        <div className="flex items-center border border-border rounded-sm overflow-hidden bg-card">
          <button
            onClick={() => onViewModeChange("list")}
            className={cn(
              "p-2 transition-all",
              viewMode === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
            aria-label="列表视图"
          >
            <ListIcon className="w-4 h-4" />
          </button>
          <div className="w-px h-full bg-border" />
          <button
            onClick={() => onViewModeChange("grid")}
            className={cn(
              "p-2 transition-all",
              viewMode === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
            aria-label="网格视图"
          >
            <GridIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Icons
function PlusIcon({ className }: { className?: string }) {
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
        strokeWidth={2}
        d="M12 4v16m8-8H4"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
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
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}

function RefreshIcon({ className }: { className?: string }) {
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
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  );
}

function ExportIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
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

function ListIcon({ className }: { className?: string }) {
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
        d="M4 6h16M4 12h16M4 18h16"
      />
    </svg>
  );
}

function GridIcon({ className }: { className?: string }) {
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
        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
      />
    </svg>
  );
}
