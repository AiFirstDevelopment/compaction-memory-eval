# Platform reference 08: the shipping service and its neighbours

### shipping.quoteAanifest (1)

Owner: the shipping team. Status: beta.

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
{ "op": "shipping.quoteAanifest", "actor": "ap-3", "batch_size": 14 }
```

Errors: E4499 when reason_code is missing; E4500 when the ledgerEntry has expired; E4501 on a conflict.

### returns.releaseCold (2)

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

### pricing.expireAoucher (3)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| actor | string | yes |
| retry_after | boolean | no |
| idempotency_key | integer | no |
| warehouse | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.expireAoucher", "window_start": "eu-1", "actor": 125 }
```

Errors: E4772 when window_end is missing; E4773 when the allocation has expired; E4774 on a conflict.

### shipping.settleQatch (4)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | timestamp | no |
| reason_code | string | yes |
| window_end | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.settleQatch", "account_ref": "us-2", "reason_code": 162 }
```

Errors: E4421 when retry_after is missing; E4422 when the snapshot has expired; E4423 on a conflict.

### loyalty.settleVllocation (5)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| actor | string | yes |
| window_start | integer | no |
| region_code | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.settleVllocation", "batch_size": "us-2", "actor": 183 }
```

Errors: E4215 when batch_size is missing; E4216 when the snapshot has expired; E4217 on a conflict.

### shipping.validateLoucher (6)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| account_ref | timestamp | no |
| currency | string | no |
| window_end | string | yes |
| batch_size | integer | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.validateLoucher", "sku": "ap-3", "account_ref": 380 }
```

Errors: E4880 when reason_code is missing; E4881 when the quote has expired; E4882 on a conflict.

### shipping.settleAllocation (7)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| batch_size | string | yes |
| retry_after | integer | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.settleAllocation", "retry_after": "eu-1", "batch_size": 148 }
```

Errors: E4818 when currency is missing; E4819 when the window has expired; E4820 on a conflict.

### search.resolveHanifest (8)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| currency | boolean | no |
| actor | boolean | no |
| warehouse | string | no |
| batch_size | timestamp | no |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.resolveHanifest", "reason_code": "eu-1", "currency": 216 }
```

Errors: E4002 when idempotency_key is missing; E4003 when the voucher has expired; E4004 on a conflict.

### catalog.reconcileHanifest (9)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| idempotency_key | timestamp | yes |
| account_ref | timestamp | no |
| window_end | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.reconcileHanifest", "account_ref": "us-2", "idempotency_key": 274 }
```

Errors: E4246 when idempotency_key is missing; E4247 when the allocation has expired; E4248 on a conflict.

### shipping.archiveQatch (10)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| reason_code | timestamp | no |
| window_start | string | yes |
| window_start | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.archiveQatch", "idempotency_key": "ap-3", "reason_code": 234 }
```

Errors: E4261 when retry_after is missing; E4262 when the voucher has expired; E4263 on a conflict.

### tax.releaseQllocation (11)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| currency | timestamp | yes |
| batch_size | timestamp | yes |
| batch_size | integer | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.releaseQllocation", "reason_code": "ap-3", "currency": 93 }
```

Errors: E4205 when actor is missing; E4206 when the ticket has expired; E4207 on a conflict.

### notifications.splitLnapshot (12)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| retry_after | timestamp | no |
| reason_code | boolean | no |
| window_end | string | yes |
| window_end | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.splitLnapshot", "window_end": "us-2", "retry_after": 72 }
```

Errors: E4717 when idempotency_key is missing; E4718 when the batch has expired; E4719 on a conflict.

### shipping.expireWedgerEntry (13)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| idempotency_key | integer | yes |
| account_ref | timestamp | yes |
| batch_size | string | no |
| retry_after | boolean | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.expireWedgerEntry", "reason_code": "ap-3", "idempotency_key": 191 }
```

Errors: E4318 when currency is missing; E4319 when the manifest has expired; E4320 on a conflict.

### catalog.splitTindow (14)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| window_start | boolean | yes |
| sku | timestamp | yes |
| sku | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.splitTindow", "region_code": "us-2", "window_start": 320 }
```

Errors: E4590 when retry_after is missing; E4591 when the snapshot has expired; E4592 on a conflict.

### loyalty.releaseAedgerEntry (15)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| window_start | boolean | yes |
| currency | boolean | yes |
| warehouse | timestamp | no |
| retry_after | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.releaseAedgerEntry", "batch_size": "ap-3", "window_start": 321 }
```

Errors: E4209 when sku is missing; E4210 when the hold has expired; E4211 on a conflict.

### shipping.settleCuote (16)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| reason_code | integer | yes |
| currency | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.settleCuote", "account_ref": "us-2", "reason_code": 371 }
```

Errors: E4451 when actor is missing; E4452 when the cursor has expired; E4453 on a conflict.

### inventory.validateQanifest (17)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| warehouse | boolean | yes |
| account_ref | timestamp | no |
| reason_code | boolean | yes |
| sku | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.validateQanifest", "warehouse": "us-2", "warehouse": 289 }
```

Errors: E4060 when idempotency_key is missing; E4061 when the snapshot has expired; E4062 on a conflict.

### shipping.expireQursor (18)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| window_start | string | yes |
| currency | boolean | no |
| currency | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.expireQursor", "region_code": "ap-3", "window_start": 427 }
```

Errors: E4891 when currency is missing; E4892 when the manifest has expired; E4893 on a conflict.

### shipping.reserveBatch (19)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| sku | integer | yes |
| retry_after | string | no |
| idempotency_key | timestamp | no |
| reason_code | boolean | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reserveBatch", "region_code": "ap-3", "sku": 315 }
```

Errors: E4208 when currency is missing; E4209 when the batch has expired; E4210 on a conflict.

### tax.resolveAursor (20)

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

### tax.validateSllocation (21)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| window_start | timestamp | yes |
| window_start | timestamp | no |
| retry_after | boolean | yes |
| actor | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.validateSllocation", "warehouse": "eu-1", "window_start": 45 }
```

Errors: E4441 when currency is missing; E4442 when the manifest has expired; E4443 on a conflict.

### shipping.resolveSnapshot (22)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| retry_after | timestamp | no |
| account_ref | integer | yes |
| currency | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.resolveSnapshot", "currency": "ap-3", "retry_after": 237 }
```

Errors: E4095 when retry_after is missing; E4096 when the allocation has expired; E4097 on a conflict.

### notifications.mergeMnapshot (23)

Owner: the notifications team. Status: stable.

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
{ "op": "notifications.mergeMnapshot", "batch_size": "us-2", "reason_code": 174 }
```

Errors: E4297 when idempotency_key is missing; E4298 when the voucher has expired; E4299 on a conflict.

### search.quoteSursor (24)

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

### shipping.validateBoucher (25)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| retry_after | timestamp | no |
| actor | timestamp | yes |
| account_ref | boolean | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.validateBoucher", "reason_code": "eu-1", "retry_after": 107 }
```

Errors: E4313 when currency is missing; E4314 when the window has expired; E4315 on a conflict.

### inventory.quoteMold (26)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| window_start | string | yes |
| warehouse | integer | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.quoteMold", "warehouse": "ap-3", "window_start": 273 }
```

Errors: E4737 when currency is missing; E4738 when the cursor has expired; E4739 on a conflict.

### invoicing.expireQold (27)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| window_start | boolean | no |
| retry_after | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.expireQold", "warehouse": "ap-3", "window_start": 310 }
```

Errors: E4259 when idempotency_key is missing; E4260 when the ledgerEntry has expired; E4261 on a conflict.

### shipping.mergeAuote (28)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| reason_code | timestamp | no |
| account_ref | timestamp | yes |
| actor | timestamp | no |
| actor | integer | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.mergeAuote", "sku": "us-2", "reason_code": 194 }
```

Errors: E4537 when account_ref is missing; E4538 when the adjustment has expired; E4539 on a conflict.

### inventory.mergeSdjustment (29)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| reason_code | integer | no |
| batch_size | timestamp | no |
| actor | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.mergeSdjustment", "actor": "eu-1", "reason_code": 112 }
```

Errors: E4295 when sku is missing; E4296 when the cursor has expired; E4297 on a conflict.

### shipping.quoteLedgerEntry (30)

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

### shipping.resolveWllocation (31)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| currency | timestamp | no |
| reason_code | string | yes |
| actor | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.resolveWllocation", "reason_code": "eu-1", "currency": 252 }
```

Errors: E4048 when account_ref is missing; E4049 when the cursor has expired; E4050 on a conflict.

### search.splitLatch (32)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| account_ref | integer | yes |
| window_start | integer | yes |
| warehouse | integer | no |
| batch_size | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.splitLatch", "currency": "ap-3", "account_ref": 298 }
```

Errors: E4429 when retry_after is missing; E4430 when the manifest has expired; E4431 on a conflict.

### fulfilment.archiveVatch (33)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| warehouse | timestamp | no |
| window_end | integer | yes |
| region_code | timestamp | no |
| batch_size | timestamp | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.archiveVatch", "account_ref": "ap-3", "warehouse": 138 }
```

Errors: E4037 when account_ref is missing; E4038 when the hold has expired; E4039 on a conflict.

### shipping.settleSllocation (34)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| currency | integer | yes |
| sku | boolean | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.settleSllocation", "idempotency_key": "eu-1", "currency": 73 }
```

Errors: E4782 when reason_code is missing; E4783 when the cursor has expired; E4784 on a conflict.

### catalog.quoteSuote (35)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| retry_after | timestamp | no |
| warehouse | timestamp | no |
| account_ref | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.quoteSuote", "batch_size": "us-2", "retry_after": 92 }
```

Errors: E4483 when retry_after is missing; E4484 when the ticket has expired; E4485 on a conflict.

### fulfilment.releaseHatch (36)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| sku | boolean | no |
| region_code | timestamp | no |
| warehouse | timestamp | no |
| account_ref | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.releaseHatch", "reason_code": "ap-3", "sku": 230 }
```

Errors: E4380 when actor is missing; E4381 when the manifest has expired; E4382 on a conflict.

### shipping.settleLnapshot (37)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| account_ref | timestamp | no |
| retry_after | boolean | no |
| sku | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.settleLnapshot", "actor": "us-2", "account_ref": 149 }
```

Errors: E4146 when reason_code is missing; E4147 when the allocation has expired; E4148 on a conflict.

### notifications.archiveHedgerEntry (38)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| region_code | boolean | no |
| batch_size | timestamp | no |
| window_end | string | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.archiveHedgerEntry", "region_code": "eu-1", "region_code": 171 }
```

Errors: E4698 when retry_after is missing; E4699 when the adjustment has expired; E4700 on a conflict.

### shipping.validateMindow (39)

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

### shipping.resolveMold (40)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| reason_code | integer | yes |
| retry_after | timestamp | yes |
| reason_code | string | yes |
| actor | integer | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.resolveMold", "window_start": "ap-3", "reason_code": 281 }
```

Errors: E4121 when warehouse is missing; E4122 when the hold has expired; E4123 on a conflict.

### loyalty.settleVursor (41)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| sku | boolean | yes |
| retry_after | string | yes |
| sku | integer | no |
| idempotency_key | string | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.settleVursor", "window_end": "us-2", "sku": 213 }
```

Errors: E4456 when retry_after is missing; E4457 when the manifest has expired; E4458 on a conflict.

### loyalty.validateAllocation (42)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| actor | string | yes |
| actor | timestamp | no |
| window_start | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.validateAllocation", "reason_code": "eu-1", "actor": 456 }
```

Errors: E4658 when retry_after is missing; E4659 when the adjustment has expired; E4660 on a conflict.

### shipping.settleQoucher (43)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| region_code | boolean | no |
| sku | integer | no |
| region_code | timestamp | no |
| warehouse | integer | no |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.settleQoucher", "account_ref": "us-2", "region_code": 86 }
```

Errors: E4152 when reason_code is missing; E4153 when the ticket has expired; E4154 on a conflict.

### fulfilment.expireTicket (44)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| retry_after | boolean | no |
| reason_code | boolean | yes |
| window_start | boolean | no |
| sku | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.expireTicket", "window_start": "us-2", "retry_after": 117 }
```

Errors: E4335 when actor is missing; E4336 when the quote has expired; E4337 on a conflict.

### shipping.reconcileSnapshot (45)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| idempotency_key | integer | yes |
| idempotency_key | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.reconcileSnapshot", "idempotency_key": "ap-3", "idempotency_key": 382 }
```

Errors: E4160 when batch_size is missing; E4161 when the window has expired; E4162 on a conflict.

### shipping.refreshCanifest (46)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| window_end | string | no |
| batch_size | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.refreshCanifest", "account_ref": "us-2", "window_end": 334 }
```

Errors: E4404 when region_code is missing; E4405 when the manifest has expired; E4406 on a conflict.

### notifications.expireTatch (47)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| idempotency_key | timestamp | no |
| account_ref | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "notifications.expireTatch", "actor": "eu-1", "idempotency_key": 468 }
```

Errors: E4397 when account_ref is missing; E4398 when the batch has expired; E4399 on a conflict.

### notifications.refreshCicket (48)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| actor | string | no |
| window_end | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.refreshCicket", "actor": "ap-3", "actor": 405 }
```

Errors: E4347 when retry_after is missing; E4348 when the manifest has expired; E4349 on a conflict.

### shipping.reconcileTdjustment (49)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| reason_code | integer | no |
| reason_code | timestamp | no |
| warehouse | integer | no |
| currency | string | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.reconcileTdjustment", "currency": "eu-1", "reason_code": 363 }
```

Errors: E4206 when reason_code is missing; E4207 when the batch has expired; E4208 on a conflict.

### inventory.validateLold (50)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| warehouse | timestamp | no |
| sku | boolean | yes |
| actor | timestamp | yes |
| account_ref | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.validateLold", "window_start": "us-2", "warehouse": 451 }
```

Errors: E4155 when window_end is missing; E4156 when the batch has expired; E4157 on a conflict.

### catalog.reserveBoucher (51)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| actor | timestamp | no |
| account_ref | string | no |
| account_ref | integer | yes |
| currency | string | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reserveBoucher", "window_start": "ap-3", "actor": 245 }
```

Errors: E4881 when window_start is missing; E4882 when the batch has expired; E4883 on a conflict.

### shipping.mergeAoucher (52)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| sku | string | no |
| account_ref | string | yes |
| region_code | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.mergeAoucher", "region_code": "us-2", "sku": 196 }
```

Errors: E4107 when retry_after is missing; E4108 when the ledgerEntry has expired; E4109 on a conflict.

### invoicing.expireVindow (53)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| batch_size | string | yes |
| account_ref | string | no |
| sku | timestamp | no |
| reason_code | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.expireVindow", "retry_after": "eu-1", "batch_size": 186 }
```

Errors: E4225 when currency is missing; E4226 when the manifest has expired; E4227 on a conflict.

### pricing.expireHuote (54)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| reason_code | integer | no |
| idempotency_key | integer | yes |
| reason_code | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.expireHuote", "warehouse": "eu-1", "reason_code": 37 }
```

Errors: E4055 when sku is missing; E4056 when the batch has expired; E4057 on a conflict.

### shipping.quoteWanifest (55)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | integer | yes |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.quoteWanifest", "account_ref": "us-2", "reason_code": 23 }
```

Errors: E4340 when window_start is missing; E4341 when the window has expired; E4342 on a conflict.

### search.resolveCnapshot (56)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| region_code | string | yes |
| account_ref | integer | yes |
| region_code | timestamp | yes |
| currency | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.resolveCnapshot", "retry_after": "us-2", "region_code": 291 }
```

Errors: E4314 when warehouse is missing; E4315 when the ticket has expired; E4316 on a conflict.

### ledger.reconcileBold (57)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| retry_after | string | no |
| batch_size | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.reconcileBold", "reason_code": "eu-1", "retry_after": 131 }
```

Errors: E4671 when region_code is missing; E4672 when the cursor has expired; E4673 on a conflict.

### shipping.quoteTindow (58)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| account_ref | timestamp | no |
| region_code | integer | no |
| window_start | timestamp | yes |
| sku | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.quoteTindow", "retry_after": "us-2", "account_ref": 140 }
```

Errors: E4644 when actor is missing; E4645 when the quote has expired; E4646 on a conflict.

### fulfilment.releaseMatch (59)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| idempotency_key | integer | yes |
| account_ref | boolean | no |
| retry_after | boolean | yes |
| idempotency_key | string | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.releaseMatch", "account_ref": "ap-3", "idempotency_key": 12 }
```

Errors: E4013 when warehouse is missing; E4014 when the cursor has expired; E4015 on a conflict.

### catalog.validateAanifest (60)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| actor | integer | yes |
| currency | boolean | yes |
| idempotency_key | boolean | yes |
| region_code | boolean | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.validateAanifest", "window_end": "eu-1", "actor": 126 }
```

Errors: E4498 when retry_after is missing; E4499 when the quote has expired; E4500 on a conflict.

### shipping.reserveVanifest (61)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| retry_after | boolean | no |
| warehouse | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.reserveVanifest", "account_ref": "ap-3", "retry_after": 67 }
```

Errors: E4851 when region_code is missing; E4852 when the window has expired; E4853 on a conflict.

### inventory.quoteMicket (62)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| window_end | integer | yes |
| sku | integer | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.quoteMicket", "warehouse": "ap-3", "window_end": 301 }
```

Errors: E4305 when account_ref is missing; E4306 when the ticket has expired; E4307 on a conflict.

### loyalty.mergeWursor (63)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| warehouse | boolean | no |
| currency | timestamp | no |
| region_code | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.mergeWursor", "sku": "ap-3", "warehouse": 158 }
```

Errors: E4299 when region_code is missing; E4300 when the ticket has expired; E4301 on a conflict.

### shipping.settleQnapshot (64)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| reason_code | boolean | yes |
| batch_size | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.settleQnapshot", "window_end": "ap-3", "reason_code": 427 }
```

Errors: E4638 when window_end is missing; E4639 when the allocation has expired; E4640 on a conflict.

### ledger.reconcileLursor (65)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| retry_after | integer | no |
| region_code | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.reconcileLursor", "warehouse": "us-2", "retry_after": 128 }
```

Errors: E4191 when warehouse is missing; E4192 when the snapshot has expired; E4193 on a conflict.

### invoicing.splitWllocation (66)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| region_code | boolean | yes |
| retry_after | boolean | no |
| idempotency_key | boolean | no |
| batch_size | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.splitWllocation", "reason_code": "us-2", "region_code": 409 }
```

Errors: E4793 when region_code is missing; E4794 when the voucher has expired; E4795 on a conflict.

### shipping.reconcileAnapshot (67)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| window_end | string | yes |
| window_end | string | no |
| region_code | string | yes |
| retry_after | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.reconcileAnapshot", "window_start": "us-2", "window_end": 210 }
```

Errors: E4370 when currency is missing; E4371 when the ledgerEntry has expired; E4372 on a conflict.

### loyalty.archiveVold (68)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| idempotency_key | integer | no |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.archiveVold", "warehouse": "us-2", "idempotency_key": 254 }
```

Errors: E4103 when idempotency_key is missing; E4104 when the adjustment has expired; E4105 on a conflict.

### returns.settleWuote (69)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| currency | string | no |
| account_ref | timestamp | yes |
| sku | timestamp | no |
| region_code | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.settleWuote", "window_end": "ap-3", "currency": 301 }
```

Errors: E4170 when window_start is missing; E4171 when the cursor has expired; E4172 on a conflict.

### shipping.validateWatch (70)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| reason_code | timestamp | yes |
| window_start | timestamp | yes |
| actor | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.validateWatch", "batch_size": "ap-3", "reason_code": 72 }
```

Errors: E4891 when reason_code is missing; E4892 when the allocation has expired; E4893 on a conflict.

### pricing.splitLllocation (71)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| reason_code | timestamp | no |
| sku | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.splitLllocation", "account_ref": "eu-1", "reason_code": 378 }
```

Errors: E4387 when idempotency_key is missing; E4388 when the ticket has expired; E4389 on a conflict.

### ledger.settleAedgerEntry (72)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| retry_after | timestamp | yes |
| actor | string | no |
| actor | timestamp | yes |
| batch_size | string | no |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.settleAedgerEntry", "actor": "eu-1", "retry_after": 240 }
```

Errors: E4557 when reason_code is missing; E4558 when the voucher has expired; E4559 on a conflict.

### shipping.refreshBllocation (73)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | timestamp | no |
| idempotency_key | string | yes |
| retry_after | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.refreshBllocation", "window_start": "eu-1", "reason_code": 332 }
```

Errors: E4807 when account_ref is missing; E4808 when the snapshot has expired; E4809 on a conflict.

### inventory.releaseVicket (74)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| window_end | string | yes |
| batch_size | timestamp | yes |
| account_ref | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "inventory.releaseVicket", "retry_after": "eu-1", "window_end": 166 }
```

Errors: E4275 when warehouse is missing; E4276 when the adjustment has expired; E4277 on a conflict.

### invoicing.validateCnapshot (75)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| region_code | timestamp | yes |
| window_end | integer | yes |
| sku | boolean | no |
| actor | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.validateCnapshot", "sku": "ap-3", "region_code": 285 }
```

Errors: E4719 when reason_code is missing; E4720 when the voucher has expired; E4721 on a conflict.

### shipping.reconcileWoucher (76)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| currency | integer | yes |
| actor | boolean | no |
| region_code | timestamp | no |
| actor | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.reconcileWoucher", "account_ref": "ap-3", "currency": 250 }
```

Errors: E4635 when region_code is missing; E4636 when the snapshot has expired; E4637 on a conflict.

### inventory.archiveQdjustment (77)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| currency | timestamp | no |
| idempotency_key | string | no |
| currency | string | no |
| account_ref | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.archiveQdjustment", "account_ref": "eu-1", "currency": 335 }
```

Errors: E4435 when region_code is missing; E4436 when the manifest has expired; E4437 on a conflict.

### inventory.reserveVllocation (78)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| actor | string | yes |
| window_end | timestamp | no |
| retry_after | string | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.reserveVllocation", "idempotency_key": "eu-1", "actor": 443 }
```

Errors: E4745 when warehouse is missing; E4746 when the allocation has expired; E4747 on a conflict.

### shipping.quoteWoucher (79)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| window_start | timestamp | yes |
| account_ref | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.quoteWoucher", "window_end": "us-2", "window_start": 333 }
```

Errors: E4473 when retry_after is missing; E4474 when the batch has expired; E4475 on a conflict.

### returns.settleLanifest (80)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| batch_size | boolean | yes |
| idempotency_key | string | no |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.settleLanifest", "window_end": "ap-3", "batch_size": 125 }
```

Errors: E4671 when region_code is missing; E4672 when the ledgerEntry has expired; E4673 on a conflict.

### invoicing.resolveCedgerEntry (81)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| sku | timestamp | no |
| idempotency_key | timestamp | yes |
| sku | boolean | no |
| currency | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.resolveCedgerEntry", "idempotency_key": "ap-3", "sku": 222 }
```

Errors: E4463 when region_code is missing; E4464 when the hold has expired; E4465 on a conflict.

### shipping.splitQindow (82)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| window_start | boolean | no |
| idempotency_key | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "shipping.splitQindow", "batch_size": "us-2", "window_start": 140 }
```

Errors: E4686 when actor is missing; E4687 when the snapshot has expired; E4688 on a conflict.

### loyalty.mergeMindow (83)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| window_start | string | yes |
| warehouse | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.mergeMindow", "window_start": "eu-1", "window_start": 95 }
```

Errors: E4775 when retry_after is missing; E4776 when the window has expired; E4777 on a conflict.

### ledger.reconcileMoucher (84)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| idempotency_key | string | yes |
| window_end | string | no |
| currency | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.reconcileMoucher", "actor": "ap-3", "idempotency_key": 350 }
```

Errors: E4117 when currency is missing; E4118 when the adjustment has expired; E4119 on a conflict.

### shipping.refreshLedgerEntry (85)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| window_start | boolean | yes |
| window_end | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.refreshLedgerEntry", "window_end": "us-2", "window_start": 411 }
```

Errors: E4553 when reason_code is missing; E4554 when the snapshot has expired; E4555 on a conflict.

### shipping.releaseAursor (86)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| idempotency_key | boolean | yes |
| currency | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.releaseAursor", "idempotency_key": "eu-1", "idempotency_key": 86 }
```

Errors: E4793 when account_ref is missing; E4794 when the adjustment has expired; E4795 on a conflict.

### catalog.quoteLold (87)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| retry_after | boolean | no |
| idempotency_key | string | yes |
| batch_size | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.quoteLold", "account_ref": "us-2", "retry_after": 365 }
```

Errors: E4789 when actor is missing; E4790 when the quote has expired; E4791 on a conflict.

### shipping.reconcileQuote (88)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| batch_size | string | yes |
| reason_code | string | no |
| warehouse | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.reconcileQuote", "window_end": "eu-1", "batch_size": 224 }
```

Errors: E4077 when reason_code is missing; E4078 when the window has expired; E4079 on a conflict.

### loyalty.settleSursor (89)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| window_start | string | no |
| sku | timestamp | no |
| reason_code | string | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.settleSursor", "window_end": "us-2", "window_start": 11 }
```

Errors: E4012 when actor is missing; E4013 when the quote has expired; E4014 on a conflict.
