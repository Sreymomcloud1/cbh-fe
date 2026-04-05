import { BusinessDirectoryView } from "@/components/directory/BusinessDirectoryView";

export default function CompaniesPage() {
  return (
    <BusinessDirectoryView
      title="Companies"
      subtitle="Larger organizations and established operators on the platform."
      preset="company"
    />
  );
}
