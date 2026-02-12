import { AppLayout } from "@/components/app-layout"

export default function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { projectId: string }
}) {
  return <AppLayout>{children}</AppLayout>
}
