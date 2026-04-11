export function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-sm">TE</div>
      <div>
        <div className="text-xl font-bold tracking-tight">
          <span className="text-zinc-900">Talent </span>
          <span className="text-brand-700">Enhancer</span>
        </div>
        <div className="text-xs text-zinc-500">Role-based responsive learning platform</div>
      </div>
    </div>
  );
}
