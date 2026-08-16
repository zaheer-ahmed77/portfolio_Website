import Icon from "@/components/ui/Icon";

export default function EmailSuccess() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start gap-3 p-4 mb-5 rounded-xl bg-emerald-500/10 border border-emerald-500/25"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center mt-0.5">
        <Icon icon="lucide:check-circle-2" className="w-4 h-4 text-emerald-400" />
      </div>
      <div>
        <p className="font-semibold text-emerald-400 text-sm">Message sent!</p>
        <p className="text-sm text-[#64748B] mt-0.5">
          Thanks for reaching out. I&apos;ll get back to you shortly.
        </p>
      </div>
    </div>
  );
}
