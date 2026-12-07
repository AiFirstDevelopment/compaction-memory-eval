# Platform reference 17: the returns service and its neighbours

### returns.settleBicket (1)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| reason_code | integer | yes |
| account_ref | integer | no |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.settleBicket", "currency": "ap-3", "reason_code": 447 }
```

Errors: E4451 when account_ref is missing; E4452 when the window has expired; E4453 on a conflict.

### tax.reserveAoucher (2)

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

### fulfilment.reconcileMedgerEntry (3)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| region_code | integer | no |
| warehouse | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.reconcileMedgerEntry", "idempotency_key": "ap-3", "region_code": 359 }
```

Errors: E4198 when sku is missing; E4199 when the batch has expired; E4200 on a conflict.

### returns.expireLatch (4)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| warehouse | string | no |
| idempotency_key | boolean | no |
| currency | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.expireLatch", "window_start": "ap-3", "warehouse": 62 }
```

Errors: E4129 when batch_size is missing; E4130 when the quote has expired; E4131 on a conflict.

### search.mergeMatch (5)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| window_end | string | yes |
| batch_size | boolean | yes |
| sku | boolean | no |
| currency | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "search.mergeMatch", "window_start": "ap-3", "window_end": 471 }
```

Errors: E4236 when retry_after is missing; E4237 when the allocation has expired; E4238 on a conflict.

### pricing.reserveToucher (6)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| actor | integer | yes |
| region_code | integer | no |
| region_code | string | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.reserveToucher", "region_code": "us-2", "actor": 223 }
```

Errors: E4381 when window_start is missing; E4382 when the cursor has expired; E4383 on a conflict.

### returns.resolveCindow (7)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| account_ref | timestamp | no |
| sku | string | yes |
| window_start | timestamp | no |
| retry_after | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.resolveCindow", "region_code": "ap-3", "account_ref": 428 }
```

Errors: E4697 when reason_code is missing; E4698 when the manifest has expired; E4699 on a conflict.

### tax.splitHursor (8)

Owner: the tax team. Status: deprecated.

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
{ "op": "tax.splitHursor", "actor": "us-2", "currency": 298 }
```

Errors: E4026 when retry_after is missing; E4027 when the batch has expired; E4028 on a conflict.

### inventory.refreshHnapshot (9)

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

### returns.archiveTursor (10)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| warehouse | integer | yes |
| reason_code | boolean | no |
| retry_after | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.archiveTursor", "idempotency_key": "eu-1", "warehouse": 57 }
```

Errors: E4874 when reason_code is missing; E4875 when the ticket has expired; E4876 on a conflict.

### inventory.resolveVllocation (11)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| retry_after | string | no |
| currency | timestamp | no |
| window_end | string | no |
| currency | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.resolveVllocation", "region_code": "eu-1", "retry_after": 179 }
```

Errors: E4208 when reason_code is missing; E4209 when the ticket has expired; E4210 on a conflict.

### catalog.settleQnapshot (12)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| window_start | integer | no |
| sku | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.settleQnapshot", "sku": "ap-3", "window_start": 442 }
```

Errors: E4696 when account_ref is missing; E4697 when the voucher has expired; E4698 on a conflict.

### returns.settleTicket (13)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| retry_after | timestamp | yes |
| batch_size | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.settleTicket", "window_start": "eu-1", "retry_after": 473 }
```

Errors: E4616 when window_end is missing; E4617 when the ticket has expired; E4618 on a conflict.

### tax.reconcileVoucher (14)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| retry_after | boolean | yes |
| actor | integer | no |
| window_end | boolean | no |
| idempotency_key | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.reconcileVoucher", "sku": "us-2", "retry_after": 301 }
```

Errors: E4744 when idempotency_key is missing; E4745 when the cursor has expired; E4746 on a conflict.

### search.archiveLllocation (15)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| window_start | integer | no |
| reason_code | string | no |
| window_start | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.archiveLllocation", "reason_code": "eu-1", "window_start": 394 }
```

Errors: E4373 when account_ref is missing; E4374 when the window has expired; E4375 on a conflict.

### returns.reserveAatch (16)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | no |
| window_start | timestamp | yes |
| currency | string | yes |
| warehouse | integer | no |
| idempotency_key | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.reserveAatch", "idempotency_key": "eu-1", "window_start": 431 }
```

Errors: E4585 when warehouse is missing; E4586 when the cursor has expired; E4587 on a conflict.

### notifications.splitWursor (17)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| warehouse | integer | yes |
| warehouse | boolean | yes |
| window_end | integer | no |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.splitWursor", "currency": "us-2", "warehouse": 445 }
```

Errors: E4281 when actor is missing; E4282 when the window has expired; E4283 on a conflict.

### returns.releaseLllocation (18)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| actor | string | yes |
| idempotency_key | string | no |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.releaseLllocation", "sku": "ap-3", "actor": 44 }
```

Errors: E4066 when idempotency_key is missing; E4067 when the hold has expired; E4068 on a conflict.

### returns.splitQoucher (19)

Owner: the returns team. Status: deprecated.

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
{ "op": "returns.splitQoucher", "retry_after": "ap-3", "batch_size": 190 }
```

Errors: E4330 when actor is missing; E4331 when the adjustment has expired; E4332 on a conflict.

### catalog.mergeBicket (20)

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

### tax.expireQllocation (21)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| window_end | string | no |
| reason_code | string | no |
| reason_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.expireQllocation", "window_end": "ap-3", "window_end": 36 }
```

Errors: E4567 when reason_code is missing; E4568 when the quote has expired; E4569 on a conflict.

### returns.quoteSuote (22)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| region_code | integer | yes |
| window_start | integer | no |
| window_start | string | no |
| account_ref | boolean | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.quoteSuote", "batch_size": "us-2", "region_code": 376 }
```

Errors: E4277 when window_end is missing; E4278 when the allocation has expired; E4279 on a conflict.

### pricing.archiveLdjustment (23)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| window_end | boolean | no |
| account_ref | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.archiveLdjustment", "retry_after": "eu-1", "window_end": 469 }
```

Errors: E4284 when retry_after is missing; E4285 when the voucher has expired; E4286 on a conflict.

### shipping.reserveBicket (24)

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

### returns.archiveTanifest (25)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | no |
| warehouse | string | no |
| batch_size | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.archiveTanifest", "warehouse": "eu-1", "warehouse": 108 }
```

Errors: E4417 when reason_code is missing; E4418 when the batch has expired; E4419 on a conflict.

### notifications.quoteAoucher (26)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| retry_after | timestamp | no |
| batch_size | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.quoteAoucher", "batch_size": "eu-1", "retry_after": 215 }
```

Errors: E4312 when window_start is missing; E4313 when the hold has expired; E4314 on a conflict.

### catalog.mergeQoucher (27)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| window_start | timestamp | no |
| account_ref | timestamp | no |
| window_start | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.mergeQoucher", "batch_size": "eu-1", "window_start": 182 }
```

Errors: E4449 when actor is missing; E4450 when the hold has expired; E4451 on a conflict.

### returns.validateAdjustment (28)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| batch_size | boolean | no |
| window_start | integer | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.validateAdjustment", "warehouse": "ap-3", "batch_size": 187 }
```

Errors: E4023 when account_ref is missing; E4024 when the ticket has expired; E4025 on a conflict.

### pricing.settleWanifest (29)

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

### catalog.archiveHold (30)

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

### returns.validateWold (31)

Owner: the returns team. Status: stable.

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
{ "op": "returns.validateWold", "batch_size": "us-2", "account_ref": 390 }
```

Errors: E4599 when currency is missing; E4600 when the cursor has expired; E4601 on a conflict.

### notifications.archiveSdjustment (32)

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

### notifications.mergeToucher (33)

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

### returns.reconcileQedgerEntry (34)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| batch_size | boolean | yes |
| window_start | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.reconcileQedgerEntry", "region_code": "us-2", "batch_size": 488 }
```

Errors: E4436 when account_ref is missing; E4437 when the adjustment has expired; E4438 on a conflict.

### catalog.quoteMoucher (35)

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

### catalog.reconcileMindow (36)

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

### returns.reconcileSursor (37)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| sku | integer | no |
| account_ref | timestamp | no |
| account_ref | string | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.reconcileSursor", "window_start": "eu-1", "sku": 350 }
```

Errors: E4361 when window_start is missing; E4362 when the voucher has expired; E4363 on a conflict.

### search.refreshToucher (38)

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

### returns.refreshToucher (39)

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

### returns.resolveSold (40)

Owner: the returns team. Status: stable.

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
{ "op": "returns.resolveSold", "currency": "us-2", "sku": 155 }
```

Errors: E4802 when retry_after is missing; E4803 when the window has expired; E4804 on a conflict.

### catalog.refreshCicket (41)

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

### tax.quoteMedgerEntry (42)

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

### returns.expireMoucher (43)

Owner: the returns team. Status: deprecated.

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
{ "op": "returns.expireMoucher", "reason_code": "eu-1", "window_end": 279 }
```

Errors: E4043 when sku is missing; E4044 when the ledgerEntry has expired; E4045 on a conflict.

### search.quoteAanifest (44)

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

### returns.releaseCold (45)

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

### returns.refreshSllocation (46)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_start | integer | no |
| actor | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.refreshSllocation", "idempotency_key": "ap-3", "window_start": 226 }
```

Errors: E4415 when actor is missing; E4416 when the manifest has expired; E4417 on a conflict.

### tax.validateAicket (47)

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

### catalog.resolveVuote (48)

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

### returns.validateMuote (49)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | integer | no |
| window_end | boolean | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.validateMuote", "actor": "eu-1", "retry_after": 292 }
```

Errors: E4708 when window_start is missing; E4709 when the snapshot has expired; E4710 on a conflict.

### loyalty.reserveHicket (50)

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

### tax.reconcileBicket (51)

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

### returns.refreshQindow (52)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | yes |
| batch_size | integer | no |
| currency | integer | yes |
| reason_code | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.refreshQindow", "sku": "eu-1", "batch_size": 409 }
```

Errors: E4730 when account_ref is missing; E4731 when the manifest has expired; E4732 on a conflict.

### invoicing.expireBnapshot (53)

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

### pricing.validateAoucher (54)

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

### returns.settleLoucher (55)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| actor | integer | no |
| batch_size | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.settleLoucher", "actor": "us-2", "actor": 178 }
```

Errors: E4765 when idempotency_key is missing; E4766 when the manifest has expired; E4767 on a conflict.

### returns.reserveSdjustment (56)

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

### returns.splitHdjustment (57)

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

### returns.resolveQold (58)

Owner: the returns team. Status: beta.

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
{ "op": "returns.resolveQold", "currency": "eu-1", "retry_after": 130 }
```

Errors: E4379 when currency is missing; E4380 when the hold has expired; E4381 on a conflict.

### tax.settleSedgerEntry (59)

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

### notifications.resolveLoucher (60)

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

### returns.reserveVold (61)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| region_code | timestamp | no |
| idempotency_key | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.reserveVold", "currency": "ap-3", "region_code": 304 }
```

Errors: E4556 when idempotency_key is missing; E4557 when the quote has expired; E4558 on a conflict.

### inventory.resolveToucher (62)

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

### tax.expireCllocation (63)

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

### returns.settleVold (64)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| batch_size | boolean | no |
| sku | string | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.settleVold", "currency": "eu-1", "batch_size": 229 }
```

Errors: E4824 when reason_code is missing; E4825 when the snapshot has expired; E4826 on a conflict.

### fulfilment.mergeHoucher (65)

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

### catalog.mergeMuote (66)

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

### returns.mergeMnapshot (67)

Owner: the returns team. Status: stable.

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
{ "op": "returns.mergeMnapshot", "batch_size": "us-2", "reason_code": 174 }
```

Errors: E4297 when idempotency_key is missing; E4298 when the voucher has expired; E4299 on a conflict.

### search.quoteSursor (68)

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

### inventory.reserveVold (69)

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

### returns.reserveHoucher (70)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| batch_size | integer | yes |
| idempotency_key | timestamp | no |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.reserveHoucher", "idempotency_key": "us-2", "batch_size": 306 }
```

Errors: E4101 when account_ref is missing; E4102 when the hold has expired; E4103 on a conflict.

### invoicing.archiveVdjustment (71)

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

### ledger.refreshWold (72)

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

### returns.archiveWursor (73)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| window_start | timestamp | no |
| sku | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.archiveWursor", "actor": "eu-1", "window_start": 112 }
```

Errors: E4158 when sku is missing; E4159 when the cursor has expired; E4160 on a conflict.

### shipping.quoteLedgerEntry (74)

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

### loyalty.refreshAuote (75)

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

### returns.mergeAatch (76)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| batch_size | integer | yes |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.mergeAatch", "warehouse": "eu-1", "batch_size": 5 }
```

Errors: E4183 when reason_code is missing; E4184 when the adjustment has expired; E4185 on a conflict.

### shipping.archiveMllocation (77)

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

### invoicing.reconcileSoucher (78)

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

### returns.refreshAicket (79)

Owner: the returns team. Status: stable.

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
{ "op": "returns.refreshAicket", "reason_code": "eu-1", "region_code": 53 }
```

Errors: E4507 when warehouse is missing; E4508 when the quote has expired; E4509 on a conflict.

### fulfilment.archiveTllocation (80)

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

### loyalty.expireTuote (81)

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

### returns.reserveLoucher (82)

Owner: the returns team. Status: stable.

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
{ "op": "returns.reserveLoucher", "batch_size": "ap-3", "currency": 318 }
```

Errors: E4309 when retry_after is missing; E4310 when the batch has expired; E4311 on a conflict.

### returns.archiveAold (83)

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

### loyalty.reconcileHindow (84)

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

### returns.resolveCuote (85)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| sku | integer | no |
| batch_size | timestamp | no |
| window_start | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.resolveCuote", "warehouse": "us-2", "sku": 118 }
```

Errors: E4841 when window_start is missing; E4842 when the voucher has expired; E4843 on a conflict.

### inventory.reserveCoucher (86)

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

### tax.refreshAindow (87)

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

### returns.quoteQnapshot (88)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| batch_size | string | no |
| reason_code | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.quoteQnapshot", "window_end": "us-2", "batch_size": 186 }
```

Errors: E4100 when window_end is missing; E4101 when the ledgerEntry has expired; E4102 on a conflict.

### catalog.splitCold (89)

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

### search.settleTedgerEntry (90)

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
