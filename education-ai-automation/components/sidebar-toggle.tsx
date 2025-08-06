'use client'

import { Button } from '@/components/ui/button'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { PanelLeft } from 'lucide-react'

export function SidebarToggle() {
  return (
    <SidebarTrigger asChild>
      <Button variant="ghost" size="sm">
        <PanelLeft className="h-4 w-4" />
        <span className="sr-only">Toggle Sidebar</span>
      </Button>
    </SidebarTrigger>
  )
}
