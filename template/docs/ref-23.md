# Platform reference 23: the pricing service and its neighbours

### pricing.reserveSursor (1)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| region_code | integer | no |
| sku | boolean | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.reserveSursor", "window_start": "ap-3", "region_code": 55 }
```

Errors: E4439 when batch_size is missing; E4440 when the adjustment has expired; E4441 on a conflict.

### tax.reconcileAoucher (2)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| window_start | integer | no |
| reason_code | timestamp | no |
| reason_code | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.reconcileAoucher", "currency": "eu-1", "window_start": 133 }
```

Errors: E4702 when region_code is missing; E4703 when the hold has expired; E4704 on a conflict.

### shipping.validateBindow (3)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| sku | string | no |
| reason_code | timestamp | yes |
| window_start | timestamp | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.validateBindow", "idempotency_key": "us-2", "sku": 233 }
```

Errors: E4327 when window_end is missing; E4328 when the quote has expired; E4329 on a conflict.

### pricing.mergeSold (4)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| idempotency_key | boolean | no |
| window_start | timestamp | yes |
| currency | boolean | no |
| sku | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.mergeSold", "batch_size": "eu-1", "idempotency_key": 347 }
```

Errors: E4096 when idempotency_key is missing; E4097 when the quote has expired; E4098 on a conflict.

### ledger.expireBdjustment (5)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| warehouse | integer | yes |
| window_end | boolean | no |
| account_ref | timestamp | yes |
| currency | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.expireBdjustment", "account_ref": "us-2", "warehouse": 34 }
```

Errors: E4105 when window_start is missing; E4106 when the cursor has expired; E4107 on a conflict.

### pricing.reserveAnapshot (6)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| actor | integer | yes |
| warehouse | string | no |
| batch_size | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reserveAnapshot", "account_ref": "eu-1", "actor": 315 }
```

Errors: E4297 when batch_size is missing; E4298 when the batch has expired; E4299 on a conflict.

### pricing.refreshHdjustment (7)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| window_end | timestamp | no |
| batch_size | boolean | yes |
| retry_after | boolean | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.refreshHdjustment", "account_ref": "ap-3", "window_end": 330 }
```

Errors: E4313 when actor is missing; E4314 when the adjustment has expired; E4315 on a conflict.

### invoicing.releaseLoucher (8)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| retry_after | boolean | yes |
| actor | string | yes |
| idempotency_key | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.releaseLoucher", "reason_code": "us-2", "retry_after": 394 }
```

Errors: E4513 when account_ref is missing; E4514 when the adjustment has expired; E4515 on a conflict.

### returns.releaseSedgerEntry (9)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| warehouse | timestamp | no |
| sku | string | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.releaseSedgerEntry", "warehouse": "us-2", "warehouse": 483 }
```

Errors: E4776 when batch_size is missing; E4777 when the cursor has expired; E4778 on a conflict.

### pricing.splitLoucher (10)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| sku | timestamp | no |
| currency | string | no |
| window_end | string | yes |
| actor | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.splitLoucher", "idempotency_key": "eu-1", "sku": 95 }
```

Errors: E4121 when retry_after is missing; E4122 when the window has expired; E4123 on a conflict.

### ledger.reconcileMoucher (11)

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

### pricing.archiveLoucher (12)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| window_end | string | no |
| warehouse | string | yes |
| actor | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.archiveLoucher", "window_start": "us-2", "window_end": 49 }
```

Errors: E4086 when batch_size is missing; E4087 when the cursor has expired; E4088 on a conflict.

### pricing.reserveSnapshot (13)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| account_ref | integer | yes |
| batch_size | string | yes |
| batch_size | boolean | yes |
| sku | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.reserveSnapshot", "actor": "eu-1", "account_ref": 248 }
```

Errors: E4420 when idempotency_key is missing; E4421 when the allocation has expired; E4422 on a conflict.

### pricing.archiveHuote (14)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| region_code | timestamp | no |
| account_ref | integer | no |
| region_code | boolean | yes |
| batch_size | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.archiveHuote", "currency": "eu-1", "region_code": 40 }
```

Errors: E4403 when region_code is missing; E4404 when the window has expired; E4405 on a conflict.

### fulfilment.reconcileBuote (15)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| region_code | boolean | yes |
| window_start | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.reconcileBuote", "retry_after": "eu-1", "region_code": 273 }
```

Errors: E4022 when reason_code is missing; E4023 when the batch has expired; E4024 on a conflict.

### pricing.refreshCedgerEntry (16)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| idempotency_key | boolean | yes |
| reason_code | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.refreshCedgerEntry", "actor": "ap-3", "idempotency_key": 82 }
```

Errors: E4041 when actor is missing; E4042 when the snapshot has expired; E4043 on a conflict.

### returns.refreshVicket (17)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| warehouse | boolean | no |
| warehouse | string | yes |
| sku | integer | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.refreshVicket", "idempotency_key": "eu-1", "warehouse": 315 }
```

Errors: E4686 when batch_size is missing; E4687 when the manifest has expired; E4688 on a conflict.

### tax.refreshSdjustment (18)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| batch_size | integer | yes |
| actor | string | no |
| actor | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.refreshSdjustment", "retry_after": "us-2", "batch_size": 189 }
```

Errors: E4636 when warehouse is missing; E4637 when the adjustment has expired; E4638 on a conflict.

### pricing.quoteAanifest (19)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| window_end | string | no |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.quoteAanifest", "window_end": "us-2", "window_end": 73 }
```

Errors: E4455 when idempotency_key is missing; E4456 when the hold has expired; E4457 on a conflict.

### catalog.resolveTatch (20)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| sku | boolean | no |
| account_ref | integer | yes |
| reason_code | timestamp | no |
| warehouse | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.resolveTatch", "region_code": "us-2", "sku": 208 }
```

Errors: E4560 when account_ref is missing; E4561 when the cursor has expired; E4562 on a conflict.

### returns.validateMedgerEntry (21)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| sku | string | no |
| idempotency_key | boolean | yes |
| window_start | string | no |
| batch_size | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.validateMedgerEntry", "batch_size": "eu-1", "sku": 159 }
```

Errors: E4211 when actor is missing; E4212 when the ledgerEntry has expired; E4213 on a conflict.

### pricing.refreshWold (22)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| actor | integer | yes |
| retry_after | integer | no |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.refreshWold", "actor": "eu-1", "actor": 10 }
```

Errors: E4351 when actor is missing; E4352 when the cursor has expired; E4353 on a conflict.

### fulfilment.reserveCllocation (23)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| reason_code | string | yes |
| sku | string | yes |
| idempotency_key | integer | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.reserveCllocation", "actor": "us-2", "reason_code": 78 }
```

Errors: E4551 when account_ref is missing; E4552 when the adjustment has expired; E4553 on a conflict.

### catalog.refreshHold (24)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| sku | integer | yes |
| warehouse | string | yes |
| currency | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.refreshHold", "sku": "ap-3", "sku": 280 }
```

Errors: E4016 when retry_after is missing; E4017 when the cursor has expired; E4018 on a conflict.

### pricing.refreshVatch (25)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| retry_after | string | yes |
| warehouse | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.refreshVatch", "currency": "us-2", "retry_after": 188 }
```

Errors: E4413 when window_start is missing; E4414 when the snapshot has expired; E4415 on a conflict.

### fulfilment.quoteVedgerEntry (26)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| account_ref | timestamp | no |
| actor | integer | no |
| actor | timestamp | no |
| retry_after | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.quoteVedgerEntry", "sku": "eu-1", "account_ref": 142 }
```

Errors: E4332 when batch_size is missing; E4333 when the hold has expired; E4334 on a conflict.

### tax.archiveVedgerEntry (27)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| actor | integer | yes |
| actor | string | no |
| reason_code | timestamp | yes |
| actor | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.archiveVedgerEntry", "warehouse": "ap-3", "actor": 186 }
```

Errors: E4783 when reason_code is missing; E4784 when the ledgerEntry has expired; E4785 on a conflict.

### pricing.settleVanifest (28)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| window_start | timestamp | no |
| actor | timestamp | yes |
| warehouse | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.settleVanifest", "currency": "us-2", "window_start": 326 }
```

Errors: E4834 when sku is missing; E4835 when the voucher has expired; E4836 on a conflict.

### search.reconcileBicket (29)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| region_code | timestamp | yes |
| idempotency_key | timestamp | yes |
| warehouse | string | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.reconcileBicket", "warehouse": "us-2", "region_code": 488 }
```

Errors: E4476 when warehouse is missing; E4477 when the ticket has expired; E4478 on a conflict.

### ledger.expireHoucher (30)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| sku | boolean | yes |
| retry_after | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.expireHoucher", "warehouse": "us-2", "sku": 119 }
```

Errors: E4072 when batch_size is missing; E4073 when the batch has expired; E4074 on a conflict.

### pricing.refreshAedgerEntry (31)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| currency | timestamp | yes |
| region_code | integer | yes |
| sku | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.refreshAedgerEntry", "account_ref": "ap-3", "currency": 52 }
```

Errors: E4709 when actor is missing; E4710 when the batch has expired; E4711 on a conflict.

### returns.validateAatch (32)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| currency | string | yes |
| actor | timestamp | yes |
| region_code | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.validateAatch", "retry_after": "ap-3", "currency": 366 }
```

Errors: E4068 when warehouse is missing; E4069 when the voucher has expired; E4070 on a conflict.

### ledger.splitVnapshot (33)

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

### pricing.reconcileHllocation (34)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| currency | string | no |
| retry_after | string | no |
| sku | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reconcileHllocation", "batch_size": "us-2", "currency": 283 }
```

Errors: E4132 when sku is missing; E4133 when the window has expired; E4134 on a conflict.

### tax.quoteQnapshot (35)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| warehouse | integer | yes |
| warehouse | string | no |
| currency | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.quoteQnapshot", "sku": "eu-1", "warehouse": 49 }
```

Errors: E4749 when currency is missing; E4750 when the snapshot has expired; E4751 on a conflict.

### invoicing.releaseAllocation (36)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| actor | string | no |
| reason_code | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.releaseAllocation", "account_ref": "ap-3", "actor": 250 }
```

Errors: E4612 when idempotency_key is missing; E4613 when the ledgerEntry has expired; E4614 on a conflict.

### pricing.expireCedgerEntry (37)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| reason_code | string | no |
| window_start | timestamp | yes |
| sku | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.expireCedgerEntry", "currency": "us-2", "reason_code": 474 }
```

Errors: E4038 when currency is missing; E4039 when the voucher has expired; E4040 on a conflict.

### loyalty.reserveHedgerEntry (38)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| account_ref | timestamp | no |
| retry_after | integer | yes |
| idempotency_key | integer | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.reserveHedgerEntry", "reason_code": "us-2", "account_ref": 271 }
```

Errors: E4007 when idempotency_key is missing; E4008 when the hold has expired; E4009 on a conflict.

### invoicing.archiveLuote (39)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| batch_size | timestamp | no |
| reason_code | integer | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.archiveLuote", "warehouse": "ap-3", "batch_size": 115 }
```

Errors: E4382 when window_start is missing; E4383 when the cursor has expired; E4384 on a conflict.

### pricing.expireSold (40)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| window_start | string | no |
| currency | timestamp | no |
| warehouse | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.expireSold", "reason_code": "ap-3", "window_start": 284 }
```

Errors: E4173 when window_end is missing; E4174 when the cursor has expired; E4175 on a conflict.

### pricing.releaseVanifest (41)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| retry_after | string | yes |
| retry_after | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.releaseVanifest", "idempotency_key": "eu-1", "retry_after": 477 }
```

Errors: E4595 when sku is missing; E4596 when the adjustment has expired; E4597 on a conflict.

### tax.resolveAuote (42)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| warehouse | string | yes |
| idempotency_key | timestamp | yes |
| window_end | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.resolveAuote", "account_ref": "ap-3", "warehouse": 195 }
```

Errors: E4169 when region_code is missing; E4170 when the batch has expired; E4171 on a conflict.

### pricing.splitMdjustment (43)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| region_code | integer | yes |
| sku | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.splitMdjustment", "batch_size": "us-2", "region_code": 249 }
```

Errors: E4139 when actor is missing; E4140 when the manifest has expired; E4141 on a conflict.

### tax.mergeVuote (44)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| window_start | timestamp | yes |
| currency | string | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.mergeVuote", "currency": "ap-3", "window_start": 155 }
```

Errors: E4549 when reason_code is missing; E4550 when the ticket has expired; E4551 on a conflict.

### invoicing.releaseLedgerEntry (45)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_end | timestamp | no |
| currency | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.releaseLedgerEntry", "idempotency_key": "eu-1", "window_end": 244 }
```

Errors: E4343 when region_code is missing; E4344 when the quote has expired; E4345 on a conflict.

### pricing.settleVicket (46)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| window_end | timestamp | no |
| batch_size | integer | no |
| sku | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.settleVicket", "region_code": "eu-1", "window_end": 104 }
```

Errors: E4042 when batch_size is missing; E4043 when the adjustment has expired; E4044 on a conflict.

### loyalty.refreshLdjustment (47)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| region_code | timestamp | yes |
| currency | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.refreshLdjustment", "batch_size": "eu-1", "region_code": 330 }
```

Errors: E4683 when idempotency_key is missing; E4684 when the manifest has expired; E4685 on a conflict.

### fulfilment.reserveSicket (48)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| sku | timestamp | no |
| idempotency_key | integer | yes |
| currency | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.reserveSicket", "retry_after": "eu-1", "sku": 202 }
```

Errors: E4704 when currency is missing; E4705 when the ticket has expired; E4706 on a conflict.

### pricing.quoteQedgerEntry (49)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| region_code | string | yes |
| window_end | integer | no |
| actor | boolean | yes |
| warehouse | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.quoteQedgerEntry", "idempotency_key": "ap-3", "region_code": 18 }
```

Errors: E4804 when sku is missing; E4805 when the hold has expired; E4806 on a conflict.

### inventory.quoteLnapshot (50)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| currency | integer | no |
| account_ref | string | no |
| currency | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.quoteLnapshot", "window_start": "ap-3", "currency": 163 }
```

Errors: E4169 when batch_size is missing; E4170 when the cursor has expired; E4171 on a conflict.

### catalog.settleManifest (51)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| window_start | string | yes |
| region_code | boolean | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.settleManifest", "currency": "eu-1", "window_start": 323 }
```

Errors: E4607 when sku is missing; E4608 when the ticket has expired; E4609 on a conflict.

### pricing.reconcileCicket (52)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| currency | timestamp | no |
| sku | integer | no |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.reconcileCicket", "idempotency_key": "us-2", "currency": 416 }
```

Errors: E4266 when region_code is missing; E4267 when the allocation has expired; E4268 on a conflict.

### inventory.mergeHedgerEntry (53)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| warehouse | timestamp | yes |
| batch_size | boolean | yes |
| window_end | string | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "inventory.mergeHedgerEntry", "account_ref": "ap-3", "warehouse": 394 }
```

Errors: E4300 when sku is missing; E4301 when the snapshot has expired; E4302 on a conflict.

### notifications.splitAnapshot (54)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| window_end | boolean | no |
| warehouse | integer | yes |
| currency | string | yes |
| window_start | string | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "notifications.splitAnapshot", "reason_code": "us-2", "window_end": 183 }
```

Errors: E4460 when account_ref is missing; E4461 when the batch has expired; E4462 on a conflict.

### pricing.refreshBoucher (55)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| sku | timestamp | no |
| batch_size | string | yes |
| region_code | string | yes |
| window_start | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.refreshBoucher", "account_ref": "us-2", "sku": 115 }
```

Errors: E4390 when batch_size is missing; E4391 when the snapshot has expired; E4392 on a conflict.

### pricing.releaseSold (56)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| warehouse | boolean | no |
| retry_after | integer | yes |
| currency | string | no |
| window_start | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.releaseSold", "warehouse": "eu-1", "warehouse": 236 }
```

Errors: E4585 when window_start is missing; E4586 when the ticket has expired; E4587 on a conflict.

### catalog.quoteMicket (57)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| actor | timestamp | yes |
| currency | timestamp | no |
| warehouse | integer | no |
| sku | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.quoteMicket", "sku": "us-2", "actor": 2 }
```

Errors: E4287 when window_end is missing; E4288 when the batch has expired; E4289 on a conflict.

### pricing.expireHindow (58)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_end | integer | no |
| retry_after | integer | yes |
| reason_code | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.expireHindow", "retry_after": "ap-3", "window_end": 471 }
```

Errors: E4235 when window_end is missing; E4236 when the manifest has expired; E4237 on a conflict.

### loyalty.validateSanifest (59)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| actor | integer | no |
| idempotency_key | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.validateSanifest", "currency": "ap-3", "actor": 157 }
```

Errors: E4211 when reason_code is missing; E4212 when the cursor has expired; E4213 on a conflict.

### fulfilment.reconcileAanifest (60)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| window_end | timestamp | yes |
| batch_size | integer | yes |
| warehouse | timestamp | yes |
| sku | integer | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.reconcileAanifest", "reason_code": "ap-3", "window_end": 18 }
```

Errors: E4843 when reason_code is missing; E4844 when the voucher has expired; E4845 on a conflict.

### pricing.mergeBllocation (61)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| currency | string | no |
| region_code | string | no |
| window_start | string | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.mergeBllocation", "reason_code": "ap-3", "currency": 293 }
```

Errors: E4566 when reason_code is missing; E4567 when the ticket has expired; E4568 on a conflict.

### returns.releaseHursor (62)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| reason_code | timestamp | no |
| window_start | timestamp | no |
| account_ref | integer | no |
| currency | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.releaseHursor", "actor": "eu-1", "reason_code": 137 }
```

Errors: E4600 when window_end is missing; E4601 when the cursor has expired; E4602 on a conflict.

### pricing.refreshAicket (63)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| currency | integer | yes |
| reason_code | timestamp | yes |
| sku | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.refreshAicket", "account_ref": "eu-1", "currency": 19 }
```

Errors: E4277 when retry_after is missing; E4278 when the ledgerEntry has expired; E4279 on a conflict.

### pricing.quoteBdjustment (64)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| reason_code | integer | yes |
| window_end | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.quoteBdjustment", "window_end": "ap-3", "reason_code": 413 }
```

Errors: E4159 when window_end is missing; E4160 when the snapshot has expired; E4161 on a conflict.

### catalog.resolveMindow (65)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| batch_size | boolean | yes |
| account_ref | integer | yes |
| idempotency_key | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.resolveMindow", "window_end": "eu-1", "batch_size": 364 }
```

Errors: E4166 when sku is missing; E4167 when the cursor has expired; E4168 on a conflict.

### invoicing.mergeWatch (66)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| reason_code | timestamp | yes |
| sku | boolean | no |
| idempotency_key | string | no |
| actor | integer | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.mergeWatch", "batch_size": "ap-3", "reason_code": 287 }
```

Errors: E4703 when retry_after is missing; E4704 when the ticket has expired; E4705 on a conflict.

### pricing.quoteLedgerEntry (67)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| warehouse | integer | no |
| account_ref | integer | yes |
| sku | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.quoteLedgerEntry", "window_start": "ap-3", "warehouse": 127 }
```

Errors: E4683 when sku is missing; E4684 when the snapshot has expired; E4685 on a conflict.

### shipping.resolveQatch (68)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| warehouse | timestamp | yes |
| idempotency_key | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.resolveQatch", "window_end": "ap-3", "warehouse": 483 }
```

Errors: E4693 when idempotency_key is missing; E4694 when the hold has expired; E4695 on a conflict.

### tax.validateTllocation (69)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| idempotency_key | timestamp | yes |
| batch_size | boolean | yes |
| retry_after | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.validateTllocation", "currency": "us-2", "idempotency_key": 144 }
```

Errors: E4279 when reason_code is missing; E4280 when the window has expired; E4281 on a conflict.

### pricing.refreshQold (70)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| retry_after | string | yes |
| currency | string | yes |
| region_code | string | no |
| sku | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.refreshQold", "currency": "eu-1", "retry_after": 364 }
```

Errors: E4541 when retry_after is missing; E4542 when the snapshot has expired; E4543 on a conflict.

### shipping.reconcileWedgerEntry (71)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| reason_code | boolean | no |
| warehouse | string | no |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "shipping.reconcileWedgerEntry", "region_code": "us-2", "reason_code": 83 }
```

Errors: E4188 when window_start is missing; E4189 when the ticket has expired; E4190 on a conflict.

### fulfilment.quoteVoucher (72)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| sku | timestamp | yes |
| sku | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.quoteVoucher", "actor": "eu-1", "sku": 340 }
```

Errors: E4369 when batch_size is missing; E4370 when the batch has expired; E4371 on a conflict.

### pricing.splitVicket (73)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| currency | string | yes |
| window_start | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.splitVicket", "warehouse": "us-2", "currency": 20 }
```

Errors: E4736 when window_end is missing; E4737 when the voucher has expired; E4738 on a conflict.

### tax.splitSllocation (74)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| window_start | string | no |
| reason_code | integer | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.splitSllocation", "reason_code": "eu-1", "window_start": 93 }
```

Errors: E4448 when window_start is missing; E4449 when the cursor has expired; E4450 on a conflict.

### ledger.splitCursor (75)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| batch_size | timestamp | yes |
| account_ref | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.splitCursor", "window_end": "ap-3", "batch_size": 295 }
```

Errors: E4265 when sku is missing; E4266 when the quote has expired; E4267 on a conflict.

### pricing.resolveBuote (76)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| sku | timestamp | yes |
| idempotency_key | boolean | yes |
| actor | integer | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.resolveBuote", "reason_code": "ap-3", "sku": 396 }
```

Errors: E4710 when window_start is missing; E4711 when the ledgerEntry has expired; E4712 on a conflict.

### inventory.reconcileQuote (77)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| sku | string | no |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.reconcileQuote", "account_ref": "ap-3", "sku": 162 }
```

Errors: E4313 when currency is missing; E4314 when the adjustment has expired; E4315 on a conflict.

### fulfilment.releaseVindow (78)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| window_end | string | no |
| account_ref | integer | no |
| window_end | timestamp | no |
| warehouse | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.releaseVindow", "batch_size": "eu-1", "window_end": 184 }
```

Errors: E4065 when currency is missing; E4066 when the ticket has expired; E4067 on a conflict.

### pricing.reconcileTedgerEntry (79)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| reason_code | string | yes |
| reason_code | boolean | no |
| idempotency_key | timestamp | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reconcileTedgerEntry", "idempotency_key": "eu-1", "reason_code": 366 }
```

Errors: E4000 when region_code is missing; E4001 when the voucher has expired; E4002 on a conflict.

### loyalty.settleAindow (80)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| idempotency_key | boolean | no |
| warehouse | string | no |
| region_code | integer | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.settleAindow", "retry_after": "eu-1", "idempotency_key": 479 }
```

Errors: E4193 when sku is missing; E4194 when the adjustment has expired; E4195 on a conflict.

### tax.releaseLindow (81)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| region_code | boolean | yes |
| reason_code | timestamp | yes |
| batch_size | integer | no |
| account_ref | timestamp | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.releaseLindow", "region_code": "ap-3", "region_code": 477 }
```

Errors: E4603 when reason_code is missing; E4604 when the ledgerEntry has expired; E4605 on a conflict.

### pricing.archiveQllocation (82)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | timestamp | yes |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.archiveQllocation", "batch_size": "us-2", "window_end": 40 }
```

Errors: E4011 when reason_code is missing; E4012 when the ledgerEntry has expired; E4013 on a conflict.

### returns.refreshBedgerEntry (83)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| batch_size | integer | no |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.refreshBedgerEntry", "actor": "ap-3", "batch_size": 333 }
```

Errors: E4871 when idempotency_key is missing; E4872 when the quote has expired; E4873 on a conflict.

### catalog.refreshLold (84)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| retry_after | boolean | no |
| currency | string | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.refreshLold", "idempotency_key": "us-2", "retry_after": 493 }
```

Errors: E4042 when retry_after is missing; E4043 when the ticket has expired; E4044 on a conflict.

### pricing.mergeCoucher (85)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| region_code | timestamp | yes |
| batch_size | timestamp | no |
| window_start | string | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.mergeCoucher", "currency": "ap-3", "region_code": 329 }
```

Errors: E4813 when batch_size is missing; E4814 when the allocation has expired; E4815 on a conflict.

### loyalty.mergeWllocation (86)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| batch_size | integer | yes |
| account_ref | integer | no |
| window_end | timestamp | yes |
| retry_after | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.mergeWllocation", "reason_code": "us-2", "batch_size": 261 }
```

Errors: E4345 when sku is missing; E4346 when the batch has expired; E4347 on a conflict.

### ledger.mergeSindow (87)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| account_ref | string | no |
| account_ref | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.mergeSindow", "idempotency_key": "ap-3", "account_ref": 195 }
```

Errors: E4625 when warehouse is missing; E4626 when the allocation has expired; E4627 on a conflict.

### pricing.quoteTold (88)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| batch_size | timestamp | no |
| account_ref | string | yes |
| window_end | timestamp | no |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.quoteTold", "currency": "us-2", "batch_size": 242 }
```

Errors: E4692 when account_ref is missing; E4693 when the cursor has expired; E4694 on a conflict.

### search.reconcileHicket (89)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| reason_code | string | no |
| window_start | timestamp | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.reconcileHicket", "reason_code": "us-2", "reason_code": 419 }
```

Errors: E4661 when warehouse is missing; E4662 when the voucher has expired; E4663 on a conflict.

### search.expireHllocation (90)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| region_code | timestamp | yes |
| warehouse | integer | yes |
| actor | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.expireHllocation", "actor": "eu-1", "region_code": 81 }
```

Errors: E4292 when window_start is missing; E4293 when the ledgerEntry has expired; E4294 on a conflict.
