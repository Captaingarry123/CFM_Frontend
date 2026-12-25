# Suppliers

The one list of companies the client buys from, on the new backend (`/api/v2/suppliers`).

- `SuppliersScreen`: the list, for the Purchasing portal. Purchasing changes and merges entries.
- `fields.jsx`: `SupplierPicker` for any form that needs a supplier. It returns an entry (send its `id`), or `null` for "Not chosen yet". A supplier that is not on the list can be added on the spot.
- `supplierRules.js`: countries, what a form still needs, and the question about double entries. It has the tests.

Nobody sets a status here. It changes when Risk & Compliance decides on a screening, and the server starts one for every new entry and for every new name, country or registration number.
A suspended or blacklisted supplier cannot be chosen, and a request with it cannot be approved.
