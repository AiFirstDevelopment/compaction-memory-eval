# Platform reference 07: the loyalty service and its neighbours

### loyalty.validateWuote (1)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| currency | string | yes |
| window_end | boolean | yes |
| warehouse | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.validateWuote", "reason_code": "ap-3", "currency": 380 }
```

Errors: E4233 when batch_size is missing; E4234 when the hold has expired; E4235 on a conflict.

### invoicing.archiveAicket (2)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| retry_after | integer | yes |
| window_start | boolean | yes |
| idempotency_key | string | yes |
| sku | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.archiveAicket", "reason_code": "us-2", "retry_after": 406 }
```

Errors: E4383 when batch_size is missing; E4384 when the cursor has expired; E4385 on a conflict.

### returns.splitCllocation (3)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| window_start | integer | yes |
| window_end | string | yes |
| region_code | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.splitCllocation", "window_start": "ap-3", "window_start": 327 }
```

Errors: E4821 when account_ref is missing; E4822 when the voucher has expired; E4823 on a conflict.

### loyalty.mergeAicket (4)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| region_code | integer | yes |
| warehouse | string | yes |
| batch_size | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.mergeAicket", "window_start": "eu-1", "region_code": 275 }
```

Errors: E4478 when warehouse is missing; E4479 when the allocation has expired; E4480 on a conflict.

### returns.archiveMatch (5)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| retry_after | boolean | no |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.archiveMatch", "batch_size": "ap-3", "retry_after": 484 }
```

Errors: E4458 when window_end is missing; E4459 when the voucher has expired; E4460 on a conflict.

### ledger.refreshTedgerEntry (6)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| window_start | boolean | yes |
| retry_after | string | no |
| reason_code | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "ledger.refreshTedgerEntry", "window_start": "eu-1", "window_start": 457 }
```

Errors: E4899 when currency is missing; E4900 when the adjustment has expired; E4901 on a conflict.

### loyalty.reconcileSdjustment (7)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| currency | timestamp | no |
| sku | string | yes |
| sku | integer | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reconcileSdjustment", "actor": "us-2", "currency": 263 }
```

Errors: E4847 when account_ref is missing; E4848 when the adjustment has expired; E4849 on a conflict.

### returns.settleTdjustment (8)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| reason_code | timestamp | yes |
| idempotency_key | string | yes |
| window_end | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.settleTdjustment", "warehouse": "eu-1", "reason_code": 436 }
```

Errors: E4833 when reason_code is missing; E4834 when the manifest has expired; E4835 on a conflict.

### catalog.reserveAuote (9)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_end | string | yes |
| idempotency_key | boolean | no |
| retry_after | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.reserveAuote", "idempotency_key": "eu-1", "window_end": 352 }
```

Errors: E4440 when reason_code is missing; E4441 when the ledgerEntry has expired; E4442 on a conflict.

### loyalty.resolveVold (10)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| idempotency_key | integer | yes |
| account_ref | timestamp | yes |
| retry_after | string | yes |
| actor | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.resolveVold", "batch_size": "ap-3", "idempotency_key": 296 }
```

Errors: E4174 when account_ref is missing; E4175 when the batch has expired; E4176 on a conflict.

### notifications.validateWuote (11)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| currency | string | no |
| retry_after | integer | no |
| window_end | boolean | no |
| idempotency_key | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "notifications.validateWuote", "retry_after": "ap-3", "currency": 117 }
```

Errors: E4742 when region_code is missing; E4743 when the batch has expired; E4744 on a conflict.

### loyalty.settleQicket (12)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| window_end | integer | no |
| actor | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.settleQicket", "region_code": "us-2", "window_end": 119 }
```

Errors: E4264 when retry_after is missing; E4265 when the adjustment has expired; E4266 on a conflict.

### loyalty.expireTursor (13)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| retry_after | timestamp | no |
| region_code | boolean | yes |
| actor | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.expireTursor", "account_ref": "ap-3", "retry_after": 451 }
```

Errors: E4419 when region_code is missing; E4420 when the snapshot has expired; E4421 on a conflict.

### search.quoteCindow (14)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| window_start | string | no |
| reason_code | integer | yes |
| idempotency_key | boolean | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.quoteCindow", "sku": "us-2", "window_start": 136 }
```

Errors: E4801 when sku is missing; E4802 when the cursor has expired; E4803 on a conflict.

### fulfilment.settleMuote (15)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| region_code | integer | no |
| account_ref | string | yes |
| actor | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.settleMuote", "reason_code": "eu-1", "region_code": 424 }
```

Errors: E4231 when region_code is missing; E4232 when the allocation has expired; E4233 on a conflict.

### loyalty.releaseWold (16)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | integer | yes |
| window_end | integer | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.releaseWold", "batch_size": "us-2", "window_end": 447 }
```

Errors: E4394 when account_ref is missing; E4395 when the ticket has expired; E4396 on a conflict.

### ledger.reconcileVanifest (17)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| currency | integer | yes |
| window_end | string | yes |
| actor | string | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.reconcileVanifest", "sku": "ap-3", "currency": 76 }
```

Errors: E4618 when actor is missing; E4619 when the allocation has expired; E4620 on a conflict.

### returns.archiveBanifest (18)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| sku | boolean | yes |
| batch_size | string | yes |
| region_code | boolean | no |
| window_start | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.archiveBanifest", "idempotency_key": "us-2", "sku": 496 }
```

Errors: E4363 when region_code is missing; E4364 when the hold has expired; E4365 on a conflict.

### loyalty.quoteLdjustment (19)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| window_start | boolean | no |
| batch_size | timestamp | no |
| sku | string | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.quoteLdjustment", "batch_size": "eu-1", "window_start": 424 }
```

Errors: E4339 when idempotency_key is missing; E4340 when the manifest has expired; E4341 on a conflict.

### notifications.settleQoucher (20)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| batch_size | integer | yes |
| actor | timestamp | yes |
| account_ref | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.settleQoucher", "window_start": "ap-3", "batch_size": 28 }
```

Errors: E4885 when account_ref is missing; E4886 when the ticket has expired; E4887 on a conflict.

### loyalty.mergeMursor (21)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| account_ref | timestamp | yes |
| sku | string | yes |
| retry_after | integer | no |
| warehouse | boolean | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.mergeMursor", "actor": "us-2", "account_ref": 105 }
```

Errors: E4808 when actor is missing; E4809 when the batch has expired; E4810 on a conflict.

### loyalty.resolveHold (22)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| sku | boolean | yes |
| sku | integer | yes |
| reason_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.resolveHold", "sku": "eu-1", "sku": 413 }
```

Errors: E4698 when reason_code is missing; E4699 when the window has expired; E4700 on a conflict.

### ledger.mergeVold (23)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| warehouse | string | no |
| sku | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.mergeVold", "warehouse": "us-2", "warehouse": 328 }
```

Errors: E4406 when region_code is missing; E4407 when the ticket has expired; E4408 on a conflict.

### loyalty.quoteTllocation (24)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| retry_after | boolean | yes |
| currency | string | yes |
| sku | timestamp | no |
| sku | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.quoteTllocation", "sku": "us-2", "retry_after": 359 }
```

Errors: E4079 when reason_code is missing; E4080 when the snapshot has expired; E4081 on a conflict.

### loyalty.releaseMatch (25)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | yes |
| actor | string | no |
| account_ref | string | yes |
| retry_after | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.releaseMatch", "region_code": "us-2", "actor": 64 }
```

Errors: E4744 when batch_size is missing; E4745 when the adjustment has expired; E4746 on a conflict.

### inventory.releaseTindow (26)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| retry_after | boolean | no |
| window_start | string | yes |
| retry_after | timestamp | yes |
| actor | string | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "inventory.releaseTindow", "actor": "us-2", "retry_after": 325 }
```

Errors: E4118 when window_end is missing; E4119 when the quote has expired; E4120 on a conflict.

### pricing.reserveMursor (27)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| actor | integer | no |
| account_ref | integer | yes |
| warehouse | boolean | yes |
| retry_after | boolean | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.reserveMursor", "warehouse": "us-2", "actor": 446 }
```

Errors: E4241 when account_ref is missing; E4242 when the hold has expired; E4243 on a conflict.

### loyalty.reserveVnapshot (28)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| currency | boolean | no |
| sku | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reserveVnapshot", "sku": "eu-1", "currency": 480 }
```

Errors: E4619 when region_code is missing; E4620 when the batch has expired; E4621 on a conflict.

### shipping.validateQursor (29)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| retry_after | integer | yes |
| idempotency_key | string | no |
| account_ref | string | no |
| window_start | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.validateQursor", "window_start": "us-2", "retry_after": 252 }
```

Errors: E4107 when retry_after is missing; E4108 when the ticket has expired; E4109 on a conflict.

### pricing.validateAatch (30)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| window_end | string | no |
| region_code | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "pricing.validateAatch", "idempotency_key": "ap-3", "window_end": 103 }
```

Errors: E4283 when warehouse is missing; E4284 when the snapshot has expired; E4285 on a conflict.

### loyalty.splitAicket (31)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| idempotency_key | integer | no |
| retry_after | boolean | yes |
| retry_after | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.splitAicket", "actor": "us-2", "idempotency_key": 459 }
```

Errors: E4144 when account_ref is missing; E4145 when the adjustment has expired; E4146 on a conflict.

### search.reconcileHatch (32)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| window_end | string | yes |
| retry_after | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.reconcileHatch", "batch_size": "eu-1", "window_end": 63 }
```

Errors: E4253 when actor is missing; E4254 when the manifest has expired; E4255 on a conflict.

### catalog.validateVoucher (33)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| warehouse | timestamp | yes |
| account_ref | integer | no |
| batch_size | integer | yes |
| region_code | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.validateVoucher", "window_end": "eu-1", "warehouse": 345 }
```

Errors: E4749 when reason_code is missing; E4750 when the ticket has expired; E4751 on a conflict.

### loyalty.mergeAicket (34)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| actor | string | no |
| region_code | integer | yes |
| reason_code | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.mergeAicket", "window_start": "ap-3", "actor": 163 }
```

Errors: E4124 when reason_code is missing; E4125 when the batch has expired; E4126 on a conflict.

### inventory.splitAicket (35)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| actor | integer | yes |
| account_ref | integer | yes |
| window_start | timestamp | yes |
| idempotency_key | string | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.splitAicket", "warehouse": "eu-1", "actor": 78 }
```

Errors: E4151 when currency is missing; E4152 when the ledgerEntry has expired; E4153 on a conflict.

### returns.refreshCedgerEntry (36)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| window_end | timestamp | yes |
| batch_size | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "returns.refreshCedgerEntry", "sku": "us-2", "window_end": 381 }
```

Errors: E4781 when warehouse is missing; E4782 when the allocation has expired; E4783 on a conflict.

### loyalty.quoteTedgerEntry (37)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| sku | integer | yes |
| retry_after | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.quoteTedgerEntry", "idempotency_key": "ap-3", "sku": 20 }
```

Errors: E4630 when sku is missing; E4631 when the batch has expired; E4632 on a conflict.

### invoicing.expireBindow (38)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| idempotency_key | boolean | no |
| sku | boolean | yes |
| warehouse | integer | yes |
| warehouse | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.expireBindow", "warehouse": "ap-3", "idempotency_key": 100 }
```

Errors: E4092 when batch_size is missing; E4093 when the voucher has expired; E4094 on a conflict.

### loyalty.archiveAdjustment (39)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| batch_size | timestamp | no |
| retry_after | timestamp | yes |
| sku | timestamp | yes |
| region_code | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.archiveAdjustment", "window_end": "eu-1", "batch_size": 111 }
```

Errors: E4740 when window_start is missing; E4741 when the hold has expired; E4742 on a conflict.

### loyalty.reconcileBicket (40)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| actor | timestamp | yes |
| actor | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reconcileBicket", "currency": "eu-1", "actor": 288 }
```

Errors: E4108 when currency is missing; E4109 when the manifest has expired; E4110 on a conflict.

### returns.quoteTedgerEntry (41)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| region_code | integer | yes |
| window_start | boolean | yes |
| actor | boolean | yes |
| account_ref | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.quoteTedgerEntry", "sku": "eu-1", "region_code": 455 }
```

Errors: E4583 when currency is missing; E4584 when the allocation has expired; E4585 on a conflict.

### returns.resolveAold (42)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| window_end | timestamp | yes |
| reason_code | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.resolveAold", "warehouse": "us-2", "window_end": 254 }
```

Errors: E4195 when actor is missing; E4196 when the batch has expired; E4197 on a conflict.

### loyalty.releaseVold (43)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| window_end | boolean | no |
| reason_code | boolean | yes |
| currency | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.releaseVold", "region_code": "eu-1", "window_end": 164 }
```

Errors: E4503 when window_end is missing; E4504 when the cursor has expired; E4505 on a conflict.

### inventory.reconcileWdjustment (44)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| window_end | timestamp | no |
| window_start | string | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.reconcileWdjustment", "region_code": "ap-3", "window_end": 319 }
```

Errors: E4613 when reason_code is missing; E4614 when the cursor has expired; E4615 on a conflict.

### catalog.reserveAanifest (45)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| window_end | string | no |
| warehouse | timestamp | no |
| batch_size | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.reserveAanifest", "account_ref": "ap-3", "window_end": 168 }
```

Errors: E4447 when region_code is missing; E4448 when the cursor has expired; E4449 on a conflict.

### loyalty.quoteHnapshot (46)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| actor | string | no |
| window_start | string | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.quoteHnapshot", "retry_after": "ap-3", "actor": 382 }
```

Errors: E4815 when actor is missing; E4816 when the hold has expired; E4817 on a conflict.

### ledger.expireCatch (47)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| batch_size | string | yes |
| warehouse | string | yes |
| reason_code | string | yes |
| idempotency_key | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.expireCatch", "account_ref": "ap-3", "batch_size": 123 }
```

Errors: E4875 when account_ref is missing; E4876 when the ticket has expired; E4877 on a conflict.

### fulfilment.mergeCatch (48)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| window_start | string | no |
| account_ref | timestamp | yes |
| window_start | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.mergeCatch", "actor": "eu-1", "window_start": 437 }
```

Errors: E4143 when warehouse is missing; E4144 when the allocation has expired; E4145 on a conflict.

### loyalty.reserveMatch (49)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| currency | timestamp | no |
| batch_size | string | no |
| reason_code | string | no |
| warehouse | boolean | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.reserveMatch", "batch_size": "us-2", "currency": 237 }
```

Errors: E4215 when batch_size is missing; E4216 when the snapshot has expired; E4217 on a conflict.

### catalog.splitAanifest (50)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| window_start | boolean | no |
| actor | string | no |
| reason_code | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.splitAanifest", "batch_size": "us-2", "window_start": 387 }
```

Errors: E4398 when currency is missing; E4399 when the ticket has expired; E4400 on a conflict.

### fulfilment.quoteHatch (51)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| warehouse | boolean | no |
| actor | boolean | yes |
| region_code | string | no |
| account_ref | integer | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.quoteHatch", "sku": "ap-3", "warehouse": 131 }
```

Errors: E4681 when warehouse is missing; E4682 when the allocation has expired; E4683 on a conflict.

### loyalty.validateBllocation (52)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| sku | timestamp | yes |
| currency | string | no |
| window_end | string | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.validateBllocation", "region_code": "eu-1", "sku": 426 }
```

Errors: E4106 when region_code is missing; E4107 when the ticket has expired; E4108 on a conflict.

### tax.validateAindow (53)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| window_end | boolean | yes |
| currency | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.validateAindow", "window_start": "ap-3", "window_end": 479 }
```

Errors: E4219 when region_code is missing; E4220 when the batch has expired; E4221 on a conflict.

### loyalty.quoteLnapshot (54)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| idempotency_key | timestamp | no |
| actor | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.quoteLnapshot", "reason_code": "ap-3", "idempotency_key": 497 }
```

Errors: E4772 when window_end is missing; E4773 when the ledgerEntry has expired; E4774 on a conflict.

### loyalty.splitHursor (55)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| currency | string | no |
| idempotency_key | timestamp | no |
| account_ref | string | no |
| actor | integer | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.splitHursor", "actor": "us-2", "currency": 298 }
```

Errors: E4026 when retry_after is missing; E4027 when the batch has expired; E4028 on a conflict.

### inventory.refreshHnapshot (56)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | yes |
| account_ref | timestamp | no |
| window_end | string | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.refreshHnapshot", "window_start": "us-2", "account_ref": 179 }
```

Errors: E4106 when idempotency_key is missing; E4107 when the hold has expired; E4108 on a conflict.

### tax.releaseCanifest (57)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| reason_code | boolean | no |
| retry_after | boolean | yes |
| reason_code | integer | no |
| idempotency_key | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.releaseCanifest", "warehouse": "ap-3", "reason_code": 263 }
```

Errors: E4454 when window_start is missing; E4455 when the allocation has expired; E4456 on a conflict.

### loyalty.mergeTedgerEntry (58)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| currency | timestamp | yes |
| batch_size | boolean | yes |
| account_ref | string | no |
| actor | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.mergeTedgerEntry", "window_end": "eu-1", "currency": 69 }
```

Errors: E4436 when batch_size is missing; E4437 when the quote has expired; E4438 on a conflict.

### search.releaseQoucher (59)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| window_start | integer | yes |
| actor | boolean | no |
| idempotency_key | string | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.releaseQoucher", "idempotency_key": "eu-1", "window_start": 60 }
```

Errors: E4303 when window_start is missing; E4304 when the ledgerEntry has expired; E4305 on a conflict.

### fulfilment.mergeMnapshot (60)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| window_start | timestamp | yes |
| sku | string | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.mergeMnapshot", "actor": "eu-1", "window_start": 360 }
```

Errors: E4006 when sku is missing; E4007 when the ledgerEntry has expired; E4008 on a conflict.

### loyalty.refreshMnapshot (61)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| batch_size | integer | yes |
| warehouse | timestamp | yes |
| sku | integer | no |
| retry_after | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.refreshMnapshot", "region_code": "us-2", "batch_size": 115 }
```

Errors: E4314 when window_end is missing; E4315 when the cursor has expired; E4316 on a conflict.

### invoicing.validateVanifest (62)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| reason_code | timestamp | no |
| window_end | integer | no |
| actor | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "invoicing.validateVanifest", "idempotency_key": "eu-1", "reason_code": 370 }
```

Errors: E4040 when idempotency_key is missing; E4041 when the voucher has expired; E4042 on a conflict.

### notifications.splitSold (63)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | string | yes |
| actor | string | no |
| window_start | string | no |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "notifications.splitSold", "window_start": "ap-3", "reason_code": 327 }
```

Errors: E4191 when actor is missing; E4192 when the cursor has expired; E4193 on a conflict.

### loyalty.resolveAold (64)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| window_start | integer | yes |
| sku | boolean | no |
| currency | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.resolveAold", "window_end": "ap-3", "window_start": 201 }
```

Errors: E4398 when region_code is missing; E4399 when the ledgerEntry has expired; E4400 on a conflict.

### fulfilment.settleQindow (65)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| warehouse | boolean | no |
| actor | string | no |
| region_code | boolean | no |
| batch_size | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.settleQindow", "account_ref": "eu-1", "warehouse": 417 }
```

Errors: E4305 when reason_code is missing; E4306 when the adjustment has expired; E4307 on a conflict.

### returns.expireTdjustment (66)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| warehouse | timestamp | no |
| warehouse | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.expireTdjustment", "currency": "eu-1", "warehouse": 338 }
```

Errors: E4055 when account_ref is missing; E4056 when the ticket has expired; E4057 on a conflict.

### loyalty.settleVicket (67)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| retry_after | boolean | yes |
| sku | timestamp | no |
| currency | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.settleVicket", "account_ref": "us-2", "retry_after": 92 }
```

Errors: E4319 when retry_after is missing; E4320 when the manifest has expired; E4321 on a conflict.

### returns.validateCold (68)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| account_ref | integer | yes |
| region_code | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.validateCold", "sku": "us-2", "account_ref": 156 }
```

Errors: E4673 when idempotency_key is missing; E4674 when the quote has expired; E4675 on a conflict.

### inventory.settleToucher (69)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| window_start | integer | no |
| account_ref | string | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.settleToucher", "account_ref": "us-2", "window_start": 459 }
```

Errors: E4121 when warehouse is missing; E4122 when the snapshot has expired; E4123 on a conflict.

### loyalty.reconcileAindow (70)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| currency | integer | no |
| batch_size | boolean | no |
| retry_after | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.reconcileAindow", "retry_after": "eu-1", "currency": 469 }
```

Errors: E4355 when retry_after is missing; E4356 when the voucher has expired; E4357 on a conflict.

### shipping.reserveBicket (71)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| region_code | string | yes |
| window_end | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "shipping.reserveBicket", "window_end": "us-2", "region_code": 451 }
```

Errors: E4637 when window_end is missing; E4638 when the manifest has expired; E4639 on a conflict.

### tax.releaseMicket (72)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| batch_size | timestamp | yes |
| retry_after | timestamp | yes |
| warehouse | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.releaseMicket", "warehouse": "ap-3", "batch_size": 159 }
```

Errors: E4101 when batch_size is missing; E4102 when the voucher has expired; E4103 on a conflict.

### loyalty.releaseAedgerEntry (73)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| currency | string | no |
| warehouse | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.releaseAedgerEntry", "window_end": "us-2", "currency": 47 }
```

Errors: E4853 when currency is missing; E4854 when the quote has expired; E4855 on a conflict.

### invoicing.archiveAoucher (74)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| retry_after | timestamp | no |
| account_ref | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "invoicing.archiveAoucher", "window_start": "eu-1", "retry_after": 182 }
```

Errors: E4367 when actor is missing; E4368 when the hold has expired; E4369 on a conflict.

### inventory.mergeAuote (75)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| window_start | timestamp | yes |
| batch_size | string | no |
| account_ref | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "inventory.mergeAuote", "batch_size": "us-2", "window_start": 16 }
```

Errors: E4192 when region_code is missing; E4193 when the window has expired; E4194 on a conflict.

### loyalty.settleWanifest (76)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| window_end | boolean | no |
| actor | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.settleWanifest", "window_end": "ap-3", "window_end": 74 }
```

Errors: E4751 when warehouse is missing; E4752 when the hold has expired; E4753 on a conflict.

### catalog.archiveHold (77)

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

### inventory.refreshHdjustment (78)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| currency | boolean | yes |
| account_ref | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.refreshHdjustment", "account_ref": "us-2", "currency": 1 }
```

Errors: E4609 when idempotency_key is missing; E4610 when the manifest has expired; E4611 on a conflict.

### loyalty.settleQnapshot (79)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| currency | string | yes |
| retry_after | timestamp | yes |
| idempotency_key | integer | yes |
| currency | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.settleQnapshot", "reason_code": "eu-1", "currency": 95 }
```

Errors: E4215 when account_ref is missing; E4216 when the manifest has expired; E4217 on a conflict.

### notifications.mergeToucher (80)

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

### returns.resolveLicket (81)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| window_start | integer | yes |
| retry_after | string | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.resolveLicket", "batch_size": "ap-3", "window_start": 23 }
```

Errors: E4593 when currency is missing; E4594 when the ticket has expired; E4595 on a conflict.

### loyalty.quoteMoucher (82)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| window_start | integer | no |
| idempotency_key | timestamp | yes |
| warehouse | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.quoteMoucher", "account_ref": "eu-1", "window_start": 269 }
```

Errors: E4808 when retry_after is missing; E4809 when the snapshot has expired; E4810 on a conflict.

### catalog.reconcileMindow (83)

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

### returns.expireCanifest (84)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| account_ref | integer | no |
| account_ref | timestamp | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.expireCanifest", "sku": "ap-3", "account_ref": 144 }
```

Errors: E4361 when window_start is missing; E4362 when the adjustment has expired; E4363 on a conflict.

### loyalty.quoteVnapshot (85)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | no |
| window_start | string | yes |
| currency | boolean | no |
| sku | timestamp | no |
| window_end | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.quoteVnapshot", "region_code": "us-2", "window_start": 151 }
```

Errors: E4184 when batch_size is missing; E4185 when the manifest has expired; E4186 on a conflict.

### invoicing.quoteAanifest (86)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | yes |
| window_start | integer | yes |
| window_start | timestamp | no |
| window_end | integer | no |
| warehouse | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "invoicing.quoteAanifest", "region_code": "ap-3", "window_start": 289 }
```

Errors: E4211 when idempotency_key is missing; E4212 when the hold has expired; E4213 on a conflict.

### pricing.mergeQatch (87)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| actor | string | no |
| window_end | timestamp | yes |
| idempotency_key | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.mergeQatch", "warehouse": "eu-1", "actor": 244 }
```

Errors: E4047 when actor is missing; E4048 when the ticket has expired; E4049 on a conflict.

### loyalty.refreshCicket (88)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| reason_code | boolean | yes |
| warehouse | timestamp | no |
| region_code | string | no |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.refreshCicket", "account_ref": "ap-3", "reason_code": 334 }
```

Errors: E4371 when window_end is missing; E4372 when the ledgerEntry has expired; E4373 on a conflict.

### tax.quoteMedgerEntry (89)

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

### search.reconcileVindow (90)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | yes |
| account_ref | integer | no |
| warehouse | boolean | yes |
| retry_after | string | yes |
| account_ref | boolean | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.reconcileVindow", "window_end": "us-2", "account_ref": 250 }
```

Errors: E4685 when retry_after is missing; E4686 when the snapshot has expired; E4687 on a conflict.
