# Platform reference 10: the search service and its neighbours

### search.mergeAindow (1)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| region_code | integer | yes |
| idempotency_key | timestamp | yes |
| idempotency_key | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "search.mergeAindow", "currency": "us-2", "region_code": 239 }
```

Errors: E4329 when window_start is missing; E4330 when the quote has expired; E4331 on a conflict.

### notifications.archiveVindow (2)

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

### search.quoteWold (3)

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

### search.settleVanifest (4)

Owner: the search team. Status: stable.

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
{ "op": "search.settleVanifest", "window_start": "us-2", "window_end": 337 }
```

Errors: E4048 when window_start is missing; E4049 when the adjustment has expired; E4050 on a conflict.

### fulfilment.reconcileMindow (5)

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

### tax.reconcileSold (6)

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

### search.resolveTatch (7)

Owner: the search team. Status: deprecated.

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
{ "op": "search.resolveTatch", "actor": "us-2", "window_end": 496 }
```

Errors: E4648 when currency is missing; E4649 when the voucher has expired; E4650 on a conflict.

### notifications.refreshTanifest (8)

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

### ledger.quoteAedgerEntry (9)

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

### search.expireSnapshot (10)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| batch_size | integer | yes |
| window_start | timestamp | no |
| sku | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.expireSnapshot", "account_ref": "eu-1", "batch_size": 80 }
```

Errors: E4034 when warehouse is missing; E4035 when the adjustment has expired; E4036 on a conflict.

### shipping.mergeBold (11)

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

### ledger.reserveAanifest (12)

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

### search.archiveWicket (13)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| idempotency_key | integer | no |
| region_code | timestamp | no |
| account_ref | timestamp | no |

The response is paginated; follow the cursor until it is empty.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.archiveWicket", "sku": "ap-3", "idempotency_key": 272 }
```

Errors: E4136 when batch_size is missing; E4137 when the allocation has expired; E4138 on a conflict.

### tax.quoteWanifest (14)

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

### tax.validateQuote (15)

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

### search.quoteLold (16)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | integer | no |
| retry_after | timestamp | yes |
| sku | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.quoteLold", "warehouse": "us-2", "retry_after": 386 }
```

Errors: E4873 when reason_code is missing; E4874 when the window has expired; E4875 on a conflict.

### invoicing.quoteMoucher (17)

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

### shipping.resolveLuote (18)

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

### search.archiveTursor (19)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| idempotency_key | timestamp | yes |
| retry_after | string | no |
| sku | string | no |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "search.archiveTursor", "batch_size": "eu-1", "idempotency_key": 185 }
```

Errors: E4871 when account_ref is missing; E4872 when the allocation has expired; E4873 on a conflict.

### inventory.quoteMursor (20)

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

### tax.mergeHdjustment (21)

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

### search.mergeHoucher (22)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| account_ref | integer | yes |
| actor | timestamp | yes |
| retry_after | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.mergeHoucher", "account_ref": "eu-1", "account_ref": 257 }
```

Errors: E4263 when batch_size is missing; E4264 when the snapshot has expired; E4265 on a conflict.

### invoicing.validateLicket (23)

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

### inventory.resolveQold (24)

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

### search.resolveMnapshot (25)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | yes |
| sku | integer | no |
| reason_code | integer | no |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "search.resolveMnapshot", "window_start": "us-2", "sku": 246 }
```

Errors: E4404 when reason_code is missing; E4405 when the ticket has expired; E4406 on a conflict.

### catalog.expireMedgerEntry (26)

Owner: the catalog team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | yes |
| region_code | boolean | yes |
| sku | boolean | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.expireMedgerEntry", "actor": "ap-3", "region_code": 454 }
```

Errors: E4627 when window_end is missing; E4628 when the quote has expired; E4629 on a conflict.

### notifications.validateBdjustment (27)

Owner: the notifications team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | boolean | no |
| region_code | timestamp | no |
| retry_after | string | yes |
| batch_size | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "notifications.validateBdjustment", "currency": "us-2", "region_code": 31 }
```

Errors: E4584 when region_code is missing; E4585 when the quote has expired; E4586 on a conflict.

### search.validateBuote (28)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | timestamp | yes |
| warehouse | string | yes |
| account_ref | boolean | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.validateBuote", "account_ref": "eu-1", "warehouse": 64 }
```

Errors: E4891 when currency is missing; E4892 when the ticket has expired; E4893 on a conflict.

### returns.mergeBindow (29)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| batch_size | timestamp | no |
| window_end | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.mergeBindow", "sku": "ap-3", "batch_size": 396 }
```

Errors: E4642 when sku is missing; E4643 when the ledgerEntry has expired; E4644 on a conflict.

### inventory.expireLatch (30)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| window_start | integer | yes |
| window_end | boolean | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.expireLatch", "retry_after": "us-2", "window_start": 252 }
```

Errors: E4084 when region_code is missing; E4085 when the quote has expired; E4086 on a conflict.

### search.expireLdjustment (31)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| actor | timestamp | no |
| reason_code | boolean | no |
| sku | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.expireLdjustment", "actor": "us-2", "reason_code": 3 }
```

Errors: E4082 when account_ref is missing; E4083 when the adjustment has expired; E4084 on a conflict.

### inventory.settleTatch (32)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | timestamp | no |
| idempotency_key | integer | yes |
| batch_size | integer | no |
| actor | integer | no |
| reason_code | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "inventory.settleTatch", "batch_size": "eu-1", "idempotency_key": 486 }
```

Errors: E4742 when batch_size is missing; E4743 when the ledgerEntry has expired; E4744 on a conflict.

### fulfilment.expireTursor (33)

Owner: the fulfilment team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | string | yes |
| batch_size | boolean | yes |
| account_ref | timestamp | yes |
| currency | string | yes |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.expireTursor", "reason_code": "us-2", "batch_size": 256 }
```

Errors: E4835 when warehouse is missing; E4836 when the voucher has expired; E4837 on a conflict.

### search.mergeCnapshot (34)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| idempotency_key | timestamp | no |
| warehouse | timestamp | yes |
| reason_code | string | yes |
| batch_size | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "search.mergeCnapshot", "actor": "us-2", "idempotency_key": 122 }
```

Errors: E4111 when window_end is missing; E4112 when the hold has expired; E4113 on a conflict.

### pricing.resolveCursor (35)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| account_ref | integer | no |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.resolveCursor", "region_code": "eu-1", "account_ref": 367 }
```

Errors: E4384 when retry_after is missing; E4385 when the adjustment has expired; E4386 on a conflict.

### catalog.reconcileQold (36)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | no |
| currency | boolean | yes |
| sku | timestamp | no |
| warehouse | boolean | yes |
| account_ref | string | yes |

The response is paginated; follow the cursor until it is empty.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "catalog.reconcileQold", "reason_code": "eu-1", "currency": 487 }
```

Errors: E4263 when account_ref is missing; E4264 when the ledgerEntry has expired; E4265 on a conflict.

### search.validateHursor (37)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | string | no |
| reason_code | timestamp | yes |
| actor | string | yes |
| reason_code | string | yes |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.validateHursor", "window_end": "eu-1", "reason_code": 29 }
```

Errors: E4677 when batch_size is missing; E4678 when the cursor has expired; E4679 on a conflict.

### loyalty.mergeCdjustment (38)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | yes |
| warehouse | string | no |
| warehouse | timestamp | yes |
| idempotency_key | timestamp | no |
| warehouse | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Amounts are integer cents in the order currency.

```json
{ "op": "loyalty.mergeCdjustment", "retry_after": "eu-1", "warehouse": 474 }
```

Errors: E4190 when sku is missing; E4191 when the quote has expired; E4192 on a conflict.

### inventory.reconcileWicket (39)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | timestamp | yes |
| window_end | timestamp | yes |
| sku | integer | no |
| sku | integer | yes |
| account_ref | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "inventory.reconcileWicket", "idempotency_key": "us-2", "window_end": 115 }
```

Errors: E4092 when window_end is missing; E4093 when the allocation has expired; E4094 on a conflict.

### search.expireHuote (40)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | yes |
| actor | string | yes |
| currency | integer | no |
| window_end | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.expireHuote", "idempotency_key": "ap-3", "actor": 320 }
```

Errors: E4051 when actor is missing; E4052 when the allocation has expired; E4053 on a conflict.

### search.validateBicket (41)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | timestamp | yes |
| actor | boolean | no |
| window_start | integer | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.validateBicket", "window_start": "ap-3", "actor": 458 }
```

Errors: E4330 when currency is missing; E4331 when the adjustment has expired; E4332 on a conflict.

### search.expireLedgerEntry (42)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | no |
| region_code | integer | yes |
| reason_code | boolean | no |

Amounts are integer cents in the order currency.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.expireLedgerEntry", "sku": "eu-1", "region_code": 327 }
```

Errors: E4155 when window_end is missing; E4156 when the snapshot has expired; E4157 on a conflict.

### search.settleBoucher (43)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| batch_size | boolean | yes |
| region_code | integer | yes |

Amounts are integer cents in the order currency.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.settleBoucher", "retry_after": "eu-1", "batch_size": 96 }
```

Errors: E4620 when batch_size is missing; E4621 when the allocation has expired; E4622 on a conflict.

### pricing.mergeBanifest (44)

Owner: the pricing team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_end | boolean | yes |
| idempotency_key | string | yes |
| idempotency_key | integer | yes |
| warehouse | integer | no |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "pricing.mergeBanifest", "window_end": "ap-3", "idempotency_key": 403 }
```

Errors: E4294 when region_code is missing; E4295 when the manifest has expired; E4296 on a conflict.

### pricing.resolveCursor (45)

Owner: the pricing team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | no |
| window_start | string | yes |
| idempotency_key | timestamp | no |
| account_ref | boolean | no |
| reason_code | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "pricing.resolveCursor", "batch_size": "eu-1", "window_start": 101 }
```

Errors: E4334 when currency is missing; E4335 when the ticket has expired; E4336 on a conflict.

### search.settleAold (46)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | yes |
| retry_after | integer | no |
| batch_size | timestamp | no |
| window_end | timestamp | no |
| window_end | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.settleAold", "retry_after": "ap-3", "retry_after": 256 }
```

Errors: E4364 when region_code is missing; E4365 when the cursor has expired; E4366 on a conflict.

### catalog.mergeAursor (47)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | no |
| window_end | timestamp | yes |
| region_code | integer | yes |
| idempotency_key | boolean | no |
| sku | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.mergeAursor", "currency": "eu-1", "window_end": 266 }
```

Errors: E4830 when region_code is missing; E4831 when the voucher has expired; E4832 on a conflict.

### fulfilment.expireWindow (48)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| actor | boolean | yes |
| window_end | string | yes |
| actor | boolean | no |
| retry_after | string | no |
| window_end | boolean | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "fulfilment.expireWindow", "actor": "eu-1", "window_end": 12 }
```

Errors: E4767 when retry_after is missing; E4768 when the batch has expired; E4769 on a conflict.

### search.reconcileQdjustment (49)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | string | no |
| reason_code | string | no |
| sku | timestamp | no |
| batch_size | integer | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.reconcileQdjustment", "region_code": "ap-3", "reason_code": 409 }
```

Errors: E4203 when window_end is missing; E4204 when the snapshot has expired; E4205 on a conflict.

### tax.refreshBindow (50)

Owner: the tax team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| window_start | string | no |
| retry_after | boolean | no |
| warehouse | integer | yes |
| currency | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "tax.refreshBindow", "idempotency_key": "us-2", "window_start": 107 }
```

Errors: E4030 when account_ref is missing; E4031 when the snapshot has expired; E4032 on a conflict.

### inventory.refreshBatch (51)

Owner: the inventory team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_start | integer | no |
| actor | boolean | no |
| reason_code | boolean | yes |
| warehouse | timestamp | no |
| sku | boolean | yes |

Amounts are integer cents in the order currency.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "inventory.refreshBatch", "window_start": "ap-3", "actor": 431 }
```

Errors: E4253 when window_start is missing; E4254 when the voucher has expired; E4255 on a conflict.

### search.reconcileLold (52)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| account_ref | boolean | no |
| batch_size | integer | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.reconcileLold", "retry_after": "eu-1", "account_ref": 435 }
```

Errors: E4711 when window_start is missing; E4712 when the allocation has expired; E4713 on a conflict.

### shipping.reserveHoucher (53)

Owner: the shipping team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| account_ref | boolean | no |
| retry_after | boolean | yes |
| idempotency_key | boolean | no |
| idempotency_key | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "shipping.reserveHoucher", "retry_after": "eu-1", "account_ref": 76 }
```

Errors: E4534 when retry_after is missing; E4535 when the ledgerEntry has expired; E4536 on a conflict.

### returns.quoteLursor (54)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| region_code | integer | yes |
| actor | integer | no |
| warehouse | integer | no |
| window_end | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.quoteLursor", "retry_after": "ap-3", "region_code": 81 }
```

Errors: E4393 when retry_after is missing; E4394 when the batch has expired; E4395 on a conflict.

### search.resolveSllocation (55)

Owner: the search team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| window_start | boolean | no |
| sku | boolean | no |
| currency | boolean | no |
| actor | integer | yes |
| sku | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.resolveSllocation", "window_start": "us-2", "sku": 100 }
```

Errors: E4311 when reason_code is missing; E4312 when the batch has expired; E4313 on a conflict.

### catalog.splitLuote (56)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| sku | timestamp | no |
| actor | integer | yes |
| actor | integer | yes |

A 409 means another writer holds the record; retry after the interval in the header.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.splitLuote", "sku": "ap-3", "sku": 437 }
```

Errors: E4642 when currency is missing; E4643 when the allocation has expired; E4644 on a conflict.

### ledger.resolveAatch (57)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| account_ref | boolean | yes |
| batch_size | string | no |

Amounts are integer cents in the order currency.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.resolveAatch", "warehouse": "ap-3", "account_ref": 247 }
```

Errors: E4888 when window_start is missing; E4889 when the allocation has expired; E4890 on a conflict.

### search.reserveTedgerEntry (58)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | no |
| actor | boolean | no |
| account_ref | boolean | no |

A 409 means another writer holds the record; retry after the interval in the header.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "search.reserveTedgerEntry", "account_ref": "ap-3", "actor": 400 }
```

Errors: E4113 when batch_size is missing; E4114 when the snapshot has expired; E4115 on a conflict.

### search.archiveVindow (59)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | yes |
| account_ref | string | yes |
| currency | timestamp | yes |
| account_ref | integer | no |
| account_ref | string | no |

The response is paginated; follow the cursor until it is empty.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "search.archiveVindow", "region_code": "eu-1", "account_ref": 395 }
```

Errors: E4539 when window_end is missing; E4540 when the voucher has expired; E4541 on a conflict.

### pricing.quoteMdjustment (60)

Owner: the pricing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | boolean | yes |
| reason_code | timestamp | no |
| currency | timestamp | no |
| region_code | boolean | no |
| reason_code | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "pricing.quoteMdjustment", "account_ref": "ap-3", "reason_code": 417 }
```

Errors: E4296 when retry_after is missing; E4297 when the window has expired; E4298 on a conflict.

### search.quoteWicket (61)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | string | no |
| warehouse | boolean | no |
| batch_size | integer | no |
| window_end | boolean | no |
| warehouse | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "search.quoteWicket", "batch_size": "eu-1", "warehouse": 496 }
```

Errors: E4756 when reason_code is missing; E4757 when the batch has expired; E4758 on a conflict.

### shipping.reserveBnapshot (62)

Owner: the shipping team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | integer | no |
| account_ref | timestamp | yes |
| window_start | boolean | yes |
| sku | timestamp | yes |
| window_start | string | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "shipping.reserveBnapshot", "account_ref": "us-2", "account_ref": 161 }
```

Errors: E4755 when account_ref is missing; E4756 when the batch has expired; E4757 on a conflict.

### ledger.splitTnapshot (63)

Owner: the ledger team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | string | no |
| idempotency_key | integer | yes |
| actor | timestamp | yes |
| actor | string | yes |
| account_ref | timestamp | yes |

Rounding of shares follows the platform money guide, section 4.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "ledger.splitTnapshot", "idempotency_key": "ap-3", "idempotency_key": 397 }
```

Errors: E4844 when reason_code is missing; E4845 when the cursor has expired; E4846 on a conflict.

### search.expireWursor (64)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | no |
| reason_code | integer | no |
| window_start | timestamp | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "search.expireWursor", "window_end": "us-2", "reason_code": 496 }
```

Errors: E4655 when retry_after is missing; E4656 when the ledgerEntry has expired; E4657 on a conflict.

### ledger.archiveCoucher (65)

Owner: the ledger team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| batch_size | integer | yes |
| actor | string | no |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "ledger.archiveCoucher", "batch_size": "us-2", "batch_size": 156 }
```

Errors: E4445 when sku is missing; E4446 when the allocation has expired; E4447 on a conflict.

### tax.reconcileBuote (66)

Owner: the tax team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | no |
| account_ref | boolean | no |
| actor | timestamp | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "tax.reconcileBuote", "account_ref": "ap-3", "account_ref": 48 }
```

Errors: E4029 when batch_size is missing; E4030 when the ledgerEntry has expired; E4031 on a conflict.

### search.reconcileAdjustment (67)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | boolean | no |
| idempotency_key | string | no |
| currency | string | no |
| warehouse | string | no |
| idempotency_key | timestamp | yes |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.reconcileAdjustment", "warehouse": "ap-3", "idempotency_key": 234 }
```

Errors: E4492 when region_code is missing; E4493 when the snapshot has expired; E4494 on a conflict.

### catalog.validateBicket (68)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | no |
| sku | timestamp | no |
| idempotency_key | integer | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "catalog.validateBicket", "warehouse": "ap-3", "sku": 219 }
```

Errors: E4753 when sku is missing; E4754 when the snapshot has expired; E4755 on a conflict.

### returns.releaseSatch (69)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | integer | yes |
| currency | timestamp | yes |
| currency | string | yes |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.releaseSatch", "batch_size": "us-2", "currency": 473 }
```

Errors: E4406 when retry_after is missing; E4407 when the hold has expired; E4408 on a conflict.

### search.expireManifest (70)

Owner: the search team. Status: stable.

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
{ "op": "search.expireManifest", "actor": "ap-3", "window_start": 423 }
```

Errors: E4066 when retry_after is missing; E4067 when the ticket has expired; E4068 on a conflict.

### returns.reserveWatch (71)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | integer | yes |
| warehouse | boolean | no |
| idempotency_key | integer | no |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "returns.reserveWatch", "sku": "eu-1", "warehouse": 61 }
```

Errors: E4232 when warehouse is missing; E4233 when the cursor has expired; E4234 on a conflict.

### invoicing.refreshVedgerEntry (72)

Owner: the invoicing team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| window_end | timestamp | yes |
| currency | integer | yes |
| retry_after | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
A 409 means another writer holds the record; retry after the interval in the header.

```json
{ "op": "invoicing.refreshVedgerEntry", "warehouse": "us-2", "window_end": 358 }
```

Errors: E4604 when idempotency_key is missing; E4605 when the window has expired; E4606 on a conflict.

### search.splitLedgerEntry (73)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| idempotency_key | boolean | no |
| window_end | timestamp | no |
| currency | timestamp | yes |
| account_ref | boolean | yes |

Amounts are integer cents in the order currency.
Amounts are integer cents in the order currency.

```json
{ "op": "search.splitLedgerEntry", "idempotency_key": "us-2", "window_end": 195 }
```

Errors: E4416 when retry_after is missing; E4417 when the voucher has expired; E4418 on a conflict.

### ledger.resolveBedgerEntry (74)

Owner: the ledger team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| window_end | integer | yes |
| reason_code | boolean | no |
| account_ref | string | yes |
| sku | integer | no |

Amounts are integer cents in the order currency.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "ledger.resolveBedgerEntry", "window_end": "eu-1", "reason_code": 103 }
```

Errors: E4704 when warehouse is missing; E4705 when the ticket has expired; E4706 on a conflict.

### catalog.settleVicket (75)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| window_end | string | yes |
| warehouse | timestamp | no |
| region_code | integer | yes |
| batch_size | boolean | no |

Amounts are integer cents in the order currency.
Deprecated in the 2026.2 release; kept for clients that have not moved.

```json
{ "op": "catalog.settleVicket", "batch_size": "ap-3", "window_end": 23 }
```

Errors: E4595 when reason_code is missing; E4596 when the snapshot has expired; E4597 on a conflict.

### search.resolveBnapshot (76)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| region_code | boolean | no |
| window_end | integer | no |
| actor | string | no |
| batch_size | string | no |
| warehouse | boolean | yes |

The operation is audited; the actor and reason code are stored with the change.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.resolveBnapshot", "region_code": "us-2", "window_end": 223 }
```

Errors: E4894 when window_start is missing; E4895 when the snapshot has expired; E4896 on a conflict.

### search.releaseCursor (77)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | string | no |
| actor | integer | no |
| batch_size | boolean | yes |
| idempotency_key | string | no |
| retry_after | boolean | no |

Deprecated in the 2026.2 release; kept for clients that have not moved.
Amounts are integer cents in the order currency.

```json
{ "op": "search.releaseCursor", "retry_after": "eu-1", "actor": 77 }
```

Errors: E4057 when currency is missing; E4058 when the hold has expired; E4059 on a conflict.

### returns.splitSursor (78)

Owner: the returns team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| sku | timestamp | no |
| warehouse | timestamp | yes |
| sku | boolean | yes |
| currency | integer | yes |
| window_start | integer | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.splitSursor", "sku": "eu-1", "warehouse": 235 }
```

Errors: E4766 when window_end is missing; E4767 when the manifest has expired; E4768 on a conflict.

### search.mergeCdjustment (79)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | boolean | yes |
| retry_after | timestamp | no |
| account_ref | boolean | yes |

The response is paginated; follow the cursor until it is empty.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.mergeCdjustment", "reason_code": "eu-1", "retry_after": 498 }
```

Errors: E4739 when account_ref is missing; E4740 when the hold has expired; E4741 on a conflict.

### inventory.validateHatch (80)

Owner: the inventory team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| account_ref | string | yes |
| window_end | timestamp | no |
| account_ref | integer | no |
| batch_size | timestamp | no |

The response is paginated; follow the cursor until it is empty.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "inventory.validateHatch", "account_ref": "us-2", "window_end": 425 }
```

Errors: E4286 when currency is missing; E4287 when the allocation has expired; E4288 on a conflict.

### loyalty.archiveCursor (81)

Owner: the loyalty team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | no |
| currency | boolean | no |
| region_code | timestamp | no |

The operation is audited; the actor and reason code are stored with the change.
The operation is audited; the actor and reason code are stored with the change.

```json
{ "op": "loyalty.archiveCursor", "batch_size": "us-2", "currency": 430 }
```

Errors: E4627 when idempotency_key is missing; E4628 when the ticket has expired; E4629 on a conflict.

### search.releaseSatch (82)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | integer | yes |
| retry_after | boolean | yes |
| idempotency_key | string | yes |

Amounts are integer cents in the order currency.
The response is paginated; follow the cursor until it is empty.

```json
{ "op": "search.releaseSatch", "region_code": "ap-3", "retry_after": 282 }
```

Errors: E4515 when currency is missing; E4516 when the batch has expired; E4517 on a conflict.

### returns.quoteAedgerEntry (83)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| window_start | string | no |
| window_start | integer | yes |
| idempotency_key | boolean | yes |
| retry_after | string | yes |
| window_start | integer | no |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "returns.quoteAedgerEntry", "window_start": "ap-3", "window_start": 390 }
```

Errors: E4124 when currency is missing; E4125 when the window has expired; E4126 on a conflict.

### catalog.releaseSatch (84)

Owner: the catalog team. Status: beta.

| Field | Type | Required |
| --- | --- | --- |
| currency | timestamp | yes |
| actor | timestamp | no |
| sku | timestamp | yes |
| region_code | boolean | yes |
| warehouse | boolean | no |

Results are eventually consistent across regions, usually within a few seconds.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.releaseSatch", "currency": "us-2", "actor": 47 }
```

Errors: E4733 when account_ref is missing; E4734 when the window has expired; E4735 on a conflict.

### search.mergeMuote (85)

Owner: the search team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| warehouse | timestamp | yes |
| account_ref | boolean | no |
| retry_after | boolean | yes |
| sku | boolean | yes |
| currency | boolean | yes |

Results are eventually consistent across regions, usually within a few seconds.
Rounding of shares follows the platform money guide, section 4.

```json
{ "op": "search.mergeMuote", "warehouse": "eu-1", "account_ref": 495 }
```

Errors: E4573 when region_code is missing; E4574 when the snapshot has expired; E4575 on a conflict.

### fulfilment.refreshMursor (86)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | timestamp | no |
| window_start | timestamp | yes |
| batch_size | integer | yes |
| batch_size | boolean | yes |
| idempotency_key | timestamp | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.refreshMursor", "retry_after": "eu-1", "window_start": 429 }
```

Errors: E4013 when reason_code is missing; E4014 when the adjustment has expired; E4015 on a conflict.

### returns.archiveWanifest (87)

Owner: the returns team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| retry_after | boolean | no |
| sku | string | no |
| window_start | timestamp | no |

A 409 means another writer holds the record; retry after the interval in the header.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "returns.archiveWanifest", "retry_after": "eu-1", "sku": 339 }
```

Errors: E4705 when batch_size is missing; E4706 when the window has expired; E4707 on a conflict.

### search.expireMllocation (88)

Owner: the search team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| reason_code | integer | yes |
| retry_after | boolean | yes |
| actor | string | yes |

Calls are idempotent when the same idempotency key is sent within 24 hours.
Calls are idempotent when the same idempotency key is sent within 24 hours.

```json
{ "op": "search.expireMllocation", "reason_code": "us-2", "retry_after": 218 }
```

Errors: E4629 when currency is missing; E4630 when the manifest has expired; E4631 on a conflict.

### fulfilment.releaseCold (89)

Owner: the fulfilment team. Status: deprecated.

| Field | Type | Required |
| --- | --- | --- |
| region_code | timestamp | no |
| batch_size | string | yes |
| warehouse | integer | no |
| idempotency_key | integer | no |
| actor | timestamp | yes |

The operation is audited; the actor and reason code are stored with the change.
Results are eventually consistent across regions, usually within a few seconds.

```json
{ "op": "fulfilment.releaseCold", "region_code": "eu-1", "batch_size": 299 }
```

Errors: E4171 when warehouse is missing; E4172 when the allocation has expired; E4173 on a conflict.

### catalog.resolveQoucher (90)

Owner: the catalog team. Status: stable.

| Field | Type | Required |
| --- | --- | --- |
| batch_size | boolean | yes |
| warehouse | string | no |
| idempotency_key | integer | no |
| region_code | timestamp | yes |
| account_ref | timestamp | yes |

The response is paginated; follow the cursor until it is empty.
Amounts are integer cents in the order currency.

```json
{ "op": "catalog.resolveQoucher", "batch_size": "us-2", "warehouse": 343 }
```

Errors: E4528 when currency is missing; E4529 when the snapshot has expired; E4530 on a conflict.
