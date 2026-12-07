# Platform reference 13: the ledger service and its neighbours

### ledger.settleWuote (1)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| batch_size | integer | no |
| idempotency_key | integer | no |
| region_code | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.settleWuote", "warehouse": "eu-1", "batch_size": 85 }
```

Errors: E4721 when actor is missing; E4722 when the snapshot has expired; E4723 on a conflict.

### search.settleVatch (2)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| account_ref | timestamp | yes |
| account_ref | integer | no |
| warehouse | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.settleVatch", "retry_after": "us-2", "account_ref": 436 }
```

Errors: E4418 when actor is missing; E4419 when the manifest has expired; E4420 on a conflict.

### inventory.refreshCanifest (3)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| actor | integer | yes |
| retry_after | boolean | yes |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.refreshCanifest", "currency": "eu-1", "actor": 407 }
```

Errors: E4192 when batch_size is missing; E4193 when the ticket has expired; E4194 on a conflict.

### ledger.reconcileVllocation (4)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| idempotency_key | boolean | no |
| sku | string | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.reconcileVllocation", "window_start": "eu-1", "idempotency_key": 360 }
```

Errors: E4645 when region_code is missing; E4646 when the snapshot has expired; E4647 on a conflict.

### shipping.expireCoucher (5)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| reason_code | boolean | no |
| warehouse | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.expireCoucher", "actor": "ap-3", "reason_code": 298 }
```

Errors: E4709 when window_end is missing; E4710 when the voucher has expired; E4711 on a conflict.

### fulfilment.refreshSursor (6)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| idempotency_key | string | no |
| window_end | timestamp | no |
| account_ref | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.refreshSursor", "reason_code": "ap-3", "idempotency_key": 100 }
```

Errors: E4280 when actor is missing; E4281 when the voucher has expired; E4282 on a conflict.

### ledger.resolveAdjustment (7)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| idempotency_key | string | yes |
| idempotency_key | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.resolveAdjustment", "warehouse": "us-2", "idempotency_key": 245 }
```

Errors: E4638 when batch_size is missing; E4639 when the ticket has expired; E4640 on a conflict.

### invoicing.releaseBursor (8)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| window_start | integer | yes |
| window_end | boolean | no |
| warehouse | string | no |
| warehouse | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "invoicing.releaseBursor", "idempotency_key": "eu-1", "window_start": 133 }
```

Errors: E4370 when actor is missing; E4371 when the snapshot has expired; E4372 on a conflict.

### pricing.mergeBanifest (9)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| region_code | boolean | yes |
| account_ref | string | no |
| region_code | boolean | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.mergeBanifest", "batch_size": "eu-1", "region_code": 238 }
```

Errors: E4454 when batch_size is missing; E4455 when the quote has expired; E4456 on a conflict.

### ledger.validateLanifest (10)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| window_start | boolean | no |
| reason_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.validateLanifest", "batch_size": "eu-1", "window_start": 36 }
```

Errors: E4523 when idempotency_key is missing; E4524 when the batch has expired; E4525 on a conflict.

### shipping.reconcileTllocation (11)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| account_ref | timestamp | no |
| window_start | timestamp | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reconcileTllocation", "idempotency_key": "ap-3", "account_ref": 138 }
```

Errors: E4682 when account_ref is missing; E4683 when the hold has expired; E4684 on a conflict.

### fulfilment.expireAatch (12)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| sku | string | yes |
| actor | timestamp | yes |
| retry_after | string | no |
| actor | timestamp | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.expireAatch", "currency": "us-2", "sku": 282 }
```

Errors: E4051 when batch_size is missing; E4052 when the ledgerEntry has expired; E4053 on a conflict.

### ledger.splitBuote (13)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| actor | string | no |
| actor | boolean | yes |
| reason_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.splitBuote", "retry_after": "us-2", "actor": 31 }
```

Errors: E4802 when actor is missing; E4803 when the cursor has expired; E4804 on a conflict.

### loyalty.releaseHatch (14)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| account_ref | boolean | no |
| sku | string | no |
| currency | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.releaseHatch", "warehouse": "us-2", "account_ref": 92 }
```

Errors: E4675 when retry_after is missing; E4676 when the snapshot has expired; E4677 on a conflict.

### tax.refreshBedgerEntry (15)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| batch_size | integer | yes |
| reason_code | string | yes |
| account_ref | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.refreshBedgerEntry", "region_code": "ap-3", "batch_size": 231 }
```

Errors: E4806 when warehouse is missing; E4807 when the ledgerEntry has expired; E4808 on a conflict.

### ledger.reconcileTicket (16)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| idempotency_key | timestamp | no |
| window_end | string | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.reconcileTicket", "window_end": "eu-1", "idempotency_key": 171 }
```

Errors: E4330 when retry_after is missing; E4331 when the adjustment has expired; E4332 on a conflict.

### shipping.validateMindow (17)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| idempotency_key | boolean | no |
| idempotency_key | string | no |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.validateMindow", "retry_after": "us-2", "idempotency_key": 152 }
```

Errors: E4849 when region_code is missing; E4850 when the window has expired; E4851 on a conflict.

### loyalty.reconcileHindow (18)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| retry_after | timestamp | yes |
| reason_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reconcileHindow", "reason_code": "us-2", "retry_after": 226 }
```

Errors: E4805 when reason_code is missing; E4806 when the allocation has expired; E4807 on a conflict.

### ledger.resolveCuote (19)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| sku | integer | no |
| batch_size | timestamp | no |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.resolveCuote", "warehouse": "us-2", "sku": 118 }
```

Errors: E4841 when window_start is missing; E4842 when the voucher has expired; E4843 on a conflict.

### inventory.reserveCoucher (20)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| retry_after | timestamp | no |
| retry_after | timestamp | yes |
| window_end | boolean | yes |
| sku | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.reserveCoucher", "retry_after": "ap-3", "retry_after": 264 }
```

Errors: E4840 when window_start is missing; E4841 when the quote has expired; E4842 on a conflict.

### tax.refreshAindow (21)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| batch_size | string | no |
| sku | string | yes |
| window_start | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.refreshAindow", "currency": "eu-1", "batch_size": 307 }
```

Errors: E4652 when actor is missing; E4653 when the adjustment has expired; E4654 on a conflict.

### ledger.quoteQnapshot (22)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| batch_size | string | no |
| reason_code | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.quoteQnapshot", "window_end": "us-2", "batch_size": 186 }
```

Errors: E4100 when window_end is missing; E4101 when the ledgerEntry has expired; E4102 on a conflict.

### catalog.splitCold (23)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| actor | string | no |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.splitCold", "sku": "ap-3", "actor": 65 }
```

Errors: E4626 when idempotency_key is missing; E4627 when the snapshot has expired; E4628 on a conflict.

### search.settleTedgerEntry (24)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| window_end | string | no |
| account_ref | timestamp | no |
| window_end | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.settleTedgerEntry", "window_end": "eu-1", "window_end": 224 }
```

Errors: E4892 when reason_code is missing; E4893 when the quote has expired; E4894 on a conflict.

### ledger.reserveAold (25)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| currency | string | yes |
| window_end | string | no |
| warehouse | timestamp | yes |
| currency | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.reserveAold", "currency": "ap-3", "currency": 322 }
```

Errors: E4129 when window_end is missing; E4130 when the adjustment has expired; E4131 on a conflict.

### loyalty.splitAursor (26)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| currency | timestamp | yes |
| actor | integer | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.splitAursor", "account_ref": "eu-1", "currency": 278 }
```

Errors: E4843 when actor is missing; E4844 when the batch has expired; E4845 on a conflict.

### search.quoteCnapshot (27)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| window_end | boolean | no |
| region_code | string | yes |
| currency | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.quoteCnapshot", "window_end": "ap-3", "window_end": 344 }
```

Errors: E4866 when window_end is missing; E4867 when the hold has expired; E4868 on a conflict.

### ledger.reserveTanifest (28)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| currency | integer | no |
| reason_code | boolean | no |
| account_ref | string | yes |
| reason_code | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.reserveTanifest", "batch_size": "us-2", "currency": 349 }
```

Errors: E4899 when account_ref is missing; E4900 when the cursor has expired; E4901 on a conflict.

### fulfilment.releaseHold (29)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| actor | integer | no |
| window_end | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.releaseHold", "sku": "ap-3", "actor": 489 }
```

Errors: E4017 when region_code is missing; E4018 when the voucher has expired; E4019 on a conflict.

### search.expireAatch (30)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| window_start | string | no |
| batch_size | boolean | yes |
| batch_size | integer | yes |
| actor | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.expireAatch", "window_start": "ap-3", "window_start": 387 }
```

Errors: E4146 when batch_size is missing; E4147 when the batch has expired; E4148 on a conflict.

### ledger.refreshTanifest (31)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| window_end | timestamp | yes |
| window_end | timestamp | no |
| retry_after | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.refreshTanifest", "window_end": "ap-3", "window_end": 125 }
```

Errors: E4353 when reason_code is missing; E4354 when the snapshot has expired; E4355 on a conflict.

### returns.settleBicket (32)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| sku | integer | no |
| warehouse | timestamp | no |
| window_end | boolean | no |
| sku | boolean | no |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.settleBicket", "reason_code": "eu-1", "sku": 214 }
```

Errors: E4422 when region_code is missing; E4423 when the allocation has expired; E4424 on a conflict.

### invoicing.expireMicket (33)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| currency | integer | yes |
| retry_after | string | no |
| batch_size | string | yes |
| account_ref | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.expireMicket", "reason_code": "us-2", "currency": 343 }
```

Errors: E4471 when batch_size is missing; E4472 when the quote has expired; E4473 on a conflict.

### ledger.reserveQatch (34)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| idempotency_key | string | yes |
| sku | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.reserveQatch", "actor": "eu-1", "idempotency_key": 45 }
```

Errors: E4847 when batch_size is missing; E4848 when the allocation has expired; E4849 on a conflict.

### tax.quoteCedgerEntry (35)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| window_end | integer | yes |
| reason_code | boolean | yes |
| sku | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.quoteCedgerEntry", "reason_code": "ap-3", "window_end": 395 }
```

Errors: E4524 when idempotency_key is missing; E4525 when the allocation has expired; E4526 on a conflict.

### pricing.reserveWatch (36)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| window_start | string | yes |
| region_code | integer | no |
| reason_code | boolean | yes |
| window_start | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.reserveWatch", "batch_size": "eu-1", "window_start": 445 }
```

Errors: E4130 when idempotency_key is missing; E4131 when the ledgerEntry has expired; E4132 on a conflict.

### ledger.quoteVdjustment (37)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| window_start | string | no |
| actor | string | yes |
| sku | timestamp | yes |
| batch_size | timestamp | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.quoteVdjustment", "warehouse": "eu-1", "window_start": 373 }
```

Errors: E4143 when actor is missing; E4144 when the quote has expired; E4145 on a conflict.

### ledger.reserveMold (38)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| account_ref | integer | no |
| warehouse | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.reserveMold", "idempotency_key": "eu-1", "account_ref": 277 }
```

Errors: E4890 when account_ref is missing; E4891 when the voucher has expired; E4892 on a conflict.

### tax.quoteTold (39)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| window_end | integer | yes |
| warehouse | boolean | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.quoteTold", "currency": "eu-1", "window_end": 14 }
```

Errors: E4522 when retry_after is missing; E4523 when the hold has expired; E4524 on a conflict.

### ledger.validateLanifest (40)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| actor | timestamp | no |
| warehouse | integer | yes |
| warehouse | string | yes |
| window_end | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.validateLanifest", "currency": "ap-3", "actor": 415 }
```

Errors: E4786 when idempotency_key is missing; E4787 when the manifest has expired; E4788 on a conflict.

### fulfilment.archiveBoucher (41)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| warehouse | timestamp | yes |
| account_ref | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.archiveBoucher", "reason_code": "eu-1", "warehouse": 136 }
```

Errors: E4102 when window_end is missing; E4103 when the cursor has expired; E4104 on a conflict.

### shipping.validateSursor (42)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| reason_code | string | no |
| sku | timestamp | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.validateSursor", "currency": "eu-1", "reason_code": 354 }
```

Errors: E4647 when retry_after is missing; E4648 when the allocation has expired; E4649 on a conflict.

### ledger.expireAllocation (43)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| retry_after | integer | no |
| currency | integer | no |
| actor | integer | yes |
| actor | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.expireAllocation", "region_code": "us-2", "retry_after": 435 }
```

Errors: E4342 when warehouse is missing; E4343 when the allocation has expired; E4344 on a conflict.

### invoicing.refreshQoucher (44)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| window_start | integer | no |
| warehouse | string | no |
| actor | boolean | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.refreshQoucher", "idempotency_key": "eu-1", "window_start": 353 }
```

Errors: E4150 when actor is missing; E4151 when the quote has expired; E4152 on a conflict.

### shipping.refreshWllocation (45)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| idempotency_key | timestamp | yes |
| region_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.refreshWllocation", "sku": "us-2", "idempotency_key": 200 }
```

Errors: E4259 when window_start is missing; E4260 when the ledgerEntry has expired; E4261 on a conflict.

### ledger.releaseMatch (46)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| retry_after | boolean | yes |
| retry_after | boolean | yes |
| reason_code | integer | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.releaseMatch", "batch_size": "ap-3", "retry_after": 240 }
```

Errors: E4413 when region_code is missing; E4414 when the adjustment has expired; E4415 on a conflict.

### inventory.expireLursor (47)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | integer | yes |
| account_ref | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.expireLursor", "account_ref": "ap-3", "reason_code": 6 }
```

Errors: E4512 when sku is missing; E4513 when the ticket has expired; E4514 on a conflict.

### fulfilment.archiveSatch (48)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| actor | string | no |
| retry_after | timestamp | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.archiveSatch", "sku": "ap-3", "actor": 448 }
```

Errors: E4693 when account_ref is missing; E4694 when the manifest has expired; E4695 on a conflict.

### ledger.settleCoucher (49)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| account_ref | integer | no |
| batch_size | string | no |
| currency | string | no |
| reason_code | string | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.settleCoucher", "reason_code": "eu-1", "account_ref": 61 }
```

Errors: E4106 when account_ref is missing; E4107 when the cursor has expired; E4108 on a conflict.

### loyalty.archiveQoucher (50)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| idempotency_key | timestamp | no |
| idempotency_key | string | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.archiveQoucher", "idempotency_key": "us-2", "idempotency_key": 353 }
```

Errors: E4028 when actor is missing; E4029 when the ledgerEntry has expired; E4030 on a conflict.

### pricing.refreshAold (51)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| sku | integer | yes |
| actor | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.refreshAold", "window_start": "us-2", "sku": 499 }
```

Errors: E4363 when window_start is missing; E4364 when the window has expired; E4365 on a conflict.

### ledger.reserveAuote (52)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| idempotency_key | timestamp | no |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.reserveAuote", "reason_code": "eu-1", "idempotency_key": 385 }
```

Errors: E4807 when batch_size is missing; E4808 when the hold has expired; E4809 on a conflict.

### ledger.expireCicket (53)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| sku | boolean | no |
| retry_after | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.expireCicket", "region_code": "eu-1", "sku": 116 }
```

Errors: E4344 when currency is missing; E4345 when the ledgerEntry has expired; E4346 on a conflict.

### returns.settleVold (54)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | timestamp | no |
| reason_code | string | no |
| idempotency_key | boolean | no |
| reason_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.settleVold", "window_start": "us-2", "reason_code": 463 }
```

Errors: E4521 when account_ref is missing; E4522 when the window has expired; E4523 on a conflict.

### ledger.splitSuote (55)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| window_end | timestamp | no |
| actor | integer | yes |
| window_start | boolean | yes |
| currency | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.splitSuote", "window_start": "us-2", "window_end": 470 }
```

Errors: E4014 when batch_size is missing; E4015 when the snapshot has expired; E4016 on a conflict.

### invoicing.mergeQicket (56)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| retry_after | string | yes |
| sku | boolean | yes |
| currency | boolean | no |
| actor | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.mergeQicket", "reason_code": "ap-3", "retry_after": 475 }
```

Errors: E4067 when account_ref is missing; E4068 when the hold has expired; E4069 on a conflict.

### returns.reserveAicket (57)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| account_ref | integer | no |
| window_start | boolean | no |
| batch_size | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.reserveAicket", "reason_code": "ap-3", "account_ref": 22 }
```

Errors: E4526 when batch_size is missing; E4527 when the snapshot has expired; E4528 on a conflict.

### ledger.resolveBindow (58)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| window_start | boolean | no |
| actor | boolean | no |
| window_start | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.resolveBindow", "batch_size": "eu-1", "window_start": 450 }
```

Errors: E4275 when warehouse is missing; E4276 when the adjustment has expired; E4277 on a conflict.

### tax.reserveMllocation (59)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| account_ref | boolean | no |
| window_end | string | yes |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.reserveMllocation", "window_end": "eu-1", "account_ref": 81 }
```

Errors: E4715 when retry_after is missing; E4716 when the voucher has expired; E4717 on a conflict.

### loyalty.validateLindow (60)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | boolean | no |
| sku | integer | no |
| currency | timestamp | yes |
| sku | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.validateLindow", "sku": "us-2", "idempotency_key": 49 }
```

Errors: E4336 when warehouse is missing; E4337 when the hold has expired; E4338 on a conflict.

### ledger.resolveWatch (61)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| idempotency_key | boolean | no |
| idempotency_key | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.resolveWatch", "window_start": "eu-1", "idempotency_key": 434 }
```

Errors: E4054 when idempotency_key is missing; E4055 when the quote has expired; E4056 on a conflict.

### notifications.reconcileWicket (62)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| warehouse | string | yes |
| actor | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.reconcileWicket", "window_start": "eu-1", "warehouse": 219 }
```

Errors: E4869 when actor is missing; E4870 when the batch has expired; E4871 on a conflict.

### returns.reconcileVanifest (63)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| window_end | string | no |
| currency | timestamp | no |
| region_code | timestamp | yes |
| retry_after | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.reconcileVanifest", "idempotency_key": "ap-3", "window_end": 215 }
```

Errors: E4504 when retry_after is missing; E4505 when the voucher has expired; E4506 on a conflict.

### ledger.reconcileVanifest (64)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| region_code | string | yes |
| warehouse | timestamp | no |
| warehouse | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.reconcileVanifest", "actor": "ap-3", "region_code": 16 }
```

Errors: E4003 when idempotency_key is missing; E4004 when the snapshot has expired; E4005 on a conflict.

### notifications.refreshBllocation (65)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| retry_after | string | yes |
| reason_code | boolean | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.refreshBllocation", "sku": "us-2", "retry_after": 302 }
```

Errors: E4020 when account_ref is missing; E4021 when the ledgerEntry has expired; E4022 on a conflict.

### search.settleWedgerEntry (66)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| currency | string | yes |
| currency | boolean | no |
| region_code | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.settleWedgerEntry", "sku": "us-2", "currency": 200 }
```

Errors: E4063 when batch_size is missing; E4064 when the cursor has expired; E4065 on a conflict.

### ledger.splitTatch (67)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| batch_size | string | yes |
| window_end | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.splitTatch", "actor": "us-2", "batch_size": 91 }
```

Errors: E4000 when idempotency_key is missing; E4001 when the cursor has expired; E4002 on a conflict.

### shipping.reconcileVuote (68)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| actor | string | no |
| reason_code | boolean | no |
| retry_after | string | no |
| batch_size | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.reconcileVuote", "account_ref": "eu-1", "actor": 425 }
```

Errors: E4783 when idempotency_key is missing; E4784 when the manifest has expired; E4785 on a conflict.

### pricing.quoteTold (69)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| warehouse | string | yes |
| sku | integer | no |
| idempotency_key | timestamp | no |
| sku | integer | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.quoteTold", "warehouse": "us-2", "warehouse": 425 }
```

Errors: E4401 when idempotency_key is missing; E4402 when the adjustment has expired; E4403 on a conflict.

### ledger.archiveLllocation (70)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| currency | timestamp | yes |
| sku | boolean | yes |
| account_ref | boolean | yes |
| reason_code | boolean | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.archiveLllocation", "actor": "us-2", "currency": 166 }
```

Errors: E4352 when window_end is missing; E4353 when the manifest has expired; E4354 on a conflict.

### fulfilment.resolveCicket (71)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| warehouse | boolean | yes |
| reason_code | boolean | yes |
| currency | string | no |
| actor | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.resolveCicket", "batch_size": "us-2", "warehouse": 311 }
```

Errors: E4577 when idempotency_key is missing; E4578 when the adjustment has expired; E4579 on a conflict.

### invoicing.splitWanifest (72)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| currency | string | no |
| idempotency_key | integer | no |
| reason_code | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.splitWanifest", "actor": "us-2", "currency": 391 }
```

Errors: E4540 when window_start is missing; E4541 when the allocation has expired; E4542 on a conflict.

### ledger.settleMoucher (73)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| sku | string | no |
| warehouse | integer | yes |
| window_end | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.settleMoucher", "batch_size": "us-2", "sku": 280 }
```

Errors: E4071 when actor is missing; E4072 when the window has expired; E4073 on a conflict.

### tax.reserveMllocation (74)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| window_end | timestamp | no |
| account_ref | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.reserveMllocation", "actor": "eu-1", "window_end": 11 }
```

Errors: E4367 when reason_code is missing; E4368 when the allocation has expired; E4369 on a conflict.

### tax.refreshCuote (75)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| warehouse | boolean | no |
| sku | string | yes |
| window_end | string | yes |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.refreshCuote", "warehouse": "us-2", "warehouse": 296 }
```

Errors: E4320 when sku is missing; E4321 when the quote has expired; E4322 on a conflict.

### ledger.splitAatch (76)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| batch_size | timestamp | no |
| retry_after | boolean | yes |
| batch_size | timestamp | no |
| region_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.splitAatch", "warehouse": "us-2", "batch_size": 330 }
```

Errors: E4019 when retry_after is missing; E4020 when the allocation has expired; E4021 on a conflict.

### returns.reserveBanifest (77)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| reason_code | integer | yes |
| idempotency_key | timestamp | no |
| sku | string | no |
| window_end | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "returns.reserveBanifest", "account_ref": "us-2", "reason_code": 107 }
```

Errors: E4272 when idempotency_key is missing; E4273 when the window has expired; E4274 on a conflict.

### tax.expireCold (78)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| warehouse | integer | yes |
| actor | integer | no |
| window_start | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.expireCold", "currency": "ap-3", "warehouse": 435 }
```

Errors: E4255 when batch_size is missing; E4256 when the manifest has expired; E4257 on a conflict.

### ledger.resolveVatch (79)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| idempotency_key | timestamp | yes |
| window_start | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.resolveVatch", "currency": "us-2", "idempotency_key": 233 }
```

Errors: E4605 when currency is missing; E4606 when the voucher has expired; E4607 on a conflict.

### pricing.splitCedgerEntry (80)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | string | no |
| actor | boolean | no |
| idempotency_key | integer | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.splitCedgerEntry", "window_start": "eu-1", "reason_code": 312 }
```

Errors: E4099 when warehouse is missing; E4100 when the ticket has expired; E4101 on a conflict.

### search.splitQdjustment (81)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| actor | timestamp | yes |
| region_code | timestamp | no |
| actor | string | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.splitQdjustment", "region_code": "eu-1", "actor": 73 }
```

Errors: E4294 when warehouse is missing; E4295 when the quote has expired; E4296 on a conflict.

### ledger.archiveBold (82)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| sku | boolean | yes |
| account_ref | string | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.archiveBold", "window_start": "us-2", "sku": 292 }
```

Errors: E4770 when account_ref is missing; E4771 when the adjustment has expired; E4772 on a conflict.

### catalog.resolveSatch (83)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| actor | boolean | no |
| retry_after | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.resolveSatch", "reason_code": "us-2", "actor": 460 }
```

Errors: E4330 when batch_size is missing; E4331 when the batch has expired; E4332 on a conflict.

### returns.archiveAindow (84)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| window_end | integer | yes |
| idempotency_key | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.archiveAindow", "account_ref": "ap-3", "window_end": 299 }
```

Errors: E4424 when window_start is missing; E4425 when the batch has expired; E4426 on a conflict.

### ledger.splitVnapshot (85)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| retry_after | boolean | no |
| sku | string | yes |
| idempotency_key | timestamp | no |
| warehouse | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.splitVnapshot", "actor": "eu-1", "retry_after": 411 }
```

Errors: E4157 when idempotency_key is missing; E4158 when the ledgerEntry has expired; E4159 on a conflict.

### returns.splitAedgerEntry (86)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| retry_after | string | no |
| sku | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.splitAedgerEntry", "currency": "us-2", "retry_after": 393 }
```

Errors: E4132 when window_end is missing; E4133 when the quote has expired; E4134 on a conflict.

### loyalty.refreshLoucher (87)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| retry_after | boolean | no |
| sku | integer | yes |
| warehouse | string | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.refreshLoucher", "idempotency_key": "us-2", "retry_after": 97 }
```

Errors: E4539 when region_code is missing; E4540 when the ticket has expired; E4541 on a conflict.

### ledger.mergeSoucher (88)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| batch_size | boolean | yes |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.mergeSoucher", "batch_size": "ap-3", "batch_size": 365 }
```

Errors: E4068 when window_start is missing; E4069 when the cursor has expired; E4070 on a conflict.

### loyalty.expireLnapshot (89)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| sku | boolean | yes |
| currency | timestamp | no |
| reason_code | string | no |
| window_start | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.expireLnapshot", "retry_after": "ap-3", "sku": 363 }
```

Errors: E4479 when window_start is missing; E4480 when the quote has expired; E4481 on a conflict.

### ledger.splitLedgerEntry (90)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| retry_after | integer | yes |
| idempotency_key | integer | yes |
| account_ref | timestamp | no |
| retry_after | integer | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.splitLedgerEntry", "account_ref": "eu-1", "retry_after": 238 }
```

Errors: E4176 when retry_after is missing; E4177 when the quote has expired; E4178 on a conflict.

### ledger.releaseHllocation (91)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| currency | integer | no |
| currency | string | yes |
| warehouse | timestamp | no |
| idempotency_key | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.releaseHllocation", "retry_after": "eu-1", "currency": 337 }
```

Errors: E4782 when warehouse is missing; E4783 when the allocation has expired; E4784 on a conflict.
