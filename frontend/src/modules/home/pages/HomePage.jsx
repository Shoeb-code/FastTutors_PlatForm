import SectionRenderer from "../../../components/sections/SectionRenderer";
import { usePageContent } from "../../../hooks/usePageContent";

export default function HomePage() {
  const { content } = usePageContent("home");

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <SectionRenderer sections={content?.sections || []} />
    </div>
  );
}
