import { BusinessDirectoryView } from "@/components/directory/BusinessDirectoryView";

export default function StartupsPage() {
  return (
    <BusinessDirectoryView
      title="Startups"
      subtitle="High-growth ventures — funding stages from pre-seed to Series B and beyond."
      preset="startup"
    />
  );
}
