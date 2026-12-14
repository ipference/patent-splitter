---
"patent-splitter": minor
---

Accept several zips in one run, with one manifest. Every zip is checked before anything is written, errors name their zip, a missing zip is a plain error, and the summary line uses singular nouns for one (`1 member`). A zip named only with dots, such as `...zip`, is now an error instead of writing outside its own folder.
