export default function StationTabs({ active, onChange }: { active: number; onChange: (n:number)=>void }) {
  return (
    <div className="flex gap-2">
      {[1,2,3].map(s => (
        <button
          key={s}
          onClick={() => onChange(s)}
          className={`px-4 py-2 rounded-t-lg ${active===s ? "bg-white border-b-0 shadow" : "bg-gray-200"}`}
        >
          Station {s}
        </button>
      ))}
    </div>
  );
}
