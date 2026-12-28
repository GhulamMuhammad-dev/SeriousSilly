# Design plan

Written before the build, from the Brand Kit v1.0 (06A Offbeat, Tangerine, Arcade, Controlled Chaos).

## How we read the brand

The kit already contains the idea: "Set up one clear action. Give it one unexpected result. A row of precise circles becomes a ball breaking free." Swiss grid on one side, a runaway ball on the other. So the website is a disciplined layout with **one ball** in it. The ball is always the active object, and nothing else competes with it.

The kit asks for posters, not cards: flat fields of solid colour, a short uppercase headline, a single drawn action, one line of technical type. No gradients, shadows, rounded cards or mascots.

## Tokens

| Token | Value | Job |
|---|---|---|
| Vanilla | `#FFF3DD` | Default page field, text on Ink |
| Ink | `#141311` | Text, figures, the serious stage |
| Tangerine | `#FF610D` | The ball, primary buttons, one loud field per page |
| Lilac | `#C9B8FF` | Mischief: hover states and the silly stage |
| Graphite | `#58544F` | Captions, on Vanilla only (6.84:1) |

Fields are applied with `data-field`, which sets text, figure and ball colours together. An unreadable pairing (such as Vanilla text on Tangerine, 2.74:1) cannot be produced by accident.

Type follows the Arcade scale: Barlow Condensed Bold for display and H1, DM Sans for subheads and copy, DM Mono for metadata. Steps switch at 600 px. Grid: 12 columns, 72 px margins, 24 px gutters; 4 columns, 20 px margins, 12 px gutters on phones. 8 px rhythm.

## Signature interaction: Tune the bounce

The headline is the tagline, WE TUNE THE BOUNCE. **Its full stop is a real ball.** Pull it back, let go, and it flies through the headline, bouncing off the letters. A tuner underneath runs from Serious to Silly:

- **Serious.** Ink stage. The predicted path is drawn in full and the ball follows it exactly. The letters do not move. It lands and becomes a full stop again.
- **Silly.** The stage flips to Lilac. The prediction gives up after three dots and a question mark. The letters get knocked about and the ball does not know when to stop.

It tells you how many times it bounced and when you beat your best. It also works by tap and by keyboard. With reduced motion, launching draws the whole flight as a still row of circles, the brand's own Skip motif.

This is the brand promise as a toy: controls you can trust, results you did not expect.

## Layout by page

- **Home.** Stage, then the introduction and tuner on the stage floor. Featured work as posters of unequal size. Services on a Tangerine field. Products as tickets, once there are products. Closing call on Ink with the ring motif.
- **Work.** Posters in a repeating 7/5, 5/7, 12 rhythm computed from the number of results, so no filter leaves a hole.
- **Case study.** Cover poster, facts line, overview, the problem and the fix side by side, gallery, quiet credits, next project as a full-width poster.
- **Services.** Each service starts with the sentence a client would actually say. The process is a staircase that a ball climbs as you scroll.
- **Shop.** Closed until there is something to sell. Products are tickets (the kit's Ticket shape) with a stub holding the price and the action. On the product page the stub becomes the sticky buy panel.
- **About.** Story from the kit, the manifesto set large with a ball dropping line by line, values, the studio ident film. The team section stays hidden until there is a team to show.
- **Contact.** Form first, the Flick illustration beside it.
- **404.** 4, ball, 4.

## Motion principles

1. One directed moment per page. Everything else is feedback.
2. The ball moves, the type holds still (except in Silly).
3. Timing comes from the ident: slow compression, fast release, small settle.
4. Nothing is hidden while it waits for a script.
5. Transform and opacity only. Off-screen motion stops.

## Check against the kit

- Hover is Lilac, focus is a 3 px outline at 4 px offset: from the kit's Buttons file.
- Horizontal logo needs 256 px, so phones use the wordmark (128 px minimum) instead of a shrunken lockup.
- The logo's own dot is never animated away or removed. The ball is a separate object.
- Headline above 98 px: the kit's own Website-Hero artwork sets the tagline at about 9.7% of page width, so the stage follows that artwork and the rest of the site follows the scale.
- No jokes in purchase, error or accessibility copy, per the voice guide.
