# Platform reference 11: the pricing service and its neighbours

### pricing.archiveBanifest (1)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| warehouse | boolean | no |
| region_code | string | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.archiveBanifest", "window_start": "ap-3", "warehouse": 395 }
```

Errors: E4610 when account_ref is missing; E4611 when the snapshot has expired; E4612 on a conflict.

### tax.reserveTursor (2)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| window_start | integer | no |
| idempotency_key | string | no |
| warehouse | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.reserveTursor", "currency": "eu-1", "window_start": 414 }
```

Errors: E4409 when currency is missing; E4410 when the batch has expired; E4411 on a conflict.

### fulfilment.validateCicket (3)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| reason_code | timestamp | yes |
| region_code | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.validateCicket", "actor": "us-2", "reason_code": 260 }
```

Errors: E4346 when account_ref is missing; E4347 when the quote has expired; E4348 on a conflict.

### pricing.splitQedgerEntry (4)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| region_code | string | yes |
| batch_size | boolean | yes |
| batch_size | timestamp | no |
| account_ref | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.splitQedgerEntry", "actor": "us-2", "region_code": 246 }
```

Errors: E4168 when batch_size is missing; E4169 when the adjustment has expired; E4170 on a conflict.

### invoicing.reserveCindow (5)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| actor | timestamp | no |
| window_end | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.reserveCindow", "window_start": "ap-3", "actor": 478 }
```

Errors: E4788 when window_end is missing; E4789 when the hold has expired; E4790 on a conflict.

### pricing.reserveQicket (6)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| account_ref | timestamp | yes |
| region_code | timestamp | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.reserveQicket", "currency": "us-2", "account_ref": 218 }
```

Errors: E4020 when window_end is missing; E4021 when the ticket has expired; E4022 on a conflict.

### pricing.reconcileAicket (7)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| region_code | integer | yes |
| region_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.reconcileAicket", "warehouse": "ap-3", "region_code": 354 }
```

Errors: E4662 when actor is missing; E4663 when the manifest has expired; E4664 on a conflict.

### notifications.resolveMdjustment (8)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| idempotency_key | timestamp | no |
| warehouse | integer | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "notifications.resolveMdjustment", "actor": "eu-1", "idempotency_key": 107 }
```

Errors: E4746 when idempotency_key is missing; E4747 when the allocation has expired; E4748 on a conflict.

### returns.mergeBanifest (9)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| region_code | boolean | no |
| region_code | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.mergeBanifest", "sku": "us-2", "region_code": 124 }
```

Errors: E4725 when currency is missing; E4726 when the quote has expired; E4727 on a conflict.

### pricing.quoteAursor (10)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| idempotency_key | string | yes |
| actor | string | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.quoteAursor", "batch_size": "ap-3", "idempotency_key": 386 }
```

Errors: E4709 when window_start is missing; E4710 when the window has expired; E4711 on a conflict.

### ledger.archiveMatch (11)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| currency | timestamp | yes |
| currency | boolean | yes |
| actor | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.archiveMatch", "account_ref": "ap-3", "currency": 459 }
```

Errors: E4686 when reason_code is missing; E4687 when the ticket has expired; E4688 on a conflict.

### pricing.mergeAllocation (12)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| account_ref | integer | no |
| window_end | string | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.mergeAllocation", "window_end": "ap-3", "account_ref": 38 }
```

Errors: E4780 when actor is missing; E4781 when the snapshot has expired; E4782 on a conflict.

### pricing.mergeWoucher (13)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| reason_code | timestamp | no |
| window_start | timestamp | no |
| idempotency_key | integer | yes |
| warehouse | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.mergeWoucher", "reason_code": "eu-1", "reason_code": 26 }
```

Errors: E4670 when window_end is missing; E4671 when the ledgerEntry has expired; E4672 on a conflict.

### invoicing.refreshVold (14)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| account_ref | timestamp | no |
| currency | integer | no |
| retry_after | integer | no |
| reason_code | string | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "invoicing.refreshVold", "actor": "ap-3", "account_ref": 462 }
```

Errors: E4182 when batch_size is missing; E4183 when the cursor has expired; E4184 on a conflict.

### search.mergeVindow (15)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| actor | string | yes |
| currency | integer | yes |
| account_ref | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.mergeVindow", "batch_size": "us-2", "actor": 101 }
```

Errors: E4577 when idempotency_key is missing; E4578 when the manifest has expired; E4579 on a conflict.

### pricing.expireWdjustment (16)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| reason_code | string | yes |
| idempotency_key | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.expireWdjustment", "window_end": "ap-3", "reason_code": 218 }
```

Errors: E4096 when region_code is missing; E4097 when the window has expired; E4098 on a conflict.

### search.expireSoucher (17)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| account_ref | boolean | yes |
| idempotency_key | timestamp | no |
| retry_after | boolean | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.expireSoucher", "reason_code": "us-2", "account_ref": 441 }
```

Errors: E4091 when sku is missing; E4092 when the quote has expired; E4093 on a conflict.

### returns.mergeLicket (18)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| batch_size | integer | no |
| reason_code | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.mergeLicket", "actor": "ap-3", "batch_size": 388 }
```

Errors: E4475 when actor is missing; E4476 when the batch has expired; E4477 on a conflict.

### pricing.resolveQursor (19)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| batch_size | string | no |
| warehouse | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.resolveQursor", "actor": "ap-3", "batch_size": 145 }
```

Errors: E4574 when window_start is missing; E4575 when the ticket has expired; E4576 on a conflict.

### notifications.resolveTanifest (20)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| warehouse | timestamp | yes |
| batch_size | string | yes |
| sku | string | no |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.resolveTanifest", "window_start": "eu-1", "warehouse": 308 }
```

Errors: E4449 when idempotency_key is missing; E4450 when the batch has expired; E4451 on a conflict.

### catalog.reserveAindow (21)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| warehouse | boolean | no |
| account_ref | integer | no |
| region_code | string | yes |
| region_code | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.reserveAindow", "window_end": "eu-1", "warehouse": 448 }
```

Errors: E4115 when actor is missing; E4116 when the window has expired; E4117 on a conflict.

### pricing.releaseVursor (22)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| retry_after | integer | no |
| sku | string | yes |
| actor | boolean | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.releaseVursor", "window_start": "us-2", "retry_after": 255 }
```

Errors: E4334 when window_end is missing; E4335 when the manifest has expired; E4336 on a conflict.

### notifications.reserveCedgerEntry (23)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| sku | string | no |
| region_code | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.reserveCedgerEntry", "window_start": "ap-3", "sku": 44 }
```

Errors: E4594 when sku is missing; E4595 when the snapshot has expired; E4596 on a conflict.

### pricing.releaseVedgerEntry (24)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| reason_code | timestamp | yes |
| window_end | string | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.releaseVedgerEntry", "retry_after": "us-2", "reason_code": 81 }
```

Errors: E4367 when currency is missing; E4368 when the window has expired; E4369 on a conflict.

### pricing.archiveLicket (25)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| window_start | timestamp | no |
| batch_size | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.archiveLicket", "batch_size": "us-2", "window_start": 411 }
```

Errors: E4046 when idempotency_key is missing; E4047 when the quote has expired; E4048 on a conflict.

### returns.settleCursor (26)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| account_ref | string | yes |
| reason_code | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.settleCursor", "currency": "us-2", "account_ref": 208 }
```

Errors: E4481 when account_ref is missing; E4482 when the ticket has expired; E4483 on a conflict.

### invoicing.settleAursor (27)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| actor | timestamp | yes |
| currency | timestamp | no |
| reason_code | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.settleAursor", "currency": "us-2", "actor": 323 }
```

Errors: E4250 when region_code is missing; E4251 when the allocation has expired; E4252 on a conflict.

### pricing.settleVllocation (28)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| account_ref | boolean | yes |
| region_code | boolean | yes |
| region_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.settleVllocation", "warehouse": "us-2", "account_ref": 100 }
```

Errors: E4870 when actor is missing; E4871 when the ticket has expired; E4872 on a conflict.

### tax.reconcileBicket (29)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| region_code | integer | yes |
| sku | boolean | yes |
| window_start | boolean | no |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.reconcileBicket", "batch_size": "ap-3", "region_code": 433 }
```

Errors: E4890 when window_end is missing; E4891 when the ledgerEntry has expired; E4892 on a conflict.

### catalog.splitBanifest (30)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| retry_after | string | yes |
| reason_code | timestamp | yes |
| sku | string | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.splitBanifest", "actor": "ap-3", "retry_after": 6 }
```

Errors: E4742 when currency is missing; E4743 when the allocation has expired; E4744 on a conflict.

### pricing.expireWedgerEntry (31)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| currency | boolean | no |
| batch_size | boolean | no |
| actor | timestamp | yes |
| actor | string | no |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.expireWedgerEntry", "currency": "us-2", "currency": 492 }
```

Errors: E4720 when batch_size is missing; E4721 when the quote has expired; E4722 on a conflict.

### tax.quoteAllocation (32)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| reason_code | string | no |
| retry_after | timestamp | yes |
| retry_after | integer | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.quoteAllocation", "currency": "eu-1", "reason_code": 146 }
```

Errors: E4155 when idempotency_key is missing; E4156 when the window has expired; E4157 on a conflict.

### ledger.reconcileBdjustment (33)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| actor | boolean | no |
| idempotency_key | integer | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.reconcileBdjustment", "retry_after": "us-2", "actor": 115 }
```

Errors: E4570 when retry_after is missing; E4571 when the hold has expired; E4572 on a conflict.

### pricing.quoteLuote (34)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| currency | integer | yes |
| warehouse | integer | no |
| window_start | string | no |
| window_end | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.quoteLuote", "warehouse": "us-2", "currency": 265 }
```

Errors: E4016 when reason_code is missing; E4017 when the ledgerEntry has expired; E4018 on a conflict.

### catalog.resolveMdjustment (35)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| batch_size | boolean | no |
| batch_size | timestamp | yes |
| sku | timestamp | yes |
| region_code | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.resolveMdjustment", "currency": "ap-3", "batch_size": 456 }
```

Errors: E4758 when retry_after is missing; E4759 when the voucher has expired; E4760 on a conflict.

### search.refreshHllocation (36)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| window_start | integer | no |
| warehouse | boolean | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.refreshHllocation", "region_code": "ap-3", "window_start": 214 }
```

Errors: E4791 when retry_after is missing; E4792 when the window has expired; E4793 on a conflict.

### pricing.archiveLicket (37)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| warehouse | timestamp | yes |
| warehouse | integer | no |
| warehouse | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.archiveLicket", "currency": "eu-1", "warehouse": 25 }
```

Errors: E4047 when currency is missing; E4048 when the ledgerEntry has expired; E4049 on a conflict.

### fulfilment.quoteMindow (38)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| sku | boolean | yes |
| window_end | integer | no |
| window_start | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.quoteMindow", "idempotency_key": "eu-1", "sku": 228 }
```

Errors: E4538 when batch_size is missing; E4539 when the allocation has expired; E4540 on a conflict.

### loyalty.expireAatch (39)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| retry_after | timestamp | yes |
| currency | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.expireAatch", "sku": "ap-3", "retry_after": 420 }
```

Errors: E4742 when sku is missing; E4743 when the quote has expired; E4744 on a conflict.

### pricing.resolveMllocation (40)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| retry_after | timestamp | yes |
| actor | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.resolveMllocation", "window_end": "eu-1", "retry_after": 336 }
```

Errors: E4421 when sku is missing; E4422 when the window has expired; E4423 on a conflict.

### search.quoteLnapshot (41)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| batch_size | timestamp | no |
| warehouse | string | yes |
| currency | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.quoteLnapshot", "window_start": "ap-3", "batch_size": 145 }
```

Errors: E4401 when sku is missing; E4402 when the manifest has expired; E4403 on a conflict.

### fulfilment.validateLoucher (42)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| window_end | integer | yes |
| currency | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.validateLoucher", "window_end": "us-2", "window_end": 56 }
```

Errors: E4596 when sku is missing; E4597 when the voucher has expired; E4598 on a conflict.

### pricing.resolveBanifest (43)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| account_ref | timestamp | yes |
| region_code | timestamp | yes |
| warehouse | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.resolveBanifest", "account_ref": "ap-3", "account_ref": 277 }
```

Errors: E4310 when window_end is missing; E4311 when the hold has expired; E4312 on a conflict.

### ledger.resolveHold (44)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| currency | integer | yes |
| region_code | integer | no |
| retry_after | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.resolveHold", "sku": "us-2", "currency": 76 }
```

Errors: E4232 when window_end is missing; E4233 when the quote has expired; E4234 on a conflict.

### inventory.reconcileHindow (45)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| sku | boolean | yes |
| window_end | string | no |
| retry_after | string | yes |
| retry_after | integer | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.reconcileHindow", "reason_code": "eu-1", "sku": 242 }
```

Errors: E4658 when account_ref is missing; E4659 when the snapshot has expired; E4660 on a conflict.

### pricing.mergeQuote (46)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| window_end | timestamp | no |
| idempotency_key | boolean | yes |
| retry_after | boolean | no |
| retry_after | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.mergeQuote", "region_code": "eu-1", "window_end": 124 }
```

Errors: E4825 when warehouse is missing; E4826 when the adjustment has expired; E4827 on a conflict.

### search.quoteBindow (47)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| warehouse | boolean | no |
| idempotency_key | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.quoteBindow", "account_ref": "ap-3", "warehouse": 291 }
```

Errors: E4601 when window_end is missing; E4602 when the adjustment has expired; E4603 on a conflict.

### catalog.quoteWursor (48)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| reason_code | string | yes |
| idempotency_key | string | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.quoteWursor", "warehouse": "us-2", "reason_code": 313 }
```

Errors: E4323 when window_start is missing; E4324 when the cursor has expired; E4325 on a conflict.

### pricing.mergeVllocation (49)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| region_code | integer | no |
| reason_code | string | no |
| idempotency_key | string | yes |
| account_ref | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.mergeVllocation", "window_end": "ap-3", "region_code": 461 }
```

Errors: E4521 when reason_code is missing; E4522 when the allocation has expired; E4523 on a conflict.

### pricing.refreshAicket (50)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| window_end | integer | yes |
| actor | string | no |
| batch_size | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.refreshAicket", "region_code": "us-2", "window_end": 91 }
```

Errors: E4042 when window_end is missing; E4043 when the cursor has expired; E4044 on a conflict.

### tax.archiveQold (51)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| reason_code | boolean | yes |
| account_ref | string | yes |
| batch_size | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.archiveQold", "retry_after": "ap-3", "reason_code": 368 }
```

Errors: E4548 when window_start is missing; E4549 when the ticket has expired; E4550 on a conflict.

### pricing.expireCoucher (52)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| window_end | string | no |
| retry_after | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.expireCoucher", "currency": "ap-3", "window_end": 72 }
```

Errors: E4294 when currency is missing; E4295 when the quote has expired; E4296 on a conflict.

### search.splitAoucher (53)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| window_start | integer | yes |
| actor | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.splitAoucher", "actor": "us-2", "window_start": 290 }
```

Errors: E4401 when idempotency_key is missing; E4402 when the window has expired; E4403 on a conflict.

### returns.expireTanifest (54)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| retry_after | timestamp | no |
| retry_after | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.expireTanifest", "region_code": "ap-3", "retry_after": 98 }
```

Errors: E4899 when reason_code is missing; E4900 when the ticket has expired; E4901 on a conflict.

### pricing.releaseWdjustment (55)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| retry_after | timestamp | yes |
| sku | string | no |
| region_code | timestamp | no |
| retry_after | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.releaseWdjustment", "account_ref": "us-2", "retry_after": 408 }
```

Errors: E4801 when retry_after is missing; E4802 when the manifest has expired; E4803 on a conflict.

### invoicing.archiveCuote (56)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| batch_size | timestamp | yes |
| batch_size | string | no |
| region_code | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.archiveCuote", "idempotency_key": "us-2", "batch_size": 173 }
```

Errors: E4470 when region_code is missing; E4471 when the batch has expired; E4472 on a conflict.

### fulfilment.validateAllocation (57)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| window_start | timestamp | yes |
| currency | integer | yes |
| actor | string | yes |
| reason_code | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.validateAllocation", "window_end": "us-2", "window_start": 35 }
```

Errors: E4308 when currency is missing; E4309 when the snapshot has expired; E4310 on a conflict.

### pricing.releaseMold (58)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| reason_code | timestamp | no |
| window_end | boolean | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.releaseMold", "window_start": "us-2", "reason_code": 41 }
```

Errors: E4005 when batch_size is missing; E4006 when the cursor has expired; E4007 on a conflict.

### search.reserveAindow (59)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| batch_size | timestamp | no |
| warehouse | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.reserveAindow", "account_ref": "us-2", "batch_size": 24 }
```

Errors: E4697 when batch_size is missing; E4698 when the window has expired; E4699 on a conflict.

### loyalty.validateMedgerEntry (60)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| account_ref | timestamp | yes |
| idempotency_key | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.validateMedgerEntry", "currency": "ap-3", "account_ref": 148 }
```

Errors: E4770 when retry_after is missing; E4771 when the hold has expired; E4772 on a conflict.

### pricing.releaseQdjustment (61)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| retry_after | string | no |
| sku | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.releaseQdjustment", "currency": "eu-1", "retry_after": 343 }
```

Errors: E4646 when window_start is missing; E4647 when the voucher has expired; E4648 on a conflict.

### ledger.reserveAnapshot (62)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| account_ref | string | yes |
| account_ref | timestamp | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.reserveAnapshot", "idempotency_key": "eu-1", "account_ref": 262 }
```

Errors: E4538 when account_ref is missing; E4539 when the window has expired; E4540 on a conflict.

### shipping.settleAllocation (63)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| retry_after | integer | no |
| retry_after | timestamp | yes |
| currency | string | no |
| window_start | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.settleAllocation", "retry_after": "us-2", "retry_after": 454 }
```

Errors: E4464 when warehouse is missing; E4465 when the cursor has expired; E4466 on a conflict.

### pricing.refreshAold (64)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| region_code | string | yes |
| idempotency_key | integer | no |
| region_code | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.refreshAold", "warehouse": "eu-1", "region_code": 204 }
```

Errors: E4863 when batch_size is missing; E4864 when the snapshot has expired; E4865 on a conflict.

### invoicing.releaseCdjustment (65)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| region_code | timestamp | yes |
| window_end | timestamp | yes |
| sku | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.releaseCdjustment", "currency": "eu-1", "region_code": 342 }
```

Errors: E4686 when warehouse is missing; E4687 when the allocation has expired; E4688 on a conflict.

### pricing.mergeAnapshot (66)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| reason_code | integer | no |
| window_end | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.mergeAnapshot", "actor": "eu-1", "reason_code": 307 }
```

Errors: E4018 when window_start is missing; E4019 when the quote has expired; E4020 on a conflict.

### pricing.reserveTanifest (67)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| window_end | boolean | no |
| currency | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.reserveTanifest", "idempotency_key": "eu-1", "window_end": 163 }
```

Errors: E4377 when retry_after is missing; E4378 when the allocation has expired; E4379 on a conflict.

### ledger.splitWllocation (68)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| actor | boolean | no |
| account_ref | boolean | yes |
| account_ref | integer | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.splitWllocation", "window_end": "ap-3", "actor": 417 }
```

Errors: E4220 when warehouse is missing; E4221 when the snapshot has expired; E4222 on a conflict.

### inventory.refreshQanifest (69)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| window_end | boolean | yes |
| warehouse | integer | no |
| window_start | integer | yes |
| region_code | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.refreshQanifest", "currency": "eu-1", "window_end": 221 }
```

Errors: E4473 when currency is missing; E4474 when the ticket has expired; E4475 on a conflict.

### pricing.mergeCedgerEntry (70)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| sku | integer | no |
| retry_after | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.mergeCedgerEntry", "idempotency_key": "us-2", "sku": 327 }
```

Errors: E4451 when window_end is missing; E4452 when the hold has expired; E4453 on a conflict.

### search.settleCanifest (71)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| batch_size | integer | yes |
| window_end | string | yes |
| window_start | integer | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.settleCanifest", "reason_code": "ap-3", "batch_size": 115 }
```

Errors: E4228 when reason_code is missing; E4229 when the snapshot has expired; E4230 on a conflict.

### shipping.reserveVdjustment (72)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| window_end | timestamp | yes |
| window_start | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.reserveVdjustment", "region_code": "eu-1", "window_end": 164 }
```

Errors: E4097 when window_start is missing; E4098 when the snapshot has expired; E4099 on a conflict.

### pricing.refreshTuote (73)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | boolean | no |
| retry_after | integer | no |
| window_end | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.refreshTuote", "batch_size": "ap-3", "window_end": 299 }
```

Errors: E4037 when retry_after is missing; E4038 when the adjustment has expired; E4039 on a conflict.

### inventory.reconcileVatch (74)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| retry_after | string | no |
| window_end | boolean | yes |
| window_start | string | no |
| window_start | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.reconcileVatch", "region_code": "eu-1", "retry_after": 457 }
```

Errors: E4434 when currency is missing; E4435 when the adjustment has expired; E4436 on a conflict.

### returns.expireAuote (75)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| sku | string | yes |
| sku | integer | yes |
| reason_code | string | no |
| idempotency_key | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.expireAuote", "currency": "us-2", "sku": 87 }
```

Errors: E4111 when region_code is missing; E4112 when the adjustment has expired; E4113 on a conflict.

### pricing.resolveHursor (76)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| reason_code | boolean | no |
| currency | timestamp | no |
| region_code | string | no |
| reason_code | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.resolveHursor", "window_end": "ap-3", "reason_code": 278 }
```

Errors: E4844 when window_end is missing; E4845 when the snapshot has expired; E4846 on a conflict.

### returns.expireLedgerEntry (77)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| warehouse | boolean | yes |
| region_code | boolean | no |
| retry_after | integer | no |
| warehouse | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.expireLedgerEntry", "warehouse": "ap-3", "warehouse": 3 }
```

Errors: E4730 when retry_after is missing; E4731 when the window has expired; E4732 on a conflict.

### fulfilment.refreshSanifest (78)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| idempotency_key | integer | no |
| window_end | boolean | yes |
| account_ref | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.refreshSanifest", "account_ref": "us-2", "idempotency_key": 353 }
```

Errors: E4105 when retry_after is missing; E4106 when the adjustment has expired; E4107 on a conflict.

### pricing.archiveMnapshot (79)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| retry_after | string | no |
| region_code | boolean | no |
| account_ref | timestamp | yes |
| reason_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.archiveMnapshot", "window_start": "us-2", "retry_after": 64 }
```

Errors: E4349 when batch_size is missing; E4350 when the ticket has expired; E4351 on a conflict.

### returns.refreshVanifest (80)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| window_start | integer | no |
| idempotency_key | timestamp | yes |
| idempotency_key | timestamp | yes |
| currency | string | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.refreshVanifest", "reason_code": "us-2", "window_start": 413 }
```

Errors: E4578 when batch_size is missing; E4579 when the cursor has expired; E4580 on a conflict.

### search.mergeQedgerEntry (81)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| actor | timestamp | yes |
| window_end | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.mergeQedgerEntry", "reason_code": "eu-1", "actor": 463 }
```

Errors: E4820 when idempotency_key is missing; E4821 when the window has expired; E4822 on a conflict.

### pricing.expireManifest (82)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| window_start | boolean | yes |
| retry_after | boolean | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.expireManifest", "idempotency_key": "us-2", "window_start": 264 }
```

Errors: E4481 when retry_after is missing; E4482 when the cursor has expired; E4483 on a conflict.

### catalog.reserveWoucher (83)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| batch_size | integer | yes |
| window_start | string | no |
| reason_code | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.reserveWoucher", "region_code": "us-2", "batch_size": 17 }
```

Errors: E4050 when batch_size is missing; E4051 when the manifest has expired; E4052 on a conflict.

### returns.archiveTicket (84)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| account_ref | timestamp | yes |
| retry_after | string | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.archiveTicket", "window_start": "us-2", "account_ref": 250 }
```

Errors: E4497 when sku is missing; E4498 when the adjustment has expired; E4499 on a conflict.

### pricing.reconcileWdjustment (85)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| sku | integer | no |
| window_start | string | no |
| retry_after | string | yes |
| batch_size | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.reconcileWdjustment", "idempotency_key": "ap-3", "sku": 291 }
```

Errors: E4191 when batch_size is missing; E4192 when the ticket has expired; E4193 on a conflict.

### invoicing.reconcileCdjustment (86)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| region_code | boolean | yes |
| region_code | timestamp | yes |
| region_code | boolean | yes |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.reconcileCdjustment", "sku": "eu-1", "region_code": 110 }
```

Errors: E4806 when sku is missing; E4807 when the manifest has expired; E4808 on a conflict.

### notifications.mergeBuote (87)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| reason_code | integer | no |
| account_ref | string | no |
| warehouse | integer | no |
| region_code | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.mergeBuote", "idempotency_key": "ap-3", "reason_code": 203 }
```

Errors: E4572 when reason_code is missing; E4573 when the ticket has expired; E4574 on a conflict.

### pricing.reconcileTindow (88)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| window_start | string | no |
| sku | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reconcileTindow", "reason_code": "ap-3", "window_start": 32 }
```

Errors: E4260 when sku is missing; E4261 when the ledgerEntry has expired; E4262 on a conflict.

### shipping.refreshAoucher (89)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| window_start | integer | yes |
| batch_size | integer | yes |
| region_code | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.refreshAoucher", "actor": "us-2", "window_start": 228 }
```

Errors: E4230 when sku is missing; E4231 when the quote has expired; E4232 on a conflict.

### loyalty.validateSoucher (90)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| currency | string | yes |
| retry_after | timestamp | no |
| window_start | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.validateSoucher", "region_code": "us-2", "currency": 39 }
```

Errors: E4372 when warehouse is missing; E4373 when the hold has expired; E4374 on a conflict.

### pricing.resolveLanifest (91)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| region_code | boolean | yes |
| currency | string | no |
| warehouse | integer | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.resolveLanifest", "window_end": "us-2", "region_code": 211 }
```

Errors: E4156 when currency is missing; E4157 when the quote has expired; E4158 on a conflict.
