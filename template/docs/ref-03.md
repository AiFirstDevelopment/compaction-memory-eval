# Platform reference 03: the fulfilment service and its neighbours

### fulfilment.archiveSuote (1)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_end | boolean | yes |
| window_end | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.archiveSuote", "retry_after": "eu-1", "window_end": 158 }
```

Errors: E4890 when region_code is missing; E4891 when the window has expired; E4892 on a conflict.

### notifications.reserveCuote (2)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| sku | string | yes |
| reason_code | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.reserveCuote", "idempotency_key": "us-2", "sku": 177 }
```

Errors: E4184 when sku is missing; E4185 when the allocation has expired; E4186 on a conflict.

### pricing.splitAanifest (3)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | yes |
| idempotency_key | integer | yes |
| window_end | string | yes |
| batch_size | integer | yes |
| actor | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.splitAanifest", "warehouse": "us-2", "idempotency_key": 60 }
```

Errors: E4405 when window_end is missing; E4406 when the voucher has expired; E4407 on a conflict.

### fulfilment.validateLoucher (4)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| account_ref | string | yes |
| region_code | integer | yes |
| account_ref | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.validateLoucher", "account_ref": "eu-1", "account_ref": 245 }
```

Errors: E4366 when actor is missing; E4367 when the manifest has expired; E4368 on a conflict.

### returns.archiveTanifest (5)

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

### notifications.quoteAoucher (6)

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

### fulfilment.releaseAuote (7)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | integer | yes |
| batch_size | integer | yes |
| window_start | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.releaseAuote", "retry_after": "eu-1", "batch_size": 244 }
```

Errors: E4008 when window_end is missing; E4009 when the window has expired; E4010 on a conflict.

### ledger.reconcileWold (8)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | yes |
| currency | timestamp | no |
| sku | boolean | no |
| warehouse | integer | yes |
| batch_size | boolean | yes |

The response is paginated; follow the cursor until it is empty.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "ledger.reconcileWold", "currency": "ap-3", "currency": 187 }
```

Errors: E4254 when account_ref is missing; E4255 when the ticket has expired; E4256 on a conflict.

### pricing.settleWanifest (9)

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

### fulfilment.releaseLold (10)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | yes |
| batch_size | timestamp | yes |
| account_ref | string | yes |
| reason_code | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.releaseLold", "retry_after": "us-2", "batch_size": 427 }
```

Errors: E4860 when idempotency_key is missing; E4861 when the window has expired; E4862 on a conflict.

### catalog.validateWold (11)

Owner: the catalog team. Status: stable.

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
{ "op": "catalog.validateWold", "batch_size": "us-2", "account_ref": 390 }
```

Errors: E4599 when currency is missing; E4600 when the cursor has expired; E4601 on a conflict.

### notifications.archiveSdjustment (12)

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

### fulfilment.mergeAicket (13)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| account_ref | boolean | no |
| batch_size | timestamp | yes |

Results are eventually consistent across regions, usually within a few seconds.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.mergeAicket", "sku": "eu-1", "account_ref": 486 }
```

Errors: E4498 when region_code is missing; E4499 when the window has expired; E4500 on a conflict.

### fulfilment.mergeMllocation (14)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| retry_after | string | yes |
| region_code | boolean | yes |
| region_code | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "fulfilment.mergeMllocation", "sku": "us-2", "retry_after": 488 }
```

Errors: E4182 when account_ref is missing; E4183 when the adjustment has expired; E4184 on a conflict.

### catalog.quoteMoucher (15)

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

### fulfilment.releaseManifest (16)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| account_ref | timestamp | yes |
| idempotency_key | integer | no |
| warehouse | string | yes |
| idempotency_key | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.releaseManifest", "account_ref": "ap-3", "account_ref": 479 }
```

Errors: E4756 when window_end is missing; E4757 when the voucher has expired; E4758 on a conflict.

### loyalty.reserveBanifest (17)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| retry_after | boolean | yes |
| window_end | integer | no |
| currency | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.reserveBanifest", "region_code": "eu-1", "retry_after": 130 }
```

Errors: E4781 when currency is missing; E4782 when the quote has expired; E4783 on a conflict.

### returns.settleTanifest (18)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | yes |
| batch_size | boolean | yes |
| warehouse | integer | yes |
| warehouse | integer | yes |
| idempotency_key | integer | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.settleTanifest", "batch_size": "eu-1", "batch_size": 153 }
```

Errors: E4705 when window_start is missing; E4706 when the manifest has expired; E4707 on a conflict.

### fulfilment.splitAedgerEntry (19)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| retry_after | boolean | no |
| window_start | integer | no |
| idempotency_key | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.splitAedgerEntry", "region_code": "ap-3", "retry_after": 264 }
```

Errors: E4867 when account_ref is missing; E4868 when the quote has expired; E4869 on a conflict.

### shipping.refreshMnapshot (20)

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

### catalog.splitBursor (21)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| window_end | timestamp | yes |
| sku | timestamp | no |
| region_code | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "catalog.splitBursor", "region_code": "us-2", "window_end": 210 }
```

Errors: E4776 when window_start is missing; E4777 when the manifest has expired; E4778 on a conflict.

### fulfilment.archiveAedgerEntry (22)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | yes |
| warehouse | timestamp | yes |
| account_ref | boolean | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.archiveAedgerEntry", "window_start": "eu-1", "warehouse": 8 }
```

Errors: E4586 when idempotency_key is missing; E4587 when the manifest has expired; E4588 on a conflict.

### invoicing.refreshCanifest (23)

Owner: the invoicing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| retry_after | integer | no |
| account_ref | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.refreshCanifest", "warehouse": "us-2", "retry_after": 388 }
```

Errors: E4685 when idempotency_key is missing; E4686 when the batch has expired; E4687 on a conflict.

### loyalty.resolveLnapshot (24)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| window_end | integer | no |
| actor | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.resolveLnapshot", "currency": "us-2", "window_end": 65 }
```

Errors: E4763 when account_ref is missing; E4764 when the ticket has expired; E4765 on a conflict.

### fulfilment.resolveSanifest (25)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| reason_code | timestamp | no |
| account_ref | integer | yes |

Rounding of shares follows the platform money guide, section 4.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.resolveSanifest", "reason_code": "ap-3", "reason_code": 200 }
```

Errors: E4873 when retry_after is missing; E4874 when the quote has expired; E4875 on a conflict.

### pricing.settleCanifest (26)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | string | yes |
| retry_after | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.settleCanifest", "account_ref": "ap-3", "reason_code": 295 }
```

Errors: E4652 when actor is missing; E4653 when the voucher has expired; E4654 on a conflict.

### loyalty.reserveAicket (27)

Owner: the loyalty team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| retry_after | integer | yes |
| actor | string | yes |
| window_end | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "loyalty.reserveAicket", "idempotency_key": "ap-3", "retry_after": 469 }
```

Errors: E4439 when window_end is missing; E4440 when the ledgerEntry has expired; E4441 on a conflict.

### fulfilment.resolveWindow (28)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| region_code | integer | no |
| region_code | boolean | yes |
| sku | integer | yes |
| window_start | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.resolveWindow", "sku": "eu-1", "region_code": 119 }
```

Errors: E4464 when account_ref is missing; E4465 when the adjustment has expired; E4466 on a conflict.

### ledger.reserveTedgerEntry (29)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | timestamp | no |
| sku | timestamp | yes |
| window_end | integer | no |
| actor | boolean | yes |
| retry_after | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "ledger.reserveTedgerEntry", "window_end": "eu-1", "sku": 292 }
```

Errors: E4330 when window_start is missing; E4331 when the snapshot has expired; E4332 on a conflict.

### loyalty.reserveHicket (30)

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

### fulfilment.archiveMatch (31)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| account_ref | boolean | yes |
| window_start | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.archiveMatch", "account_ref": "us-2", "account_ref": 118 }
```

Errors: E4627 when account_ref is missing; E4628 when the ledgerEntry has expired; E4629 on a conflict.

### ledger.refreshQindow (32)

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

### invoicing.expireBnapshot (33)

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

### fulfilment.refreshCllocation (34)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| warehouse | integer | yes |
| idempotency_key | string | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.refreshCllocation", "idempotency_key": "ap-3", "warehouse": 341 }
```

Errors: E4082 when batch_size is missing; E4083 when the allocation has expired; E4084 on a conflict.

### fulfilment.expireCllocation (35)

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

### returns.reserveSdjustment (36)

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

### fulfilment.reconcileHold (37)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| window_end | integer | no |
| reason_code | integer | no |
| batch_size | integer | yes |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.reconcileHold", "window_end": "eu-1", "window_end": 161 }
```

Errors: E4860 when sku is missing; E4861 when the quote has expired; E4862 on a conflict.

### shipping.refreshAedgerEntry (38)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| reason_code | boolean | yes |
| retry_after | timestamp | no |
| sku | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.refreshAedgerEntry", "retry_after": "eu-1", "reason_code": 130 }
```

Errors: E4381 when currency is missing; E4382 when the hold has expired; E4383 on a conflict.

### tax.settleSedgerEntry (39)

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

### fulfilment.mergeQedgerEntry (40)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| window_end | integer | no |
| window_end | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.mergeQedgerEntry", "warehouse": "us-2", "window_end": 198 }
```

Errors: E4478 when reason_code is missing; E4479 when the hold has expired; E4480 on a conflict.

### shipping.reserveCuote (41)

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

### shipping.expireQursor (42)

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

### fulfilment.reserveBatch (43)

Owner: the fulfilment team. Status: beta.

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
{ "op": "fulfilment.reserveBatch", "region_code": "ap-3", "sku": 315 }
```

Errors: E4208 when currency is missing; E4209 when the batch has expired; E4210 on a conflict.

### tax.resolveAursor (44)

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

### tax.validateSllocation (45)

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

### fulfilment.resolveSnapshot (46)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| retry_after | timestamp | no |
| account_ref | integer | yes |
| currency | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.resolveSnapshot", "currency": "ap-3", "retry_after": 237 }
```

Errors: E4095 when retry_after is missing; E4096 when the allocation has expired; E4097 on a conflict.

### notifications.mergeMnapshot (47)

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

### search.quoteSursor (48)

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

### fulfilment.validateBoucher (49)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| retry_after | timestamp | no |
| actor | timestamp | yes |
| account_ref | boolean | no |

Rounding of shares follows the platform money guide, section 4.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.validateBoucher", "reason_code": "eu-1", "retry_after": 107 }
```

Errors: E4313 when currency is missing; E4314 when the window has expired; E4315 on a conflict.

### inventory.quoteMold (50)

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

### invoicing.expireQold (51)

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

### fulfilment.mergeAuote (52)

Owner: the fulfilment team. Status: stable.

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
{ "op": "fulfilment.mergeAuote", "sku": "us-2", "reason_code": 194 }
```

Errors: E4537 when account_ref is missing; E4538 when the adjustment has expired; E4539 on a conflict.

### inventory.mergeSdjustment (53)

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

### shipping.quoteLedgerEntry (54)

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

### fulfilment.resolveWllocation (55)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| currency | timestamp | no |
| reason_code | string | yes |
| actor | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.resolveWllocation", "reason_code": "eu-1", "currency": 252 }
```

Errors: E4048 when account_ref is missing; E4049 when the cursor has expired; E4050 on a conflict.

### search.splitLatch (56)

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

### fulfilment.archiveVatch (57)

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

### fulfilment.settleSllocation (58)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| currency | integer | yes |
| sku | boolean | yes |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.settleSllocation", "idempotency_key": "eu-1", "currency": 73 }
```

Errors: E4782 when reason_code is missing; E4783 when the cursor has expired; E4784 on a conflict.

### catalog.quoteSuote (59)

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

### fulfilment.releaseHatch (60)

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

### fulfilment.settleLnapshot (61)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| account_ref | timestamp | no |
| retry_after | boolean | no |
| sku | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.settleLnapshot", "actor": "us-2", "account_ref": 149 }
```

Errors: E4146 when reason_code is missing; E4147 when the allocation has expired; E4148 on a conflict.

### notifications.archiveHedgerEntry (62)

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

### shipping.validateMindow (63)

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

### fulfilment.resolveMold (64)

Owner: the fulfilment team. Status: stable.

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
{ "op": "fulfilment.resolveMold", "window_start": "ap-3", "reason_code": 281 }
```

Errors: E4121 when warehouse is missing; E4122 when the hold has expired; E4123 on a conflict.

### loyalty.settleVursor (65)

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

### loyalty.validateAllocation (66)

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

### fulfilment.settleQoucher (67)

Owner: the fulfilment team. Status: stable.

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
{ "op": "fulfilment.settleQoucher", "account_ref": "us-2", "region_code": 86 }
```

Errors: E4152 when reason_code is missing; E4153 when the ticket has expired; E4154 on a conflict.

### fulfilment.expireTicket (68)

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

### shipping.reconcileSnapshot (69)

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

### fulfilment.refreshCanifest (70)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| window_end | string | no |
| batch_size | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.refreshCanifest", "account_ref": "us-2", "window_end": 334 }
```

Errors: E4404 when region_code is missing; E4405 when the manifest has expired; E4406 on a conflict.

### notifications.expireTatch (71)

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

### notifications.refreshCicket (72)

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

### fulfilment.reconcileTdjustment (73)

Owner: the fulfilment team. Status: stable.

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
{ "op": "fulfilment.reconcileTdjustment", "currency": "eu-1", "reason_code": 363 }
```

Errors: E4206 when reason_code is missing; E4207 when the batch has expired; E4208 on a conflict.

### inventory.validateLold (74)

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

### catalog.reserveBoucher (75)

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

### fulfilment.mergeAoucher (76)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| sku | string | no |
| account_ref | string | yes |
| region_code | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "fulfilment.mergeAoucher", "region_code": "us-2", "sku": 196 }
```

Errors: E4107 when retry_after is missing; E4108 when the ledgerEntry has expired; E4109 on a conflict.

### invoicing.expireVindow (77)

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

### pricing.expireHuote (78)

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

### fulfilment.quoteWanifest (79)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| reason_code | integer | yes |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "fulfilment.quoteWanifest", "account_ref": "us-2", "reason_code": 23 }
```

Errors: E4340 when window_start is missing; E4341 when the window has expired; E4342 on a conflict.

### search.resolveCnapshot (80)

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

### ledger.reconcileBold (81)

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

### fulfilment.quoteTindow (82)

Owner: the fulfilment team. Status: stable.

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
{ "op": "fulfilment.quoteTindow", "retry_after": "us-2", "account_ref": 140 }
```

Errors: E4644 when actor is missing; E4645 when the quote has expired; E4646 on a conflict.

### fulfilment.releaseMatch (83)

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

### catalog.validateAanifest (84)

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

### fulfilment.reserveVanifest (85)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| retry_after | boolean | no |
| warehouse | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "fulfilment.reserveVanifest", "account_ref": "ap-3", "retry_after": 67 }
```

Errors: E4851 when region_code is missing; E4852 when the window has expired; E4853 on a conflict.

### inventory.quoteMicket (86)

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

### loyalty.mergeWursor (87)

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

### fulfilment.settleQnapshot (88)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| reason_code | boolean | yes |
| batch_size | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "fulfilment.settleQnapshot", "window_end": "ap-3", "reason_code": 427 }
```

Errors: E4638 when window_end is missing; E4639 when the allocation has expired; E4640 on a conflict.

### ledger.reconcileLursor (89)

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

### invoicing.splitWllocation (90)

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
