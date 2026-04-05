import { BusinessDirectoryView } from "@/components/directory/BusinessDirectoryView";

export default function BusinessesPage() {
  return (
    <BusinessDirectoryView
      title="Explore Local Businesses"
      subtitle="SMEs, startups, and companies across Cambodia — filter by location, eco score, bulk capacity, and verification."
      preset="all"
    />
  );
}
