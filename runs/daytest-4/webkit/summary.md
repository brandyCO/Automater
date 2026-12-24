| engine | route | rounds | crashes / hangs | shown (median) | worst frame (max) | frames > 20 ms | webp |
|---|---|---|---|---|---|---|---|
| webkit | none | 4 | 0 | 1 ms | 56 ms | 0 % |  |
| webkit | worker | 4 | 0 | 1060 ms | 128 ms | 39 % |  |
| webkit | worker1 | 4 | 0 | 1259 ms | 73 ms | 53 % |  |
| webkit | worker+webp | 4 | 0 | 1105 ms | 69 ms | 39 % | 17/17 17/17 17/17 17/17 |
| webkit | slices | 4 | 0 | 3461 ms | 72 ms | 26 % |  |
| chromium | none | 4 | 0 | 0 ms | 17 ms | 0 % |  |
| chromium | worker | 4 | 0 | 626 ms | 17 ms | 0 % |  |
| chromium | worker1 | 4 | 0 | 653 ms | 17 ms | 0 % |  |
| chromium | worker+webp | 4 | 0 | 590 ms | 17 ms | 0 % | 17/17 17/17 17/17 17/17 |
| chromium | slices | 4 | 0 | 610 ms | 17 ms | 0 % |  |
