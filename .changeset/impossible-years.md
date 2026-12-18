---
"patent-splitter": patch
---

Report dates with a year outside 1976-2099 as invalid: `date` is `null`, with a warning. Two 1970s grants (US3936597 and US4030324) had dates such as `9176-02-03`.
