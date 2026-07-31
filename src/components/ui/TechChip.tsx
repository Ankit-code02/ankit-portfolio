type Props = {
  label: string;
};

export default function TechChip({ label }: Props) {
  return (
    <div className="rounded-full border border-white/10 bg-[#151515] px-4 py-2 text-sm text-white/80">
      {label}
    </div>
  );
}