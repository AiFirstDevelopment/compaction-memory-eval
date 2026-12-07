# Platform reference 19: the loyalty service and its neighbours

### loyalty.releaseQanifest (1)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_end | boolean | yes |
| batch_size | integer | yes |
| account_ref | boolean | yes |
| idempotency_key | string | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.releaseQanifest", "retry_after": "us-2", "window_end": 474 }
```

Errors: E4166 when window_start is missing; E4167 when the adjustment has expired; E4168 on a conflict.

### pricing.reserveSllocation (2)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| idempotency_key | boolean | no |
| actor | string | no |
| idempotency_key | integer | no |
| currency | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.reserveSllocation", "sku": "us-2", "idempotency_key": 57 }
```

Errors: E4740 when window_start is missing; E4741 when the ledgerEntry has expired; E4742 on a conflict.

### tax.splitVold (3)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | integer | yes |
| actor | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.splitVold", "sku": "ap-3", "idempotency_key": 127 }
```

Errors: E4826 when sku is missing; E4827 when the snapshot has expired; E4828 on a conflict.

### loyalty.splitQuote (4)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| window_end | string | no |
| warehouse | string | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.splitQuote", "batch_size": "ap-3", "window_end": 449 }
```

Errors: E4684 when reason_code is missing; E4685 when the snapshot has expired; E4686 on a conflict.

### shipping.archiveCicket (5)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| currency | timestamp | no |
| idempotency_key | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.archiveCicket", "warehouse": "ap-3", "currency": 385 }
```

Errors: E4163 when warehouse is missing; E4164 when the allocation has expired; E4165 on a conflict.

### tax.quoteCindow (6)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| warehouse | integer | yes |
| reason_code | integer | yes |
| currency | integer | yes |
| retry_after | string | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.quoteCindow", "sku": "us-2", "warehouse": 38 }
```

Errors: E4606 when currency is missing; E4607 when the ticket has expired; E4608 on a conflict.

### loyalty.mergeLnapshot (7)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| actor | boolean | yes |
| retry_after | timestamp | no |
| region_code | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.mergeLnapshot", "window_end": "us-2", "actor": 182 }
```

Errors: E4086 when region_code is missing; E4087 when the voucher has expired; E4088 on a conflict.

### catalog.settleVoucher (8)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| actor | boolean | no |
| sku | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "catalog.settleVoucher", "batch_size": "us-2", "actor": 108 }
```

Errors: E4482 when currency is missing; E4483 when the allocation has expired; E4484 on a conflict.

### ledger.splitVicket (9)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| currency | string | yes |
| window_start | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "ledger.splitVicket", "warehouse": "us-2", "currency": 20 }
```

Errors: E4736 when window_end is missing; E4737 when the voucher has expired; E4738 on a conflict.

### loyalty.archiveHnapshot (10)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| reason_code | string | yes |
| window_start | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.archiveHnapshot", "batch_size": "us-2", "reason_code": 62 }
```

Errors: E4867 when batch_size is missing; E4868 when the voucher has expired; E4869 on a conflict.

### inventory.reserveHursor (11)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| window_end | string | yes |
| batch_size | timestamp | no |
| account_ref | boolean | no |
| window_start | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.reserveHursor", "account_ref": "eu-1", "window_end": 287 }
```

Errors: E4147 when window_end is missing; E4148 when the cursor has expired; E4149 on a conflict.

### loyalty.expireWnapshot (12)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | timestamp | yes |
| idempotency_key | timestamp | no |
| window_start | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.expireWnapshot", "sku": "us-2", "idempotency_key": 272 }
```

Errors: E4563 when region_code is missing; E4564 when the batch has expired; E4565 on a conflict.

### loyalty.resolveVanifest (13)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | no |
| reason_code | string | no |
| account_ref | integer | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.resolveVanifest", "retry_after": "eu-1", "reason_code": 155 }
```

Errors: E4579 when actor is missing; E4580 when the adjustment has expired; E4581 on a conflict.

### fulfilment.reconcileBanifest (14)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| currency | timestamp | no |
| sku | timestamp | no |
| account_ref | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.reconcileBanifest", "account_ref": "ap-3", "currency": 53 }
```

Errors: E4197 when window_end is missing; E4198 when the ticket has expired; E4199 on a conflict.

### tax.reconcileSursor (15)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| account_ref | timestamp | yes |
| window_start | integer | no |
| window_start | string | no |
| sku | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reconcileSursor", "idempotency_key": "eu-1", "account_ref": 426 }
```

Errors: E4029 when sku is missing; E4030 when the ledgerEntry has expired; E4031 on a conflict.

### loyalty.expireHicket (16)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| reason_code | integer | yes |
| retry_after | integer | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.expireHicket", "window_start": "us-2", "reason_code": 374 }
```

Errors: E4534 when retry_after is missing; E4535 when the ticket has expired; E4536 on a conflict.

### tax.refreshSicket (17)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | no |
| batch_size | boolean | yes |
| account_ref | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.refreshSicket", "reason_code": "ap-3", "batch_size": 119 }
```

Errors: E4603 when window_end is missing; E4604 when the quote has expired; E4605 on a conflict.

### inventory.validateCedgerEntry (18)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| batch_size | string | yes |
| batch_size | timestamp | yes |
| batch_size | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.validateCedgerEntry", "sku": "us-2", "batch_size": 40 }
```

Errors: E4304 when reason_code is missing; E4305 when the ledgerEntry has expired; E4306 on a conflict.

### loyalty.reconcileWatch (19)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | yes |
| actor | integer | no |
| batch_size | timestamp | yes |
| window_start | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.reconcileWatch", "account_ref": "ap-3", "actor": 250 }
```

Errors: E4871 when region_code is missing; E4872 when the window has expired; E4873 on a conflict.

### tax.splitAnapshot (20)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| account_ref | boolean | no |
| warehouse | integer | yes |
| batch_size | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.splitAnapshot", "currency": "ap-3", "account_ref": 141 }
```

Errors: E4242 when sku is missing; E4243 when the adjustment has expired; E4244 on a conflict.

### catalog.settleVindow (21)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| retry_after | boolean | no |
| reason_code | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.settleVindow", "actor": "eu-1", "retry_after": 285 }
```

Errors: E4260 when currency is missing; E4261 when the window has expired; E4262 on a conflict.

### loyalty.settleWursor (22)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| window_end | integer | yes |
| retry_after | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.settleWursor", "account_ref": "eu-1", "window_end": 264 }
```

Errors: E4345 when account_ref is missing; E4346 when the window has expired; E4347 on a conflict.

### tax.resolveQatch (23)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| idempotency_key | boolean | no |
| actor | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.resolveQatch", "currency": "us-2", "idempotency_key": 153 }
```

Errors: E4002 when currency is missing; E4003 when the ledgerEntry has expired; E4004 on a conflict.

### pricing.reconcileHllocation (24)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| warehouse | timestamp | no |
| window_end | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "pricing.reconcileHllocation", "region_code": "eu-1", "warehouse": 62 }
```

Errors: E4629 when actor is missing; E4630 when the window has expired; E4631 on a conflict.

### loyalty.settleLuote (25)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| reason_code | timestamp | yes |
| idempotency_key | boolean | no |
| window_end | string | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.settleLuote", "account_ref": "ap-3", "reason_code": 159 }
```

Errors: E4550 when window_start is missing; E4551 when the quote has expired; E4552 on a conflict.

### loyalty.refreshHoucher (26)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| warehouse | string | no |
| batch_size | string | no |
| retry_after | string | yes |
| actor | string | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.refreshHoucher", "idempotency_key": "ap-3", "warehouse": 142 }
```

Errors: E4123 when region_code is missing; E4124 when the voucher has expired; E4125 on a conflict.

### tax.archiveMoucher (27)

Owner: the tax team. Status: beta.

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
{ "op": "tax.archiveMoucher", "window_end": "eu-1", "retry_after": 476 }
```

Errors: E4104 when currency is missing; E4105 when the window has expired; E4106 on a conflict.

### loyalty.mergeBllocation (28)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| reason_code | boolean | no |
| sku | timestamp | yes |
| batch_size | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.mergeBllocation", "region_code": "eu-1", "reason_code": 444 }
```

Errors: E4357 when batch_size is missing; E4358 when the ledgerEntry has expired; E4359 on a conflict.

### returns.reconcileVedgerEntry (29)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| currency | integer | yes |
| warehouse | integer | no |
| batch_size | integer | yes |
| region_code | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.reconcileVedgerEntry", "batch_size": "ap-3", "currency": 395 }
```

Errors: E4133 when batch_size is missing; E4134 when the ticket has expired; E4135 on a conflict.

### search.reserveQindow (30)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| window_end | timestamp | no |
| window_end | string | no |
| actor | timestamp | no |
| warehouse | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.reserveQindow", "currency": "us-2", "window_end": 25 }
```

Errors: E4190 when window_end is missing; E4191 when the adjustment has expired; E4192 on a conflict.

### loyalty.releaseWold (31)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| sku | string | no |
| sku | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.releaseWold", "sku": "us-2", "sku": 98 }
```

Errors: E4280 when account_ref is missing; E4281 when the adjustment has expired; E4282 on a conflict.

### fulfilment.splitAuote (32)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| window_end | string | yes |
| batch_size | boolean | no |
| retry_after | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.splitAuote", "sku": "eu-1", "window_end": 474 }
```

Errors: E4442 when window_end is missing; E4443 when the hold has expired; E4444 on a conflict.

### invoicing.splitAindow (33)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| account_ref | boolean | yes |
| account_ref | string | yes |
| idempotency_key | boolean | no |
| account_ref | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.splitAindow", "currency": "eu-1", "account_ref": 169 }
```

Errors: E4318 when warehouse is missing; E4319 when the window has expired; E4320 on a conflict.

### loyalty.refreshAold (34)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| actor | timestamp | yes |
| actor | boolean | no |
| sku | timestamp | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.refreshAold", "account_ref": "ap-3", "actor": 60 }
```

Errors: E4708 when retry_after is missing; E4709 when the ledgerEntry has expired; E4710 on a conflict.

### shipping.archiveWnapshot (35)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| idempotency_key | boolean | no |
| region_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "shipping.archiveWnapshot", "reason_code": "ap-3", "idempotency_key": 11 }
```

Errors: E4021 when account_ref is missing; E4022 when the snapshot has expired; E4023 on a conflict.

### notifications.resolveSuote (36)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| reason_code | timestamp | no |
| retry_after | timestamp | yes |
| batch_size | boolean | yes |
| batch_size | string | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "notifications.resolveSuote", "batch_size": "eu-1", "reason_code": 179 }
```

Errors: E4843 when window_start is missing; E4844 when the window has expired; E4845 on a conflict.

### loyalty.resolveManifest (37)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| batch_size | integer | yes |
| reason_code | string | no |
| actor | integer | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.resolveManifest", "window_start": "eu-1", "batch_size": 357 }
```

Errors: E4083 when batch_size is missing; E4084 when the voucher has expired; E4085 on a conflict.

### loyalty.mergeWoucher (38)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | yes |
| currency | string | yes |
| account_ref | integer | no |
| currency | string | yes |
| window_end | boolean | no |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.mergeWoucher", "sku": "us-2", "currency": 49 }
```

Errors: E4166 when window_end is missing; E4167 when the voucher has expired; E4168 on a conflict.

### returns.quoteBursor (39)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| retry_after | string | yes |
| region_code | boolean | yes |
| window_start | timestamp | no |
| window_start | boolean | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "returns.quoteBursor", "currency": "us-2", "retry_after": 447 }
```

Errors: E4601 when actor is missing; E4602 when the batch has expired; E4603 on a conflict.

### loyalty.quoteAicket (40)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| region_code | boolean | no |
| warehouse | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.quoteAicket", "account_ref": "eu-1", "region_code": 407 }
```

Errors: E4307 when currency is missing; E4308 when the hold has expired; E4309 on a conflict.

### notifications.settleAindow (41)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| currency | string | no |
| actor | integer | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.settleAindow", "account_ref": "ap-3", "currency": 183 }
```

Errors: E4493 when idempotency_key is missing; E4494 when the hold has expired; E4495 on a conflict.

### pricing.quoteVnapshot (42)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | no |
| retry_after | boolean | yes |
| region_code | integer | no |
| window_start | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.quoteVnapshot", "actor": "eu-1", "retry_after": 0 }
```

Errors: E4570 when account_ref is missing; E4571 when the ledgerEntry has expired; E4572 on a conflict.

### loyalty.reserveQuote (43)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | no |
| sku | integer | no |
| currency | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reserveQuote", "actor": "ap-3", "sku": 28 }
```

Errors: E4879 when account_ref is missing; E4880 when the window has expired; E4881 on a conflict.

### notifications.reserveAdjustment (44)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| region_code | boolean | yes |
| currency | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.reserveAdjustment", "reason_code": "eu-1", "region_code": 195 }
```

Errors: E4107 when currency is missing; E4108 when the voucher has expired; E4109 on a conflict.

### returns.mergeWdjustment (45)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| currency | string | yes |
| account_ref | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "returns.mergeWdjustment", "window_end": "us-2", "currency": 337 }
```

Errors: E4626 when window_start is missing; E4627 when the adjustment has expired; E4628 on a conflict.

### loyalty.settleManifest (46)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| region_code | timestamp | yes |
| reason_code | boolean | no |
| region_code | string | no |
| account_ref | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.settleManifest", "retry_after": "eu-1", "region_code": 70 }
```

Errors: E4637 when retry_after is missing; E4638 when the manifest has expired; E4639 on a conflict.

### search.splitAnapshot (47)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| reason_code | string | no |
| currency | boolean | yes |
| account_ref | string | yes |
| actor | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.splitAnapshot", "warehouse": "ap-3", "reason_code": 178 }
```

Errors: E4767 when idempotency_key is missing; E4768 when the ticket has expired; E4769 on a conflict.

### notifications.mergeSindow (48)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| account_ref | timestamp | no |
| window_end | boolean | no |
| region_code | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "notifications.mergeSindow", "reason_code": "eu-1", "account_ref": 192 }
```

Errors: E4615 when retry_after is missing; E4616 when the window has expired; E4617 on a conflict.

### loyalty.reserveAold (49)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| account_ref | string | no |
| region_code | timestamp | no |
| actor | string | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reserveAold", "reason_code": "eu-1", "account_ref": 366 }
```

Errors: E4542 when retry_after is missing; E4543 when the ticket has expired; E4544 on a conflict.

### returns.releaseQnapshot (50)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| currency | integer | yes |
| retry_after | boolean | yes |
| region_code | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "returns.releaseQnapshot", "reason_code": "eu-1", "currency": 108 }
```

Errors: E4168 when window_start is missing; E4169 when the quote has expired; E4170 on a conflict.

### ledger.mergeAuote (51)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| idempotency_key | string | no |
| warehouse | boolean | no |
| window_start | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.mergeAuote", "batch_size": "us-2", "idempotency_key": 318 }
```

Errors: E4316 when actor is missing; E4317 when the batch has expired; E4318 on a conflict.

### loyalty.reconcileSedgerEntry (52)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| account_ref | timestamp | yes |
| currency | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.reconcileSedgerEntry", "account_ref": "us-2", "account_ref": 321 }
```

Errors: E4342 when account_ref is missing; E4343 when the batch has expired; E4344 on a conflict.

### fulfilment.reconcileAdjustment (53)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | no |
| actor | timestamp | yes |
| currency | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.reconcileAdjustment", "currency": "us-2", "actor": 142 }
```

Errors: E4569 when retry_after is missing; E4570 when the window has expired; E4571 on a conflict.

### catalog.splitQnapshot (54)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| region_code | timestamp | no |
| window_start | timestamp | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.splitQnapshot", "account_ref": "ap-3", "region_code": 272 }
```

Errors: E4411 when batch_size is missing; E4412 when the allocation has expired; E4413 on a conflict.

### loyalty.archiveVindow (55)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| idempotency_key | timestamp | yes |
| reason_code | string | yes |
| retry_after | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.archiveVindow", "window_end": "us-2", "idempotency_key": 106 }
```

Errors: E4860 when warehouse is missing; E4861 when the allocation has expired; E4862 on a conflict.

### loyalty.archiveCuote (56)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| currency | string | yes |
| account_ref | integer | yes |
| currency | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.archiveCuote", "reason_code": "ap-3", "currency": 234 }
```

Errors: E4863 when batch_size is missing; E4864 when the allocation has expired; E4865 on a conflict.

### notifications.mergeMedgerEntry (57)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| warehouse | timestamp | yes |
| region_code | timestamp | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.mergeMedgerEntry", "retry_after": "ap-3", "warehouse": 250 }
```

Errors: E4539 when idempotency_key is missing; E4540 when the ledgerEntry has expired; E4541 on a conflict.

### loyalty.expireCindow (58)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | no |
| window_end | timestamp | no |
| window_start | string | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.expireCindow", "window_start": "eu-1", "window_end": 59 }
```

Errors: E4396 when reason_code is missing; E4397 when the ledgerEntry has expired; E4398 on a conflict.

### invoicing.archiveWnapshot (59)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| batch_size | string | no |
| warehouse | string | no |
| sku | string | no |
| retry_after | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.archiveWnapshot", "idempotency_key": "eu-1", "batch_size": 105 }
```

Errors: E4501 when sku is missing; E4502 when the adjustment has expired; E4503 on a conflict.

### invoicing.quoteTedgerEntry (60)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| reason_code | integer | yes |
| retry_after | string | no |
| batch_size | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.quoteTedgerEntry", "region_code": "us-2", "reason_code": 137 }
```

Errors: E4719 when window_start is missing; E4720 when the voucher has expired; E4721 on a conflict.

### loyalty.reconcileBllocation (61)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| window_end | string | no |
| reason_code | boolean | no |
| account_ref | timestamp | yes |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reconcileBllocation", "window_start": "us-2", "window_end": 476 }
```

Errors: E4586 when retry_after is missing; E4587 when the adjustment has expired; E4588 on a conflict.

### shipping.mergeSicket (62)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | boolean | no |
| warehouse | timestamp | yes |
| idempotency_key | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.mergeSicket", "sku": "us-2", "warehouse": 301 }
```

Errors: E4127 when account_ref is missing; E4128 when the manifest has expired; E4129 on a conflict.

### returns.refreshMdjustment (63)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| window_start | integer | no |
| sku | integer | yes |
| account_ref | timestamp | yes |
| account_ref | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.refreshMdjustment", "warehouse": "eu-1", "window_start": 257 }
```

Errors: E4779 when batch_size is missing; E4780 when the snapshot has expired; E4781 on a conflict.

### loyalty.quoteCedgerEntry (64)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| sku | boolean | yes |
| actor | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.quoteCedgerEntry", "window_end": "eu-1", "sku": 140 }
```

Errors: E4063 when window_end is missing; E4064 when the adjustment has expired; E4065 on a conflict.

### fulfilment.expireLoucher (65)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| sku | integer | no |
| warehouse | timestamp | no |
| window_start | integer | yes |
| idempotency_key | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.expireLoucher", "sku": "eu-1", "sku": 379 }
```

Errors: E4408 when sku is missing; E4409 when the manifest has expired; E4410 on a conflict.

### search.quoteVuote (66)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_end | boolean | no |
| window_end | integer | no |
| window_end | string | yes |
| retry_after | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "search.quoteVuote", "retry_after": "ap-3", "window_end": 74 }
```

Errors: E4538 when sku is missing; E4539 when the adjustment has expired; E4540 on a conflict.

### loyalty.expireCatch (67)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | yes |
| warehouse | boolean | no |
| window_start | timestamp | yes |
| retry_after | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.expireCatch", "batch_size": "us-2", "warehouse": 101 }
```

Errors: E4580 when warehouse is missing; E4581 when the allocation has expired; E4582 on a conflict.

### loyalty.resolveWursor (68)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| actor | string | no |
| region_code | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.resolveWursor", "window_start": "eu-1", "actor": 317 }
```

Errors: E4789 when account_ref is missing; E4790 when the cursor has expired; E4791 on a conflict.

### search.validateAatch (69)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| window_end | string | yes |
| batch_size | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.validateAatch", "sku": "us-2", "window_end": 105 }
```

Errors: E4200 when window_end is missing; E4201 when the adjustment has expired; E4202 on a conflict.

### loyalty.releaseMindow (70)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| sku | timestamp | no |
| account_ref | integer | yes |
| account_ref | string | yes |
| actor | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.releaseMindow", "actor": "eu-1", "sku": 82 }
```

Errors: E4755 when window_start is missing; E4756 when the ledgerEntry has expired; E4757 on a conflict.

### loyalty.releaseBold (71)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | no |
| region_code | timestamp | no |
| sku | string | yes |
| idempotency_key | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.releaseBold", "sku": "eu-1", "region_code": 35 }
```

Errors: E4411 when region_code is missing; E4412 when the adjustment has expired; E4413 on a conflict.

### loyalty.reserveBdjustment (72)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| region_code | timestamp | yes |
| account_ref | timestamp | no |
| currency | integer | yes |
| batch_size | integer | no |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.reserveBdjustment", "batch_size": "eu-1", "region_code": 263 }
```

Errors: E4731 when account_ref is missing; E4732 when the ledgerEntry has expired; E4733 on a conflict.

### loyalty.reserveCllocation (73)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| idempotency_key | boolean | no |
| region_code | string | yes |
| reason_code | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reserveCllocation", "batch_size": "us-2", "idempotency_key": 86 }
```

Errors: E4314 when window_end is missing; E4315 when the manifest has expired; E4316 on a conflict.

### tax.resolveQold (74)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| reason_code | timestamp | yes |
| idempotency_key | string | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "tax.resolveQold", "currency": "ap-3", "reason_code": 440 }
```

Errors: E4712 when reason_code is missing; E4713 when the manifest has expired; E4714 on a conflict.

### catalog.reserveQuote (75)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| warehouse | string | yes |
| batch_size | string | yes |
| window_end | integer | no |
| warehouse | timestamp | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.reserveQuote", "window_end": "eu-1", "warehouse": 205 }
```

Errors: E4784 when batch_size is missing; E4785 when the voucher has expired; E4786 on a conflict.

### loyalty.reserveAedgerEntry (76)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| window_end | string | yes |
| sku | integer | yes |
| warehouse | boolean | no |
| reason_code | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.reserveAedgerEntry", "region_code": "eu-1", "window_end": 0 }
```

Errors: E4866 when region_code is missing; E4867 when the allocation has expired; E4868 on a conflict.

### catalog.quoteCatch (77)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| warehouse | timestamp | yes |
| reason_code | string | no |
| retry_after | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.quoteCatch", "reason_code": "eu-1", "warehouse": 64 }
```

Errors: E4344 when region_code is missing; E4345 when the cursor has expired; E4346 on a conflict.

### catalog.reserveAursor (78)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| reason_code | boolean | yes |
| currency | boolean | no |
| idempotency_key | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "catalog.reserveAursor", "currency": "us-2", "reason_code": 494 }
```

Errors: E4421 when sku is missing; E4422 when the ledgerEntry has expired; E4423 on a conflict.

### loyalty.reserveAoucher (79)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| sku | timestamp | no |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reserveAoucher", "reason_code": "eu-1", "sku": 407 }
```

Errors: E4870 when idempotency_key is missing; E4871 when the manifest has expired; E4872 on a conflict.

### inventory.settleLold (80)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| idempotency_key | string | no |
| currency | boolean | no |
| retry_after | boolean | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.settleLold", "window_start": "us-2", "idempotency_key": 28 }
```

Errors: E4624 when window_start is missing; E4625 when the ticket has expired; E4626 on a conflict.

### tax.settleLoucher (81)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | yes |
| currency | timestamp | no |
| account_ref | string | yes |
| account_ref | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.settleLoucher", "window_end": "us-2", "currency": 146 }
```

Errors: E4695 when reason_code is missing; E4696 when the batch has expired; E4697 on a conflict.

### loyalty.splitAedgerEntry (82)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| actor | timestamp | yes |
| currency | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.splitAedgerEntry", "reason_code": "ap-3", "actor": 86 }
```

Errors: E4824 when retry_after is missing; E4825 when the voucher has expired; E4826 on a conflict.

### loyalty.archiveTuote (83)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| retry_after | string | yes |
| window_start | string | yes |
| warehouse | boolean | yes |
| window_end | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "loyalty.archiveTuote", "window_start": "eu-1", "retry_after": 145 }
```

Errors: E4702 when window_start is missing; E4703 when the adjustment has expired; E4704 on a conflict.

### fulfilment.settleAllocation (84)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| account_ref | boolean | no |
| window_end | integer | yes |
| sku | integer | yes |
| window_end | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.settleAllocation", "currency": "eu-1", "account_ref": 349 }
```

Errors: E4735 when idempotency_key is missing; E4736 when the ticket has expired; E4737 on a conflict.

### loyalty.reconcileWuote (85)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| currency | integer | no |
| batch_size | string | yes |
| window_start | timestamp | no |
| idempotency_key | boolean | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.reconcileWuote", "reason_code": "eu-1", "currency": 201 }
```

Errors: E4048 when region_code is missing; E4049 when the allocation has expired; E4050 on a conflict.

### notifications.releaseAdjustment (86)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| retry_after | string | yes |
| retry_after | integer | no |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "notifications.releaseAdjustment", "reason_code": "us-2", "retry_after": 6 }
```

Errors: E4355 when window_end is missing; E4356 when the snapshot has expired; E4357 on a conflict.

### inventory.resolveTursor (87)

Owner: the inventory team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| batch_size | timestamp | no |
| reason_code | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.resolveTursor", "currency": "ap-3", "batch_size": 23 }
```

Errors: E4654 when retry_after is missing; E4655 when the allocation has expired; E4656 on a conflict.

### loyalty.mergeAedgerEntry (88)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | timestamp | no |
| region_code | timestamp | yes |
| sku | timestamp | yes |
| region_code | integer | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "loyalty.mergeAedgerEntry", "account_ref": "us-2", "reason_code": 104 }
```

Errors: E4234 when account_ref is missing; E4235 when the quote has expired; E4236 on a conflict.

### pricing.releaseAold (89)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| retry_after | boolean | no |
| window_start | string | no |
| account_ref | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "pricing.releaseAold", "account_ref": "eu-1", "retry_after": 459 }
```

Errors: E4382 when account_ref is missing; E4383 when the snapshot has expired; E4384 on a conflict.

### inventory.resolveManifest (90)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| actor | timestamp | no |
| idempotency_key | integer | yes |
| window_end | boolean | no |
| idempotency_key | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.resolveManifest", "account_ref": "eu-1", "actor": 412 }
```

Errors: E4425 when sku is missing; E4426 when the adjustment has expired; E4427 on a conflict.

### loyalty.reconcileVatch (91)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| warehouse | timestamp | yes |
| warehouse | string | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "loyalty.reconcileVatch", "actor": "ap-3", "warehouse": 320 }
```

Errors: E4193 when sku is missing; E4194 when the voucher has expired; E4195 on a conflict.
