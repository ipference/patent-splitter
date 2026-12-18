# patent-splitter

## 0.0.4

### Patch Changes

- [#7](https://github.com/ipference/patent-splitter/pull/7) [`e2baf99`](https://github.com/ipference/patent-splitter/commit/e2baf99ee83a0e2b47cbd5556fd4bad5810d4caf) - Report dates with a year outside 1976-2099 as invalid: `date` is `null`, with a warning. This affects 13 grants from 1976-1980 whose source has a typo in the year, such as `9176-02-03` (US3936597) and `1975-02-03` (US3935657).

## 0.0.3

### Patch Changes

- [#5](https://github.com/ipference/patent-splitter/pull/5) [`26961da`](https://github.com/ipference/patent-splitter/commit/26961daf455b26e5f8b62ac571e87a58e0d2793c) - Accept several zips in one run, with one manifest. Every zip is checked before anything is written, errors name their zip, a missing zip is a plain error, and the summary line uses singular nouns for one (`1 member`). A zip named only with dots, such as `...zip`, is now an error instead of writing outside its own folder.

## 0.0.2

### Patch Changes

- [`a4b665d`](https://github.com/ipference/patent-splitter/commit/a4b665da9386cce412276e47b0e352bec42e8df5) - Move the repository, homepage, and issue links to `github.com/ipference/patent-splitter`.
