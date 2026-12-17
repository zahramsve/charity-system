import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Save } from "lucide-react"

const settings = {
  charityName: "سیستم خیریه",
  contactEmail: "info@example.com",
  contactPhone: "02112345678",
  currency: "تومان",
}

export default function SettingsPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <main className="flex-1 overflow-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">تنظیمات</h1>
          <p className="text-muted-foreground text-lg">تنظیمات کلی سیستم خیریه</p>
        </div>

        <Card className="shadow-sm max-w-3xl">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-semibold">اطلاعات خیریه</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="charityName" className="text-sm font-medium">
                    نام خیریه
                  </Label>
                  <Input id="charityName" defaultValue={settings.charityName} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="currency" className="text-sm font-medium">
                    واحد پول
                  </Label>
                  <Input id="currency" defaultValue={settings.currency} className="mt-1" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contactEmail" className="text-sm font-medium">
                    ایمیل تماس
                  </Label>
                  <Input id="contactEmail" type="email" defaultValue={settings.contactEmail} className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="contactPhone" className="text-sm font-medium">
                    تلفن تماس
                  </Label>
                  <Input id="contactPhone" defaultValue={settings.contactPhone} className="mt-1" />
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <Button className="gap-2">
              <Save className="h-4 w-4" />
              ذخیره تنظیمات
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
