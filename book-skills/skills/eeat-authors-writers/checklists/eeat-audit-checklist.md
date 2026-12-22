# E-E-A-T audit checklist (per site, then per article)

## Site level
- [ ] Every bylined author is in `worksheets/author-inventory.csv`
- [ ] Every credential claim has a source; unverified = `UNCONFIRMED`, unpublished
- [ ] One author page per author: name, photo, role, credentials, topics, articles, profiles
- [ ] About / editorial policy / corrections policy / contact pages exist and are linked
- [ ] Departed authors' pages still tell the truth (no implied current role)

## Article level (sample: all high-YMYL + 20 others)
- [ ] Byline present, real name, links to author page
- [ ] Author qualified for this topic's YMYL risk — or named qualified reviewer
- [ ] Reviewer actually reviewed: scope + date recorded
- [ ] Publish date and last-reviewed date visible and honest
- [ ] Material claims sourced; first-hand experience shown, not asserted
- [ ] Article/Person schema matches what the page visibly states
- [ ] Defects coded (`NO-BYLINE`, `UNQUALIFIED-YMYL`, `NO-REVIEWER`, `STALE-DATE`,
      `UNSOURCED-CLAIM`, `FAKE-EXPERIENCE`, `SCHEMA-LIES`, `ORPHAN-AUTHOR`)
- [ ] Every defect has a fix owner and due date; queue ordered by risk

## Never
- [ ] No invented credential, reviewer, photo identity or experience
- [ ] No "reviewed by" without a dated, scoped, real review
- [ ] No single invented "E-E-A-T score" in reports — defect counts by code
