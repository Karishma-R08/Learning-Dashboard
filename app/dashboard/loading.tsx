export default function DashboardLoading() {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      <div className="skeleton rounded-2xl h-44 w-full" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton rounded-2xl h-40" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="skeleton rounded-2xl h-56 lg:col-span-2" />
        <div className="skeleton rounded-2xl h-56" />
      </div>
    </div>
  );
}