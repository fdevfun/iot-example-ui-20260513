"use client";

import { cn } from "@/lib/utils";

interface Device {
  id: string;
  name: string;
  type: string;
  productName: string;
  status: "online" | "offline";
  location: string;
  deviceId: string;
}

const devices: Device[] = [
  { id: "1", name: "山西209车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-209-A0F2" },
  { id: "2", name: "山西319车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-319-B4E1" },
  { id: "3", name: "山西38车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-038-C7D3" },
  { id: "4", name: "山西389车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-389-D2A8" },
  { id: "5", name: "山西419车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-419-E5B6" },
  { id: "6", name: "山西426车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-426-F8C9" },
  { id: "7", name: "山西66车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-066-A1D4" },
  { id: "8", name: "山西205车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-205-B3E7" },
  { id: "9", name: "山西309车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-309-C6F2" },
  { id: "10", name: "山西109车", type: "直连设备", productName: "山西氢电两轮车", status: "offline", location: "山西", deviceId: "SX-109-D9A5" },
  { id: "11", name: "成都3027车", type: "直连设备", productName: "成都氢电两轮车", status: "online", location: "成都", deviceId: "CD-3027-E2B8" },
  { id: "12", name: "成都226车", type: "直连设备", productName: "成都氢电两轮车", status: "online", location: "成都", deviceId: "CD-226-F5C1" },
];

interface DeviceGridProps {
  viewMode: "grid" | "list";
}

export function DeviceGrid({ viewMode }: DeviceGridProps) {
  if (viewMode === "list") {
    return <DeviceList devices={devices} />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {devices.map((device) => (
        <DeviceCard key={device.id} device={device} />
      ))}
    </div>
  );
}

function DeviceCard({ device }: { device: Device }) {
  const isOnline = device.status === "online";

  return (
    <div className="group relative bg-card border border-border rounded-sm overflow-hidden hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all duration-200">
      {/* 状态指示色条 */}
      <div
        className={cn(
          "absolute top-0 left-0 right-0 h-0.5",
          isOnline ? "bg-success" : "bg-destructive/60"
        )}
      />

      {/* 卡片头部 - 设备可视化区域 */}
      <div
        className={cn(
          "relative h-24 flex items-center justify-center overflow-hidden border-b border-border",
          isOnline
            ? "bg-gradient-to-br from-primary/5 via-info/5 to-success/5"
            : "bg-gradient-to-br from-secondary to-secondary/40"
        )}
      >
        {/* 科技网格背景 */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* 对角线装饰 */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* 设备图标 + 角标 */}
        <div className="relative z-10">
          <div
            className={cn(
              "w-14 h-14 bg-card border-2 flex items-center justify-center transition-all duration-200 group-hover:scale-105",
              isOnline ? "border-primary/40" : "border-border"
            )}
          >
            <ScooterIcon
              className={cn(
                "w-7 h-7",
                isOnline ? "text-primary" : "text-muted-foreground"
              )}
            />
            {/* 四角装饰 */}
            <div className={cn("absolute -top-px -left-px w-2 h-2 border-t-2 border-l-2", isOnline ? "border-primary" : "border-muted-foreground/40")} />
            <div className={cn("absolute -top-px -right-px w-2 h-2 border-t-2 border-r-2", isOnline ? "border-primary" : "border-muted-foreground/40")} />
            <div className={cn("absolute -bottom-px -left-px w-2 h-2 border-b-2 border-l-2", isOnline ? "border-primary" : "border-muted-foreground/40")} />
            <div className={cn("absolute -bottom-px -right-px w-2 h-2 border-b-2 border-r-2", isOnline ? "border-primary" : "border-muted-foreground/40")} />
          </div>
        </div>

        {/* 状态标签 - 右上角 */}
        <div
          className={cn(
            "absolute top-2 right-2 flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-[10.5px] font-medium tracking-wider border",
            isOnline
              ? "bg-success/10 text-success border-success/30"
              : "bg-destructive/10 text-destructive border-destructive/30"
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              isOnline ? "bg-success animate-pulse" : "bg-destructive"
            )}
          />
          {isOnline ? "ONLINE" : "OFFLINE"}
        </div>

        {/* 设备ID - 左上角 */}
        <div className="absolute top-2 left-2 text-[10px] font-mono text-muted-foreground tracking-wider">
          {device.deviceId}
        </div>
      </div>

      {/* 卡片内容 */}
      <div className="p-3.5 space-y-3">
        {/* 设备名称 */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-[14px] text-foreground tracking-wide truncate">
            {device.name}
          </h3>
          <span className="text-[10px] font-mono text-muted-foreground bg-secondary px-1.5 py-0.5 rounded-sm">
            {device.location}
          </span>
        </div>

        {/* 设备信息 */}
        <div className="grid grid-cols-2 gap-2 py-2 border-y border-border/60">
          <div>
            <p className="text-[10.5px] text-muted-foreground mb-0.5 tracking-wider uppercase">
              设备类型
            </p>
            <p className="text-[12.5px] text-foreground font-medium">
              {device.type}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] text-muted-foreground mb-0.5 tracking-wider uppercase">
              产品名称
            </p>
            <p className="text-[12.5px] text-foreground font-medium truncate">
              {device.productName}
            </p>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center gap-1.5">
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-sm text-[12px] text-primary border border-border hover:bg-primary/10 hover:border-primary/40 transition-all">
            <EditIcon className="w-3.5 h-3.5" />
            编辑
          </button>
          <button className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-sm text-[12px] text-warning border border-border hover:bg-warning/10 hover:border-warning/40 transition-all">
            <BanIcon className="w-3.5 h-3.5" />
            禁用
          </button>
          <button
            className="p-1.5 rounded-sm text-muted-foreground border border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/40 transition-all"
            aria-label="删除"
          >
            <TrashIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function DeviceList({ devices }: { devices: Device[] }) {
  return (
    <div className="bg-card border border-border rounded-sm overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-secondary">
            <th className="text-left py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              设备名称
            </th>
            <th className="text-left py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              设备 ID
            </th>
            <th className="text-left py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              状态
            </th>
            <th className="text-left py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              设备类型
            </th>
            <th className="text-left py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              产品名称
            </th>
            <th className="text-right py-3 px-5 text-[11.5px] font-medium text-muted-foreground tracking-wider uppercase">
              操作
            </th>
          </tr>
        </thead>
        <tbody>
          {devices.map((device, index) => (
            <tr
              key={device.id}
              className={cn(
                "border-b border-border hover:bg-secondary/40 transition-colors",
                index === devices.length - 1 && "border-b-0"
              )}
            >
              <td className="py-3 px-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-secondary border border-border rounded-sm flex items-center justify-center">
                    <ScooterIcon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-[13px] text-foreground">
                    {device.name}
                  </span>
                </div>
              </td>
              <td className="py-3 px-5 text-[12px] font-mono text-muted-foreground tracking-wider">
                {device.deviceId}
              </td>
              <td className="py-3 px-5">
                <div
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-[11px] font-medium border tracking-wider",
                    device.status === "online"
                      ? "bg-success/10 text-success border-success/30"
                      : "bg-destructive/10 text-destructive border-destructive/30"
                  )}
                >
                  <span
                    className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      device.status === "online"
                        ? "bg-success animate-pulse"
                        : "bg-destructive"
                    )}
                  />
                  {device.status === "online" ? "ONLINE" : "OFFLINE"}
                </div>
              </td>
              <td className="py-3 px-5 text-[12.5px] text-foreground">
                {device.type}
              </td>
              <td className="py-3 px-5 text-[12.5px] text-foreground">
                {device.productName}
              </td>
              <td className="py-3 px-5">
                <div className="flex items-center justify-end gap-1">
                  <button className="p-1.5 rounded-sm text-primary hover:bg-primary/10 transition-colors">
                    <EditIcon className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-sm text-warning hover:bg-warning/10 transition-colors">
                    <BanIcon className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Icons
function ScooterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
      <circle cx="6" cy="17" r="3" strokeLinecap="round" />
      <circle cx="18" cy="17" r="3" strokeLinecap="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17h6m-3-13l3 3v6m-6 4l-3-7h6" />
      <circle cx="15" cy="4" r="1" fill="currentColor" />
    </svg>
  );
}

function EditIcon({ className }: { className?: string }) {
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
        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
      />
    </svg>
  );
}

function BanIcon({ className }: { className?: string }) {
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
        d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
      />
    </svg>
  );
}

function TrashIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
      />
    </svg>
  );
}
