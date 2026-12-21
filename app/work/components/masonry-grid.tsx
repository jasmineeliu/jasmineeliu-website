export default function MasonryGrid({
  children,
}: {
  children: React.ReactNode[];
}) {
  return (
    <div className="w-full columns-2 gap-4">
      {children.map((work, index) => (
        <div key={index} className="mb-4 break-inside-avoid">
          {work}
        </div>
      ))}
    </div>
  );
}