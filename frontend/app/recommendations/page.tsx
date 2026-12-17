import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import RecommendationsList from "@/components/RecommendationsList";
import { fetchRecommendations } from "@/lib/recommendationsApi";
import { setRecommendationStatus } from "./actions";

const TABS = [
  { key: "", label: "All" },
  { key: "To Review", label: "To review" },
  { key: "Accepted", label: "Accepted" },
  { key: "Dismissed", label: "Dismissed" },
];

function matchesTab(recStatus: string, tabKey: string): boolean {
  if (!tabKey) return true;
  if (tabKey === "To Review" || tabKey === "New") {
    return recStatus === "To Review" || recStatus === "New";
  }
  return recStatus === tabKey;
}

export default async function RecommendationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status = "" } = await searchParams;
  const activeTab = status === "New" ? "To Review" : status;
  const all = await fetchRecommendations();

  const count = (key: string) => all.filter((r) => matchesTab(r.status, key)).length;
  const visible = activeTab ? all.filter((r) => matchesTab(r.status, activeTab)) : all;

  return (
    <DashboardLayout role="ceo" title="AI Recommendations" subtitle="Evidence-backed suggestions for review — you decide">
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <Link
              key={tab.key || "all"}
              href={tab.key ? `/recommendations?status=${encodeURIComponent(tab.key)}` : "/recommendations"}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand/30 ${
                active
                  ? "border-brand bg-brand-subtle text-ink font-semibold"
                  : "border-border text-muted hover:text-ink hover:border-border-hover bg-surface"
              }`}
            >
              {tab.label} <span className={active ? "text-brand font-bold" : "text-muted/70"}>{count(tab.key)}</span>
            </Link>
          );
        })}
      </div>

      <RecommendationsList recommendations={visible} setStatus={setRecommendationStatus} />
    </DashboardLayout>
  );
}
