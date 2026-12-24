import assert from 'assert'

const { nextPaymentNumber, derivePaymentStatus } = await import('./src/modules/invoicing/invoice.routes.js')

// V77: highest existing suffix + 1, never count + 1.
assert.equal(nextPaymentNumber('001/INV/OSB/X/2026', []), 'PAY-001/INV/OSB/X/2026-001')
assert.equal(
  nextPaymentNumber('001/INV/OSB/X/2026', ['PAY-001/INV/OSB/X/2026-001', 'PAY-001/INV/OSB/X/2026-002']),
  'PAY-001/INV/OSB/X/2026-003',
)
// middle deleted: 001 and 003 survive -> next must be 004, not 003 (collision).
assert.equal(
  nextPaymentNumber('001/INV/OSB/X/2026', ['PAY-001/INV/OSB/X/2026-001', 'PAY-001/INV/OSB/X/2026-003']),
  'PAY-001/INV/OSB/X/2026-004',
)
// largest deleted: 001 and 002 survive (003 was max, deleted) -> 003 reused is correct (no collision).
assert.equal(
  nextPaymentNumber('001/INV/OSB/X/2026', ['PAY-001/INV/OSB/X/2026-001', 'PAY-001/INV/OSB/X/2026-002']),
  'PAY-001/INV/OSB/X/2026-003',
)
// legacy non-parsing suffix -> fallback count + 1.
assert.equal(
  nextPaymentNumber('001/INV/OSB/X/2026', ['PAY-001/INV/OSB/X/2026-LAMA']),
  'PAY-001/INV/OSB/X/2026-002',
)

// V77: status recompute along the one-way lifecycle.
assert.deepEqual(derivePaymentStatus(1000, 1000, 'partial'), { status: 'paid', clearPaidAt: false })
assert.deepEqual(derivePaymentStatus(1000, 500, 'paid'), { status: 'partial', clearPaidAt: true })
assert.deepEqual(derivePaymentStatus(1000, 0, 'partial'), { status: 'sent', clearPaidAt: true })
assert.deepEqual(derivePaymentStatus(1000, 0, 'paid'), { status: 'sent', clearPaidAt: true })
// draft never steps back to draft-with-no-payments as sent if it was never advanced? draft stays draft.
assert.deepEqual(derivePaymentStatus(1000, 0, 'draft'), { status: 'draft', clearPaidAt: true })

console.log('payment-history-check: ok')
