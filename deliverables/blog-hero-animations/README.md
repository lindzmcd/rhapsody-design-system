# Animated blog heroes

Wordless animated heroes for rhapsody.health blog posts. Navy ground with the
Aurora glow (the one light device) and line art in the feature-image motif
vocabulary. Motion follows the **Light devices** card: a 24s seamless loop,
slow ease-in-out, transform and opacity only, no flashing.

A 4:1 band at 2800×700, so the hero sets the tone without pushing the article
down the page.

| File | Use |
|---|---|
| `rhapsody-blog-hero-ai-governance.html` | The master. Self-contained, no webfonts, scales to any container width, and honors `prefers-reduced-motion`. Use this on the site where you can. |
| `rhapsody-blog-hero-ai-governance.webm` | 2800×700, 24s, 293 KB. First choice where the CMS wants a video. |
| `rhapsody-blog-hero-ai-governance.mp4` | Same, H.264, 818 KB. Safari and older fallback. |
| `rhapsody-blog-hero-ai-governance-poster.png` | 2800×700 still. Video poster, reduced-motion fallback, and any surface that can't take motion. |

Both videos are exactly 24.000s / 720 frames, so they loop without a jump.
Autoplay them muted, looped, and `playsinline`.

## AI governance hero

For "The CIO's Guide to AI Governance and Automation in Healthcare."
The loop is a before-and-after. It says what the post says, without a word of
copy: the policy exists, but it can't be enforced without visibility and
control over which AI agents are reaching the data. Then it can.

**Before (0–8s). Policy on paper.**
The policy layer is a faint dashed outline, present but not holding anything.
Two of the four callers are ghosted back to 20% — the agents nobody has
visibility into. Every lane runs straight through to the data store and
unverified traffic (light blue) floods across it unchecked, four at a time, in
waves. Nothing is inspected, nothing is stopped.

**The turn (8–11s).** The layer solidifies. The two unseen callers come into
view. Traffic stops flooding.

**After (11–22s). Policy enforced at the point of access.**
Requests arrive one at a time. Three reach the layer, clear it, turn teal and
carry on to the data store, each leaving a teal check on the layer. The fourth
is stopped: its lane past the layer is gone, its request hits the wall, recoils,
and it never gets a check. Allowed and blocked are now two different pictures,
not two shades of the same one.

**22–24s** cross-dissolves back to the start, so the loop is seamless.

No red, no cross, no words. Light blue means unverified, teal means verified
and allowed, and a lane that simply isn't there means blocked.

The poster is captured at t=19s, the governed state: three lanes checked
through to the data, the fourth dead-ended at the layer with its request held.

**On the grounded pulse.** The dot-and-ring signature that closes the motifs on
the feature image and the tall SECURE graphic is not in this hero. In a 4:1
band with a full-height data store there is no base to anchor it to, and
floating it beside the store read as a stray broadcast rather than a signature.
The motif closes on the data store instead.

## Re-rendering

```bash
cd deliverables/blog-hero-animations/source
NODE_PATH=/opt/node-tools/node_modules node render-hero.mjs ../rhapsody-blog-hero-ai-governance.html /tmp/frames
```

The script drives the Web Animations timeline rather than recording in real
time, so frame 0 and frame 720 are the same image and the loop is exact. It
writes the 2× poster and a 2× frame sequence, then:

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libvpx-vp9 -crf 36 -b:v 0 -pix_fmt yuv420p -an out.webm
```

```bash
ffmpeg -y -framerate 30 -i /tmp/frames/f%04d.png -c:v libx264 -preset slow -crf 22 -pix_fmt yuv420p -movflags +faststart -an out.mp4
```

Keep a hero loop at or under about 1 MB.
