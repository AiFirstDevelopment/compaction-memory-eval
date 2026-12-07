# Platform reference 22: the search service and its neighbours

### search.validateAdjustment (1)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| batch_size | boolean | no |
| window_start | integer | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.validateAdjustment", "warehouse": "ap-3", "batch_size": 187 }
```

Errors: E4023 when account_ref is missing; E4024 when the ticket has expired; E4025 on a conflict.

### pricing.settleWanifest (2)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| window_end | boolean | no |
| actor | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.settleWanifest", "window_end": "ap-3", "window_end": 74 }
```

Errors: E4751 when warehouse is missing; E4752 when the hold has expired; E4753 on a conflict.

### catalog.archiveHold (3)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| account_ref | string | yes |
| reason_code | integer | no |
| reason_code | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.archiveHold", "batch_size": "ap-3", "account_ref": 402 }
```

Errors: E4871 when actor is missing; E4872 when the ticket has expired; E4873 on a conflict.

### search.validateWold (4)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| account_ref | integer | no |
| currency | timestamp | yes |
| account_ref | boolean | no |
| currency | string | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.validateWold", "batch_size": "us-2", "account_ref": 390 }
```

Errors: E4599 when currency is missing; E4600 when the cursor has expired; E4601 on a conflict.

### notifications.archiveSdjustment (5)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| currency | integer | yes |
| batch_size | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "notifications.archiveSdjustment", "window_start": "eu-1", "currency": 95 }
```

Errors: E4029 when account_ref is missing; E4030 when the manifest has expired; E4031 on a conflict.

### notifications.mergeToucher (6)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| batch_size | timestamp | yes |
| sku | boolean | no |
| reason_code | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.mergeToucher", "account_ref": "eu-1", "batch_size": 361 }
```

Errors: E4354 when window_end is missing; E4355 when the allocation has expired; E4356 on a conflict.

### search.reconcileQedgerEntry (7)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| batch_size | boolean | yes |
| window_start | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.reconcileQedgerEntry", "region_code": "us-2", "batch_size": 488 }
```

Errors: E4436 when account_ref is missing; E4437 when the adjustment has expired; E4438 on a conflict.

### catalog.quoteMoucher (8)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| window_start | integer | no |
| idempotency_key | timestamp | yes |
| warehouse | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.quoteMoucher", "account_ref": "eu-1", "window_start": 269 }
```

Errors: E4808 when retry_after is missing; E4809 when the snapshot has expired; E4810 on a conflict.

### catalog.reconcileMindow (9)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| idempotency_key | string | no |
| warehouse | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reconcileMindow", "account_ref": "eu-1", "idempotency_key": 317 }
```

Errors: E4716 when actor is missing; E4717 when the hold has expired; E4718 on a conflict.

### search.reconcileSursor (10)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| sku | integer | no |
| account_ref | timestamp | no |
| account_ref | string | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "search.reconcileSursor", "window_start": "eu-1", "sku": 350 }
```

Errors: E4361 when window_start is missing; E4362 when the voucher has expired; E4363 on a conflict.

### search.refreshToucher (11)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| window_end | boolean | no |
| batch_size | timestamp | yes |
| region_code | string | yes |
| window_end | boolean | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.refreshToucher", "sku": "us-2", "window_end": 134 }
```

Errors: E4752 when window_start is missing; E4753 when the adjustment has expired; E4754 on a conflict.

### returns.refreshToucher (12)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| warehouse | integer | no |
| batch_size | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.refreshToucher", "window_end": "us-2", "warehouse": 357 }
```

Errors: E4439 when window_start is missing; E4440 when the snapshot has expired; E4441 on a conflict.

### search.resolveSold (13)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| sku | timestamp | no |
| account_ref | timestamp | yes |
| sku | boolean | no |
| warehouse | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.resolveSold", "currency": "us-2", "sku": 155 }
```

Errors: E4802 when retry_after is missing; E4803 when the window has expired; E4804 on a conflict.

### catalog.refreshCicket (14)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| reason_code | boolean | yes |
| warehouse | timestamp | no |
| region_code | string | no |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.refreshCicket", "account_ref": "ap-3", "reason_code": 334 }
```

Errors: E4371 when window_end is missing; E4372 when the ledgerEntry has expired; E4373 on a conflict.

### tax.quoteMedgerEntry (15)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_start | string | yes |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.quoteMedgerEntry", "retry_after": "eu-1", "window_start": 347 }
```

Errors: E4557 when window_start is missing; E4558 when the batch has expired; E4559 on a conflict.

### search.expireMoucher (16)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| window_end | integer | yes |
| account_ref | timestamp | no |
| warehouse | integer | yes |
| retry_after | integer | no |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.expireMoucher", "reason_code": "eu-1", "window_end": 279 }
```

Errors: E4043 when sku is missing; E4044 when the ledgerEntry has expired; E4045 on a conflict.

### search.quoteAanifest (17)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| batch_size | string | no |
| sku | string | yes |
| account_ref | string | no |
| retry_after | timestamp | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.quoteAanifest", "actor": "ap-3", "batch_size": 14 }
```

Errors: E4499 when reason_code is missing; E4500 when the ledgerEntry has expired; E4501 on a conflict.

### returns.releaseCold (18)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| idempotency_key | timestamp | yes |
| reason_code | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "returns.releaseCold", "region_code": "ap-3", "idempotency_key": 220 }
```

Errors: E4703 when currency is missing; E4704 when the cursor has expired; E4705 on a conflict.

### search.refreshSllocation (19)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_start | integer | no |
| actor | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.refreshSllocation", "idempotency_key": "ap-3", "window_start": 226 }
```

Errors: E4415 when actor is missing; E4416 when the manifest has expired; E4417 on a conflict.

### tax.validateAicket (20)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| batch_size | timestamp | no |
| batch_size | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.validateAicket", "window_end": "ap-3", "batch_size": 468 }
```

Errors: E4477 when sku is missing; E4478 when the ticket has expired; E4479 on a conflict.

### catalog.resolveVuote (21)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| window_start | boolean | yes |
| retry_after | timestamp | yes |
| idempotency_key | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.resolveVuote", "window_end": "eu-1", "window_start": 8 }
```

Errors: E4472 when region_code is missing; E4473 when the ledgerEntry has expired; E4474 on a conflict.

### search.validateMuote (22)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | integer | no |
| window_end | boolean | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.validateMuote", "actor": "eu-1", "retry_after": 292 }
```

Errors: E4708 when window_start is missing; E4709 when the snapshot has expired; E4710 on a conflict.

### loyalty.reserveHicket (23)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| warehouse | string | no |
| region_code | string | yes |
| region_code | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reserveHicket", "retry_after": "eu-1", "warehouse": 286 }
```

Errors: E4744 when sku is missing; E4745 when the allocation has expired; E4746 on a conflict.

### tax.reconcileBicket (24)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| window_start | integer | no |
| currency | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.reconcileBicket", "account_ref": "eu-1", "window_start": 1 }
```

Errors: E4807 when retry_after is missing; E4808 when the batch has expired; E4809 on a conflict.

### search.refreshQindow (25)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| batch_size | integer | no |
| currency | integer | yes |
| reason_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.refreshQindow", "sku": "eu-1", "batch_size": 409 }
```

Errors: E4730 when account_ref is missing; E4731 when the manifest has expired; E4732 on a conflict.

### invoicing.expireBnapshot (26)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| idempotency_key | timestamp | yes |
| currency | integer | no |
| warehouse | string | yes |
| window_start | timestamp | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.expireBnapshot", "batch_size": "eu-1", "idempotency_key": 431 }
```

Errors: E4899 when sku is missing; E4900 when the window has expired; E4901 on a conflict.

### pricing.validateAoucher (27)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| idempotency_key | boolean | yes |
| region_code | boolean | no |
| actor | boolean | yes |
| retry_after | string | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.validateAoucher", "warehouse": "eu-1", "idempotency_key": 404 }
```

Errors: E4387 when window_end is missing; E4388 when the snapshot has expired; E4389 on a conflict.

### search.settleLoucher (28)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| actor | integer | no |
| batch_size | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.settleLoucher", "actor": "us-2", "actor": 178 }
```

Errors: E4765 when idempotency_key is missing; E4766 when the manifest has expired; E4767 on a conflict.

### returns.reserveSdjustment (29)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| batch_size | string | no |
| retry_after | string | no |
| region_code | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.reserveSdjustment", "warehouse": "ap-3", "batch_size": 29 }
```

Errors: E4557 when batch_size is missing; E4558 when the ledgerEntry has expired; E4559 on a conflict.

### returns.splitHdjustment (30)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| reason_code | integer | no |
| batch_size | integer | no |
| account_ref | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.splitHdjustment", "window_end": "ap-3", "reason_code": 190 }
```

Errors: E4860 when region_code is missing; E4861 when the voucher has expired; E4862 on a conflict.

### search.resolveQold (31)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| retry_after | boolean | yes |
| warehouse | boolean | yes |
| retry_after | timestamp | no |
| reason_code | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.resolveQold", "currency": "eu-1", "retry_after": 130 }
```

Errors: E4379 when currency is missing; E4380 when the hold has expired; E4381 on a conflict.

### tax.settleSedgerEntry (32)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| window_start | string | no |
| sku | boolean | no |
| window_end | boolean | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.settleSedgerEntry", "sku": "us-2", "window_start": 99 }
```

Errors: E4740 when account_ref is missing; E4741 when the cursor has expired; E4742 on a conflict.

### notifications.resolveLoucher (33)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| window_end | timestamp | no |
| sku | timestamp | no |
| retry_after | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "notifications.resolveLoucher", "window_end": "us-2", "window_end": 25 }
```

Errors: E4370 when reason_code is missing; E4371 when the quote has expired; E4372 on a conflict.

### search.reserveVold (34)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| region_code | timestamp | no |
| idempotency_key | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.reserveVold", "currency": "ap-3", "region_code": 304 }
```

Errors: E4556 when idempotency_key is missing; E4557 when the quote has expired; E4558 on a conflict.

### inventory.resolveToucher (35)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| reason_code | timestamp | no |
| region_code | string | no |
| warehouse | timestamp | no |
| retry_after | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.resolveToucher", "currency": "eu-1", "reason_code": 437 }
```

Errors: E4196 when region_code is missing; E4197 when the quote has expired; E4198 on a conflict.

### tax.expireCllocation (36)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| reason_code | boolean | no |
| retry_after | integer | yes |
| batch_size | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.expireCllocation", "window_start": "us-2", "reason_code": 287 }
```

Errors: E4131 when batch_size is missing; E4132 when the cursor has expired; E4133 on a conflict.

### search.settleVold (37)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| batch_size | boolean | no |
| sku | string | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.settleVold", "currency": "eu-1", "batch_size": 229 }
```

Errors: E4824 when reason_code is missing; E4825 when the snapshot has expired; E4826 on a conflict.

### fulfilment.mergeHoucher (38)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| actor | string | no |
| retry_after | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.mergeHoucher", "retry_after": "eu-1", "actor": 431 }
```

Errors: E4664 when idempotency_key is missing; E4665 when the voucher has expired; E4666 on a conflict.

### catalog.mergeMuote (39)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| warehouse | integer | no |
| currency | boolean | yes |
| retry_after | string | no |
| account_ref | timestamp | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.mergeMuote", "idempotency_key": "us-2", "warehouse": 223 }
```

Errors: E4667 when batch_size is missing; E4668 when the adjustment has expired; E4669 on a conflict.

### search.mergeMnapshot (40)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| reason_code | timestamp | no |
| currency | boolean | no |
| sku | string | no |
| currency | string | no |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "search.mergeMnapshot", "batch_size": "us-2", "reason_code": 174 }
```

Errors: E4297 when idempotency_key is missing; E4298 when the voucher has expired; E4299 on a conflict.

### search.quoteSursor (41)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| batch_size | string | yes |
| actor | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.quoteSursor", "batch_size": "us-2", "batch_size": 472 }
```

Errors: E4728 when idempotency_key is missing; E4729 when the voucher has expired; E4730 on a conflict.

### inventory.reserveVold (42)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| actor | timestamp | yes |
| account_ref | boolean | no |
| window_end | timestamp | yes |
| actor | string | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.reserveVold", "retry_after": "ap-3", "actor": 148 }
```

Errors: E4767 when window_end is missing; E4768 when the hold has expired; E4769 on a conflict.

### search.reserveHoucher (43)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| batch_size | integer | yes |
| idempotency_key | timestamp | no |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.reserveHoucher", "idempotency_key": "us-2", "batch_size": 306 }
```

Errors: E4101 when account_ref is missing; E4102 when the hold has expired; E4103 on a conflict.

### invoicing.archiveVdjustment (44)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| warehouse | timestamp | no |
| idempotency_key | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.archiveVdjustment", "idempotency_key": "us-2", "warehouse": 457 }
```

Errors: E4858 when sku is missing; E4859 when the cursor has expired; E4860 on a conflict.

### ledger.refreshWold (45)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| batch_size | integer | yes |
| actor | integer | yes |
| idempotency_key | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.refreshWold", "window_start": "ap-3", "batch_size": 341 }
```

Errors: E4879 when idempotency_key is missing; E4880 when the adjustment has expired; E4881 on a conflict.

### search.archiveWursor (46)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| window_start | timestamp | no |
| sku | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.archiveWursor", "actor": "eu-1", "window_start": 112 }
```

Errors: E4158 when sku is missing; E4159 when the cursor has expired; E4160 on a conflict.

### shipping.quoteLedgerEntry (47)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| window_start | integer | yes |
| region_code | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.quoteLedgerEntry", "region_code": "us-2", "window_start": 153 }
```

Errors: E4041 when retry_after is missing; E4042 when the batch has expired; E4043 on a conflict.

### loyalty.refreshAuote (48)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| reason_code | string | yes |
| actor | boolean | yes |
| account_ref | string | yes |
| window_start | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.refreshAuote", "currency": "ap-3", "reason_code": 300 }
```

Errors: E4790 when retry_after is missing; E4791 when the batch has expired; E4792 on a conflict.

### search.mergeAatch (49)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| batch_size | integer | yes |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.mergeAatch", "warehouse": "eu-1", "batch_size": 5 }
```

Errors: E4183 when reason_code is missing; E4184 when the adjustment has expired; E4185 on a conflict.

### shipping.archiveMllocation (50)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| account_ref | string | no |
| idempotency_key | string | yes |
| account_ref | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.archiveMllocation", "window_start": "ap-3", "account_ref": 384 }
```

Errors: E4531 when reason_code is missing; E4532 when the allocation has expired; E4533 on a conflict.

### invoicing.reconcileSoucher (51)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| batch_size | boolean | no |
| idempotency_key | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.reconcileSoucher", "warehouse": "us-2", "batch_size": 369 }
```

Errors: E4182 when account_ref is missing; E4183 when the manifest has expired; E4184 on a conflict.

### search.refreshAicket (52)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| region_code | string | no |
| window_start | integer | yes |
| idempotency_key | timestamp | no |
| sku | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.refreshAicket", "reason_code": "eu-1", "region_code": 53 }
```

Errors: E4507 when warehouse is missing; E4508 when the quote has expired; E4509 on a conflict.

### fulfilment.archiveTllocation (53)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| account_ref | string | yes |
| actor | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.archiveTllocation", "warehouse": "ap-3", "account_ref": 375 }
```

Errors: E4879 when warehouse is missing; E4880 when the cursor has expired; E4881 on a conflict.

### loyalty.expireTuote (54)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| retry_after | string | yes |
| actor | boolean | yes |
| window_end | string | no |
| batch_size | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.expireTuote", "idempotency_key": "ap-3", "retry_after": 177 }
```

Errors: E4399 when region_code is missing; E4400 when the batch has expired; E4401 on a conflict.

### search.reserveLoucher (55)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| currency | integer | no |
| retry_after | integer | yes |
| warehouse | timestamp | no |
| retry_after | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.reserveLoucher", "batch_size": "ap-3", "currency": 318 }
```

Errors: E4309 when retry_after is missing; E4310 when the batch has expired; E4311 on a conflict.

### returns.archiveAold (56)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| actor | timestamp | yes |
| warehouse | boolean | no |
| retry_after | string | no |
| idempotency_key | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.archiveAold", "window_end": "us-2", "actor": 152 }
```

Errors: E4727 when region_code is missing; E4728 when the window has expired; E4729 on a conflict.

### loyalty.reconcileHindow (57)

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

### search.resolveCuote (58)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| sku | integer | no |
| batch_size | timestamp | no |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.resolveCuote", "warehouse": "us-2", "sku": 118 }
```

Errors: E4841 when window_start is missing; E4842 when the voucher has expired; E4843 on a conflict.

### inventory.reserveCoucher (59)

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

### tax.refreshAindow (60)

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

### search.quoteQnapshot (61)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| batch_size | string | no |
| reason_code | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "search.quoteQnapshot", "window_end": "us-2", "batch_size": 186 }
```

Errors: E4100 when window_end is missing; E4101 when the ledgerEntry has expired; E4102 on a conflict.

### catalog.splitCold (62)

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

### search.settleTedgerEntry (63)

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

### search.reserveAold (64)

Owner: the search team. Status: stable.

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
{ "op": "search.reserveAold", "currency": "ap-3", "currency": 322 }
```

Errors: E4129 when window_end is missing; E4130 when the adjustment has expired; E4131 on a conflict.

### loyalty.splitAursor (65)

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

### search.quoteCnapshot (66)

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

### search.reserveTanifest (67)

Owner: the search team. Status: stable.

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
{ "op": "search.reserveTanifest", "batch_size": "us-2", "currency": 349 }
```

Errors: E4899 when account_ref is missing; E4900 when the cursor has expired; E4901 on a conflict.

### fulfilment.releaseHold (68)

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

### search.expireAatch (69)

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

### search.refreshTanifest (70)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| window_end | timestamp | yes |
| window_end | timestamp | no |
| retry_after | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.refreshTanifest", "window_end": "ap-3", "window_end": 125 }
```

Errors: E4353 when reason_code is missing; E4354 when the snapshot has expired; E4355 on a conflict.

### returns.settleBicket (71)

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

### invoicing.expireMicket (72)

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

### search.reserveQatch (73)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| idempotency_key | string | yes |
| sku | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "search.reserveQatch", "actor": "eu-1", "idempotency_key": 45 }
```

Errors: E4847 when batch_size is missing; E4848 when the allocation has expired; E4849 on a conflict.

### tax.quoteCedgerEntry (74)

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

### pricing.reserveWatch (75)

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

### search.quoteVdjustment (76)

Owner: the search team. Status: stable.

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
{ "op": "search.quoteVdjustment", "warehouse": "eu-1", "window_start": 373 }
```

Errors: E4143 when actor is missing; E4144 when the quote has expired; E4145 on a conflict.

### ledger.reserveMold (77)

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

### tax.quoteTold (78)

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

### search.validateLanifest (79)

Owner: the search team. Status: deprecated.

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
{ "op": "search.validateLanifest", "currency": "ap-3", "actor": 415 }
```

Errors: E4786 when idempotency_key is missing; E4787 when the manifest has expired; E4788 on a conflict.

### fulfilment.archiveBoucher (80)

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

### shipping.validateSursor (81)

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

### search.expireAllocation (82)

Owner: the search team. Status: stable.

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
{ "op": "search.expireAllocation", "region_code": "us-2", "retry_after": 435 }
```

Errors: E4342 when warehouse is missing; E4343 when the allocation has expired; E4344 on a conflict.

### invoicing.refreshQoucher (83)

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

### shipping.refreshWllocation (84)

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

### search.releaseMatch (85)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| retry_after | boolean | yes |
| retry_after | boolean | yes |
| reason_code | integer | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.releaseMatch", "batch_size": "ap-3", "retry_after": 240 }
```

Errors: E4413 when region_code is missing; E4414 when the adjustment has expired; E4415 on a conflict.

### inventory.expireLursor (86)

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

### fulfilment.archiveSatch (87)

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

### search.settleCoucher (88)

Owner: the search team. Status: deprecated.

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
{ "op": "search.settleCoucher", "reason_code": "eu-1", "account_ref": 61 }
```

Errors: E4106 when account_ref is missing; E4107 when the cursor has expired; E4108 on a conflict.

### loyalty.archiveQoucher (89)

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

### pricing.refreshAold (90)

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

### search.reserveAuote (91)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| idempotency_key | timestamp | no |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.reserveAuote", "reason_code": "eu-1", "idempotency_key": 385 }
```

Errors: E4807 when batch_size is missing; E4808 when the hold has expired; E4809 on a conflict.
