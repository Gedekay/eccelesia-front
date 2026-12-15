import { AdminConsole } from "@/views/admin-console";

export function generateStaticParams() {
  return ["site", "content", "events", "community", "finance", "messages", "media", "settings", "access", "schedules", "leadership", "membership", "appointments", "prayer", "domains", "subscriptions", "notifications", "privacy", "operations", "quality"].map((section) => ({ section }));
}

export default async function AdminSectionPage({ params }: PageProps<"/admin/[section]">) {
  const { section } = await params;
  return <AdminConsole section={section} />;
}
