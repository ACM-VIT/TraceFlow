export default function ArrayBox({ value, index, prefix }) {
  return (
    <div
      id={`${prefix}-${index}`}
      className="w-12 h-12 bg-slate-700 text-white flex items-center justify-center rounded shadow"
    >
      {value}
    </div>
  );
}
