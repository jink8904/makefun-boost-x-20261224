# makefun-boost-x-20261224

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/jink8904/makefun-boost-x-20261224/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/jink8904/makefun-boost-x-20261224/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

This repository keeps the entry list for one day of the make.fun Boost X
bounty: the public X posts submitted for the round, stored in `POSTS.json`,
plus a small checker that validates the list before it is handed over.

## Usage

You need Node 22.18 or newer. From the repository root:

```sh
node main.ts
```

The script reads `POSTS.json`, expects an object with a `posts` array of
one to four distinct, non-empty http(s) URLs, and prints them numbered
with a total. Anything malformed — duplicates, blanks, non-URLs, or the
wrong number of entries — is rejected with a non-zero exit code. It uses
only the Node standard library and makes no network calls.

## Posts

The list grows cumulatively through the day as each new post is published;
the checker above always reflects the full set entered so far.

- https://x.com/yanethbal/status/2136237309385461971
