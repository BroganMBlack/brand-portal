import GuidelinesSidebar from "@/components/guidelines/GuidelinesSidebar";

export default function GuidelinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <aside className="hidden w-52 shrink-0 border-r border-gray-100 lg:block">
        <GuidelinesSidebar />
      </aside>
      <div className="min-w-0 flex-1 px-8 pb-32 pt-12 lg:px-16">
        {children}
      </div>
    </div>
  );
}
