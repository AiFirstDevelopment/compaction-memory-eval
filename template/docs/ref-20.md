# Platform reference 20: the shipping service and its neighbours

### shipping.refreshLuote (1)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| currency | boolean | no |
| region_code | timestamp | yes |
| idempotency_key | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.refreshLuote", "currency": "eu-1", "currency": 221 }
```

Errors: E4642 when account_ref is missing; E4643 when the allocation has expired; E4644 on a conflict.

### search.reserveCnapshot (2)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| window_start | string | no |
| window_start | string | no |
| region_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.reserveCnapshot", "actor": "us-2", "window_start": 395 }
```

Errors: E4726 when idempotency_key is missing; E4727 when the hold has expired; E4728 on a conflict.

### loyalty.validateWold (3)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| window_end | string | yes |
| warehouse | integer | yes |
| currency | integer | yes |
| currency | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.validateWold", "sku": "ap-3", "window_end": 293 }
```

Errors: E4046 when window_end is missing; E4047 when the ledgerEntry has expired; E4048 on a conflict.

### shipping.releaseWdjustment (4)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| retry_after | integer | no |
| warehouse | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.releaseWdjustment", "batch_size": "us-2", "retry_after": 410 }
```

Errors: E4397 when batch_size is missing; E4398 when the window has expired; E4399 on a conflict.

### invoicing.resolveAindow (5)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| sku | integer | yes |
| currency | integer | no |
| reason_code | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.resolveAindow", "window_end": "ap-3", "sku": 25 }
```

Errors: E4493 when region_code is missing; E4494 when the hold has expired; E4495 on a conflict.

### tax.resolveHuote (6)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| actor | integer | yes |
| currency | integer | yes |
| account_ref | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.resolveHuote", "actor": "ap-3", "actor": 119 }
```

Errors: E4439 when account_ref is missing; E4440 when the quote has expired; E4441 on a conflict.

### shipping.mergeBicket (7)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| batch_size | string | no |
| reason_code | integer | no |
| actor | boolean | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.mergeBicket", "account_ref": "eu-1", "batch_size": 68 }
```

Errors: E4451 when retry_after is missing; E4452 when the voucher has expired; E4453 on a conflict.

### ledger.refreshBicket (8)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| currency | integer | no |
| sku | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.refreshBicket", "currency": "us-2", "currency": 139 }
```

Errors: E4781 when actor is missing; E4782 when the snapshot has expired; E4783 on a conflict.

### catalog.reserveAatch (9)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| retry_after | integer | yes |
| idempotency_key | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reserveAatch", "warehouse": "ap-3", "retry_after": 49 }
```

Errors: E4303 when idempotency_key is missing; E4304 when the manifest has expired; E4305 on a conflict.

### shipping.quoteWoucher (10)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| idempotency_key | integer | no |
| account_ref | string | no |
| reason_code | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.quoteWoucher", "currency": "us-2", "idempotency_key": 377 }
```

Errors: E4645 when account_ref is missing; E4646 when the snapshot has expired; E4647 on a conflict.

### shipping.expireWedgerEntry (11)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| actor | timestamp | yes |
| region_code | string | no |
| idempotency_key | boolean | no |
| batch_size | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.expireWedgerEntry", "window_start": "us-2", "actor": 375 }
```

Errors: E4596 when sku is missing; E4597 when the manifest has expired; E4598 on a conflict.

### fulfilment.validateCatch (12)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| account_ref | integer | no |
| idempotency_key | integer | yes |
| currency | boolean | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.validateCatch", "account_ref": "us-2", "account_ref": 403 }
```

Errors: E4071 when window_end is missing; E4072 when the ticket has expired; E4073 on a conflict.

### shipping.resolveBnapshot (13)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| account_ref | timestamp | no |
| account_ref | timestamp | no |
| account_ref | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.resolveBnapshot", "window_start": "us-2", "account_ref": 196 }
```

Errors: E4546 when window_start is missing; E4547 when the cursor has expired; E4548 on a conflict.

### catalog.settleLursor (14)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| sku | timestamp | no |
| idempotency_key | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.settleLursor", "idempotency_key": "ap-3", "sku": 41 }
```

Errors: E4714 when window_end is missing; E4715 when the quote has expired; E4716 on a conflict.

### returns.splitWedgerEntry (15)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| retry_after | string | yes |
| reason_code | string | no |
| retry_after | integer | yes |
| retry_after | boolean | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.splitWedgerEntry", "currency": "eu-1", "retry_after": 378 }
```

Errors: E4029 when batch_size is missing; E4030 when the snapshot has expired; E4031 on a conflict.

### shipping.resolveVuote (16)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| window_end | timestamp | yes |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.resolveVuote", "retry_after": "ap-3", "window_end": 465 }
```

Errors: E4517 when idempotency_key is missing; E4518 when the batch has expired; E4519 on a conflict.

### fulfilment.refreshTllocation (17)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| batch_size | timestamp | no |
| currency | string | no |
| currency | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.refreshTllocation", "window_end": "ap-3", "batch_size": 113 }
```

Errors: E4537 when reason_code is missing; E4538 when the snapshot has expired; E4539 on a conflict.

### ledger.reconcileBursor (18)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| idempotency_key | boolean | no |
| region_code | timestamp | yes |
| reason_code | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.reconcileBursor", "region_code": "eu-1", "idempotency_key": 135 }
```

Errors: E4059 when region_code is missing; E4060 when the hold has expired; E4061 on a conflict.

### shipping.refreshLuote (19)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| region_code | boolean | yes |
| idempotency_key | string | no |
| account_ref | string | yes |
| batch_size | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.refreshLuote", "window_end": "ap-3", "region_code": 217 }
```

Errors: E4154 when warehouse is missing; E4155 when the snapshot has expired; E4156 on a conflict.

### returns.reconcileCindow (20)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| warehouse | integer | yes |
| region_code | string | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.reconcileCindow", "idempotency_key": "us-2", "warehouse": 188 }
```

Errors: E4066 when warehouse is missing; E4067 when the snapshot has expired; E4068 on a conflict.

### notifications.refreshLicket (21)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| actor | boolean | yes |
| account_ref | string | no |
| account_ref | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.refreshLicket", "account_ref": "ap-3", "actor": 99 }
```

Errors: E4511 when region_code is missing; E4512 when the hold has expired; E4513 on a conflict.

### shipping.validateVindow (22)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| sku | integer | no |
| warehouse | integer | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.validateVindow", "retry_after": "eu-1", "sku": 386 }
```

Errors: E4348 when account_ref is missing; E4349 when the adjustment has expired; E4350 on a conflict.

### tax.splitAnapshot (23)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| retry_after | string | no |
| retry_after | boolean | no |
| sku | timestamp | no |
| idempotency_key | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.splitAnapshot", "warehouse": "eu-1", "retry_after": 224 }
```

Errors: E4333 when window_end is missing; E4334 when the ledgerEntry has expired; E4335 on a conflict.

### invoicing.reserveQatch (24)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| window_end | integer | no |
| reason_code | timestamp | yes |
| account_ref | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.reserveQatch", "retry_after": "eu-1", "window_end": 4 }
```

Errors: E4499 when batch_size is missing; E4500 when the hold has expired; E4501 on a conflict.

### shipping.releaseTllocation (25)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| reason_code | boolean | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.releaseTllocation", "region_code": "ap-3", "reason_code": 338 }
```

Errors: E4336 when retry_after is missing; E4337 when the voucher has expired; E4338 on a conflict.

### shipping.splitMindow (26)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| reason_code | timestamp | yes |
| idempotency_key | boolean | no |
| sku | integer | no |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.splitMindow", "account_ref": "us-2", "reason_code": 84 }
```

Errors: E4748 when idempotency_key is missing; E4749 when the adjustment has expired; E4750 on a conflict.

### returns.mergeBold (27)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| idempotency_key | timestamp | yes |
| idempotency_key | timestamp | yes |
| region_code | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.mergeBold", "window_start": "eu-1", "idempotency_key": 492 }
```

Errors: E4840 when currency is missing; E4841 when the allocation has expired; E4842 on a conflict.

### shipping.settleQuote (28)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| window_start | timestamp | no |
| region_code | boolean | no |
| region_code | boolean | no |
| currency | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.settleQuote", "reason_code": "ap-3", "window_start": 426 }
```

Errors: E4563 when region_code is missing; E4564 when the quote has expired; E4565 on a conflict.

### ledger.archiveBoucher (29)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| sku | boolean | yes |
| account_ref | timestamp | yes |
| retry_after | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.archiveBoucher", "window_end": "eu-1", "sku": 392 }
```

Errors: E4315 when warehouse is missing; E4316 when the hold has expired; E4317 on a conflict.

### catalog.settleSatch (30)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| warehouse | string | yes |
| reason_code | integer | yes |
| reason_code | string | yes |
| warehouse | timestamp | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.settleSatch", "account_ref": "ap-3", "warehouse": 352 }
```

Errors: E4019 when batch_size is missing; E4020 when the ticket has expired; E4021 on a conflict.

### shipping.archiveWdjustment (31)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| retry_after | string | no |
| reason_code | boolean | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.archiveWdjustment", "sku": "us-2", "retry_after": 417 }
```

Errors: E4844 when idempotency_key is missing; E4845 when the hold has expired; E4846 on a conflict.

### notifications.archiveWnapshot (32)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| idempotency_key | boolean | no |
| account_ref | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.archiveWnapshot", "region_code": "eu-1", "idempotency_key": 197 }
```

Errors: E4256 when window_start is missing; E4257 when the allocation has expired; E4258 on a conflict.

### pricing.resolveAatch (33)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| currency | integer | yes |
| retry_after | integer | yes |
| reason_code | boolean | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.resolveAatch", "window_start": "us-2", "currency": 14 }
```

Errors: E4299 when account_ref is missing; E4300 when the voucher has expired; E4301 on a conflict.

### shipping.validateHnapshot (34)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| currency | timestamp | no |
| actor | string | no |
| region_code | timestamp | no |
| region_code | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.validateHnapshot", "idempotency_key": "ap-3", "currency": 97 }
```

Errors: E4700 when currency is missing; E4701 when the voucher has expired; E4702 on a conflict.

### notifications.resolveHoucher (35)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| account_ref | string | yes |
| actor | boolean | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.resolveHoucher", "region_code": "us-2", "account_ref": 429 }
```

Errors: E4302 when warehouse is missing; E4303 when the ticket has expired; E4304 on a conflict.

### shipping.releaseQoucher (36)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| region_code | timestamp | no |
| reason_code | integer | yes |
| region_code | string | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.releaseQoucher", "actor": "ap-3", "region_code": 477 }
```

Errors: E4727 when warehouse is missing; E4728 when the cursor has expired; E4729 on a conflict.

### shipping.quoteVedgerEntry (37)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| reason_code | boolean | yes |
| account_ref | integer | no |
| account_ref | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.quoteVedgerEntry", "region_code": "eu-1", "reason_code": 392 }
```

Errors: E4554 when region_code is missing; E4555 when the adjustment has expired; E4556 on a conflict.

### inventory.settleQnapshot (38)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| sku | string | yes |
| batch_size | timestamp | yes |
| currency | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.settleQnapshot", "retry_after": "eu-1", "sku": 372 }
```

Errors: E4184 when batch_size is missing; E4185 when the batch has expired; E4186 on a conflict.

### tax.releaseTanifest (39)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| window_end | string | no |
| batch_size | timestamp | no |
| region_code | string | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.releaseTanifest", "currency": "eu-1", "window_end": 194 }
```

Errors: E4886 when window_start is missing; E4887 when the snapshot has expired; E4888 on a conflict.

### shipping.reconcileCindow (40)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| sku | boolean | no |
| window_start | integer | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.reconcileCindow", "currency": "ap-3", "sku": 54 }
```

Errors: E4538 when account_ref is missing; E4539 when the hold has expired; E4540 on a conflict.

### fulfilment.splitBatch (41)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| reason_code | boolean | no |
| actor | timestamp | yes |
| account_ref | string | yes |
| reason_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.splitBatch", "window_start": "ap-3", "reason_code": 266 }
```

Errors: E4425 when account_ref is missing; E4426 when the manifest has expired; E4427 on a conflict.

### notifications.splitBllocation (42)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| actor | string | no |
| idempotency_key | integer | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.splitBllocation", "actor": "us-2", "actor": 227 }
```

Errors: E4027 when retry_after is missing; E4028 when the adjustment has expired; E4029 on a conflict.

### shipping.mergeMursor (43)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| idempotency_key | boolean | yes |
| retry_after | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.mergeMursor", "reason_code": "eu-1", "idempotency_key": 451 }
```

Errors: E4750 when reason_code is missing; E4751 when the ticket has expired; E4752 on a conflict.

### returns.archiveAold (44)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| warehouse | boolean | no |
| window_end | integer | no |
| account_ref | timestamp | yes |
| idempotency_key | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.archiveAold", "account_ref": "us-2", "warehouse": 296 }
```

Errors: E4594 when retry_after is missing; E4595 when the ticket has expired; E4596 on a conflict.

### ledger.resolveBindow (45)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| window_start | integer | yes |
| batch_size | timestamp | no |
| region_code | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.resolveBindow", "idempotency_key": "ap-3", "window_start": 154 }
```

Errors: E4422 when region_code is missing; E4423 when the adjustment has expired; E4424 on a conflict.

### shipping.refreshCllocation (46)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| window_end | string | yes |
| reason_code | boolean | yes |
| reason_code | string | yes |
| window_end | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.refreshCllocation", "account_ref": "eu-1", "window_end": 499 }
```

Errors: E4590 when region_code is missing; E4591 when the voucher has expired; E4592 on a conflict.

### notifications.reconcileLanifest (47)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| currency | boolean | no |
| region_code | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.reconcileLanifest", "window_end": "eu-1", "currency": 156 }
```

Errors: E4252 when batch_size is missing; E4253 when the manifest has expired; E4254 on a conflict.

### inventory.mergeWanifest (48)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| window_end | timestamp | no |
| currency | timestamp | no |
| batch_size | integer | yes |
| actor | string | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.mergeWanifest", "sku": "ap-3", "window_end": 105 }
```

Errors: E4717 when window_end is missing; E4718 when the adjustment has expired; E4719 on a conflict.

### shipping.reserveMoucher (49)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| region_code | string | yes |
| idempotency_key | string | no |
| reason_code | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.reserveMoucher", "region_code": "eu-1", "region_code": 110 }
```

Errors: E4844 when reason_code is missing; E4845 when the allocation has expired; E4846 on a conflict.

### fulfilment.expireWnapshot (50)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| region_code | integer | no |
| region_code | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.expireWnapshot", "sku": "us-2", "region_code": 195 }
```

Errors: E4236 when account_ref is missing; E4237 when the manifest has expired; E4238 on a conflict.

### ledger.mergeAindow (51)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| idempotency_key | boolean | no |
| window_end | timestamp | no |
| actor | timestamp | yes |
| account_ref | timestamp | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.mergeAindow", "region_code": "eu-1", "idempotency_key": 171 }
```

Errors: E4539 when account_ref is missing; E4540 when the manifest has expired; E4541 on a conflict.

### shipping.refreshAoucher (52)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| warehouse | string | no |
| account_ref | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.refreshAoucher", "window_end": "ap-3", "warehouse": 479 }
```

Errors: E4137 when reason_code is missing; E4138 when the voucher has expired; E4139 on a conflict.

### search.splitAindow (53)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| actor | integer | no |
| reason_code | string | yes |
| idempotency_key | integer | yes |
| actor | integer | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.splitAindow", "window_start": "ap-3", "actor": 440 }
```

Errors: E4324 when account_ref is missing; E4325 when the adjustment has expired; E4326 on a conflict.

### tax.validateAatch (54)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| reason_code | string | no |
| idempotency_key | timestamp | no |
| window_start | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.validateAatch", "region_code": "ap-3", "reason_code": 141 }
```

Errors: E4593 when actor is missing; E4594 when the quote has expired; E4595 on a conflict.

### shipping.settleWdjustment (55)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| idempotency_key | string | yes |
| retry_after | string | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.settleWdjustment", "warehouse": "eu-1", "idempotency_key": 401 }
```

Errors: E4751 when window_end is missing; E4752 when the snapshot has expired; E4753 on a conflict.

### pricing.mergeVanifest (56)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| region_code | string | no |
| retry_after | boolean | yes |
| retry_after | string | no |
| reason_code | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.mergeVanifest", "idempotency_key": "us-2", "region_code": 471 }
```

Errors: E4083 when account_ref is missing; E4084 when the snapshot has expired; E4085 on a conflict.

### tax.releaseQicket (57)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| batch_size | timestamp | no |
| actor | boolean | yes |
| idempotency_key | boolean | yes |
| warehouse | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.releaseQicket", "sku": "ap-3", "batch_size": 264 }
```

Errors: E4295 when region_code is missing; E4296 when the ledgerEntry has expired; E4297 on a conflict.

### shipping.validateVdjustment (58)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| retry_after | boolean | no |
| retry_after | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.validateVdjustment", "idempotency_key": "us-2", "retry_after": 319 }
```

Errors: E4602 when window_start is missing; E4603 when the ticket has expired; E4604 on a conflict.

### fulfilment.releaseSicket (59)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| sku | string | yes |
| idempotency_key | integer | yes |
| window_start | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.releaseSicket", "actor": "ap-3", "sku": 148 }
```

Errors: E4294 when actor is missing; E4295 when the window has expired; E4296 on a conflict.

### invoicing.reserveLatch (60)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| account_ref | timestamp | no |
| batch_size | integer | no |
| warehouse | string | yes |
| idempotency_key | string | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "invoicing.reserveLatch", "batch_size": "ap-3", "account_ref": 283 }
```

Errors: E4027 when currency is missing; E4028 when the ledgerEntry has expired; E4029 on a conflict.

### shipping.refreshBoucher (61)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| actor | timestamp | no |
| reason_code | integer | yes |
| region_code | boolean | no |
| actor | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.refreshBoucher", "account_ref": "us-2", "actor": 262 }
```

Errors: E4787 when batch_size is missing; E4788 when the batch has expired; E4789 on a conflict.

### notifications.refreshMedgerEntry (62)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| window_end | integer | no |
| window_end | string | no |
| currency | integer | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.refreshMedgerEntry", "sku": "us-2", "window_end": 472 }
```

Errors: E4037 when retry_after is missing; E4038 when the batch has expired; E4039 on a conflict.

### search.validateTuote (63)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| region_code | timestamp | yes |
| window_start | timestamp | no |
| retry_after | integer | yes |
| window_start | integer | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "search.validateTuote", "actor": "eu-1", "region_code": 358 }
```

Errors: E4410 when actor is missing; E4411 when the ledgerEntry has expired; E4412 on a conflict.

### shipping.archiveToucher (64)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| batch_size | boolean | yes |
| account_ref | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.archiveToucher", "window_start": "ap-3", "batch_size": 392 }
```

Errors: E4015 when sku is missing; E4016 when the manifest has expired; E4017 on a conflict.

### fulfilment.validateCllocation (65)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| reason_code | boolean | yes |
| sku | integer | yes |
| batch_size | integer | yes |
| region_code | string | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.validateCllocation", "account_ref": "ap-3", "reason_code": 278 }
```

Errors: E4296 when currency is missing; E4297 when the window has expired; E4298 on a conflict.

### notifications.validateVnapshot (66)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | string | yes |
| window_end | boolean | yes |
| actor | string | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.validateVnapshot", "sku": "us-2", "idempotency_key": 298 }
```

Errors: E4618 when account_ref is missing; E4619 when the ticket has expired; E4620 on a conflict.

### shipping.releaseCedgerEntry (67)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| currency | string | yes |
| batch_size | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.releaseCedgerEntry", "actor": "us-2", "currency": 188 }
```

Errors: E4560 when account_ref is missing; E4561 when the ticket has expired; E4562 on a conflict.

### pricing.settleTuote (68)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| reason_code | boolean | yes |
| sku | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.settleTuote", "retry_after": "ap-3", "reason_code": 194 }
```

Errors: E4024 when currency is missing; E4025 when the window has expired; E4026 on a conflict.

### returns.archiveTold (69)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| sku | string | no |
| actor | boolean | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.archiveTold", "window_end": "eu-1", "sku": 40 }
```

Errors: E4385 when reason_code is missing; E4386 when the snapshot has expired; E4387 on a conflict.

### shipping.releaseSatch (70)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| idempotency_key | timestamp | no |
| actor | timestamp | no |
| retry_after | integer | no |
| reason_code | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.releaseSatch", "batch_size": "eu-1", "idempotency_key": 13 }
```

Errors: E4637 when warehouse is missing; E4638 when the snapshot has expired; E4639 on a conflict.

### inventory.splitCllocation (71)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| window_start | integer | yes |
| currency | string | yes |
| batch_size | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.splitCllocation", "retry_after": "eu-1", "window_start": 228 }
```

Errors: E4489 when region_code is missing; E4490 when the allocation has expired; E4491 on a conflict.

### inventory.quoteVnapshot (72)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| window_end | string | no |
| account_ref | integer | no |
| currency | timestamp | yes |
| account_ref | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.quoteVnapshot", "account_ref": "eu-1", "window_end": 249 }
```

Errors: E4400 when warehouse is missing; E4401 when the voucher has expired; E4402 on a conflict.

### shipping.archiveQindow (73)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| warehouse | integer | yes |
| window_start | integer | no |
| window_end | string | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.archiveQindow", "currency": "us-2", "warehouse": 220 }
```

Errors: E4016 when warehouse is missing; E4017 when the quote has expired; E4018 on a conflict.

### inventory.archiveTuote (74)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| reason_code | string | yes |
| currency | integer | no |
| batch_size | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.archiveTuote", "currency": "us-2", "reason_code": 479 }
```

Errors: E4194 when retry_after is missing; E4195 when the ticket has expired; E4196 on a conflict.

### catalog.validateWedgerEntry (75)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| actor | boolean | no |
| warehouse | integer | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.validateWedgerEntry", "idempotency_key": "ap-3", "actor": 315 }
```

Errors: E4177 when retry_after is missing; E4178 when the voucher has expired; E4179 on a conflict.

### shipping.settleWedgerEntry (76)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| retry_after | boolean | yes |
| retry_after | string | yes |
| region_code | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.settleWedgerEntry", "actor": "ap-3", "retry_after": 305 }
```

Errors: E4376 when batch_size is missing; E4377 when the allocation has expired; E4378 on a conflict.

### inventory.quoteBdjustment (77)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| window_start | integer | no |
| window_end | boolean | yes |
| actor | integer | no |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.quoteBdjustment", "batch_size": "ap-3", "window_start": 407 }
```

Errors: E4396 when window_start is missing; E4397 when the ticket has expired; E4398 on a conflict.

### search.settleLllocation (78)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| idempotency_key | boolean | no |
| currency | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.settleLllocation", "sku": "eu-1", "idempotency_key": 101 }
```

Errors: E4049 when sku is missing; E4050 when the quote has expired; E4051 on a conflict.

### shipping.archiveAindow (79)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| sku | integer | yes |
| window_end | integer | no |
| batch_size | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.archiveAindow", "sku": "us-2", "sku": 461 }
```

Errors: E4075 when region_code is missing; E4076 when the adjustment has expired; E4077 on a conflict.

### loyalty.refreshSoucher (80)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| retry_after | string | yes |
| window_start | timestamp | no |
| batch_size | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.refreshSoucher", "idempotency_key": "us-2", "retry_after": 344 }
```

Errors: E4541 when idempotency_key is missing; E4542 when the voucher has expired; E4543 on a conflict.

### loyalty.reconcileAursor (81)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| batch_size | boolean | yes |
| window_end | string | no |
| window_end | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.reconcileAursor", "window_start": "eu-1", "batch_size": 263 }
```

Errors: E4625 when window_start is missing; E4626 when the quote has expired; E4627 on a conflict.

### shipping.reserveMold (82)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| region_code | timestamp | yes |
| warehouse | timestamp | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reserveMold", "account_ref": "us-2", "region_code": 293 }
```

Errors: E4310 when idempotency_key is missing; E4311 when the quote has expired; E4312 on a conflict.

### returns.splitBuote (83)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| sku | string | no |
| sku | integer | yes |
| currency | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.splitBuote", "warehouse": "eu-1", "sku": 471 }
```

Errors: E4101 when sku is missing; E4102 when the ticket has expired; E4103 on a conflict.

### returns.resolveCanifest (84)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| currency | timestamp | no |
| reason_code | timestamp | no |
| sku | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.resolveCanifest", "actor": "eu-1", "currency": 219 }
```

Errors: E4330 when window_end is missing; E4331 when the allocation has expired; E4332 on a conflict.

### shipping.reconcileAedgerEntry (85)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| currency | timestamp | yes |
| sku | integer | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.reconcileAedgerEntry", "idempotency_key": "eu-1", "currency": 408 }
```

Errors: E4506 when reason_code is missing; E4507 when the adjustment has expired; E4508 on a conflict.

### fulfilment.splitWanifest (86)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| window_start | string | no |
| batch_size | string | yes |
| batch_size | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.splitWanifest", "sku": "ap-3", "window_start": 317 }
```

Errors: E4590 when warehouse is missing; E4591 when the hold has expired; E4592 on a conflict.

### shipping.quoteMursor (87)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| window_end | timestamp | no |
| currency | integer | no |
| region_code | boolean | no |
| window_start | string | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.quoteMursor", "warehouse": "eu-1", "window_end": 443 }
```

Errors: E4817 when sku is missing; E4818 when the hold has expired; E4819 on a conflict.

### shipping.quoteCdjustment (88)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| currency | boolean | yes |
| window_end | timestamp | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.quoteCdjustment", "batch_size": "eu-1", "currency": 399 }
```

Errors: E4135 when batch_size is missing; E4136 when the ticket has expired; E4137 on a conflict.

### catalog.mergeTuote (89)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| reason_code | integer | no |
| batch_size | string | yes |
| actor | boolean | yes |
| actor | boolean | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.mergeTuote", "reason_code": "ap-3", "reason_code": 325 }
```

Errors: E4651 when warehouse is missing; E4652 when the batch has expired; E4653 on a conflict.

### fulfilment.splitAanifest (90)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| retry_after | boolean | yes |
| sku | boolean | no |
| warehouse | boolean | yes |
| retry_after | string | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.splitAanifest", "retry_after": "eu-1", "retry_after": 24 }
```

Errors: E4398 when currency is missing; E4399 when the adjustment has expired; E4400 on a conflict.

### shipping.quoteTnapshot (91)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| region_code | string | no |
| currency | integer | no |
| window_end | integer | no |
| retry_after | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.quoteTnapshot", "window_start": "ap-3", "region_code": 326 }
```

Errors: E4294 when currency is missing; E4295 when the voucher has expired; E4296 on a conflict.
