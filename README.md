# Vetrule test cases

These are the test cases behind [Vetrule](https://vetrule.com), a calculator for veterinary teams. The
iPhone app and the calculators on vetrule.com are both checked against these files: every case gives the
inputs, the expected result, and where the expected result comes from.

Vetrule never suggests a dose. A dose in these files is a test input, the kind of order a vet writes; it is
not a recommendation.

How the cases are made and used: [How we check the numbers](https://vetrule.com/how-we-check/).
Every formula with its source: [Formulas and sources](https://vetrule.com/formulas/).

## Files

One file per calculator. `formulaVersion` changes when a formula changes; a case is valid for the version
in its file.

| File | Calculator | formulaVersion | Cases |
|---|---|---|---|
| `bsa.json` | bsa | 1 | 87 |
| `cat-age.json` | cat-age | 1 | 22 |
| `cri-bag.json` | cri-bag | 1 | 30 |
| `diet.json` | diet | 1 | 7 |
| `dilution.json` | dilution | 1 | 15 |
| `dose-cri.json` | dose-cri | 1 | 8 |
| `due-date.json` | due-date | 1 | 11 |
| `energy.json` | energy | 1 | 7 |
| `fluids.json` | fluids | 1 | 8 |
| `iris.json` | iris-ckd-staging | 1 | 79 |
| `osmolality.json` | osmolality | 1 | 10 |
| `potassium.json` | potassium | 1 | 19 |
| `shock-bolus.json` | shock-bolus | 1 | 5 |
| `transfusion.json` | transfusion | 1 | 13 |
| `units.json` | units | 1 | 10 |

## What a case looks like

```json
{
  "id": "aaha2021-box1-dog-4.5kg-neutered",
  "source": { "title": "AAHA 2021 Nutrition and Weight Management Guidelines, Box 1 (...)", "url": "https://..." },
  "input": { "species": "dog", "weightKg": 4.5, "factor": 1.4 },
  "expected": { "rerKcal": 216, "derKcal": 302 },
  "tolerance": { "rerKcal": 1, "derKcal": 1 },
  "note": "..."
}
```

- `source` says where the expected result comes from: a published worked example or table, a product
  label, or "Hand calculation" / "Vetrule rule" for a case we worked by hand or a rule Vetrule applies
  (such as a weight range). A `url` of `null` means there is no public page for it.
- `note`, where present, shows the arithmetic, or why a published example differs (for example a source
  that rounds an intermediate step).
- Cases under `errorCases` or `refusals` expect the calculator to refuse the input; the field
  `expectedError` or `error` names the reason.

## Comparing results

Use any language: read the JSON, compute the result from `input`, and compare each number in `expected`.

- A case passes when |your result − expected| ≤ `tolerance`. `tolerance` is one number for every field, or
  one per field.
- `cat-age.json`, `diet.json`, `due-date.json`, `iris.json` and the `dripCases` in `fluids.json` have no
  `tolerance`: their results are whole numbers (years, grams, drops per minute), quarter cans, calendar dates
  and IRIS stages and substages, and are compared exactly.
- Fields named `display…` are the value as the app shows it, after rounding.

`run-example.mjs` does this for two calculators (energy requirement and serum osmolality):

```
node run-example.mjs
```

## Units

The files write micrograms as `µg` (`ugPerKgPerMin` in field values), as the app's code does. The app and
the site show micrograms as mcg, never µg. Rates are per hour.

## License

- Test case files: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (`LICENSE-DATA`). Values quoted
  from published sources are cited in each case and stay under their publishers' terms.
- Code (`run-example.mjs`): MIT (`LICENSE`).

## Reporting a wrong case

Email hello@vetrule.com with the file, the case `id`, and what you expected. Corrections are listed on
[How we check the numbers](https://vetrule.com/how-we-check/).

`SOURCE` names the commit of Vetrule's private repository these files were exported from.
