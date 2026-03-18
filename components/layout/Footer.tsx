export function Footer() {
  return (
    <footer className="border-t border-[#E4E2DC] mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#9B9890]">
          © {new Date().getFullYear()} SalaryScope. Tax data is approximate — always consult a tax professional.
        </p>
        <div className="flex items-center gap-6">
          <span className="text-sm text-[#9B9890]">
            FX rates updated daily
          </span>
        </div>
      </div>
    </footer>
  )
}
