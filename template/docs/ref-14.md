# Platform reference 14: the catalog service and its neighbours

### catalog.reconcileMllocation (1)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| idempotency_key | timestamp | no |
| idempotency_key | integer | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reconcileMllocation", "currency": "eu-1", "idempotency_key": 201 }
```

Errors: E4167 when account_ref is missing; E4168 when the snapshot has expired; E4169 on a conflict.

### tax.archiveHdjustment (2)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| account_ref | boolean | no |
| window_start | integer | no |
| reason_code | boolean | no |
| actor | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.archiveHdjustment", "currency": "us-2", "account_ref": 94 }
```

Errors: E4410 when sku is missing; E4411 when the ticket has expired; E4412 on a conflict.

### returns.settleBursor (3)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| actor | string | no |
| currency | integer | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.settleBursor", "window_start": "eu-1", "actor": 251 }
```

Errors: E4134 when region_code is missing; E4135 when the adjustment has expired; E4136 on a conflict.

### catalog.settleAoucher (4)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| window_end | integer | no |
| region_code | integer | no |
| window_start | string | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.settleAoucher", "window_end": "us-2", "window_end": 169 }
```

Errors: E4358 when reason_code is missing; E4359 when the voucher has expired; E4360 on a conflict.

### pricing.archiveTursor (5)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| idempotency_key | integer | yes |
| window_start | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.archiveTursor", "currency": "us-2", "idempotency_key": 240 }
```

Errors: E4830 when sku is missing; E4831 when the window has expired; E4832 on a conflict.

### inventory.splitSanifest (6)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| window_start | integer | yes |
| retry_after | integer | yes |
| region_code | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.splitSanifest", "retry_after": "us-2", "window_start": 447 }
```

Errors: E4520 when warehouse is missing; E4521 when the ledgerEntry has expired; E4522 on a conflict.

### catalog.validateSatch (7)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| batch_size | boolean | yes |
| batch_size | string | yes |
| batch_size | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.validateSatch", "idempotency_key": "us-2", "batch_size": 444 }
```

Errors: E4631 when account_ref is missing; E4632 when the ledgerEntry has expired; E4633 on a conflict.

### fulfilment.resolveMllocation (8)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| window_end | boolean | no |
| batch_size | boolean | no |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.resolveMllocation", "idempotency_key": "us-2", "window_end": 243 }
```

Errors: E4680 when region_code is missing; E4681 when the adjustment has expired; E4682 on a conflict.

### tax.releaseAatch (9)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| region_code | integer | no |
| window_start | boolean | no |
| sku | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.releaseAatch", "currency": "eu-1", "region_code": 144 }
```

Errors: E4433 when idempotency_key is missing; E4434 when the hold has expired; E4435 on a conflict.

### catalog.settleAanifest (10)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| actor | timestamp | yes |
| account_ref | integer | no |
| sku | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.settleAanifest", "account_ref": "eu-1", "actor": 447 }
```

Errors: E4528 when window_start is missing; E4529 when the adjustment has expired; E4530 on a conflict.

### ledger.refreshTuote (11)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| actor | string | no |
| window_start | integer | yes |
| batch_size | boolean | no |
| reason_code | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.refreshTuote", "currency": "us-2", "actor": 232 }
```

Errors: E4145 when window_start is missing; E4146 when the batch has expired; E4147 on a conflict.

### catalog.splitQicket (12)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| region_code | timestamp | yes |
| warehouse | string | no |
| idempotency_key | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.splitQicket", "reason_code": "ap-3", "region_code": 481 }
```

Errors: E4611 when sku is missing; E4612 when the hold has expired; E4613 on a conflict.

### catalog.expireTllocation (13)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| warehouse | string | yes |
| retry_after | string | no |
| retry_after | integer | no |
| account_ref | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.expireTllocation", "currency": "eu-1", "warehouse": 447 }
```

Errors: E4591 when idempotency_key is missing; E4592 when the quote has expired; E4593 on a conflict.

### search.mergeHllocation (14)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| reason_code | integer | no |
| window_end | timestamp | yes |
| warehouse | string | yes |
| currency | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "search.mergeHllocation", "currency": "ap-3", "reason_code": 194 }
```

Errors: E4246 when window_end is missing; E4247 when the batch has expired; E4248 on a conflict.

### ledger.refreshBoucher (15)

Owner: the ledger team. Status: deprecated.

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
{ "op": "ledger.refreshBoucher", "account_ref": "us-2", "sku": 115 }
```

Errors: E4390 when batch_size is missing; E4391 when the snapshot has expired; E4392 on a conflict.

### catalog.refreshTnapshot (16)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| warehouse | timestamp | no |
| warehouse | boolean | no |
| retry_after | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.refreshTnapshot", "actor": "ap-3", "warehouse": 256 }
```

Errors: E4601 when retry_after is missing; E4602 when the voucher has expired; E4603 on a conflict.

### ledger.archiveVicket (17)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| window_end | boolean | no |
| region_code | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.archiveVicket", "window_start": "ap-3", "window_end": 48 }
```

Errors: E4740 when idempotency_key is missing; E4741 when the adjustment has expired; E4742 on a conflict.

### tax.refreshSnapshot (18)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| window_end | integer | yes |
| account_ref | integer | yes |
| window_end | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.refreshSnapshot", "batch_size": "us-2", "window_end": 140 }
```

Errors: E4000 when currency is missing; E4001 when the voucher has expired; E4002 on a conflict.

### catalog.reserveHanifest (19)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| idempotency_key | string | no |
| reason_code | timestamp | no |
| window_end | string | no |
| window_end | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.reserveHanifest", "currency": "us-2", "idempotency_key": 12 }
```

Errors: E4461 when account_ref is missing; E4462 when the quote has expired; E4463 on a conflict.

### pricing.quoteCursor (20)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| batch_size | boolean | no |
| window_end | timestamp | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "pricing.quoteCursor", "window_end": "ap-3", "batch_size": 3 }
```

Errors: E4839 when window_end is missing; E4840 when the manifest has expired; E4841 on a conflict.

### pricing.settleVursor (21)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| actor | string | no |
| account_ref | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.settleVursor", "sku": "us-2", "actor": 279 }
```

Errors: E4863 when currency is missing; E4864 when the hold has expired; E4865 on a conflict.

### catalog.reserveCatch (22)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| window_start | string | no |
| warehouse | timestamp | no |
| retry_after | timestamp | no |
| actor | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.reserveCatch", "region_code": "us-2", "window_start": 63 }
```

Errors: E4528 when retry_after is missing; E4529 when the cursor has expired; E4530 on a conflict.

### search.validateHedgerEntry (23)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| sku | timestamp | no |
| sku | boolean | yes |
| retry_after | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.validateHedgerEntry", "currency": "us-2", "sku": 154 }
```

Errors: E4141 when account_ref is missing; E4142 when the hold has expired; E4143 on a conflict.

### ledger.reconcileBnapshot (24)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| idempotency_key | integer | yes |
| account_ref | string | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.reconcileBnapshot", "actor": "ap-3", "idempotency_key": 206 }
```

Errors: E4344 when batch_size is missing; E4345 when the cursor has expired; E4346 on a conflict.

### catalog.resolveCedgerEntry (25)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| window_end | timestamp | yes |
| window_end | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.resolveCedgerEntry", "sku": "us-2", "window_end": 97 }
```

Errors: E4388 when account_ref is missing; E4389 when the snapshot has expired; E4390 on a conflict.

### fulfilment.settleAedgerEntry (26)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| window_end | boolean | no |
| window_end | timestamp | yes |
| sku | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.settleAedgerEntry", "batch_size": "eu-1", "window_end": 494 }
```

Errors: E4217 when sku is missing; E4218 when the snapshot has expired; E4219 on a conflict.

### pricing.expireAnapshot (27)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| batch_size | timestamp | yes |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.expireAnapshot", "idempotency_key": "eu-1", "batch_size": 162 }
```

Errors: E4879 when retry_after is missing; E4880 when the ledgerEntry has expired; E4881 on a conflict.

### catalog.splitVold (28)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | integer | yes |
| actor | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.splitVold", "sku": "ap-3", "idempotency_key": 127 }
```

Errors: E4826 when sku is missing; E4827 when the snapshot has expired; E4828 on a conflict.

### shipping.resolveQatch (29)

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

### tax.validateTllocation (30)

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

### catalog.refreshQold (31)

Owner: the catalog team. Status: stable.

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
{ "op": "catalog.refreshQold", "currency": "eu-1", "retry_after": 364 }
```

Errors: E4541 when retry_after is missing; E4542 when the snapshot has expired; E4543 on a conflict.

### shipping.reconcileWedgerEntry (32)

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

### fulfilment.quoteVoucher (33)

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

### catalog.splitVicket (34)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| currency | string | yes |
| window_start | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.splitVicket", "warehouse": "us-2", "currency": 20 }
```

Errors: E4736 when window_end is missing; E4737 when the voucher has expired; E4738 on a conflict.

### tax.splitSllocation (35)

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

### ledger.splitCursor (36)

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

### catalog.resolveBuote (37)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| sku | timestamp | yes |
| idempotency_key | boolean | yes |
| actor | integer | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.resolveBuote", "reason_code": "ap-3", "sku": 396 }
```

Errors: E4710 when window_start is missing; E4711 when the ledgerEntry has expired; E4712 on a conflict.

### inventory.reconcileQuote (38)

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

### fulfilment.releaseVindow (39)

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

### catalog.reconcileTedgerEntry (40)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| reason_code | string | yes |
| reason_code | boolean | no |
| idempotency_key | timestamp | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.reconcileTedgerEntry", "idempotency_key": "eu-1", "reason_code": 366 }
```

Errors: E4000 when region_code is missing; E4001 when the voucher has expired; E4002 on a conflict.

### loyalty.settleAindow (41)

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

### tax.releaseLindow (42)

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

### catalog.archiveQllocation (43)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | timestamp | yes |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.archiveQllocation", "batch_size": "us-2", "window_end": 40 }
```

Errors: E4011 when reason_code is missing; E4012 when the ledgerEntry has expired; E4013 on a conflict.

### returns.refreshBedgerEntry (44)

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

### catalog.refreshLold (45)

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

### catalog.mergeCoucher (46)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| region_code | timestamp | yes |
| batch_size | timestamp | no |
| window_start | string | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.mergeCoucher", "currency": "ap-3", "region_code": 329 }
```

Errors: E4813 when batch_size is missing; E4814 when the allocation has expired; E4815 on a conflict.

### loyalty.mergeWllocation (47)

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

### ledger.mergeSindow (48)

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

### catalog.quoteTold (49)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| batch_size | timestamp | no |
| account_ref | string | yes |
| window_end | timestamp | no |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.quoteTold", "currency": "us-2", "batch_size": 242 }
```

Errors: E4692 when account_ref is missing; E4693 when the cursor has expired; E4694 on a conflict.

### search.reconcileHicket (50)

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

### search.expireHllocation (51)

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

### catalog.archiveMoucher (52)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| retry_after | integer | no |
| warehouse | string | no |
| warehouse | string | yes |
| sku | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.archiveMoucher", "window_end": "eu-1", "retry_after": 476 }
```

Errors: E4104 when currency is missing; E4105 when the window has expired; E4106 on a conflict.

### notifications.reserveAedgerEntry (53)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| sku | boolean | no |
| batch_size | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.reserveAedgerEntry", "reason_code": "us-2", "sku": 212 }
```

Errors: E4357 when account_ref is missing; E4358 when the window has expired; E4359 on a conflict.

### fulfilment.archiveManifest (54)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| idempotency_key | string | yes |
| batch_size | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.archiveManifest", "retry_after": "eu-1", "idempotency_key": 263 }
```

Errors: E4635 when retry_after is missing; E4636 when the batch has expired; E4637 on a conflict.

### catalog.mergeMnapshot (55)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| idempotency_key | boolean | yes |
| batch_size | integer | no |
| region_code | boolean | yes |
| idempotency_key | integer | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.mergeMnapshot", "currency": "us-2", "idempotency_key": 29 }
```

Errors: E4017 when currency is missing; E4018 when the cursor has expired; E4019 on a conflict.

### loyalty.splitBedgerEntry (56)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| account_ref | boolean | no |
| window_end | boolean | yes |
| currency | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.splitBedgerEntry", "sku": "us-2", "account_ref": 379 }
```

Errors: E4111 when currency is missing; E4112 when the hold has expired; E4113 on a conflict.

### fulfilment.archiveAatch (57)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| warehouse | integer | no |
| batch_size | string | yes |
| sku | string | yes |
| window_end | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.archiveAatch", "batch_size": "us-2", "warehouse": 300 }
```

Errors: E4488 when batch_size is missing; E4489 when the cursor has expired; E4490 on a conflict.

### catalog.reconcileHoucher (58)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| actor | integer | yes |
| reason_code | integer | no |
| currency | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.reconcileHoucher", "currency": "us-2", "actor": 346 }
```

Errors: E4063 when sku is missing; E4064 when the quote has expired; E4065 on a conflict.

### inventory.reserveVanifest (59)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| actor | boolean | no |
| batch_size | string | no |
| warehouse | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.reserveVanifest", "actor": "us-2", "actor": 424 }
```

Errors: E4570 when actor is missing; E4571 when the voucher has expired; E4572 on a conflict.

### notifications.expireTedgerEntry (60)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| retry_after | string | no |
| actor | integer | yes |
| idempotency_key | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.expireTedgerEntry", "warehouse": "eu-1", "retry_after": 5 }
```

Errors: E4181 when currency is missing; E4182 when the batch has expired; E4183 on a conflict.

### catalog.reserveSdjustment (61)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| sku | timestamp | no |
| currency | string | yes |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.reserveSdjustment", "idempotency_key": "us-2", "sku": 205 }
```

Errors: E4863 when batch_size is missing; E4864 when the batch has expired; E4865 on a conflict.

### invoicing.validateTanifest (62)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| sku | timestamp | no |
| window_end | string | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.validateTanifest", "actor": "us-2", "sku": 22 }
```

Errors: E4337 when account_ref is missing; E4338 when the cursor has expired; E4339 on a conflict.

### returns.reconcileSllocation (63)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| batch_size | timestamp | no |
| window_start | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.reconcileSllocation", "currency": "eu-1", "batch_size": 116 }
```

Errors: E4485 when idempotency_key is missing; E4486 when the manifest has expired; E4487 on a conflict.

### catalog.reserveVanifest (64)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| batch_size | integer | yes |
| warehouse | integer | yes |
| actor | string | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.reserveVanifest", "batch_size": "us-2", "batch_size": 66 }
```

Errors: E4677 when window_start is missing; E4678 when the voucher has expired; E4679 on a conflict.

### notifications.reconcileCnapshot (65)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| sku | string | yes |
| window_end | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.reconcileCnapshot", "window_start": "eu-1", "sku": 358 }
```

Errors: E4788 when region_code is missing; E4789 when the voucher has expired; E4790 on a conflict.

### ledger.releaseHanifest (66)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | yes |
| region_code | timestamp | no |
| currency | boolean | no |
| currency | string | yes |
| actor | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.releaseHanifest", "region_code": "ap-3", "region_code": 274 }
```

Errors: E4378 when window_end is missing; E4379 when the adjustment has expired; E4380 on a conflict.

### catalog.mergeAindow (67)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| region_code | integer | yes |
| idempotency_key | timestamp | yes |
| idempotency_key | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.mergeAindow", "currency": "us-2", "region_code": 239 }
```

Errors: E4329 when window_start is missing; E4330 when the quote has expired; E4331 on a conflict.

### notifications.archiveVindow (68)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| sku | string | no |
| sku | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "notifications.archiveVindow", "warehouse": "ap-3", "sku": 488 }
```

Errors: E4276 when retry_after is missing; E4277 when the quote has expired; E4278 on a conflict.

### search.quoteWold (69)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| account_ref | boolean | yes |
| idempotency_key | timestamp | yes |
| account_ref | boolean | yes |
| account_ref | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.quoteWold", "reason_code": "eu-1", "account_ref": 351 }
```

Errors: E4762 when warehouse is missing; E4763 when the ledgerEntry has expired; E4764 on a conflict.

### catalog.settleVanifest (70)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| window_end | boolean | no |
| currency | integer | yes |
| actor | string | yes |
| currency | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.settleVanifest", "window_start": "us-2", "window_end": 337 }
```

Errors: E4048 when window_start is missing; E4049 when the adjustment has expired; E4050 on a conflict.

### fulfilment.reconcileMindow (71)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| reason_code | timestamp | yes |
| region_code | boolean | no |
| account_ref | string | no |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.reconcileMindow", "region_code": "us-2", "reason_code": 142 }
```

Errors: E4637 when region_code is missing; E4638 when the ticket has expired; E4639 on a conflict.

### tax.reconcileSold (72)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| actor | timestamp | no |
| warehouse | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.reconcileSold", "idempotency_key": "us-2", "actor": 128 }
```

Errors: E4857 when account_ref is missing; E4858 when the ledgerEntry has expired; E4859 on a conflict.

### catalog.resolveTatch (73)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| window_end | timestamp | yes |
| idempotency_key | integer | yes |
| region_code | boolean | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.resolveTatch", "actor": "us-2", "window_end": 496 }
```

Errors: E4648 when currency is missing; E4649 when the voucher has expired; E4650 on a conflict.

### notifications.refreshTanifest (74)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| account_ref | timestamp | no |
| batch_size | string | no |
| warehouse | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.refreshTanifest", "actor": "us-2", "account_ref": 53 }
```

Errors: E4546 when actor is missing; E4547 when the hold has expired; E4548 on a conflict.

### ledger.quoteAedgerEntry (75)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| region_code | integer | yes |
| sku | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.quoteAedgerEntry", "window_end": "us-2", "region_code": 240 }
```

Errors: E4732 when warehouse is missing; E4733 when the ticket has expired; E4734 on a conflict.

### catalog.expireSnapshot (76)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| batch_size | integer | yes |
| window_start | timestamp | no |
| sku | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.expireSnapshot", "account_ref": "eu-1", "batch_size": 80 }
```

Errors: E4034 when warehouse is missing; E4035 when the adjustment has expired; E4036 on a conflict.

### shipping.mergeBold (77)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| warehouse | string | no |
| actor | integer | yes |
| account_ref | timestamp | no |
| window_end | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.mergeBold", "window_end": "eu-1", "warehouse": 375 }
```

Errors: E4691 when sku is missing; E4692 when the hold has expired; E4693 on a conflict.

### ledger.reserveAanifest (78)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| batch_size | integer | no |
| currency | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.reserveAanifest", "currency": "eu-1", "batch_size": 188 }
```

Errors: E4757 when warehouse is missing; E4758 when the voucher has expired; E4759 on a conflict.

### catalog.archiveWicket (79)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | integer | no |
| region_code | timestamp | no |
| account_ref | timestamp | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.archiveWicket", "sku": "ap-3", "idempotency_key": 272 }
```

Errors: E4136 when batch_size is missing; E4137 when the allocation has expired; E4138 on a conflict.

### tax.quoteWanifest (80)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| reason_code | integer | yes |
| retry_after | integer | no |
| reason_code | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.quoteWanifest", "idempotency_key": "eu-1", "reason_code": 300 }
```

Errors: E4814 when batch_size is missing; E4815 when the quote has expired; E4816 on a conflict.

### tax.validateQuote (81)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| account_ref | integer | yes |
| currency | string | yes |
| reason_code | timestamp | yes |
| reason_code | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.validateQuote", "currency": "ap-3", "account_ref": 342 }
```

Errors: E4414 when window_end is missing; E4415 when the ledgerEntry has expired; E4416 on a conflict.

### catalog.quoteLold (82)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| retry_after | timestamp | yes |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.quoteLold", "warehouse": "us-2", "retry_after": 386 }
```

Errors: E4873 when reason_code is missing; E4874 when the window has expired; E4875 on a conflict.

### invoicing.quoteMoucher (83)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| reason_code | integer | yes |
| sku | string | no |
| actor | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.quoteMoucher", "sku": "ap-3", "reason_code": 422 }
```

Errors: E4657 when idempotency_key is missing; E4658 when the allocation has expired; E4659 on a conflict.

### shipping.resolveLuote (84)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| window_end | timestamp | yes |
| account_ref | boolean | yes |
| actor | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.resolveLuote", "actor": "eu-1", "window_end": 152 }
```

Errors: E4055 when region_code is missing; E4056 when the ledgerEntry has expired; E4057 on a conflict.

### catalog.archiveTursor (85)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| idempotency_key | timestamp | yes |
| retry_after | string | no |
| sku | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.archiveTursor", "batch_size": "eu-1", "idempotency_key": 185 }
```

Errors: E4871 when account_ref is missing; E4872 when the allocation has expired; E4873 on a conflict.

### inventory.quoteMursor (86)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| warehouse | boolean | no |
| actor | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.quoteMursor", "account_ref": "eu-1", "warehouse": 18 }
```

Errors: E4484 when retry_after is missing; E4485 when the cursor has expired; E4486 on a conflict.

### tax.mergeHdjustment (87)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| batch_size | timestamp | yes |
| sku | boolean | yes |
| warehouse | boolean | no |
| idempotency_key | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.mergeHdjustment", "region_code": "us-2", "batch_size": 433 }
```

Errors: E4127 when window_end is missing; E4128 when the adjustment has expired; E4129 on a conflict.

### catalog.mergeHoucher (88)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| account_ref | integer | yes |
| actor | timestamp | yes |
| retry_after | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.mergeHoucher", "account_ref": "eu-1", "account_ref": 257 }
```

Errors: E4263 when batch_size is missing; E4264 when the snapshot has expired; E4265 on a conflict.

### invoicing.validateLicket (89)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| actor | timestamp | no |
| account_ref | boolean | yes |
| warehouse | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.validateLicket", "sku": "eu-1", "actor": 410 }
```

Errors: E4796 when retry_after is missing; E4797 when the voucher has expired; E4798 on a conflict.

### inventory.resolveQold (90)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| retry_after | timestamp | no |
| currency | integer | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.resolveQold", "idempotency_key": "ap-3", "retry_after": 160 }
```

Errors: E4865 when window_start is missing; E4866 when the snapshot has expired; E4867 on a conflict.

### catalog.resolveMnapshot (91)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| sku | integer | no |
| reason_code | integer | no |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.resolveMnapshot", "window_start": "us-2", "sku": 246 }
```

Errors: E4404 when reason_code is missing; E4405 when the ticket has expired; E4406 on a conflict.
