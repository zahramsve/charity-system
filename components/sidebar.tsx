"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LayoutDashboard, Users, Heart, CreditCard, FileText, Settings, User, RefreshCw } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const sidebarItems = [
  {
    title: "داشبورد",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "کاربران",
    href: "/users",
    icon: Users,
  },
  {
    title: "حمایت ها",
    href: "/donations",
    icon: Heart,
  },
  {
    title: "حمایت دوره‌ای",
    href: "/donations/periodic",
    icon: RefreshCw,
  },
  {
    title: "تراکنش ها",
    href: "/transactions",
    icon: CreditCard,
  },
  {
    title: "گزارش ها",
    href: "/reports",
    icon: FileText,
  },
  {
    title: "پروفایل کاربر",
    href: "/profile",
    icon: User,
  },
  {
    title: "تنظیمات",
    href: "/settings",
    icon: Settings,
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col bg-card border-l border-border">
      <div className="flex h-16 items-center justify-center border-b border-border">
        <h2 className="text-lg font-semibold text-primary">سیستم خیریه</h2>
      </div>
      <ScrollArea className="flex-1 p-4">
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Button
                key={item.href}
                asChild
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 text-right",
                  isActive && "bg-primary text-primary-foreground",
                )}
              >
                <Link href={item.href} aria-current={isActive ? "page" : undefined}>
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              </Button>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}
