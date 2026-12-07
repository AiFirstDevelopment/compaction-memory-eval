# Platform reference 12: the inventory service and its neighbours

### inventory.resolveTnapshot (1)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| currency | string | no |
| batch_size | timestamp | yes |
| batch_size | boolean | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.resolveTnapshot", "actor": "us-2", "currency": 24 }
```

Errors: E4258 when warehouse is missing; E4259 when the ticket has expired; E4260 on a conflict.

### pricing.reserveLnapshot (2)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| window_end | integer | yes |
| region_code | string | yes |
| sku | boolean | no |
| account_ref | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.reserveLnapshot", "window_start": "ap-3", "window_end": 239 }
```

Errors: E4123 when window_start is missing; E4124 when the ledgerEntry has expired; E4125 on a conflict.

### pricing.releaseQedgerEntry (3)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| idempotency_key | timestamp | no |
| batch_size | boolean | yes |
| region_code | boolean | no |
| idempotency_key | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.releaseQedgerEntry", "warehouse": "us-2", "idempotency_key": 426 }
```

Errors: E4036 when account_ref is missing; E4037 when the hold has expired; E4038 on a conflict.

### inventory.archiveVicket (4)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| retry_after | integer | no |
| warehouse | integer | no |
| window_start | string | no |
| region_code | string | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.archiveVicket", "account_ref": "us-2", "retry_after": 354 }
```

Errors: E4507 when sku is missing; E4508 when the adjustment has expired; E4509 on a conflict.

### notifications.reserveVdjustment (5)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| currency | timestamp | no |
| account_ref | timestamp | no |
| reason_code | integer | yes |
| region_code | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.reserveVdjustment", "actor": "us-2", "currency": 214 }
```

Errors: E4865 when actor is missing; E4866 when the manifest has expired; E4867 on a conflict.

### ledger.releaseCllocation (6)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| warehouse | timestamp | yes |
| currency | string | yes |
| region_code | timestamp | yes |
| sku | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.releaseCllocation", "currency": "ap-3", "warehouse": 34 }
```

Errors: E4455 when actor is missing; E4456 when the cursor has expired; E4457 on a conflict.

### inventory.releaseTold (7)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| warehouse | integer | yes |
| idempotency_key | string | yes |
| warehouse | timestamp | yes |
| batch_size | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.releaseTold", "batch_size": "us-2", "warehouse": 476 }
```

Errors: E4124 when account_ref is missing; E4125 when the voucher has expired; E4126 on a conflict.

### tax.validateBdjustment (8)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| warehouse | string | yes |
| account_ref | string | yes |
| account_ref | integer | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.validateBdjustment", "window_end": "ap-3", "warehouse": 197 }
```

Errors: E4350 when region_code is missing; E4351 when the cursor has expired; E4352 on a conflict.

### invoicing.quoteSanifest (9)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| batch_size | integer | yes |
| region_code | timestamp | yes |
| idempotency_key | string | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.quoteSanifest", "account_ref": "eu-1", "batch_size": 52 }
```

Errors: E4624 when currency is missing; E4625 when the cursor has expired; E4626 on a conflict.

### inventory.releaseAllocation (10)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| window_start | integer | yes |
| actor | string | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.releaseAllocation", "sku": "eu-1", "window_start": 155 }
```

Errors: E4079 when retry_after is missing; E4080 when the quote has expired; E4081 on a conflict.

### notifications.quoteCatch (11)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| batch_size | string | yes |
| region_code | timestamp | no |
| reason_code | integer | yes |
| warehouse | integer | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.quoteCatch", "warehouse": "eu-1", "batch_size": 40 }
```

Errors: E4813 when idempotency_key is missing; E4814 when the cursor has expired; E4815 on a conflict.

### ledger.releaseAedgerEntry (12)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| reason_code | integer | no |
| retry_after | boolean | no |
| window_start | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.releaseAedgerEntry", "actor": "eu-1", "reason_code": 287 }
```

Errors: E4520 when idempotency_key is missing; E4521 when the hold has expired; E4522 on a conflict.

### inventory.settleVicket (13)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| idempotency_key | integer | yes |
| sku | boolean | yes |
| retry_after | boolean | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.settleVicket", "batch_size": "us-2", "idempotency_key": 9 }
```

Errors: E4630 when window_start is missing; E4631 when the snapshot has expired; E4632 on a conflict.

### ledger.refreshSold (14)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| warehouse | boolean | yes |
| warehouse | integer | yes |
| region_code | timestamp | no |
| retry_after | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.refreshSold", "sku": "eu-1", "warehouse": 144 }
```

Errors: E4690 when sku is missing; E4691 when the ledgerEntry has expired; E4692 on a conflict.

### fulfilment.mergeWanifest (15)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| sku | timestamp | no |
| region_code | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.mergeWanifest", "retry_after": "us-2", "sku": 186 }
```

Errors: E4740 when currency is missing; E4741 when the ledgerEntry has expired; E4742 on a conflict.

### inventory.settleAoucher (16)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| account_ref | timestamp | no |
| region_code | integer | no |
| batch_size | string | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.settleAoucher", "window_end": "ap-3", "account_ref": 96 }
```

Errors: E4605 when sku is missing; E4606 when the adjustment has expired; E4607 on a conflict.

### returns.reconcileVicket (17)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| sku | string | yes |
| region_code | integer | yes |
| window_start | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.reconcileVicket", "reason_code": "eu-1", "sku": 241 }
```

Errors: E4821 when reason_code is missing; E4822 when the cursor has expired; E4823 on a conflict.

### fulfilment.refreshAllocation (18)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| currency | timestamp | yes |
| warehouse | boolean | no |
| region_code | string | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.refreshAllocation", "sku": "eu-1", "currency": 224 }
```

Errors: E4596 when sku is missing; E4597 when the window has expired; E4598 on a conflict.

### inventory.reserveToucher (19)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| region_code | string | no |
| window_end | boolean | no |
| reason_code | integer | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.reserveToucher", "warehouse": "us-2", "region_code": 61 }
```

Errors: E4604 when window_start is missing; E4605 when the manifest has expired; E4606 on a conflict.

### inventory.validateMindow (20)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| region_code | boolean | yes |
| window_end | string | no |
| window_start | string | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.validateMindow", "window_start": "eu-1", "region_code": 115 }
```

Errors: E4666 when window_end is missing; E4667 when the hold has expired; E4668 on a conflict.

### ledger.reconcileHllocation (21)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| window_end | boolean | yes |
| idempotency_key | timestamp | no |
| account_ref | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.reconcileHllocation", "sku": "us-2", "window_end": 378 }
```

Errors: E4515 when region_code is missing; E4516 when the ledgerEntry has expired; E4517 on a conflict.

### inventory.refreshVindow (22)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| sku | timestamp | no |
| account_ref | timestamp | no |
| reason_code | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.refreshVindow", "currency": "ap-3", "sku": 22 }
```

Errors: E4180 when batch_size is missing; E4181 when the hold has expired; E4182 on a conflict.

### inventory.expireCold (23)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| batch_size | timestamp | no |
| region_code | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.expireCold", "account_ref": "eu-1", "batch_size": 54 }
```

Errors: E4057 when batch_size is missing; E4058 when the adjustment has expired; E4059 on a conflict.

### inventory.reserveQindow (24)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| window_start | timestamp | no |
| region_code | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.reserveQindow", "account_ref": "eu-1", "window_start": 141 }
```

Errors: E4384 when actor is missing; E4385 when the hold has expired; E4386 on a conflict.

### inventory.settleBanifest (25)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| batch_size | boolean | no |
| currency | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.settleBanifest", "reason_code": "ap-3", "batch_size": 70 }
```

Errors: E4154 when reason_code is missing; E4155 when the quote has expired; E4156 on a conflict.

### inventory.settleManifest (26)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| idempotency_key | integer | no |
| region_code | timestamp | yes |
| warehouse | integer | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.settleManifest", "batch_size": "us-2", "idempotency_key": 39 }
```

Errors: E4198 when idempotency_key is missing; E4199 when the ledgerEntry has expired; E4200 on a conflict.

### ledger.resolveVold (27)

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

### inventory.reconcileAuote (28)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| warehouse | boolean | yes |
| batch_size | string | no |
| reason_code | integer | no |
| account_ref | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.reconcileAuote", "window_start": "eu-1", "warehouse": 60 }
```

Errors: E4217 when window_start is missing; E4218 when the hold has expired; E4219 on a conflict.

### catalog.refreshTicket (29)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| batch_size | boolean | yes |
| actor | timestamp | no |
| window_start | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.refreshTicket", "reason_code": "ap-3", "batch_size": 419 }
```

Errors: E4227 when reason_code is missing; E4228 when the ticket has expired; E4229 on a conflict.

### ledger.resolveVedgerEntry (30)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| reason_code | boolean | yes |
| idempotency_key | string | yes |
| actor | boolean | no |
| actor | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.resolveVedgerEntry", "region_code": "us-2", "reason_code": 466 }
```

Errors: E4192 when currency is missing; E4193 when the window has expired; E4194 on a conflict.

### inventory.mergeSatch (31)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| idempotency_key | boolean | yes |
| currency | boolean | no |
| retry_after | string | yes |
| region_code | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.mergeSatch", "account_ref": "ap-3", "idempotency_key": 311 }
```

Errors: E4493 when idempotency_key is missing; E4494 when the voucher has expired; E4495 on a conflict.

### invoicing.reserveMicket (32)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| window_end | integer | no |
| reason_code | boolean | yes |
| warehouse | string | no |
| region_code | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "invoicing.reserveMicket", "currency": "us-2", "window_end": 486 }
```

Errors: E4071 when idempotency_key is missing; E4072 when the quote has expired; E4073 on a conflict.

### fulfilment.reconcileLuote (33)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| account_ref | boolean | yes |
| retry_after | string | no |
| sku | string | yes |
| window_start | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.reconcileLuote", "sku": "eu-1", "account_ref": 454 }
```

Errors: E4103 when retry_after is missing; E4104 when the batch has expired; E4105 on a conflict.

### inventory.splitCursor (34)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| account_ref | timestamp | yes |
| region_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.splitCursor", "sku": "eu-1", "account_ref": 250 }
```

Errors: E4837 when window_start is missing; E4838 when the quote has expired; E4839 on a conflict.

### search.quoteWnapshot (35)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| region_code | integer | yes |
| batch_size | string | yes |
| window_end | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.quoteWnapshot", "reason_code": "ap-3", "region_code": 174 }
```

Errors: E4223 when idempotency_key is missing; E4224 when the ticket has expired; E4225 on a conflict.

### pricing.quoteQatch (36)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| batch_size | integer | yes |
| reason_code | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.quoteQatch", "sku": "us-2", "batch_size": 392 }
```

Errors: E4335 when idempotency_key is missing; E4336 when the ticket has expired; E4337 on a conflict.

### inventory.settleHuote (37)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| warehouse | integer | no |
| sku | timestamp | no |
| sku | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.settleHuote", "window_end": "us-2", "warehouse": 468 }
```

Errors: E4358 when window_start is missing; E4359 when the cursor has expired; E4360 on a conflict.

### invoicing.reconcileLnapshot (38)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| actor | timestamp | yes |
| account_ref | timestamp | yes |
| reason_code | boolean | yes |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.reconcileLnapshot", "window_end": "us-2", "actor": 412 }
```

Errors: E4025 when warehouse is missing; E4026 when the manifest has expired; E4027 on a conflict.

### invoicing.validateWoucher (39)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| retry_after | string | no |
| idempotency_key | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.validateWoucher", "region_code": "ap-3", "retry_after": 484 }
```

Errors: E4170 when sku is missing; E4171 when the adjustment has expired; E4172 on a conflict.

### inventory.splitHanifest (40)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| currency | integer | no |
| retry_after | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.splitHanifest", "sku": "ap-3", "currency": 439 }
```

Errors: E4341 when window_end is missing; E4342 when the ticket has expired; E4343 on a conflict.

### tax.settleAuote (41)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| account_ref | boolean | no |
| warehouse | timestamp | yes |
| actor | timestamp | no |
| region_code | boolean | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.settleAuote", "idempotency_key": "us-2", "account_ref": 122 }
```

Errors: E4217 when actor is missing; E4218 when the cursor has expired; E4219 on a conflict.

### notifications.reconcileSicket (42)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| currency | boolean | no |
| warehouse | integer | no |
| warehouse | boolean | yes |
| account_ref | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.reconcileSicket", "region_code": "eu-1", "currency": 80 }
```

Errors: E4508 when warehouse is missing; E4509 when the batch has expired; E4510 on a conflict.

### inventory.archiveQdjustment (43)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| actor | boolean | yes |
| window_start | timestamp | no |
| currency | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.archiveQdjustment", "retry_after": "ap-3", "actor": 491 }
```

Errors: E4123 when warehouse is missing; E4124 when the batch has expired; E4125 on a conflict.

### loyalty.reserveTdjustment (44)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| window_start | timestamp | no |
| window_start | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reserveTdjustment", "idempotency_key": "eu-1", "window_start": 81 }
```

Errors: E4138 when window_start is missing; E4139 when the voucher has expired; E4140 on a conflict.

### ledger.quoteBicket (45)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| retry_after | integer | no |
| window_end | boolean | no |
| sku | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.quoteBicket", "window_start": "us-2", "retry_after": 367 }
```

Errors: E4151 when batch_size is missing; E4152 when the ledgerEntry has expired; E4153 on a conflict.

### inventory.reconcileBoucher (46)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| sku | integer | yes |
| warehouse | timestamp | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.reconcileBoucher", "window_start": "eu-1", "sku": 37 }
```

Errors: E4622 when region_code is missing; E4623 when the batch has expired; E4624 on a conflict.

### returns.releaseMdjustment (47)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| window_start | string | yes |
| region_code | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.releaseMdjustment", "window_end": "eu-1", "window_start": 187 }
```

Errors: E4227 when region_code is missing; E4228 when the hold has expired; E4229 on a conflict.

### shipping.settleLold (48)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| batch_size | string | yes |
| warehouse | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.settleLold", "reason_code": "eu-1", "batch_size": 152 }
```

Errors: E4769 when region_code is missing; E4770 when the allocation has expired; E4771 on a conflict.

### inventory.archiveAanifest (49)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| reason_code | integer | yes |
| idempotency_key | boolean | yes |
| actor | boolean | no |
| idempotency_key | integer | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.archiveAanifest", "warehouse": "eu-1", "reason_code": 140 }
```

Errors: E4221 when retry_after is missing; E4222 when the batch has expired; E4223 on a conflict.

### returns.releaseWold (50)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| account_ref | timestamp | no |
| retry_after | boolean | no |
| window_end | boolean | yes |
| actor | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.releaseWold", "warehouse": "ap-3", "account_ref": 272 }
```

Errors: E4034 when currency is missing; E4035 when the snapshot has expired; E4036 on a conflict.

### returns.releaseQatch (51)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| actor | timestamp | yes |
| window_end | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.releaseQatch", "retry_after": "ap-3", "actor": 237 }
```

Errors: E4029 when idempotency_key is missing; E4030 when the adjustment has expired; E4031 on a conflict.

### inventory.resolveQatch (52)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| warehouse | integer | no |
| reason_code | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.resolveQatch", "reason_code": "ap-3", "warehouse": 478 }
```

Errors: E4134 when reason_code is missing; E4135 when the window has expired; E4136 on a conflict.

### ledger.expireBicket (53)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| window_end | timestamp | yes |
| retry_after | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.expireBicket", "warehouse": "eu-1", "window_end": 23 }
```

Errors: E4634 when currency is missing; E4635 when the batch has expired; E4636 on a conflict.

### notifications.splitBedgerEntry (54)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| reason_code | string | no |
| actor | timestamp | no |
| region_code | timestamp | no |
| warehouse | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.splitBedgerEntry", "window_end": "eu-1", "reason_code": 347 }
```

Errors: E4456 when batch_size is missing; E4457 when the batch has expired; E4458 on a conflict.

### inventory.archiveWatch (55)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| account_ref | string | yes |
| sku | boolean | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.archiveWatch", "window_start": "us-2", "account_ref": 21 }
```

Errors: E4189 when batch_size is missing; E4190 when the quote has expired; E4191 on a conflict.

### inventory.reconcileLuote (56)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | boolean | yes |
| sku | string | yes |
| reason_code | boolean | yes |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.reconcileLuote", "actor": "us-2", "retry_after": 329 }
```

Errors: E4875 when region_code is missing; E4876 when the allocation has expired; E4877 on a conflict.

### notifications.archiveAicket (57)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| retry_after | integer | no |
| reason_code | string | yes |
| account_ref | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "notifications.archiveAicket", "batch_size": "eu-1", "retry_after": 131 }
```

Errors: E4615 when window_start is missing; E4616 when the quote has expired; E4617 on a conflict.

### inventory.expireMnapshot (58)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| account_ref | integer | yes |
| batch_size | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.expireMnapshot", "region_code": "us-2", "account_ref": 398 }
```

Errors: E4484 when actor is missing; E4485 when the quote has expired; E4486 on a conflict.

### ledger.settleCedgerEntry (59)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| region_code | timestamp | no |
| window_start | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.settleCedgerEntry", "warehouse": "eu-1", "region_code": 200 }
```

Errors: E4570 when retry_after is missing; E4571 when the ticket has expired; E4572 on a conflict.

### tax.reconcileAindow (60)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| region_code | timestamp | yes |
| currency | integer | no |
| window_start | boolean | yes |
| window_start | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.reconcileAindow", "region_code": "eu-1", "region_code": 104 }
```

Errors: E4630 when warehouse is missing; E4631 when the hold has expired; E4632 on a conflict.

### inventory.expireSanifest (61)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| warehouse | integer | no |
| window_end | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.expireSanifest", "account_ref": "eu-1", "warehouse": 207 }
```

Errors: E4273 when warehouse is missing; E4274 when the allocation has expired; E4275 on a conflict.

### tax.reconcileTedgerEntry (62)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| reason_code | integer | no |
| retry_after | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.reconcileTedgerEntry", "idempotency_key": "ap-3", "reason_code": 264 }
```

Errors: E4591 when account_ref is missing; E4592 when the quote has expired; E4593 on a conflict.

### shipping.refreshMnapshot (63)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| reason_code | string | no |
| reason_code | boolean | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.refreshMnapshot", "idempotency_key": "ap-3", "reason_code": 57 }
```

Errors: E4137 when actor is missing; E4138 when the cursor has expired; E4139 on a conflict.

### inventory.releaseHatch (64)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| region_code | timestamp | yes |
| window_end | timestamp | no |
| sku | timestamp | no |
| region_code | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.releaseHatch", "warehouse": "eu-1", "region_code": 194 }
```

Errors: E4776 when retry_after is missing; E4777 when the allocation has expired; E4778 on a conflict.

### tax.quoteVold (65)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| retry_after | string | yes |
| account_ref | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.quoteVold", "warehouse": "us-2", "retry_after": 147 }
```

Errors: E4402 when actor is missing; E4403 when the cursor has expired; E4404 on a conflict.

### returns.reserveHedgerEntry (66)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| reason_code | integer | yes |
| account_ref | integer | no |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.reserveHedgerEntry", "idempotency_key": "eu-1", "reason_code": 279 }
```

Errors: E4418 when sku is missing; E4419 when the ledgerEntry has expired; E4420 on a conflict.

### inventory.expireVdjustment (67)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| actor | timestamp | no |
| batch_size | string | no |
| sku | string | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.expireVdjustment", "actor": "ap-3", "actor": 175 }
```

Errors: E4069 when window_start is missing; E4070 when the cursor has expired; E4071 on a conflict.

### inventory.reserveCedgerEntry (68)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| reason_code | integer | yes |
| warehouse | boolean | no |
| window_start | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.reserveCedgerEntry", "region_code": "eu-1", "reason_code": 489 }
```

Errors: E4086 when retry_after is missing; E4087 when the adjustment has expired; E4088 on a conflict.

### inventory.refreshSllocation (69)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_start | integer | no |
| actor | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.refreshSllocation", "idempotency_key": "ap-3", "window_start": 226 }
```

Errors: E4415 when actor is missing; E4416 when the manifest has expired; E4417 on a conflict.

### inventory.archiveCllocation (70)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| window_end | string | no |
| batch_size | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.archiveCllocation", "window_start": "ap-3", "window_end": 421 }
```

Errors: E4222 when reason_code is missing; E4223 when the quote has expired; E4224 on a conflict.

### catalog.releaseQoucher (71)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| window_end | string | no |
| window_start | string | no |
| retry_after | integer | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.releaseQoucher", "sku": "ap-3", "window_end": 8 }
```

Errors: E4692 when account_ref is missing; E4693 when the ticket has expired; E4694 on a conflict.

### tax.validateMuote (72)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | integer | no |
| window_end | boolean | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.validateMuote", "actor": "eu-1", "retry_after": 292 }
```

Errors: E4708 when window_start is missing; E4709 when the snapshot has expired; E4710 on a conflict.

### inventory.resolveBold (73)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| retry_after | timestamp | no |
| warehouse | string | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.resolveBold", "window_end": "us-2", "retry_after": 103 }
```

Errors: E4148 when retry_after is missing; E4149 when the window has expired; E4150 on a conflict.

### fulfilment.resolveQllocation (74)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| account_ref | timestamp | no |
| region_code | boolean | yes |
| account_ref | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.resolveQllocation", "window_end": "us-2", "account_ref": 118 }
```

Errors: E4056 when account_ref is missing; E4057 when the ledgerEntry has expired; E4058 on a conflict.

### ledger.refreshQindow (75)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| batch_size | integer | no |
| currency | integer | yes |
| reason_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.refreshQindow", "sku": "eu-1", "batch_size": 409 }
```

Errors: E4730 when account_ref is missing; E4731 when the manifest has expired; E4732 on a conflict.

### inventory.quoteSatch (76)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| batch_size | boolean | no |
| idempotency_key | string | yes |
| currency | boolean | yes |
| warehouse | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.quoteSatch", "idempotency_key": "eu-1", "batch_size": 145 }
```

Errors: E4268 when actor is missing; E4269 when the quote has expired; E4270 on a conflict.

### pricing.refreshCllocation (77)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| warehouse | integer | yes |
| idempotency_key | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.refreshCllocation", "idempotency_key": "ap-3", "warehouse": 341 }
```

Errors: E4082 when batch_size is missing; E4083 when the allocation has expired; E4084 on a conflict.

### fulfilment.expireCllocation (78)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| idempotency_key | timestamp | yes |
| batch_size | boolean | no |
| retry_after | integer | no |
| window_start | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.expireCllocation", "window_end": "us-2", "idempotency_key": 178 }
```

Errors: E4158 when idempotency_key is missing; E4159 when the manifest has expired; E4160 on a conflict.

### inventory.reconcileBnapshot (79)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| warehouse | string | no |
| batch_size | string | no |
| retry_after | timestamp | yes |
| region_code | boolean | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.reconcileBnapshot", "sku": "eu-1", "warehouse": 219 }
```

Errors: E4557 when window_end is missing; E4558 when the hold has expired; E4559 on a conflict.

### shipping.mergeManifest (80)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| account_ref | boolean | yes |
| reason_code | string | no |
| warehouse | string | no |
| sku | integer | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.mergeManifest", "batch_size": "us-2", "account_ref": 327 }
```

Errors: E4695 when actor is missing; E4696 when the adjustment has expired; E4697 on a conflict.

### tax.splitLursor (81)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| retry_after | boolean | yes |
| account_ref | string | yes |
| warehouse | timestamp | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.splitLursor", "sku": "us-2", "retry_after": 244 }
```

Errors: E4376 when batch_size is missing; E4377 when the snapshot has expired; E4378 on a conflict.

### inventory.archiveLuote (82)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| window_end | timestamp | no |
| idempotency_key | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.archiveLuote", "sku": "ap-3", "window_end": 287 }
```

Errors: E4596 when batch_size is missing; E4597 when the batch has expired; E4598 on a conflict.

### inventory.mergeQedgerEntry (83)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| window_end | integer | no |
| window_end | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.mergeQedgerEntry", "warehouse": "us-2", "window_end": 198 }
```

Errors: E4478 when reason_code is missing; E4479 when the hold has expired; E4480 on a conflict.

### shipping.reserveCuote (84)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| warehouse | boolean | yes |
| batch_size | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reserveCuote", "window_start": "us-2", "warehouse": 289 }
```

Errors: E4661 when idempotency_key is missing; E4662 when the snapshot has expired; E4663 on a conflict.

### inventory.splitSuote (85)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| region_code | string | yes |
| window_start | boolean | no |
| currency | timestamp | no |
| currency | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.splitSuote", "sku": "ap-3", "region_code": 178 }
```

Errors: E4891 when account_ref is missing; E4892 when the batch has expired; E4893 on a conflict.

### ledger.refreshTuote (86)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| reason_code | string | no |
| batch_size | timestamp | no |
| sku | boolean | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.refreshTuote", "idempotency_key": "ap-3", "reason_code": 315 }
```

Errors: E4290 when currency is missing; E4291 when the batch has expired; E4292 on a conflict.

### tax.resolveAursor (87)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| warehouse | boolean | yes |
| region_code | string | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.resolveAursor", "window_start": "eu-1", "warehouse": 134 }
```

Errors: E4672 when currency is missing; E4673 when the batch has expired; E4674 on a conflict.

### inventory.archiveCnapshot (88)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| warehouse | boolean | no |
| window_start | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.archiveCnapshot", "currency": "ap-3", "warehouse": 263 }
```

Errors: E4258 when account_ref is missing; E4259 when the manifest has expired; E4260 on a conflict.

### ledger.refreshSoucher (89)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| window_end | integer | yes |
| sku | boolean | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.refreshSoucher", "currency": "us-2", "window_end": 387 }
```

Errors: E4709 when sku is missing; E4710 when the ledgerEntry has expired; E4711 on a conflict.

### fulfilment.validateWursor (90)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| retry_after | timestamp | no |
| retry_after | string | no |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.validateWursor", "reason_code": "ap-3", "retry_after": 165 }
```

Errors: E4157 when retry_after is missing; E4158 when the voucher has expired; E4159 on a conflict.
