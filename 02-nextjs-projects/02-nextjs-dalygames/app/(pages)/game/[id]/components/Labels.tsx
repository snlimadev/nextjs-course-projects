export function Labels({ names }: { names: string[] }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {names.map((name, index) => (
        <div
          key={index}
          className="grow sm:grow-0 py-1 px-3 bg-slate-200 text-black
            text-center rounded-lg hover:font-bold duration-200"
        >
          {name}
        </div>
      ))}
    </div>
  );
}