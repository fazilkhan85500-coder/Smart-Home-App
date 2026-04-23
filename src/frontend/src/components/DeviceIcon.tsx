import { cn } from "@/lib/utils";
import {
  AirVent,
  Camera,
  Coffee,
  Droplets,
  Fan,
  Lightbulb,
  Lock,
  Shield,
  Thermometer,
  Tv2,
  WashingMachine,
  Wind,
  Zap,
} from "lucide-react";
import type { DeviceType } from "../types";

interface DeviceIconProps {
  type: DeviceType;
  name?: string;
  isOn: boolean;
  className?: string;
  size?: number;
}

function resolveIcon(type: DeviceType, name = "") {
  const n = name.toLowerCase();
  if (type === "light") return Lightbulb;
  if (type === "fan") {
    if (n.includes("ceiling") || n.includes("exhaust")) return Fan;
    return Wind;
  }
  if (type === "security") {
    if (n.includes("camera")) return Camera;
    if (n.includes("lock") || n.includes("door")) return Lock;
    return Shield;
  }
  // appliance
  if (n.includes("tv") || n.includes("television")) return Tv2;
  if (n.includes("coffee") || n.includes("maker")) return Coffee;
  if (n.includes("ac") || n.includes("air con") || n.includes("conditioner"))
    return AirVent;
  if (n.includes("humid")) return Droplets;
  if (n.includes("therm") || n.includes("heater")) return Thermometer;
  if (n.includes("wash") || n.includes("laundry") || n.includes("dryer"))
    return WashingMachine;
  if (n.includes("purif")) return AirVent;
  return Zap;
}

// Active icon colors per device type — matches design token palette
const ACTIVE_COLOR: Record<DeviceType, string> = {
  light: "text-amber-500",
  fan: "text-sky-500",
  appliance: "text-emerald-500",
  security: "text-violet-500",
};

export function DeviceIcon({
  type,
  name,
  isOn,
  className,
  size = 24,
}: DeviceIconProps) {
  const Icon = resolveIcon(type, name);
  return (
    <Icon
      size={size}
      className={cn(
        "transition-colors duration-300",
        isOn ? ACTIVE_COLOR[type] : "text-muted-foreground/40",
        className,
      )}
      aria-hidden="true"
    />
  );
}
