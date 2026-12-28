type ClaimModalProps = {
  shopName: string
  onClose: () => void
}

export function ClaimModal({ shopName, onClose }: ClaimModalProps) {
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-navy/55 p-4 sm:items-center"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="claim-preview-title"
        data-testid="claim-preview-modal"
        className="w-full max-w-lg rounded-2xl border border-line bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
          Opening soon
        </p>
        <h2 id="claim-preview-title" className="mt-2 text-xl font-semibold text-ink">
          Claim / Verify Your Score
        </h2>
        <p className="mt-3 text-sm leading-6 text-muted">
          Verification requests for{' '}
          <span className="font-medium text-ink">{shopName}</span> are opening
          soon. This notice does not submit a form, send email, or charge
          anything. Claiming a listing and sending proof to close{' '}
          <span className="font-semibold text-ink">NEEDS VERIFICATION</span> gaps
          stays free.
        </p>
        <button
          type="button"
          className="mt-5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-2"
          onClick={onClose}
        >
          Close notice
        </button>
      </div>
    </div>
  )
}
