import Icon from "@/components/ui/Icon";

export default function EmailSuccess() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start gap-3 p-4 mb-5 rounded-2xl bg-[#15803d]/8 border border-[#15803d]/25"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-[#15803d]/20 flex items-center justify-center mt-0.5 shadow-sm">
        <Icon
          icon="lucide:check-circle-2"
          className="w-4 h-4 text-[#15803d]"
          aria-hidden="true"
        />
      </div>
      <div>
        <p className="font-semibold text-[#15803d] text-sm">Message sent!</p>
        <p className="text-sm text-[#5f5f63] mt-0.5">
          Thanks for reaching out. I&apos;ll get back to you shortly.
        </p>
      </div>
    </div>
  );
}
