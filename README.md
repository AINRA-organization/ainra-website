# The website of AINRA, finished pages

This repository holds the finished pages of [ainra.org](https://ainra.org). A program makes them from the main repository,
[AINRA-organization/ainra](https://github.com/AINRA-organization/ainra), in the folder `site/`. Nothing is changed here by hand, so
please open issues and changes there.

- Every push here puts the pages online. The host needs no build step.
- The pages load no fonts, scripts or trackers from anybody else. One page shows a talk from YouTube, and only after you press play.

To make the pages again, run this in the main repository:

```sh
bash tools/export-site.sh    # builds site/ and pushes it here
```
