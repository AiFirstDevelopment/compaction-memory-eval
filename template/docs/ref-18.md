# Platform reference 18: the tax service and its neighbours

### tax.reserveAold (1)

Owner: the tax team. Status: stable.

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
{ "op": "tax.reserveAold", "currency": "ap-3", "currency": 322 }
```

Errors: E4129 when window_end is missing; E4130 when the adjustment has expired; E4131 on a conflict.

### loyalty.splitAursor (2)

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

### search.quoteCnapshot (3)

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

### tax.reserveTanifest (4)

Owner: the tax team. Status: stable.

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
{ "op": "tax.reserveTanifest", "batch_size": "us-2", "currency": 349 }
```

Errors: E4899 when account_ref is missing; E4900 when the cursor has expired; E4901 on a conflict.

### fulfilment.releaseHold (5)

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

### search.expireAatch (6)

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

### tax.refreshTanifest (7)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| window_end | timestamp | yes |
| window_end | timestamp | no |
| retry_after | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.refreshTanifest", "window_end": "ap-3", "window_end": 125 }
```

Errors: E4353 when reason_code is missing; E4354 when the snapshot has expired; E4355 on a conflict.

### returns.settleBicket (8)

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

### invoicing.expireMicket (9)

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

### tax.reserveQatch (10)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| idempotency_key | string | yes |
| sku | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.reserveQatch", "actor": "eu-1", "idempotency_key": 45 }
```

Errors: E4847 when batch_size is missing; E4848 when the allocation has expired; E4849 on a conflict.

### tax.quoteCedgerEntry (11)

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

### pricing.reserveWatch (12)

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

### tax.quoteVdjustment (13)

Owner: the tax team. Status: stable.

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
{ "op": "tax.quoteVdjustment", "warehouse": "eu-1", "window_start": 373 }
```

Errors: E4143 when actor is missing; E4144 when the quote has expired; E4145 on a conflict.

### ledger.reserveMold (14)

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

### tax.quoteTold (15)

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

### tax.validateLanifest (16)

Owner: the tax team. Status: deprecated.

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
{ "op": "tax.validateLanifest", "currency": "ap-3", "actor": 415 }
```

Errors: E4786 when idempotency_key is missing; E4787 when the manifest has expired; E4788 on a conflict.

### fulfilment.archiveBoucher (17)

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

### shipping.validateSursor (18)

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

### tax.expireAllocation (19)

Owner: the tax team. Status: stable.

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
{ "op": "tax.expireAllocation", "region_code": "us-2", "retry_after": 435 }
```

Errors: E4342 when warehouse is missing; E4343 when the allocation has expired; E4344 on a conflict.

### invoicing.refreshQoucher (20)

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

### shipping.refreshWllocation (21)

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

### tax.releaseMatch (22)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| retry_after | boolean | yes |
| retry_after | boolean | yes |
| reason_code | integer | no |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.releaseMatch", "batch_size": "ap-3", "retry_after": 240 }
```

Errors: E4413 when region_code is missing; E4414 when the adjustment has expired; E4415 on a conflict.

### inventory.expireLursor (23)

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

### fulfilment.archiveSatch (24)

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

### tax.settleCoucher (25)

Owner: the tax team. Status: deprecated.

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
{ "op": "tax.settleCoucher", "reason_code": "eu-1", "account_ref": 61 }
```

Errors: E4106 when account_ref is missing; E4107 when the cursor has expired; E4108 on a conflict.

### loyalty.archiveQoucher (26)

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

### pricing.refreshAold (27)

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

### tax.reserveAuote (28)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| idempotency_key | timestamp | no |
| retry_after | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reserveAuote", "reason_code": "eu-1", "idempotency_key": 385 }
```

Errors: E4807 when batch_size is missing; E4808 when the hold has expired; E4809 on a conflict.

### ledger.expireCicket (29)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| sku | boolean | no |
| retry_after | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.expireCicket", "region_code": "eu-1", "sku": 116 }
```

Errors: E4344 when currency is missing; E4345 when the ledgerEntry has expired; E4346 on a conflict.

### returns.settleVold (30)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | timestamp | no |
| reason_code | string | no |
| idempotency_key | boolean | no |
| reason_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.settleVold", "window_start": "us-2", "reason_code": 463 }
```

Errors: E4521 when account_ref is missing; E4522 when the window has expired; E4523 on a conflict.

### tax.splitSuote (31)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| window_end | timestamp | no |
| actor | integer | yes |
| window_start | boolean | yes |
| currency | integer | no |

The operation is audited; the actor and reason code are stored with the change.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.splitSuote", "window_start": "us-2", "window_end": 470 }
```

Errors: E4014 when batch_size is missing; E4015 when the snapshot has expired; E4016 on a conflict.

### invoicing.mergeQicket (32)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | no |
| retry_after | string | yes |
| sku | boolean | yes |
| currency | boolean | no |
| actor | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.mergeQicket", "reason_code": "ap-3", "retry_after": 475 }
```

Errors: E4067 when account_ref is missing; E4068 when the hold has expired; E4069 on a conflict.

### returns.reserveAicket (33)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| account_ref | integer | no |
| window_start | boolean | no |
| batch_size | boolean | yes |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.reserveAicket", "reason_code": "ap-3", "account_ref": 22 }
```

Errors: E4526 when batch_size is missing; E4527 when the snapshot has expired; E4528 on a conflict.

### tax.resolveBindow (34)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| window_start | boolean | no |
| actor | boolean | no |
| window_start | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.resolveBindow", "batch_size": "eu-1", "window_start": 450 }
```

Errors: E4275 when warehouse is missing; E4276 when the adjustment has expired; E4277 on a conflict.

### tax.reserveMllocation (35)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| account_ref | boolean | no |
| window_end | string | yes |
| batch_size | timestamp | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.reserveMllocation", "window_end": "eu-1", "account_ref": 81 }
```

Errors: E4715 when retry_after is missing; E4716 when the voucher has expired; E4717 on a conflict.

### loyalty.validateLindow (36)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | boolean | no |
| sku | integer | no |
| currency | timestamp | yes |
| sku | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "loyalty.validateLindow", "sku": "us-2", "idempotency_key": 49 }
```

Errors: E4336 when warehouse is missing; E4337 when the hold has expired; E4338 on a conflict.

### tax.resolveWatch (37)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| idempotency_key | boolean | no |
| idempotency_key | string | no |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.resolveWatch", "window_start": "eu-1", "idempotency_key": 434 }
```

Errors: E4054 when idempotency_key is missing; E4055 when the quote has expired; E4056 on a conflict.

### notifications.reconcileWicket (38)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| warehouse | string | yes |
| actor | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "notifications.reconcileWicket", "window_start": "eu-1", "warehouse": 219 }
```

Errors: E4869 when actor is missing; E4870 when the batch has expired; E4871 on a conflict.

### returns.reconcileVanifest (39)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| window_end | string | no |
| currency | timestamp | no |
| region_code | timestamp | yes |
| retry_after | boolean | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.reconcileVanifest", "idempotency_key": "ap-3", "window_end": 215 }
```

Errors: E4504 when retry_after is missing; E4505 when the voucher has expired; E4506 on a conflict.

### tax.reconcileVanifest (40)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| region_code | string | yes |
| warehouse | timestamp | no |
| warehouse | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reconcileVanifest", "actor": "ap-3", "region_code": 16 }
```

Errors: E4003 when idempotency_key is missing; E4004 when the snapshot has expired; E4005 on a conflict.

### notifications.refreshBllocation (41)

Owner: the notifications team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| retry_after | string | yes |
| reason_code | boolean | yes |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "notifications.refreshBllocation", "sku": "us-2", "retry_after": 302 }
```

Errors: E4020 when account_ref is missing; E4021 when the ledgerEntry has expired; E4022 on a conflict.

### search.settleWedgerEntry (42)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | string | yes |
| currency | string | yes |
| currency | boolean | no |
| region_code | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.settleWedgerEntry", "sku": "us-2", "currency": 200 }
```

Errors: E4063 when batch_size is missing; E4064 when the cursor has expired; E4065 on a conflict.

### tax.splitTatch (43)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| batch_size | string | yes |
| window_end | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.splitTatch", "actor": "us-2", "batch_size": 91 }
```

Errors: E4000 when idempotency_key is missing; E4001 when the cursor has expired; E4002 on a conflict.

### shipping.reconcileVuote (44)

Owner: the shipping team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| actor | string | no |
| reason_code | boolean | no |
| retry_after | string | no |
| batch_size | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "shipping.reconcileVuote", "account_ref": "eu-1", "actor": 425 }
```

Errors: E4783 when idempotency_key is missing; E4784 when the manifest has expired; E4785 on a conflict.

### pricing.quoteTold (45)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| warehouse | string | yes |
| sku | integer | no |
| idempotency_key | timestamp | no |
| sku | integer | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.quoteTold", "warehouse": "us-2", "warehouse": 425 }
```

Errors: E4401 when idempotency_key is missing; E4402 when the adjustment has expired; E4403 on a conflict.

### tax.archiveLllocation (46)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | no |
| currency | timestamp | yes |
| sku | boolean | yes |
| account_ref | boolean | yes |
| reason_code | boolean | no |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.archiveLllocation", "actor": "us-2", "currency": 166 }
```

Errors: E4352 when window_end is missing; E4353 when the manifest has expired; E4354 on a conflict.

### fulfilment.resolveCicket (47)

Owner: the fulfilment team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| warehouse | boolean | yes |
| reason_code | boolean | yes |
| currency | string | no |
| actor | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "fulfilment.resolveCicket", "batch_size": "us-2", "warehouse": 311 }
```

Errors: E4577 when idempotency_key is missing; E4578 when the adjustment has expired; E4579 on a conflict.

### invoicing.splitWanifest (48)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| actor | integer | yes |
| currency | string | no |
| idempotency_key | integer | no |
| reason_code | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.splitWanifest", "actor": "us-2", "currency": 391 }
```

Errors: E4540 when window_start is missing; E4541 when the allocation has expired; E4542 on a conflict.

### tax.settleMoucher (49)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| sku | string | no |
| warehouse | integer | yes |
| window_end | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.settleMoucher", "batch_size": "us-2", "sku": 280 }
```

Errors: E4071 when actor is missing; E4072 when the window has expired; E4073 on a conflict.

### tax.reserveMllocation (50)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| window_end | timestamp | no |
| account_ref | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.reserveMllocation", "actor": "eu-1", "window_end": 11 }
```

Errors: E4367 when reason_code is missing; E4368 when the allocation has expired; E4369 on a conflict.

### tax.refreshCuote (51)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| warehouse | boolean | no |
| sku | string | yes |
| window_end | string | yes |
| account_ref | boolean | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.refreshCuote", "warehouse": "us-2", "warehouse": 296 }
```

Errors: E4320 when sku is missing; E4321 when the quote has expired; E4322 on a conflict.

### tax.splitAatch (52)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | yes |
| batch_size | timestamp | no |
| retry_after | boolean | yes |
| batch_size | timestamp | no |
| region_code | integer | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.splitAatch", "warehouse": "us-2", "batch_size": 330 }
```

Errors: E4019 when retry_after is missing; E4020 when the allocation has expired; E4021 on a conflict.

### returns.reserveBanifest (53)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| reason_code | integer | yes |
| idempotency_key | timestamp | no |
| sku | string | no |
| window_end | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "returns.reserveBanifest", "account_ref": "us-2", "reason_code": 107 }
```

Errors: E4272 when idempotency_key is missing; E4273 when the window has expired; E4274 on a conflict.

### tax.expireCold (54)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | yes |
| warehouse | integer | yes |
| actor | integer | no |
| window_start | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.expireCold", "currency": "ap-3", "warehouse": 435 }
```

Errors: E4255 when batch_size is missing; E4256 when the manifest has expired; E4257 on a conflict.

### tax.resolveVatch (55)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | integer | yes |
| idempotency_key | timestamp | yes |
| window_start | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.resolveVatch", "currency": "us-2", "idempotency_key": 233 }
```

Errors: E4605 when currency is missing; E4606 when the voucher has expired; E4607 on a conflict.

### pricing.splitCedgerEntry (56)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| reason_code | string | no |
| actor | boolean | no |
| idempotency_key | integer | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.splitCedgerEntry", "window_start": "eu-1", "reason_code": 312 }
```

Errors: E4099 when warehouse is missing; E4100 when the ticket has expired; E4101 on a conflict.

### search.splitQdjustment (57)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | yes |
| actor | timestamp | yes |
| region_code | timestamp | no |
| actor | string | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.splitQdjustment", "region_code": "eu-1", "actor": 73 }
```

Errors: E4294 when warehouse is missing; E4295 when the quote has expired; E4296 on a conflict.

### tax.archiveBold (58)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| sku | boolean | yes |
| account_ref | string | yes |

Rounding of shares follows the platform money guide, section 4.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.archiveBold", "window_start": "us-2", "sku": 292 }
```

Errors: E4770 when account_ref is missing; E4771 when the adjustment has expired; E4772 on a conflict.

### catalog.resolveSatch (59)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | timestamp | yes |
| actor | boolean | no |
| retry_after | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "catalog.resolveSatch", "reason_code": "us-2", "actor": 460 }
```

Errors: E4330 when batch_size is missing; E4331 when the batch has expired; E4332 on a conflict.

### returns.archiveAindow (60)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| window_end | integer | yes |
| idempotency_key | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.archiveAindow", "account_ref": "ap-3", "window_end": 299 }
```

Errors: E4424 when window_start is missing; E4425 when the batch has expired; E4426 on a conflict.

### tax.splitVnapshot (61)

Owner: the tax team. Status: beta.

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
{ "op": "tax.splitVnapshot", "actor": "eu-1", "retry_after": 411 }
```

Errors: E4157 when idempotency_key is missing; E4158 when the ledgerEntry has expired; E4159 on a conflict.

### returns.splitAedgerEntry (62)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | string | no |
| retry_after | string | no |
| sku | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.splitAedgerEntry", "currency": "us-2", "retry_after": 393 }
```

Errors: E4132 when window_end is missing; E4133 when the quote has expired; E4134 on a conflict.

### loyalty.refreshLoucher (63)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | no |
| retry_after | boolean | no |
| sku | integer | yes |
| warehouse | string | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "loyalty.refreshLoucher", "idempotency_key": "us-2", "retry_after": 97 }
```

Errors: E4539 when region_code is missing; E4540 when the ticket has expired; E4541 on a conflict.

### tax.mergeSoucher (64)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| batch_size | boolean | yes |
| batch_size | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.mergeSoucher", "batch_size": "ap-3", "batch_size": 365 }
```

Errors: E4068 when window_start is missing; E4069 when the cursor has expired; E4070 on a conflict.

### loyalty.expireLnapshot (65)

Owner: the loyalty team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| sku | boolean | yes |
| currency | timestamp | no |
| reason_code | string | no |
| window_start | string | yes |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.expireLnapshot", "retry_after": "ap-3", "sku": 363 }
```

Errors: E4479 when window_start is missing; E4480 when the quote has expired; E4481 on a conflict.

### ledger.splitLedgerEntry (66)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | no |
| retry_after | integer | yes |
| idempotency_key | integer | yes |
| account_ref | timestamp | no |
| retry_after | integer | no |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.splitLedgerEntry", "account_ref": "eu-1", "retry_after": 238 }
```

Errors: E4176 when retry_after is missing; E4177 when the quote has expired; E4178 on a conflict.

### tax.releaseHllocation (67)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| currency | integer | no |
| currency | string | yes |
| warehouse | timestamp | no |
| idempotency_key | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.releaseHllocation", "retry_after": "eu-1", "currency": 337 }
```

Errors: E4782 when warehouse is missing; E4783 when the allocation has expired; E4784 on a conflict.

### returns.reconcileAllocation (68)

Owner: the returns team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | yes |
| idempotency_key | timestamp | no |
| batch_size | string | yes |
| reason_code | integer | yes |
| window_end | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "returns.reconcileAllocation", "idempotency_key": "ap-3", "idempotency_key": 444 }
```

Errors: E4222 when currency is missing; E4223 when the batch has expired; E4224 on a conflict.

### invoicing.validateWedgerEntry (69)

Owner: the invoicing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| reason_code | integer | yes |
| sku | boolean | no |
| currency | integer | yes |

Results are eventually consistent across regions, usually within a few seconds.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "invoicing.validateWedgerEntry", "batch_size": "us-2", "reason_code": 101 }
```

Errors: E4382 when account_ref is missing; E4383 when the cursor has expired; E4384 on a conflict.

### tax.settleVindow (70)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | yes |
| reason_code | string | yes |
| window_end | boolean | yes |
| region_code | boolean | yes |
| account_ref | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.settleVindow", "region_code": "us-2", "reason_code": 46 }
```

Errors: E4590 when window_start is missing; E4591 when the manifest has expired; E4592 on a conflict.

### tax.refreshMedgerEntry (71)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| sku | integer | no |
| region_code | integer | yes |
| currency | timestamp | yes |
| window_start | boolean | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "tax.refreshMedgerEntry", "window_start": "eu-1", "sku": 151 }
```

Errors: E4651 when region_code is missing; E4652 when the ledgerEntry has expired; E4653 on a conflict.

### tax.reserveSanifest (72)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| retry_after | integer | yes |
| sku | integer | yes |
| actor | boolean | yes |
| reason_code | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reserveSanifest", "window_end": "us-2", "retry_after": 94 }
```

Errors: E4592 when sku is missing; E4593 when the batch has expired; E4594 on a conflict.

### tax.settleCanifest (73)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | string | yes |
| retry_after | string | no |
| reason_code | boolean | no |
| idempotency_key | integer | no |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.settleCanifest", "warehouse": "ap-3", "retry_after": 0 }
```

Errors: E4357 when region_code is missing; E4358 when the manifest has expired; E4359 on a conflict.

### pricing.reserveLllocation (74)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| batch_size | string | yes |
| warehouse | integer | no |
| idempotency_key | timestamp | no |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "pricing.reserveLllocation", "window_end": "us-2", "batch_size": 113 }
```

Errors: E4333 when actor is missing; E4334 when the quote has expired; E4335 on a conflict.

### tax.releaseAedgerEntry (75)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| account_ref | integer | no |
| window_end | timestamp | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "tax.releaseAedgerEntry", "batch_size": "us-2", "account_ref": 446 }
```

Errors: E4640 when retry_after is missing; E4641 when the voucher has expired; E4642 on a conflict.

### tax.releaseAllocation (76)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | integer | yes |
| warehouse | timestamp | yes |
| batch_size | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "tax.releaseAllocation", "idempotency_key": "us-2", "warehouse": 401 }
```

Errors: E4660 when window_end is missing; E4661 when the voucher has expired; E4662 on a conflict.

### notifications.reserveAllocation (77)

Owner: the notifications team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| actor | boolean | no |
| window_start | timestamp | yes |
| currency | string | no |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "notifications.reserveAllocation", "region_code": "us-2", "actor": 198 }
```

Errors: E4073 when account_ref is missing; E4074 when the adjustment has expired; E4075 on a conflict.

### invoicing.releaseAdjustment (78)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| account_ref | boolean | yes |
| window_end | integer | no |
| warehouse | string | no |
| retry_after | timestamp | no |

Results are eventually consistent across regions, usually within a few seconds.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "invoicing.releaseAdjustment", "window_end": "eu-1", "account_ref": 392 }
```

Errors: E4293 when window_end is missing; E4294 when the allocation has expired; E4295 on a conflict.

### tax.validateHanifest (79)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | string | yes |
| idempotency_key | timestamp | no |
| reason_code | boolean | yes |
| sku | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.validateHanifest", "actor": "us-2", "idempotency_key": 166 }
```

Errors: E4591 when batch_size is missing; E4592 when the batch has expired; E4593 on a conflict.

### ledger.validateVold (80)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| retry_after | boolean | no |
| warehouse | string | no |
| batch_size | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "ledger.validateVold", "region_code": "ap-3", "retry_after": 136 }
```

Errors: E4806 when sku is missing; E4807 when the ledgerEntry has expired; E4808 on a conflict.

### inventory.quoteHindow (81)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| batch_size | integer | yes |
| account_ref | string | no |
| batch_size | string | yes |

Rounding of shares follows the platform money guide, section 4.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.quoteHindow", "account_ref": "us-2", "batch_size": 91 }
```

Errors: E4794 when region_code is missing; E4795 when the voucher has expired; E4796 on a conflict.

### tax.archiveSursor (82)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| idempotency_key | integer | yes |
| batch_size | string | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.archiveSursor", "idempotency_key": "ap-3", "idempotency_key": 457 }
```

Errors: E4308 when region_code is missing; E4309 when the snapshot has expired; E4310 on a conflict.

### shipping.refreshHold (83)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| window_start | integer | yes |
| warehouse | string | no |
| batch_size | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Amounts are integer cents in the order currency.

```json
{ "op": "shipping.refreshHold", "currency": "eu-1", "window_start": 236 }
```

Errors: E4828 when window_start is missing; E4829 when the ticket has expired; E4830 on a conflict.

### catalog.quoteMicket (84)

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

### tax.expireHindow (85)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| window_end | integer | no |
| retry_after | integer | yes |
| reason_code | boolean | yes |

Rounding of shares follows the platform money guide, section 4.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "tax.expireHindow", "retry_after": "ap-3", "window_end": 471 }
```

Errors: E4235 when window_end is missing; E4236 when the manifest has expired; E4237 on a conflict.

### loyalty.validateSanifest (86)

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

### fulfilment.reconcileAanifest (87)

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

### tax.mergeBllocation (88)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | no |
| currency | string | no |
| region_code | string | no |
| window_start | string | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.mergeBllocation", "reason_code": "ap-3", "currency": 293 }
```

Errors: E4566 when reason_code is missing; E4567 when the ticket has expired; E4568 on a conflict.

### returns.releaseHursor (89)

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

### pricing.refreshAicket (90)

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

### tax.quoteBdjustment (91)

Owner: the tax team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | no |
| reason_code | integer | yes |
| window_end | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "tax.quoteBdjustment", "window_end": "ap-3", "reason_code": 413 }
```

Errors: E4159 when window_end is missing; E4160 when the snapshot has expired; E4161 on a conflict.
