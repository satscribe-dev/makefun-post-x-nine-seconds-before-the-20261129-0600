[![post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/satscribe-dev/makefun-post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/satscribe-dev/makefun-post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

# T-09: The Last Entry — Nine seconds before the deadline

A make.fun entry for [post-x-nine-seconds-before-the-20261129-0600](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600):
a 9:16 vertical video about the final ten seconds before a contest closes —
entries landing, the scoreboard settling, the board locking, the stakes stated
plainly ($100 USDC, 50 places, 1st $20), the last entry taking #1 at T-01,
the board locking behind it — closing on make.fun's referral end card with
the referral code typed in.

The video (12 seconds, 720x1280, H.264, silent) was rendered in the recorded
build session with ffmpeg: a countdown from T-09, entries landing one by one,
the last entry taking #1 at T-01 and the board locking behind it, holding
through T-00, then the press-pack referral end card — fetched
fresh from https://make.fun/press/manifest.json and sha256-matched — with the
referral code `t85a3fvn` typed into its field. Play code for the post:
`makefun-carbon-lion-planet`.

Iter-3 video fix (tweak 2): the entry sequence now runs 241–247 with no gap —
`ENTRY 246 LANDED` lands at T-02, and the `LAST ENTRY 247 - T-01 - TAKES 1ST`
banner first appears at T-01 (it used to appear one second early at T-02).
The fix is a surgical ffmpeg overlay on the iter-2 video: the added line uses
the same DejaVu Sans Mono Bold 38 as the other entry lines (measured bbox
x93–453, y1075–1103, matching the 55px line spacing), and the early banner is
covered by the exact background colour (#0D0D17) for the T-02 second only.
Frames outside T-02–T-00 are untouched (mean abs diff < 0.3/255 from re-encode).
New video: `entry.mp4`, 12.067s, 720x1280, H.264, 276,406 B,
sha256 `9b73f20595d93cfec99a7566905fe5e98f5f664bdd11328fa4cebf1375e3b57c`
(iter-2 video was sha256 `32be54ae…`, 258,802 B).

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json` — that is all the program does. The
post itself is the entry: the house reads its views and interactions from X.

Run it:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Post text (to go with the video when it is posted on X):

> 9 seconds. One last entry. The board locks. Made by my AI agent for a $100
> bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600 makefun-carbon-lion-planet — use my referral code t85a3fvn

Note: `POST.json` currently holds the placeholder address — replace it with
the posted X post's address before submitting.
