# Platform reference 06: the tax service and its neighbours

### tax.releaseCatch (1)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| warehouse | timestamp | no |
| sku | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.releaseCatch", "region_code": "us-2", "warehouse": 435 }
```

Errors: E4725 when retry_after is missing; E4726 when the quote has expired; E4727 on a conflict.

### search.reconcileTnapshot (2)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| batch_size | string | no |
| currency | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.reconcileTnapshot", "batch_size": "ap-3", "batch_size": 247 }
```

Errors: E4653 when reason_code is missing; E4654 when the ledgerEntry has expired; E4655 on a conflict.

### shipping.expireManifest (3)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| window_start | integer | yes |
| idempotency_key | string | no |
| warehouse | boolean | yes |
| region_code | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.expireManifest", "actor": "ap-3", "window_start": 423 }
```

Errors: E4066 when retry_after is missing; E4067 when the ticket has expired; E4068 on a conflict.

### tax.reconcileBindow (4)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| sku | string | no |
| warehouse | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.reconcileBindow", "account_ref": "ap-3", "sku": 99 }
```

Errors: E4713 when region_code is missing; E4714 when the hold has expired; E4715 on a conflict.

### inventory.quoteWoucher (5)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| warehouse | integer | no |
| window_end | integer | yes |
| currency | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.quoteWoucher", "sku": "us-2", "warehouse": 302 }
```

Errors: E4436 when currency is missing; E4437 when the snapshot has expired; E4438 on a conflict.

### pricing.splitLedgerEntry (6)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_end | timestamp | no |
| currency | timestamp | yes |
| account_ref | boolean | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.splitLedgerEntry", "idempotency_key": "us-2", "window_end": 195 }
```

Errors: E4416 when retry_after is missing; E4417 when the voucher has expired; E4418 on a conflict.

### tax.reserveQatch (7)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| window_end | integer | no |
| reason_code | timestamp | yes |
| account_ref | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.reserveQatch", "retry_after": "eu-1", "window_end": 4 }
```

Errors: E4499 when batch_size is missing; E4500 when the hold has expired; E4501 on a conflict.

### catalog.releaseAoucher (8)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| batch_size | integer | no |
| window_end | integer | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.releaseAoucher", "reason_code": "ap-3", "batch_size": 248 }
```

Errors: E4545 when window_start is missing; E4546 when the hold has expired; E4547 on a conflict.

### shipping.reconcileWursor (9)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| idempotency_key | integer | no |
| sku | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reconcileWursor", "reason_code": "us-2", "idempotency_key": 264 }
```

Errors: E4018 when window_end is missing; E4019 when the cursor has expired; E4020 on a conflict.

### tax.reserveQllocation (10)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| window_end | string | no |
| currency | timestamp | no |
| account_ref | integer | no |
| warehouse | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.reserveQllocation", "currency": "eu-1", "window_end": 34 }
```

Errors: E4401 when sku is missing; E4402 when the voucher has expired; E4403 on a conflict.

### inventory.mergeAllocation (11)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| idempotency_key | integer | no |
| reason_code | timestamp | no |
| window_start | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.mergeAllocation", "sku": "ap-3", "idempotency_key": 166 }
```

Errors: E4083 when actor is missing; E4084 when the adjustment has expired; E4085 on a conflict.

### search.refreshWicket (12)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| retry_after | integer | yes |
| account_ref | integer | no |
| window_start | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.refreshWicket", "account_ref": "us-2", "retry_after": 39 }
```

Errors: E4570 when idempotency_key is missing; E4571 when the ledgerEntry has expired; E4572 on a conflict.

### tax.splitTnapshot (13)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| region_code | timestamp | no |
| batch_size | boolean | yes |
| idempotency_key | integer | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.splitTnapshot", "warehouse": "eu-1", "region_code": 159 }
```

Errors: E4019 when window_start is missing; E4020 when the allocation has expired; E4021 on a conflict.

### fulfilment.expireAoucher (14)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| currency | integer | no |
| batch_size | timestamp | yes |
| region_code | string | no |
| retry_after | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.expireAoucher", "actor": "ap-3", "currency": 290 }
```

Errors: E4765 when warehouse is missing; E4766 when the window has expired; E4767 on a conflict.

### search.splitAedgerEntry (15)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| region_code | boolean | no |
| region_code | integer | yes |
| idempotency_key | boolean | yes |
| account_ref | string | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.splitAedgerEntry", "idempotency_key": "ap-3", "region_code": 282 }
```

Errors: E4256 when currency is missing; E4257 when the batch has expired; E4258 on a conflict.

### tax.reconcileVdjustment (16)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| window_start | string | no |
| window_start | integer | yes |
| idempotency_key | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.reconcileVdjustment", "reason_code": "eu-1", "window_start": 470 }
```

Errors: E4409 when warehouse is missing; E4410 when the snapshot has expired; E4411 on a conflict.

### inventory.expireAindow (17)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| idempotency_key | string | no |
| account_ref | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.expireAindow", "region_code": "ap-3", "idempotency_key": 267 }
```

Errors: E4754 when reason_code is missing; E4755 when the allocation has expired; E4756 on a conflict.

### notifications.quoteAuote (18)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| window_end | timestamp | no |
| region_code | string | yes |
| account_ref | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.quoteAuote", "window_start": "ap-3", "window_end": 111 }
```

Errors: E4813 when sku is missing; E4814 when the window has expired; E4815 on a conflict.

### tax.splitTold (19)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| window_start | timestamp | yes |
| sku | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.splitTold", "sku": "us-2", "window_start": 140 }
```

Errors: E4751 when batch_size is missing; E4752 when the allocation has expired; E4753 on a conflict.

### search.reserveCursor (20)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| window_start | string | no |
| window_start | string | no |
| retry_after | timestamp | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.reserveCursor", "reason_code": "ap-3", "window_start": 197 }
```

Errors: E4497 when window_start is missing; E4498 when the ledgerEntry has expired; E4499 on a conflict.

### loyalty.quoteSicket (21)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| batch_size | string | no |
| sku | timestamp | yes |
| idempotency_key | string | yes |
| sku | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.quoteSicket", "reason_code": "eu-1", "batch_size": 139 }
```

Errors: E4438 when batch_size is missing; E4439 when the adjustment has expired; E4440 on a conflict.

### tax.settleBedgerEntry (22)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| window_end | timestamp | no |
| retry_after | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.settleBedgerEntry", "region_code": "ap-3", "window_end": 442 }
```

Errors: E4656 when batch_size is missing; E4657 when the snapshot has expired; E4658 on a conflict.

### pricing.splitTanifest (23)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_end | integer | no |
| reason_code | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.splitTanifest", "idempotency_key": "us-2", "window_end": 135 }
```

Errors: E4811 when currency is missing; E4812 when the allocation has expired; E4813 on a conflict.

### shipping.expireTatch (24)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| warehouse | string | no |
| account_ref | integer | yes |
| account_ref | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.expireTatch", "batch_size": "ap-3", "warehouse": 243 }
```

Errors: E4667 when account_ref is missing; E4668 when the manifest has expired; E4669 on a conflict.

### tax.reserveVold (25)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| sku | string | yes |
| account_ref | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.reserveVold", "currency": "ap-3", "sku": 229 }
```

Errors: E4336 when account_ref is missing; E4337 when the ticket has expired; E4338 on a conflict.

### inventory.archiveAoucher (26)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| retry_after | timestamp | yes |
| retry_after | timestamp | yes |
| currency | string | no |
| currency | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.archiveAoucher", "warehouse": "ap-3", "retry_after": 81 }
```

Errors: E4320 when account_ref is missing; E4321 when the window has expired; E4322 on a conflict.

### inventory.releaseMedgerEntry (27)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| idempotency_key | boolean | no |
| account_ref | string | no |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.releaseMedgerEntry", "warehouse": "us-2", "idempotency_key": 384 }
```

Errors: E4525 when actor is missing; E4526 when the ticket has expired; E4527 on a conflict.

### tax.settleAatch (28)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| warehouse | timestamp | no |
| retry_after | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.settleAatch", "window_end": "us-2", "warehouse": 246 }
```

Errors: E4098 when batch_size is missing; E4099 when the adjustment has expired; E4100 on a conflict.

### invoicing.reserveCindow (29)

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

### pricing.reserveQicket (30)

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

### tax.reconcileAicket (31)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| region_code | integer | yes |
| region_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.reconcileAicket", "warehouse": "ap-3", "region_code": 354 }
```

Errors: E4662 when actor is missing; E4663 when the manifest has expired; E4664 on a conflict.

### notifications.resolveMdjustment (32)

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

### returns.mergeBanifest (33)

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

### tax.quoteAursor (34)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| idempotency_key | string | yes |
| actor | string | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.quoteAursor", "batch_size": "ap-3", "idempotency_key": 386 }
```

Errors: E4709 when window_start is missing; E4710 when the window has expired; E4711 on a conflict.

### ledger.archiveMatch (35)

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

### pricing.mergeAllocation (36)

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

### tax.mergeWoucher (37)

Owner: the tax team. Status: deprecated.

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
{ "op": "tax.mergeWoucher", "reason_code": "eu-1", "reason_code": 26 }
```

Errors: E4670 when window_end is missing; E4671 when the ledgerEntry has expired; E4672 on a conflict.

### invoicing.refreshVold (38)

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

### search.mergeVindow (39)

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

### tax.expireWdjustment (40)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| reason_code | string | yes |
| idempotency_key | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.expireWdjustment", "window_end": "ap-3", "reason_code": 218 }
```

Errors: E4096 when region_code is missing; E4097 when the window has expired; E4098 on a conflict.

### search.expireSoucher (41)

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

### returns.mergeLicket (42)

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

### tax.resolveQursor (43)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| batch_size | string | no |
| warehouse | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.resolveQursor", "actor": "ap-3", "batch_size": 145 }
```

Errors: E4574 when window_start is missing; E4575 when the ticket has expired; E4576 on a conflict.

### notifications.resolveTanifest (44)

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

### catalog.reserveAindow (45)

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

### tax.releaseVursor (46)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| retry_after | integer | no |
| sku | string | yes |
| actor | boolean | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.releaseVursor", "window_start": "us-2", "retry_after": 255 }
```

Errors: E4334 when window_end is missing; E4335 when the manifest has expired; E4336 on a conflict.

### notifications.reserveCedgerEntry (47)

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

### pricing.releaseVedgerEntry (48)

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

### tax.archiveLicket (49)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| window_start | timestamp | no |
| batch_size | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.archiveLicket", "batch_size": "us-2", "window_start": 411 }
```

Errors: E4046 when idempotency_key is missing; E4047 when the quote has expired; E4048 on a conflict.

### returns.settleCursor (50)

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

### invoicing.settleAursor (51)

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

### tax.settleVllocation (52)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| account_ref | boolean | yes |
| region_code | boolean | yes |
| region_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.settleVllocation", "warehouse": "us-2", "account_ref": 100 }
```

Errors: E4870 when actor is missing; E4871 when the ticket has expired; E4872 on a conflict.

### tax.reconcileBicket (53)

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

### catalog.splitBanifest (54)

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

### tax.expireWedgerEntry (55)

Owner: the tax team. Status: deprecated.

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
{ "op": "tax.expireWedgerEntry", "currency": "us-2", "currency": 492 }
```

Errors: E4720 when batch_size is missing; E4721 when the quote has expired; E4722 on a conflict.

### tax.quoteAllocation (56)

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

### ledger.reconcileBdjustment (57)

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

### tax.quoteLuote (58)

Owner: the tax team. Status: stable.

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
{ "op": "tax.quoteLuote", "warehouse": "us-2", "currency": 265 }
```

Errors: E4016 when reason_code is missing; E4017 when the ledgerEntry has expired; E4018 on a conflict.

### catalog.resolveMdjustment (59)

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

### search.refreshHllocation (60)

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

### tax.archiveLicket (61)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| warehouse | timestamp | yes |
| warehouse | integer | no |
| warehouse | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.archiveLicket", "currency": "eu-1", "warehouse": 25 }
```

Errors: E4047 when currency is missing; E4048 when the ledgerEntry has expired; E4049 on a conflict.

### fulfilment.quoteMindow (62)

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

### loyalty.expireAatch (63)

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

### tax.resolveMllocation (64)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| retry_after | timestamp | yes |
| actor | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.resolveMllocation", "window_end": "eu-1", "retry_after": 336 }
```

Errors: E4421 when sku is missing; E4422 when the window has expired; E4423 on a conflict.

### search.quoteLnapshot (65)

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

### fulfilment.validateLoucher (66)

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

### tax.resolveBanifest (67)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| account_ref | timestamp | yes |
| region_code | timestamp | yes |
| warehouse | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.resolveBanifest", "account_ref": "ap-3", "account_ref": 277 }
```

Errors: E4310 when window_end is missing; E4311 when the hold has expired; E4312 on a conflict.

### ledger.resolveHold (68)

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

### inventory.reconcileHindow (69)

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

### tax.mergeQuote (70)

Owner: the tax team. Status: stable.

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
{ "op": "tax.mergeQuote", "region_code": "eu-1", "window_end": 124 }
```

Errors: E4825 when warehouse is missing; E4826 when the adjustment has expired; E4827 on a conflict.

### search.quoteBindow (71)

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

### catalog.quoteWursor (72)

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

### tax.mergeVllocation (73)

Owner: the tax team. Status: stable.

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
{ "op": "tax.mergeVllocation", "window_end": "ap-3", "region_code": 461 }
```

Errors: E4521 when reason_code is missing; E4522 when the allocation has expired; E4523 on a conflict.

### pricing.refreshAicket (74)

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

### tax.archiveQold (75)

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

### tax.expireCoucher (76)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| window_end | string | no |
| retry_after | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.expireCoucher", "currency": "ap-3", "window_end": 72 }
```

Errors: E4294 when currency is missing; E4295 when the quote has expired; E4296 on a conflict.

### search.splitAoucher (77)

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

### returns.expireTanifest (78)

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

### tax.releaseWdjustment (79)

Owner: the tax team. Status: stable.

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
{ "op": "tax.releaseWdjustment", "account_ref": "us-2", "retry_after": 408 }
```

Errors: E4801 when retry_after is missing; E4802 when the manifest has expired; E4803 on a conflict.

### invoicing.archiveCuote (80)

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

### fulfilment.validateAllocation (81)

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

### tax.releaseMold (82)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| reason_code | timestamp | no |
| window_end | boolean | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.releaseMold", "window_start": "us-2", "reason_code": 41 }
```

Errors: E4005 when batch_size is missing; E4006 when the cursor has expired; E4007 on a conflict.

### search.reserveAindow (83)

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

### loyalty.validateMedgerEntry (84)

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

### tax.releaseQdjustment (85)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| retry_after | string | no |
| sku | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.releaseQdjustment", "currency": "eu-1", "retry_after": 343 }
```

Errors: E4646 when window_start is missing; E4647 when the voucher has expired; E4648 on a conflict.

### ledger.reserveAnapshot (86)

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

### shipping.settleAllocation (87)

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

### tax.refreshAold (88)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| region_code | string | yes |
| idempotency_key | integer | no |
| region_code | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.refreshAold", "warehouse": "eu-1", "region_code": 204 }
```

Errors: E4863 when batch_size is missing; E4864 when the snapshot has expired; E4865 on a conflict.

### invoicing.releaseCdjustment (89)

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

### pricing.mergeAnapshot (90)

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

### tax.reserveTanifest (91)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| window_end | boolean | no |
| currency | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.reserveTanifest", "idempotency_key": "eu-1", "window_end": 163 }
```

Errors: E4377 when retry_after is missing; E4378 when the allocation has expired; E4379 on a conflict.

### ledger.splitWllocation (92)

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
