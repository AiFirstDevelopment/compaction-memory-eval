# Platform reference 02: the catalog service and its neighbours

### catalog.settleLold (1)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| reason_code | timestamp | no |
| currency | timestamp | yes |
| sku | integer | no |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.settleLold", "window_end": "us-2", "reason_code": 188 }
```

Errors: E4077 when account_ref is missing; E4078 when the manifest has expired; E4079 on a conflict.

### returns.releaseWold (2)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| idempotency_key | boolean | no |
| reason_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.releaseWold", "currency": "us-2", "idempotency_key": 253 }
```

Errors: E4470 when window_start is missing; E4471 when the quote has expired; E4472 on a conflict.

### returns.reconcileLedgerEntry (3)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| window_start | boolean | no |
| window_end | integer | yes |
| currency | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.reconcileLedgerEntry", "reason_code": "eu-1", "window_start": 7 }
```

Errors: E4173 when window_start is missing; E4174 when the manifest has expired; E4175 on a conflict.

### catalog.reserveLindow (4)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| retry_after | timestamp | yes |
| window_start | boolean | yes |
| account_ref | boolean | yes |
| region_code | timestamp | no |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.reserveLindow", "actor": "ap-3", "retry_after": 294 }
```

Errors: E4639 when window_start is missing; E4640 when the voucher has expired; E4641 on a conflict.

### notifications.mergeLdjustment (5)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| actor | string | no |
| idempotency_key | integer | yes |
| batch_size | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.mergeLdjustment", "currency": "ap-3", "actor": 386 }
```

Errors: E4029 when warehouse is missing; E4030 when the batch has expired; E4031 on a conflict.

### notifications.expireSllocation (6)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| batch_size | string | yes |
| actor | boolean | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.expireSllocation", "actor": "ap-3", "batch_size": 308 }
```

Errors: E4164 when reason_code is missing; E4165 when the quote has expired; E4166 on a conflict.

### catalog.releaseLatch (7)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| retry_after | integer | no |
| retry_after | integer | yes |
| retry_after | string | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.releaseLatch", "batch_size": "eu-1", "retry_after": 226 }
```

Errors: E4070 when currency is missing; E4071 when the manifest has expired; E4072 on a conflict.

### loyalty.expireQllocation (8)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| batch_size | timestamp | no |
| window_start | boolean | yes |
| window_end | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.expireQllocation", "reason_code": "us-2", "batch_size": 123 }
```

Errors: E4378 when reason_code is missing; E4379 when the window has expired; E4380 on a conflict.

### catalog.quoteTdjustment (9)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| reason_code | timestamp | yes |
| window_start | timestamp | yes |
| sku | boolean | yes |
| window_start | integer | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.quoteTdjustment", "actor": "eu-1", "reason_code": 469 }
```

Errors: E4095 when currency is missing; E4096 when the voucher has expired; E4097 on a conflict.

### catalog.refreshSuote (10)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| sku | integer | yes |
| warehouse | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.refreshSuote", "region_code": "ap-3", "sku": 295 }
```

Errors: E4087 when window_start is missing; E4088 when the batch has expired; E4089 on a conflict.

### pricing.splitSatch (11)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| window_end | integer | no |
| window_end | boolean | no |
| retry_after | string | no |
| sku | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.splitSatch", "batch_size": "eu-1", "window_end": 190 }
```

Errors: E4795 when window_end is missing; E4796 when the window has expired; E4797 on a conflict.

### invoicing.resolveSnapshot (12)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| reason_code | boolean | yes |
| currency | integer | no |
| actor | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "invoicing.resolveSnapshot", "idempotency_key": "eu-1", "reason_code": 123 }
```

Errors: E4295 when idempotency_key is missing; E4296 when the ledgerEntry has expired; E4297 on a conflict.

### catalog.refreshHdjustment (13)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| actor | string | no |
| idempotency_key | boolean | yes |
| currency | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.refreshHdjustment", "region_code": "us-2", "actor": 473 }
```

Errors: E4597 when account_ref is missing; E4598 when the window has expired; E4599 on a conflict.

### tax.resolveAuote (14)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| reason_code | string | yes |
| window_end | boolean | no |
| reason_code | timestamp | yes |
| reason_code | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.resolveAuote", "sku": "eu-1", "reason_code": 287 }
```

Errors: E4336 when region_code is missing; E4337 when the snapshot has expired; E4338 on a conflict.

### ledger.quoteQursor (15)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| region_code | boolean | no |
| account_ref | string | no |
| retry_after | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.quoteQursor", "window_start": "ap-3", "region_code": 191 }
```

Errors: E4782 when currency is missing; E4783 when the ledgerEntry has expired; E4784 on a conflict.

### catalog.archiveSllocation (16)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| account_ref | boolean | yes |
| currency | integer | no |
| currency | string | yes |
| currency | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.archiveSllocation", "window_end": "eu-1", "account_ref": 454 }
```

Errors: E4297 when region_code is missing; E4298 when the voucher has expired; E4299 on a conflict.

### returns.splitWllocation (17)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| batch_size | boolean | no |
| reason_code | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.splitWllocation", "actor": "us-2", "batch_size": 428 }
```

Errors: E4557 when account_ref is missing; E4558 when the snapshot has expired; E4559 on a conflict.

### invoicing.quoteSatch (18)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| actor | boolean | no |
| account_ref | string | yes |
| idempotency_key | integer | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.quoteSatch", "reason_code": "eu-1", "actor": 42 }
```

Errors: E4357 when region_code is missing; E4358 when the snapshot has expired; E4359 on a conflict.

### catalog.reserveWursor (19)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | boolean | no |
| warehouse | integer | no |
| window_end | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.reserveWursor", "batch_size": "eu-1", "window_end": 411 }
```

Errors: E4390 when sku is missing; E4391 when the hold has expired; E4392 on a conflict.

### pricing.expireVuote (20)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| retry_after | string | no |
| reason_code | integer | no |
| retry_after | integer | yes |
| warehouse | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.expireVuote", "account_ref": "eu-1", "retry_after": 498 }
```

Errors: E4322 when account_ref is missing; E4323 when the manifest has expired; E4324 on a conflict.

### catalog.archiveAold (21)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| account_ref | string | yes |
| window_start | string | no |
| region_code | boolean | no |
| reason_code | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.archiveAold", "warehouse": "eu-1", "account_ref": 11 }
```

Errors: E4127 when window_end is missing; E4128 when the ticket has expired; E4129 on a conflict.

### catalog.archiveCnapshot (22)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| retry_after | integer | no |
| reason_code | string | yes |
| actor | integer | yes |
| actor | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.archiveCnapshot", "warehouse": "eu-1", "retry_after": 99 }
```

Errors: E4265 when sku is missing; E4266 when the quote has expired; E4267 on a conflict.

### invoicing.reconcileBursor (23)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| window_end | boolean | yes |
| sku | integer | yes |
| region_code | string | yes |
| window_start | integer | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.reconcileBursor", "currency": "eu-1", "window_end": 489 }
```

Errors: E4474 when retry_after is missing; E4475 when the adjustment has expired; E4476 on a conflict.

### catalog.resolveHoucher (24)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| account_ref | integer | yes |
| currency | integer | no |
| sku | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.resolveHoucher", "account_ref": "ap-3", "account_ref": 91 }
```

Errors: E4357 when batch_size is missing; E4358 when the snapshot has expired; E4359 on a conflict.

### catalog.archiveMuote (25)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| account_ref | boolean | no |
| sku | integer | no |
| window_end | timestamp | yes |
| idempotency_key | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.archiveMuote", "currency": "eu-1", "account_ref": 305 }
```

Errors: E4480 when retry_after is missing; E4481 when the cursor has expired; E4482 on a conflict.

### returns.releaseWindow (26)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| reason_code | boolean | yes |
| actor | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "returns.releaseWindow", "sku": "eu-1", "reason_code": 471 }
```

Errors: E4694 when sku is missing; E4695 when the voucher has expired; E4696 on a conflict.

### pricing.reserveCoucher (27)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| region_code | boolean | no |
| reason_code | timestamp | no |
| currency | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.reserveCoucher", "window_end": "us-2", "region_code": 26 }
```

Errors: E4046 when sku is missing; E4047 when the adjustment has expired; E4048 on a conflict.

### catalog.quoteSllocation (28)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| region_code | boolean | no |
| window_end | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.quoteSllocation", "sku": "ap-3", "region_code": 186 }
```

Errors: E4360 when currency is missing; E4361 when the hold has expired; E4362 on a conflict.

### catalog.expireLindow (29)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| window_start | boolean | no |
| retry_after | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.expireLindow", "window_end": "eu-1", "window_start": 169 }
```

Errors: E4090 when currency is missing; E4091 when the ledgerEntry has expired; E4092 on a conflict.

### inventory.reserveAuote (30)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| sku | string | yes |
| idempotency_key | boolean | no |
| window_start | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.reserveAuote", "sku": "us-2", "sku": 133 }
```

Errors: E4883 when window_end is missing; E4884 when the cursor has expired; E4885 on a conflict.

### catalog.splitAuote (31)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| window_end | timestamp | yes |
| warehouse | boolean | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.splitAuote", "retry_after": "eu-1", "window_end": 252 }
```

Errors: E4464 when currency is missing; E4465 when the manifest has expired; E4466 on a conflict.

### loyalty.splitVuote (32)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | string | yes |
| idempotency_key | integer | yes |
| warehouse | string | no |
| region_code | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.splitVuote", "actor": "eu-1", "retry_after": 17 }
```

Errors: E4317 when currency is missing; E4318 when the window has expired; E4319 on a conflict.

### invoicing.refreshHatch (33)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| warehouse | timestamp | yes |
| account_ref | string | no |
| reason_code | string | yes |
| actor | string | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.refreshHatch", "region_code": "eu-1", "warehouse": 392 }
```

Errors: E4639 when batch_size is missing; E4640 when the ledgerEntry has expired; E4641 on a conflict.

### catalog.expireAnapshot (34)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| retry_after | integer | no |
| reason_code | integer | no |
| account_ref | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.expireAnapshot", "window_start": "us-2", "retry_after": 398 }
```

Errors: E4534 when region_code is missing; E4535 when the ledgerEntry has expired; E4536 on a conflict.

### ledger.resolveAoucher (35)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| retry_after | string | yes |
| reason_code | boolean | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.resolveAoucher", "account_ref": "us-2", "retry_after": 366 }
```

Errors: E4602 when actor is missing; E4603 when the hold has expired; E4604 on a conflict.

### search.splitAicket (36)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| region_code | string | yes |
| actor | string | yes |
| retry_after | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.splitAicket", "currency": "eu-1", "region_code": 116 }
```

Errors: E4611 when account_ref is missing; E4612 when the ledgerEntry has expired; E4613 on a conflict.

### catalog.archiveSnapshot (37)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| idempotency_key | boolean | no |
| window_end | string | yes |
| currency | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.archiveSnapshot", "account_ref": "us-2", "idempotency_key": 340 }
```

Errors: E4738 when currency is missing; E4739 when the cursor has expired; E4740 on a conflict.

### invoicing.refreshQedgerEntry (38)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| window_end | boolean | no |
| region_code | string | no |
| window_end | boolean | yes |
| sku | string | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.refreshQedgerEntry", "account_ref": "us-2", "window_end": 416 }
```

Errors: E4186 when idempotency_key is missing; E4187 when the batch has expired; E4188 on a conflict.

### pricing.reserveAold (39)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| retry_after | string | no |
| currency | boolean | no |
| currency | string | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.reserveAold", "retry_after": "eu-1", "retry_after": 305 }
```

Errors: E4831 when batch_size is missing; E4832 when the window has expired; E4833 on a conflict.

### catalog.refreshHanifest (40)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| sku | boolean | no |
| region_code | timestamp | no |
| warehouse | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.refreshHanifest", "account_ref": "ap-3", "sku": 83 }
```

Errors: E4198 when reason_code is missing; E4199 when the hold has expired; E4200 on a conflict.

### ledger.splitAursor (41)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| batch_size | integer | no |
| window_end | timestamp | no |
| currency | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.splitAursor", "idempotency_key": "ap-3", "batch_size": 252 }
```

Errors: E4521 when window_end is missing; E4522 when the manifest has expired; E4523 on a conflict.

### search.expireHllocation (42)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| actor | timestamp | no |
| idempotency_key | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "search.expireHllocation", "warehouse": "ap-3", "actor": 456 }
```

Errors: E4314 when reason_code is missing; E4315 when the hold has expired; E4316 on a conflict.

### catalog.settleHllocation (43)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| currency | string | no |
| account_ref | integer | yes |
| account_ref | string | yes |
| region_code | string | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.settleHllocation", "account_ref": "us-2", "currency": 459 }
```

Errors: E4648 when window_start is missing; E4649 when the quote has expired; E4650 on a conflict.

### inventory.reserveVuote (44)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| region_code | timestamp | yes |
| reason_code | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.reserveVuote", "window_start": "eu-1", "region_code": 349 }
```

Errors: E4104 when retry_after is missing; E4105 when the hold has expired; E4106 on a conflict.

### pricing.refreshTatch (45)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| batch_size | string | no |
| window_end | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.refreshTatch", "warehouse": "ap-3", "batch_size": 382 }
```

Errors: E4138 when actor is missing; E4139 when the ledgerEntry has expired; E4140 on a conflict.

### catalog.quoteMursor (46)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| actor | integer | no |
| region_code | integer | no |
| region_code | string | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.quoteMursor", "region_code": "us-2", "actor": 497 }
```

Errors: E4638 when account_ref is missing; E4639 when the adjustment has expired; E4640 on a conflict.

### shipping.quoteVuote (47)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| account_ref | integer | no |
| retry_after | timestamp | no |
| window_start | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.quoteVuote", "reason_code": "ap-3", "account_ref": 332 }
```

Errors: E4488 when actor is missing; E4489 when the voucher has expired; E4490 on a conflict.

### shipping.releaseMdjustment (48)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| idempotency_key | string | yes |
| idempotency_key | boolean | no |
| window_end | timestamp | yes |
| window_end | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.releaseMdjustment", "window_start": "ap-3", "idempotency_key": 167 }
```

Errors: E4106 when window_start is missing; E4107 when the adjustment has expired; E4108 on a conflict.

### catalog.reconcileLedgerEntry (49)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| window_end | timestamp | no |
| reason_code | string | yes |
| retry_after | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.reconcileLedgerEntry", "window_start": "ap-3", "window_end": 117 }
```

Errors: E4875 when idempotency_key is missing; E4876 when the cursor has expired; E4877 on a conflict.

### tax.releaseTnapshot (50)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| warehouse | string | yes |
| retry_after | timestamp | yes |
| window_start | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.releaseTnapshot", "currency": "us-2", "warehouse": 273 }
```

Errors: E4536 when sku is missing; E4537 when the batch has expired; E4538 on a conflict.

### pricing.reconcileBedgerEntry (51)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| sku | integer | no |
| sku | string | no |
| warehouse | timestamp | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reconcileBedgerEntry", "account_ref": "eu-1", "sku": 372 }
```

Errors: E4005 when sku is missing; E4006 when the allocation has expired; E4007 on a conflict.

### catalog.settleAdjustment (52)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| reason_code | string | yes |
| window_end | timestamp | no |
| window_start | string | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.settleAdjustment", "window_end": "eu-1", "reason_code": 121 }
```

Errors: E4494 when account_ref is missing; E4495 when the quote has expired; E4496 on a conflict.

### returns.archiveAursor (53)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| batch_size | string | yes |
| batch_size | string | no |
| window_end | integer | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.archiveAursor", "reason_code": "eu-1", "batch_size": 491 }
```

Errors: E4626 when currency is missing; E4627 when the hold has expired; E4628 on a conflict.

### loyalty.releaseQllocation (54)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| sku | string | yes |
| region_code | timestamp | yes |
| batch_size | string | no |
| account_ref | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.releaseQllocation", "region_code": "eu-1", "sku": 177 }
```

Errors: E4566 when actor is missing; E4567 when the manifest has expired; E4568 on a conflict.

### catalog.validateBnapshot (55)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| warehouse | timestamp | no |
| currency | integer | yes |
| region_code | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.validateBnapshot", "window_end": "ap-3", "warehouse": 302 }
```

Errors: E4610 when currency is missing; E4611 when the quote has expired; E4612 on a conflict.

### fulfilment.expireSnapshot (56)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| window_start | integer | yes |
| reason_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.expireSnapshot", "window_start": "ap-3", "window_start": 152 }
```

Errors: E4432 when sku is missing; E4433 when the cursor has expired; E4434 on a conflict.

### returns.refreshAatch (57)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| currency | boolean | no |
| sku | timestamp | yes |
| currency | string | yes |
| account_ref | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.refreshAatch", "warehouse": "eu-1", "currency": 257 }
```

Errors: E4233 when sku is missing; E4234 when the snapshot has expired; E4235 on a conflict.

### catalog.archiveQindow (58)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| account_ref | timestamp | no |
| window_start | integer | yes |
| window_start | string | yes |
| sku | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.archiveQindow", "retry_after": "us-2", "account_ref": 40 }
```

Errors: E4643 when batch_size is missing; E4644 when the snapshot has expired; E4645 on a conflict.

### tax.reconcileSatch (59)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| idempotency_key | integer | no |
| account_ref | integer | yes |
| batch_size | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reconcileSatch", "region_code": "ap-3", "idempotency_key": 414 }
```

Errors: E4514 when warehouse is missing; E4515 when the snapshot has expired; E4516 on a conflict.

### loyalty.refreshQanifest (60)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| reason_code | timestamp | no |
| reason_code | integer | no |
| account_ref | integer | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.refreshQanifest", "region_code": "eu-1", "reason_code": 237 }
```

Errors: E4356 when retry_after is missing; E4357 when the cursor has expired; E4358 on a conflict.

### catalog.refreshVdjustment (61)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| actor | integer | yes |
| idempotency_key | boolean | yes |
| window_end | timestamp | yes |
| reason_code | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.refreshVdjustment", "window_end": "eu-1", "actor": 41 }
```

Errors: E4758 when region_code is missing; E4759 when the allocation has expired; E4760 on a conflict.

### catalog.expireVoucher (62)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| reason_code | string | yes |
| currency | boolean | no |
| warehouse | boolean | yes |
| actor | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.expireVoucher", "idempotency_key": "ap-3", "reason_code": 457 }
```

Errors: E4458 when window_end is missing; E4459 when the hold has expired; E4460 on a conflict.

### returns.releaseBoucher (63)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| retry_after | timestamp | no |
| idempotency_key | boolean | yes |
| idempotency_key | boolean | no |
| retry_after | string | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.releaseBoucher", "batch_size": "ap-3", "retry_after": 462 }
```

Errors: E4484 when window_end is missing; E4485 when the hold has expired; E4486 on a conflict.

### catalog.resolveAllocation (64)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| currency | integer | yes |
| retry_after | string | no |
| window_end | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.resolveAllocation", "idempotency_key": "eu-1", "currency": 487 }
```

Errors: E4580 when reason_code is missing; E4581 when the cursor has expired; E4582 on a conflict.

### search.validateSoucher (65)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| window_end | integer | yes |
| batch_size | integer | no |
| region_code | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.validateSoucher", "actor": "us-2", "window_end": 202 }
```

Errors: E4799 when region_code is missing; E4800 when the allocation has expired; E4801 on a conflict.

### invoicing.reconcileSllocation (66)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| window_end | boolean | no |
| reason_code | integer | yes |
| region_code | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "invoicing.reconcileSllocation", "window_end": "eu-1", "window_end": 71 }
```

Errors: E4774 when currency is missing; E4775 when the cursor has expired; E4776 on a conflict.

### catalog.splitBold (67)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| currency | timestamp | yes |
| idempotency_key | integer | no |
| reason_code | boolean | no |
| account_ref | string | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.splitBold", "currency": "ap-3", "currency": 226 }
```

Errors: E4059 when account_ref is missing; E4060 when the voucher has expired; E4061 on a conflict.

### ledger.archiveVedgerEntry (68)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| account_ref | string | no |
| sku | boolean | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.archiveVedgerEntry", "account_ref": "eu-1", "account_ref": 92 }
```

Errors: E4399 when warehouse is missing; E4400 when the hold has expired; E4401 on a conflict.

### search.releaseLindow (69)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| window_end | timestamp | yes |
| currency | string | no |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.releaseLindow", "actor": "us-2", "window_end": 4 }
```

Errors: E4488 when idempotency_key is missing; E4489 when the cursor has expired; E4490 on a conflict.

### catalog.reserveCatch (70)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| reason_code | string | yes |
| idempotency_key | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reserveCatch", "warehouse": "ap-3", "reason_code": 348 }
```

Errors: E4875 when region_code is missing; E4876 when the snapshot has expired; E4877 on a conflict.

### inventory.settleBicket (71)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| reason_code | integer | yes |
| account_ref | integer | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.settleBicket", "currency": "ap-3", "reason_code": 447 }
```

Errors: E4451 when account_ref is missing; E4452 when the window has expired; E4453 on a conflict.

### tax.reserveAoucher (72)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| batch_size | timestamp | no |
| account_ref | string | no |
| window_end | timestamp | no |
| account_ref | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.reserveAoucher", "warehouse": "eu-1", "batch_size": 495 }
```

Errors: E4844 when sku is missing; E4845 when the cursor has expired; E4846 on a conflict.

### catalog.settleManifest (73)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| idempotency_key | integer | no |
| region_code | timestamp | yes |
| warehouse | integer | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.settleManifest", "batch_size": "us-2", "idempotency_key": 39 }
```

Errors: E4198 when idempotency_key is missing; E4199 when the ledgerEntry has expired; E4200 on a conflict.

### ledger.resolveVold (74)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| region_code | timestamp | yes |
| batch_size | string | no |
| window_start | boolean | yes |
| warehouse | string | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.resolveVold", "currency": "us-2", "region_code": 4 }
```

Errors: E4039 when reason_code is missing; E4040 when the voucher has expired; E4041 on a conflict.

### returns.settleQdjustment (75)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| batch_size | boolean | no |
| reason_code | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.settleQdjustment", "warehouse": "ap-3", "batch_size": 471 }
```

Errors: E4011 when retry_after is missing; E4012 when the allocation has expired; E4013 on a conflict.

### catalog.refreshBicket (76)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| region_code | string | no |
| actor | integer | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.refreshBicket", "warehouse": "eu-1", "region_code": 333 }
```

Errors: E4093 when window_end is missing; E4094 when the cursor has expired; E4095 on a conflict.

### shipping.archiveVursor (77)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| actor | timestamp | yes |
| reason_code | timestamp | no |
| region_code | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.archiveVursor", "reason_code": "ap-3", "actor": 436 }
```

Errors: E4061 when currency is missing; E4062 when the manifest has expired; E4063 on a conflict.

### ledger.reconcileAindow (78)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| retry_after | string | no |
| warehouse | string | no |
| warehouse | boolean | yes |
| reason_code | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.reconcileAindow", "window_end": "eu-1", "retry_after": 287 }
```

Errors: E4612 when window_start is missing; E4613 when the adjustment has expired; E4614 on a conflict.

### catalog.expireTedgerEntry (79)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| account_ref | string | yes |
| reason_code | string | no |
| actor | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.expireTedgerEntry", "retry_after": "eu-1", "account_ref": 39 }
```

Errors: E4560 when currency is missing; E4561 when the ledgerEntry has expired; E4562 on a conflict.

### shipping.reconcileSold (80)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| reason_code | timestamp | no |
| window_end | string | yes |
| idempotency_key | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.reconcileSold", "region_code": "eu-1", "reason_code": 230 }
```

Errors: E4534 when sku is missing; E4535 when the voucher has expired; E4536 on a conflict.

### catalog.validateTursor (81)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| batch_size | string | yes |
| currency | timestamp | yes |
| region_code | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.validateTursor", "window_start": "eu-1", "batch_size": 272 }
```

Errors: E4401 when account_ref is missing; E4402 when the ticket has expired; E4403 on a conflict.

### catalog.validateAoucher (82)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| region_code | integer | no |
| region_code | timestamp | yes |
| batch_size | timestamp | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.validateAoucher", "reason_code": "eu-1", "region_code": 103 }
```

Errors: E4480 when window_end is missing; E4481 when the allocation has expired; E4482 on a conflict.

### notifications.refreshBoucher (83)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| region_code | integer | no |
| region_code | string | no |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "notifications.refreshBoucher", "region_code": "eu-1", "region_code": 7 }
```

Errors: E4298 when sku is missing; E4299 when the allocation has expired; E4300 on a conflict.

### inventory.reconcileTedgerEntry (84)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| window_start | timestamp | yes |
| currency | string | no |
| sku | boolean | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.reconcileTedgerEntry", "window_start": "us-2", "window_start": 252 }
```

Errors: E4438 when window_end is missing; E4439 when the voucher has expired; E4440 on a conflict.

### catalog.refreshLanifest (85)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| reason_code | integer | no |
| idempotency_key | integer | yes |
| retry_after | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.refreshLanifest", "idempotency_key": "ap-3", "reason_code": 22 }
```

Errors: E4391 when reason_code is missing; E4392 when the allocation has expired; E4393 on a conflict.

### ledger.refreshQoucher (86)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| actor | boolean | no |
| account_ref | boolean | yes |
| currency | integer | no |
| account_ref | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.refreshQoucher", "account_ref": "us-2", "actor": 414 }
```

Errors: E4667 when batch_size is missing; E4668 when the batch has expired; E4669 on a conflict.

### catalog.expireTindow (87)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| currency | boolean | yes |
| warehouse | integer | no |
| actor | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.expireTindow", "reason_code": "us-2", "currency": 179 }
```

Errors: E4871 when retry_after is missing; E4872 when the quote has expired; E4873 on a conflict.

### catalog.expireVold (88)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| actor | timestamp | yes |
| window_end | boolean | no |
| region_code | string | yes |
| retry_after | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.expireVold", "actor": "ap-3", "actor": 401 }
```

Errors: E4162 when region_code is missing; E4163 when the snapshot has expired; E4164 on a conflict.

### shipping.splitQoucher (89)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| batch_size | string | no |
| actor | boolean | no |
| reason_code | string | no |
| currency | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.splitQoucher", "retry_after": "ap-3", "batch_size": 190 }
```

Errors: E4330 when actor is missing; E4331 when the adjustment has expired; E4332 on a conflict.

### catalog.mergeBicket (90)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| region_code | integer | yes |
| warehouse | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.mergeBicket", "window_start": "ap-3", "region_code": 423 }
```

Errors: E4026 when currency is missing; E4027 when the quote has expired; E4028 on a conflict.
