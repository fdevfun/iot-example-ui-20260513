"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { DeviceGrid } from "@/components/device-grid";
import { FilterBar } from "@/components/filter-bar";

export default function DeviceManagementPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="flex min-h-screen bg-background">
      {/* 左侧导航 */}
      <Sidebar />

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 顶部导航 */}
        <Header />

        {/* 内容区 */}
        <main className="flex-1 p-5 overflow-auto">
          {/* 面包屑 + 页面标题区 */}
          <div className="mb-4 pb-4 border-b border-border">
            <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground mb-2 font-mono tracking-wider">
              <span className="hover:text-primary cursor-pointer transition-colors">
                物联网
              </span>
              <ChevronRightIcon className="w-3 h-3" />
              <span className="hover:text-primary cursor-pointer transition-colors">
                设备管理
              </span>
              <ChevronRightIcon className="w-3 h-3" />
              <span className="text-primary">设备</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* 装饰条 */}
                <div className="w-1 h-7 bg-primary" />
                <h1 className="text-[20px] font-semibold text-foreground tracking-wide">
                  设备列表
                </h1>
                <span className="text-[11.5px] font-mono text-muted-foreground bg-secondary border border-border px-2 py-0.5 rounded-sm tracking-wider">
                  DEVICE.MANAGEMENT
                </span>
              </div>

              {/* 数据概览 */}
              <div className="flex items-center gap-6 text-[12px]">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground tracking-wide">总设备</span>
                  <span className="text-foreground font-semibold font-mono">3,208</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground tracking-wide">活跃率</span>
                  <span className="text-success font-semibold font-mono">88.7%</span>
                </div>
              </div>
            </div>
          </div>

          {/* 过滤和搜索栏 */}
          <FilterBar viewMode={viewMode} onViewModeChange={setViewMode} />

          {/* 设备列表/网格 */}
          <DeviceGrid viewMode={viewMode} />

          {/* 分页 */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
            <div className="flex items-center gap-2 text-[12px] text-muted-foreground tracking-wide">
              <span className="font-mono">
                显示 <span className="text-foreground font-semibold">1 - 20</span> 条，共{" "}
                <span className="text-foreground font-semibold">3,208</span> 条
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button className="px-2.5 py-1.5 border border-border rounded-sm text-muted-foreground hover:bg-secondary hover:text-primary hover:border-primary/50 transition-all">
                <ChevronLeftIcon className="w-3.5 h-3.5" />
              </button>

              {/* 页码 */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    className={
                      page === 1
                        ? "min-w-[28px] h-7 px-2 bg-primary text-primary-foreground text-[12px] font-medium rounded-sm font-mono"
                        : "min-w-[28px] h-7 px-2 border border-border text-foreground text-[12px] hover:bg-secondary hover:border-primary/50 rounded-sm font-mono transition-all"
                    }
                  >
                    {page}
                  </button>
                ))}
                <span className="px-1 text-muted-foreground">...</span>
                <button className="min-w-[28px] h-7 px-2 border border-border text-foreground text-[12px] hover:bg-secondary hover:border-primary/50 rounded-sm font-mono transition-all">
                  161
                </button>
              </div>

              <button className="px-2.5 py-1.5 border border-border rounded-sm text-muted-foreground hover:bg-secondary hover:text-primary hover:border-primary/50 transition-all">
                <ChevronRightIcon className="w-3.5 h-3.5" />
              </button>

              <select className="bg-card border border-border rounded-sm px-3 py-1.5 text-[12px] text-foreground ml-2 cursor-pointer hover:border-primary/50 focus:outline-none focus:border-primary">
                <option>20 条/页</option>
                <option>50 条/页</option>
                <option>100 条/页</option>
              </select>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function ChevronLeftIcon({ className }: { className?: string }) {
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
        d="M15 19l-7-7 7-7"
      />
    </svg>
  );
}

function ChevronRightIcon({ className }: { className?: string }) {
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
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}
