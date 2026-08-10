export default function Footer() {
  return (
    <footer className="bg-[#0D0D12] dark:bg-[#0D0D12] border-t border-[#1E1E2A] py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono-custom text-xs text-white">
          © 2026 Md. Mehadi Hasan. Built with Next.js & Tailwind CSS.
        </p>
        <p className="font-mono-custom text-xs text-white">
          Dhaka, Bangladesh 🇧🇩
        </p>
      </div>
    </footer>
  );
}
