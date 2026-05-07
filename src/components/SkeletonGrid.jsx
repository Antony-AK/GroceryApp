export default function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="rounded-[1.75rem] border border-slate-100 bg-white p-3 shadow-sm">
          <div className="skeleton aspect-square rounded-[1.35rem]" />
          <div className="mt-3 h-3 w-16 rounded-full skeleton" />
          <div className="mt-2 h-4 w-24 rounded-full skeleton" />
          <div className="mt-4 flex justify-between">
            <div className="h-5 w-12 rounded-full skeleton" />
            <div className="h-8 w-16 rounded-full skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}
