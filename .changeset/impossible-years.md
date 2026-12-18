---
"patent-splitter": patch
---

Report dates with a year outside 1976-2099 as invalid: `date` is `null`, with a warning. This affects 13 grants from 1976-1980 whose source has a typo in the year, such as `9176-02-03` (US3936597) and `1975-02-03` (US3935657).
