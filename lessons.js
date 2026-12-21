/* Lightwork — course content
   type: "lesson" | "practice"; track: "camera" | "seeing" | "both"
   Practices: level = "One setting" | "Two settings" | "Full control"
*/
const UNITS = [
  { id: "u1", n: 1, title: "Getting started", blurb: "Meet the camera and learn what makes a photo worth looking at." },
  { id: "u2", n: 2, title: "Light & exposure", blurb: "How a photo gets its brightness, and how to read the light around you." },
  { id: "u3", n: 3, title: "Aperture", blurb: "Control how much is sharp, and melt busy backgrounds away." },
  { id: "u4", n: 4, title: "Shutter speed", blurb: "Freeze a moment or let it flow. Catch the moment that tells the story." },
  { id: "u5", n: 5, title: "ISO", blurb: "Borrow brightness when the light runs out, and know what it costs." },
  { id: "u6", n: 6, title: "Metering & placement", blurb: "Get the brightness you meant, then place your subject with intent." },
  { id: "u7", n: 7, title: "Focus", blurb: "Put sharpness exactly where the viewer should look, and use lines and frames to guide the eye." },
  { id: "u8", n: 8, title: "Colour", blurb: "White balance, Creative Styles and how colour sets the mood." },
  { id: "u9", n: 9, title: "Putting it together", blurb: "Two settings, then full manual. Then change where you stand." },
  { id: "u10", n: 10, title: "Real-world recipes", blurb: "Portraits, action, landscapes and low light, start to finish." },
  { id: "u11", n: 11, title: "Keep growing", blurb: "Review, choose and lightly edit your best work, then keep shooting." }
];

const ITEMS = [
/* ───────────────────────── UNIT 1 ───────────────────────── */
{ id: "meet", unit: "u1", type: "lesson", track: "camera", mins: 8,
  title: "Meet your α57",
  kicker: "A tour of the controls you will use in every lesson",
  body: `
<p>The Sony α57 (SLT-A57) is a 16-megapixel camera with an APS-C sensor and Sony A-mount lenses. Its special trick is the <b>translucent mirror</b>: instead of an optical viewfinder, you look at a tiny screen (an electronic viewfinder) that shows the photo <i>as it will come out</i>. That makes it a brilliant learning camera. When you change a setting, you see the result before you press the shutter.</p>

<h3>The controls that matter</h3>
<table class="set">
<tr><th>Control</th><th>Where</th><th>What it does</th></tr>
<tr><td>Mode dial</td><td>Top left</td><td>Chooses who decides the settings: AUTO, P, A, S, M and scene modes.</td></tr>
<tr><td>Control dial</td><td>Front, just in front of the shutter button</td><td>Changes the main value of the mode you are in (aperture in A, shutter speed in S and M).</td></tr>
<tr><td>Shutter button</td><td>Top right</td><td>Half-press to focus and meter, full press to take the photo.</td></tr>
<tr><td>ISO button</td><td>Top right, behind the shutter</td><td>Opens ISO settings.</td></tr>
<tr><td>± button (also marked AV)</td><td>Top right</td><td>Exposure compensation. In M mode, hold it and turn the control dial to change aperture.</td></tr>
<tr><td>Fn button</td><td>Back</td><td>Quick menu: focus mode, focus area, metering, white balance, DRO, Creative Style, face detection, flash mode.</td></tr>
<tr><td>MENU</td><td>Top left of the back</td><td>Deeper settings: quality, grid lines, peaking, SteadyShot.</td></tr>
<tr><td>DISP</td><td>Top of the control button on the back</td><td>Cycles what the screen shows, including the histogram.</td></tr>
<tr><td>AEL</td><td>Back, top right</td><td>Locks exposure (handy for tricky light, covered in Unit 6).</td></tr>
<tr><td>Focus mode switch</td><td>Front of the body beside the lens (and on some lenses)</td><td>AF (autofocus) or MF (manual focus).</td></tr>
<tr><td>? / Delete button</td><td>Back, bottom right</td><td>While shooting, shows Sony's built-in Shooting Tips. In playback, deletes.</td></tr>
</table>

<div class="callout a57"><b>Set up once, before Lesson 2</b>
<ol>
<li><b>MENU → Quality → Fine.</b> JPEG Fine is perfect while learning. (RAW comes in Unit 11.)</li>
<li><b>MENU → Grid Line → Rule of 3rds Grid.</b> You will use this all the time.</li>
<li><b>MENU → Live View Display → Setting Effect ON.</b> The screen then previews brightness changes. This is the secret weapon for learning.</li>
<li><b>MENU → Auto Review → 2 Sec.</b> You see each shot briefly without being slowed down.</li>
<li><b>MENU → SteadyShot → On.</b> The sensor-shift stabiliser works with every lens.</li>
<li><b>MENU → Peaking Level → Mid.</b> Used later for manual focus.</li>
<li>Format the card in the camera (MENU → Format) after copying off anything you want to keep.</li>
</ol></div>

<h3>Holding it properly</h3>
<p>Sharp photos start with your grip. Right hand wraps the grip with your index finger resting on the shutter. Your <b>left hand goes under the lens</b>, palm up, like holding a tray, not pinching the side. Tuck your elbows into your ribs, put the viewfinder to your eye (a third point of contact), and breathe out gently as you press the shutter. This alone fixes a lot of "blurry" photos.</p>

<h3>Your lens</h3>
<p>Most α57s came with the <b>DT 18–55mm f/3.5–5.6 SAM</b> kit lens. Because the sensor is smaller than full frame, multiply focal lengths by 1.5 to compare with phone or "full-frame" figures: 18mm looks like 27mm (wide), 55mm looks like about 83mm (a flattering portrait length). If you have a different lens, the lessons still work. Just note its numbers.</p>

<div class="callout tip"><b>Shooting Tips are built in.</b> Press the <b>?</b> button while shooting for Sony's own tips. Use it whenever you're curious.</div>
`},

{ id: "goodphoto", unit: "u1", type: "lesson", track: "seeing", mins: 6,
  title: "What makes a good photo?",
  kicker: "The four ingredients that matter more than any setting",
  body: `
<p>Settings make a photo <i>technically</i> right: bright enough, sharp where it should be. They don't make it <i>good</i>. Good photos nearly always have four things working together:</p>
<div class="grid4">
<div class="pill-card"><b>1. A clear subject</b><span>The viewer knows within a second what the photo is about.</span></div>
<div class="pill-card"><b>2. Good light</b><span>Light shapes the subject and sets the mood. Photography literally means "drawing with light".</span></div>
<div class="pill-card"><b>3. Composition</b><span>Where things sit in the frame, and what you leave out.</span></div>
<div class="pill-card"><b>4. A moment</b><span>An expression, a gesture, a shaft of light. Something that won't happen again.</span></div>
</div>

<h3>Ask the one question</h3>
<p>Before you raise the camera, ask: <b>"What is this photo about?"</b> If the answer is "my daughter's grin", everything else in the frame is either helping that grin or competing with it. Most beginner photos fail because they're about "everything I could see". Strong photos are about one thing.</p>

<h3>Subtract, then subtract again</h3>
<p>Painters start with an empty canvas and add. Photographers start with the whole world and take things away. Each time you look through the viewfinder, scan the edges and the background and ask "does this need to be here?" Step closer, change angle, or zoom in until the answer is yes for everything you can see.</p>

<h3>Rules are guides</h3>
<p>Over the course you'll learn "rules" such as thirds, leading lines and symmetry. Think of them as a vocabulary, not a checklist. Composition guides help you decide; they don't decide for you. Learn them well enough that you can break them on purpose.</p>

<div class="callout rule"><b>Remember</b> Subject → light → composition → moment. Settings serve those four, never the other way around.</div>
`},

{ id: "firstwalk", unit: "u1", type: "practice", track: "both", mins: 30, level: "Warm-up",
  title: "First walk: one subject, twenty photos",
  kicker: "Get comfortable with the camera and practise seeing",
  goal: "Hold the camera well, use half-press focusing, and find the strongest version of one subject.",
  setup: ["Mode dial on <b>P</b> (Program). The camera handles exposure; you handle everything else.", "Grid lines on (from Lesson 1).", "Zoom anywhere you like."],
  vary: "Your position. Not the settings.",
  steps: [
    "Pick one ordinary subject nearby: a tree, a letterbox, a coffee cup, the dog.",
    "Take a 'normal' photo from where you're standing. This is your 'before'.",
    "Half-press the shutter and watch the focus point light up. Full-press only when it's green/confirmed.",
    "Shoot it from very close (fill the frame with it).",
    "Shoot it from down low, then from up high.",
    "Shoot it with the light behind you, then beside it, then behind it.",
    "Find an angle where the background is plain (sky, wall, grass).",
    "Take at least 20 photos in total. Move your feet between every few shots.",
    "Check your grip on every shot: left hand under the lens, elbows in."
  ],
  review: [
    "Which photo would you show someone? Why that one?",
    "Compare your favourite with your 'before'. What did you change: distance, angle, light or background?",
    "Were any photos blurry? Note the zoom setting. (We'll fix this in Unit 4.)"
  ]},

/* ───────────────────────── UNIT 2 ───────────────────────── */
{ id: "exposure", unit: "u2", type: "lesson", track: "camera", mins: 9, sim: true,
  title: "Exposure & the triangle",
  kicker: "Three controls, one brightness",
  body: `
<p><b>Exposure</b> is how much light reaches the sensor, and therefore how bright the photo is. Three settings control it, and each has a side effect. That's the whole game:</p>
<table class="set">
<tr><th>Setting</th><th>Lets in more light by…</th><th>Side effect</th></tr>
<tr><td><b>Aperture</b> (f-number)</td><td>Opening the hole in the lens wider (smaller f-number)</td><td>Less of the scene is sharp front-to-back (depth of field)</td></tr>
<tr><td><b>Shutter speed</b></td><td>Keeping the shutter open longer</td><td>Movement blurs (subject or your hands)</td></tr>
<tr><td><b>ISO</b></td><td>Amplifying the signal from the sensor</td><td>More grain/noise, less detail</td></tr>
</table>

<h3>Think in "stops"</h3>
<p>A <b>stop</b> is a doubling or halving of light. Every control works in stops, so they can be traded against each other:</p>
<ul>
<li>Shutter: 1/250 → 1/125 is one stop more light (twice as long).</li>
<li>ISO: 100 → 200 is one stop brighter.</li>
<li>Aperture: f/8 → f/5.6 is one stop more light. The full-stop series is f/2.8, 4, 5.6, 8, 11, 16, 22. (The α57 shows thirds in between, such as f/6.3 and f/7.1.)</li>
</ul>
<p>So <b>f/8, 1/125, ISO 200</b> gives the same brightness as <b>f/5.6, 1/250, ISO 200</b>. You've traded depth of field for a faster shutter. Every photo is a choice of which side effect you want.</p>

<h3>Who decides? The mode dial</h3>
<table class="set">
<tr><th>Mode</th><th>You choose</th><th>Camera chooses</th><th>Use it when</th></tr>
<tr><td><b>AUTO / AUTO+</b></td><td>Nothing</td><td>Everything</td><td>Handing the camera to someone else</td></tr>
<tr><td><b>P</b> Program</td><td>ISO, focus, colour (turn the dial to shift the aperture/shutter pair)</td><td>Aperture + shutter</td><td>Snapshots, learning to compose</td></tr>
<tr><td><b>A</b> Aperture priority</td><td>Aperture</td><td>Shutter speed</td><td>Most of the time: portraits, landscapes, everyday</td></tr>
<tr><td><b>S</b> Shutter priority</td><td>Shutter speed</td><td>Aperture</td><td>Movement: kids, sport, water</td></tr>
<tr><td><b>M</b> Manual</td><td>Both</td><td>Nothing (it shows you a meter)</td><td>Tricky or consistent light, night, flash</td></tr>
</table>

<div class="callout a57"><b>On your α57</b> In P, turning the control dial does <b>Program Shift</b>: it changes the aperture/shutter pair while keeping the same brightness. It's a good way to watch "trading stops" happen live on the screen.</div>

<div class="callout tip"><b>Try it now</b> Open the <a href="#/play">Playground</a> and move one slider at a time. Watch what happens to brightness, background blur, motion and grain.</div>
`},

{ id: "readlight", unit: "u2", type: "lesson", track: "seeing", mins: 8,
  title: "Reading light",
  kicker: "Quality, direction and time of day",
  body: `
<p>The same subject in harsh midday sun and in late-afternoon light can look like two different places. Learning to <i>see</i> light is the fastest way to better photos, faster than any setting.</p>

<h3>Quality: hard or soft</h3>
<ul>
<li><b>Hard light</b> comes from a small, bright source (midday sun, a bare bulb). It makes crisp, dark shadows, squinting eyes and shiny skin. It's great for bold graphic shapes, not so kind to faces.</li>
<li><b>Soft light</b> comes from a big source (an overcast sky, a window with no direct sun, open shade). Shadows have gentle edges. It flatters people and shows detail.</li>
</ul>
<p>The trick: <b>the bigger the light source relative to the subject, the softer it is.</b> A cloud layer turns the sun into a sky-sized softbox.</p>

<h3>Direction</h3>
<table class="set">
<tr><th>Light from…</th><th>Effect</th><th>Good for</th></tr>
<tr><td>Front (sun behind you)</td><td>Even, flat, few shadows</td><td>Clear records, bright colours</td></tr>
<tr><td>Side</td><td>Shape, texture and depth</td><td>Portraits with mood, food, texture, landscapes</td></tr>
<tr><td>Back (sun behind subject)</td><td>Glowing rim around hair, silhouettes, lens flare</td><td>Dreamy portraits, silhouettes, backlit leaves</td></tr>
<tr><td>Top (midday)</td><td>Dark eye sockets, harsh</td><td>Avoid for faces; find shade</td></tr>
</table>

<h3>Time of day</h3>
<ul>
<li><b>Golden hour</b>: roughly the hour after sunrise and the hour before sunset. Low, warm, directional light with long shadows. Check the sunset time and be ready 60 minutes before.</li>
<li><b>Blue hour</b>: about 20–40 minutes after sunset (or before sunrise). Deep blue sky, city lights glowing. Great with a steady surface or tripod.</li>
<li><b>Overcast</b>: a giant softbox. Ideal for portraits and anything with fine detail.</li>
<li><b>Midday sun</b>: hard. Use <b>open shade</b> (the shadow of a building or tree, facing out into open sky) for people.</li>
</ul>

<h3>Window light: the best free studio</h3>
<p>Put a person (or object) beside a window with no direct sun coming through. Turn them about 45° toward the window. The side facing the window glows; the far side falls gently into shadow. Move them closer to the window for softer, brighter light.</p>

<div class="callout rule"><b>Habit to build</b> Before taking a photo, look at the <i>shadows</i>. Where do they fall? Are their edges hard or soft? That tells you everything about the light.</div>
`},

{ id: "lighthunt", unit: "u2", type: "practice", track: "both", mins: 45, level: "Warm-up",
  title: "Light hunt",
  kicker: "Same subject, different light",
  goal: "See how light direction and quality change a photo, while the camera handles exposure.",
  setup: ["Mode <b>P</b>.", "ISO button → <b>AUTO</b>.", "Flash closed (Fn → Flash Mode → Flash Off, or use the Flash Off mode)."],
  vary: "The light: where it comes from and how soft it is.",
  steps: [
    "Choose a subject you can move or walk around: a person, a pot plant, a toy, a piece of fruit.",
    "Front light: shoot with the sun or window behind you.",
    "Side light: move so the light comes from the left or right. Shoot again.",
    "Back light: put the light behind the subject. Notice the rim glow. Shoot again.",
    "Find open shade on a sunny day and photograph a face there, then the same face in direct sun.",
    "Window portrait: person beside a window, angled 45° toward it. Take 5 shots moving them closer to and further from the window.",
    "Bonus: come back at golden hour and repeat the side and back light shots."
  ],
  review: [
    "Put the front, side and back light shots next to each other. Which has the most depth and shape?",
    "Compare the open shade face with the direct sun face: eyes, skin, shadows.",
    "In the window series, what changed as the subject moved closer to the window?"
  ]},

/* ───────────────────────── UNIT 3 ───────────────────────── */
{ id: "aperture", unit: "u3", type: "lesson", track: "camera", mins: 9, sim: true,
  title: "Aperture: how much is sharp",
  kicker: "f-numbers, depth of field and that blurry background",
  body: `
<p>The aperture is an adjustable hole inside the lens, made of blades like the logo of this app. Its size is written as an <b>f-number</b>, and it works backwards:</p>
<div class="scale"><span><b>f/3.5</b> wide open<br>more light<br>shallow focus</span><span class="arrow">⟷</span><span><b>f/16</b> narrow<br>less light<br>deep focus</span></div>

<h3>Depth of field</h3>
<p><b>Depth of field</b> is how much of the scene, from near to far, looks sharp. A small f-number (f/3.5–f/5.6) gives a thin slice of sharpness: the subject is crisp and the background melts. A large f-number (f/8–f/16) keeps much more of the scene sharp.</p>
<p>Aperture isn't the only thing controlling it. You get <b>more background blur</b> when you:</p>
<ol>
<li>use a smaller f-number,</li>
<li>zoom in further (55mm blurs more than 18mm),</li>
<li>get closer to your subject,</li>
<li>put more distance between the subject and the background.</li>
</ol>
<p>With the kit lens, number 2 to 4 matter as much as the f-number. The kit lens's widest aperture is f/3.5 at 18mm, shrinking to f/5.6 at 55mm, so <b>zooming to 55mm, getting close, and pulling your subject away from the wall</b> is how you get a creamy background.</p>

<h3>What to set, and when</h3>
<table class="set">
<tr><th>Situation</th><th>Aperture</th><th>Why</th></tr>
<tr><td>Portrait, single person</td><td>Widest (f/3.5–5.6)</td><td>Separate them from the background</td></tr>
<tr><td>Group of 2–4 people</td><td>f/5.6–f/8</td><td>Everyone's face sharp, even if not in a perfect line</td></tr>
<tr><td>Landscape, travel scene</td><td>f/8–f/11</td><td>Front-to-back sharpness; lenses are sharpest around here</td></tr>
<tr><td>Close-up of a flower or detail</td><td>f/5.6–f/8</td><td>Close distances make depth of field razor-thin</td></tr>
<tr><td>Low light</td><td>Widest</td><td>Let in as much light as possible</td></tr>
</table>

<div class="callout a57"><b>On your α57</b> Turn the mode dial to <b>A</b>. Turn the <b>control dial</b> to change the f-number. The camera picks the shutter speed for you. Keep an eye on it: if the shutter speed drops below about 1/60, you risk blur (Unit 4).</div>

<div class="callout warn"><b>Avoid f/22 and above</b> Very small apertures soften the whole image slightly (diffraction). f/16 is a sensible maximum for landscapes.</div>
`},

{ id: "aperturepractice", unit: "u3", type: "practice", track: "camera", mins: 30, level: "One setting",
  title: "The aperture ladder",
  kicker: "Change only the f-number and watch the background",
  goal: "See depth of field change, with everything else held still.",
  setup: ["Mode dial → <b>A</b>.", "ISO → <b>AUTO</b>.", "Fn → Autofocus Mode → <b>AF-S</b>.", "Fn → AF area → <b>Spot</b> (the centre point). Put it on your subject.", "Zoom to <b>55mm</b> and keep it there."],
  vary: "Aperture only, using the control dial.",
  steps: [
    "Set up a subject 1–2 m away with a background at least 3–5 m behind it: a mug on an outdoor table, a toy on a fence post.",
    "Shoot at the widest aperture (f/5.6 at 55mm).",
    "Shoot at f/8.",
    "Shoot at f/11.",
    "Shoot at f/16.",
    "Don't move. Note how the shutter speed the camera chose got slower each time.",
    "Now stay at the widest aperture and change distance only: move the subject so it's right against the background. Shoot. Then move it far from the background. Shoot.",
    "Repeat the f/5.6 shot at 18mm (step closer so the subject stays the same size)."
  ],
  review: [
    "Line up the four aperture shots. At which f-number did the background become recognisable?",
    "Which mattered more: the f-number, or the distance to the background?",
    "Compare 18mm and 55mm at the widest aperture. Which blurs the background more?",
    "Did any of the f/16 shots get blurry from camera shake? What shutter speed did the camera choose?"
  ]},

{ id: "simplify", unit: "u3", type: "lesson", track: "seeing", mins: 7,
  title: "Simplify: subject and background",
  kicker: "Fill the frame, clean the edges, separate your subject",
  body: `
<p>The background is half of every photo. Most "almost great" photos are ruined by something behind the subject: a bin, a pole growing out of a head, a bright patch of sky pulling the eye away.</p>

<h3>Five ways to clean up a photo</h3>
<ol>
<li><b>Move closer.</b> Fill the frame with your subject. If it's not adding to the photo, leave it out.</li>
<li><b>Change your angle.</b> Step left or right, crouch down, or shoot down from above until there's a plain background behind the subject (sky, grass, a wall, deep shade).</li>
<li><b>Blur it.</b> Use what you learned about aperture: wide f-number, zoom in, subject away from the background.</li>
<li><b>Darken it.</b> Put your subject in light against a background in shadow. The camera exposes for the bright subject and the background falls dark.</li>
<li><b>Check the edges.</b> Before each shot, run your eyes around the border of the frame. Anything cut in half, poking in, or bright at the edge? Recompose.</li>
</ol>

<h3>Separation</h3>
<p>Your subject should stand out from what's behind it in at least one way: <b>sharpness</b> (blurred background), <b>brightness</b> (light subject, dark background or the reverse), or <b>colour</b> (a red coat against green trees). Two out of three is even better.</p>

<h3>Watch for "mergers"</h3>
<p>A merger is when something in the background touches the subject's outline and joins it: a tree trunk growing out of a head, a horizon slicing through someone's neck. Move a step sideways or change height and it disappears.</p>

<div class="callout rule"><b>Habit to build</b> Look at the background <i>first</i>, then put your subject in front of it. Don't find a subject and hope the background works.</div>
`},

{ id: "simplifypractice", unit: "u3", type: "practice", track: "both", mins: 30, level: "One setting",
  title: "Clean backgrounds",
  kicker: "Use aperture and position to isolate a subject",
  goal: "Make one subject stand out cleanly in five different ways.",
  setup: ["Mode <b>A</b>, ISO <b>AUTO</b>, AF-S, AF area <b>Spot</b>.", "Start at the widest aperture."],
  vary: "Aperture (only if needed) plus your position. Nothing else.",
  steps: [
    "Find a subject in a 'messy' place: a flower in a garden bed, a toy in the playroom, a person in the backyard.",
    "Take a quick 'as found' photo.",
    "Fill the frame: walk closer until the subject takes up at least half the picture.",
    "Change angle: find a plain background (sky from low down, grass from above, a fence or wall).",
    "Blur it: 55mm, widest aperture, subject far from the background.",
    "Darken it: put the subject in sunlight with a shaded background behind.",
    "Edge check: before each shot, look around the border and fix anything poking in.",
    "Look for a merger (pole, branch, horizon) and fix it by moving a step."
  ],
  review: [
    "Compare 'as found' with your best version. How many of the five techniques did you combine?",
    "In the 'darken it' shot, did the camera keep the background dark or brighten it?",
    "Which technique felt most natural? That's the one to reach for first."
  ]},

/* ───────────────────────── UNIT 4 ───────────────────────── */
{ id: "shutter", unit: "u4", type: "lesson", track: "camera", mins: 9, sim: true,
  title: "Shutter speed: freeze or flow",
  kicker: "Motion, shake and the handheld rule",
  body: `
<p>Shutter speed is how long the sensor collects light, from 1/4000 of a second up to 30 seconds (plus Bulb) on your α57. It decides how <b>movement</b> looks.</p>

<h3>Two kinds of blur</h3>
<ul>
<li><b>Subject motion</b>: the thing you're photographing moves while the shutter is open. Sometimes you want this (silky water) but usually not (a blurry kid).</li>
<li><b>Camera shake</b>: your hands move. The whole photo is soft, including things that were still.</li>
</ul>

<h3>The handheld rule</h3>
<p>To avoid camera shake, keep your shutter speed at least <b>1 ÷ (focal length × 1.5)</b> on this camera:</p>
<table class="set">
<tr><th>Zoom</th><th>Safe handheld speed</th><th>With SteadyShot (careful)</th></tr>
<tr><td>18mm</td><td>1/30</td><td>about 1/8</td></tr>
<tr><td>35mm</td><td>1/60</td><td>about 1/15</td></tr>
<tr><td>55mm</td><td>1/80–1/100</td><td>about 1/20</td></tr>
</table>
<p>SteadyShot steadies <i>your hands</i>, not the subject. A child running still needs a fast shutter.</p>

<h3>What to set, and when</h3>
<table class="set">
<tr><th>Subject</th><th>Shutter speed</th></tr>
<tr><td>Sport, running kids, dogs playing, birds</td><td>1/500–1/1000+</td></tr>
<tr><td>Walking people, kids playing calmly</td><td>1/250</td></tr>
<tr><td>Still portraits</td><td>1/125</td></tr>
<tr><td>Still subjects handheld</td><td>The handheld rule (1/30–1/100)</td></tr>
<tr><td>Panning (follow a moving subject, blur the background)</td><td>1/30–1/60</td></tr>
<tr><td>Silky waterfall or creek</td><td>1/4–2 sec on a steady surface</td></tr>
<tr><td>Night city, light trails</td><td>2–30 sec on a tripod</td></tr>
</table>

<div class="callout a57"><b>On your α57</b> Mode dial → <b>S</b>. Turn the control dial to set the speed; the camera chooses the aperture. If the aperture number <b>flashes</b>, the camera can't make a good exposure. Slow down the shutter, or raise ISO (next unit).</div>

<div class="callout tip"><b>Burst mode for action</b> Press the <b>Drive</b> button (stacked-frames icon on the control button) → <b>Continuous Advance Hi</b>. Hold the shutter down through the action and pick the best frame later. The Tele-zoom Continuous mode on the mode dial goes even faster but crops the image to about 8 megapixels.</div>
`},

{ id: "shutterpractice", unit: "u4", type: "practice", track: "camera", mins: 40, level: "One setting",
  title: "The shutter ladder",
  kicker: "Change only shutter speed: freeze, blur, then find your limit",
  goal: "Feel the difference between frozen, blurred and shaky, and learn your own handheld limit.",
  setup: ["Mode dial → <b>S</b>.", "ISO → <b>AUTO</b>.", "Fn → Autofocus Mode → <b>AF-A</b> (it switches to tracking if the subject moves).", "AF area → <b>Wide</b>."],
  vary: "Shutter speed only, with the control dial.",
  steps: [
    "Find steady movement: a tap running, a garden sprinkler, kids on a swing, cars on a street.",
    "Shoot at 1/1000.",
    "Shoot at 1/250.",
    "Shoot at 1/60.",
    "Shoot at 1/15 (brace yourself against something).",
    "Panning: at 1/30, follow a moving car, bike or runner smoothly with the camera and press the shutter mid-swing. Keep swinging after the click. Take 10 tries.",
    "Handheld limit test: zoom to 55mm, photograph a still sign or book cover at 1/125, 1/60, 1/30, 1/15 and 1/8. Take 3 at each speed.",
    "Repeat the limit test with SteadyShot turned off (MENU → SteadyShot → Off), then turn it back <b>on</b>."
  ],
  review: [
    "At which speed did the water or movement become fully frozen?",
    "How many panning tries had a sharp subject? Panning is hard; 1 or 2 out of 10 is normal.",
    "Zoom into the handheld test shots. At what speed do <i>you</i> start to get soft photos with SteadyShot on? With it off? Write that number down."
  ]},

{ id: "moment", unit: "u4", type: "lesson", track: "seeing", mins: 7,
  title: "The moment & the story",
  kicker: "Anticipate, wait, and capture what won't happen again",
  body: `
<p>A technically perfect photo of a moment that doesn't matter is forgettable. A slightly soft photo of a real laugh is treasured. The moment is often the reason a photo exists.</p>

<h3>Anticipate, don't react</h3>
<p>If you see the moment, you've usually missed it (your reaction time plus the camera's). So predict it:</p>
<ul>
<li>Watch the activity for a minute before shooting. Kids at play repeat things: the swing reaches the top, the ball goes up, the dog spins.</li>
<li>Pre-focus and pre-compose where the action will happen, then wait.</li>
<li>Half-press to keep focus ready, and fire just <i>before</i> the peak.</li>
<li>Use burst mode for unpredictable moments, then keep only the best frame.</li>
</ul>

<h3>Look for "peak" moments</h3>
<p>The top of a jump. The instant before the candles are blown out. The glance between two people. The split second a wave breaks. Peaks have tension. They make the viewer feel what happens next.</p>

<h3>Tell the story in a set</h3>
<p>For an event or a day out, think like a magazine: one <b>wide</b> shot to show where you are, a <b>medium</b> shot of people doing something, and <b>close-ups</b> of details and faces (hands holding a cone, sandy feet, the ticket stub). Together they tell the story better than any one photo.</p>

<h3>Candid beats posed</h3>
<p>For family photos, the best expressions come <i>between</i> posed shots: right after "say cheese", while someone is laughing at a joke, when they forget you're there. Keep shooting after the pose ends.</p>

<div class="callout rule"><b>Habit to build</b> Stay a little longer. Most people put the camera down a few seconds too early.</div>
`},

{ id: "momentpractice", unit: "u4", type: "practice", track: "both", mins: 45, level: "One setting",
  title: "Catch the peak",
  kicker: "Use a fast shutter and anticipation to freeze a real moment",
  goal: "Capture three peak moments and one three-photo story.",
  setup: ["Mode <b>S</b> at <b>1/500</b>.", "ISO <b>AUTO</b>.", "AF-A or AF-C, AF area <b>Wide</b>.", "Drive → <b>Continuous Advance Hi</b>."],
  vary: "Shutter speed only if needed (1/250 for gentle action, 1/1000 for fast).",
  steps: [
    "Go somewhere with action: the park, the backyard, a beach, bath time.",
    "Watch for one minute first. What repeats?",
    "Pre-compose where the action happens and wait for it.",
    "Fire short bursts (3–5 frames) just before the peak.",
    "Capture: the top of a jump or swing; a laugh; a gesture between two people.",
    "Shoot a 3-photo story of the outing: one wide, one medium, one detail close-up.",
    "After any posed photo, keep shooting for 5 more seconds."
  ],
  review: [
    "In each burst, which frame is the true peak? What was different about it?",
    "Were the faces sharp at 1/500? If not, was it focus or motion?",
    "Does your 3-photo set tell the story without any words?"
  ]},

/* ───────────────────────── UNIT 5 ───────────────────────── */
{ id: "iso", unit: "u5", type: "lesson", track: "camera", mins: 7, sim: true,
  title: "ISO: borrowing brightness",
  kicker: "When to raise it, how far, and what it costs",
  body: `
<p>ISO amplifies the sensor's signal. Doubling ISO doubles the brightness without changing aperture or shutter speed. The cost is <b>noise</b>: a grainy, speckled look, plus some loss of fine detail and colour.</p>

<h3>The rule</h3>
<p><b>Use the lowest ISO that still lets you get the aperture and shutter speed you need.</b> Don't think of high ISO as bad. A slightly grainy, sharp photo is far better than a clean, blurry one.</p>

<h3>How high can the α57 go?</h3>
<table class="set">
<tr><th>ISO</th><th>Quality on the α57</th><th>Typical light</th></tr>
<tr><td>100–400</td><td>Clean</td><td>Daylight, bright shade</td></tr>
<tr><td>800–1600</td><td>Very good</td><td>Overcast, indoors near windows</td></tr>
<tr><td>3200</td><td>Good, slight grain</td><td>Indoors in the evening</td></tr>
<tr><td>6400</td><td>Noticeable grain, fine for phone and social sizes</td><td>Dim rooms, parties</td></tr>
<tr><td>12800–16000</td><td>Heavy grain; emergency use</td><td>Very dark</td></tr>
</table>

<div class="callout a57"><b>On your α57</b> Press the <b>ISO</b> button on top and turn the control dial.
<ul>
<li><b>ISO AUTO</b> picks between 100 and 3200. It's a great default in A and S modes.</li>
<li><b>Multi Frame Noise Reduction</b> (in the ISO menu) fires a quick burst and merges the frames into one cleaner image, up to ISO 25600. It only works for still subjects with a steady hand, and saves JPEG only.</li>
<li><b>MENU → High ISO NR</b>: leave on Normal.</li>
</ul></div>

<h3>Order of moves when it gets dark</h3>
<ol>
<li>Open the aperture as wide as it goes.</li>
<li>Slow the shutter to the slowest speed your subject and hands allow.</li>
<li>Only then raise the ISO.</li>
<li>Still not enough? Find more light (move to the window), or brace the camera on something.</li>
</ol>

<div class="callout tip"><b>Expose brightly</b> Noise is worst in dark areas. A photo shot at ISO 3200 and exposed correctly looks cleaner than one shot at ISO 1600 that's too dark and then brightened on a computer.</div>
`},

{ id: "isopractice", unit: "u5", type: "practice", track: "camera", mins: 25, level: "One setting",
  title: "The ISO ladder",
  kicker: "Hold the aperture still, change ISO, watch the shutter speed",
  goal: "Understand how ISO buys you shutter speed, and see what noise looks like on your camera.",
  setup: ["Mode <b>A</b> at <b>f/5.6</b>.", "AF-S, AF area Spot.", "A still subject in a <b>dim room</b> (evening, lamps on).", "Zoom to 35mm."],
  vary: "ISO only.",
  steps: [
    "Set ISO 100. Take a photo and note the shutter speed the camera chose.",
    "ISO 400. Note the shutter speed.",
    "ISO 1600. Note it.",
    "ISO 3200. Note it.",
    "ISO 6400. Note it.",
    "ISO 12800. Note it.",
    "Finally try Multi Frame Noise Reduction at its top setting.",
    "Write down the lowest ISO that gave you a speed of 1/60 or faster. That's your indoor starting point."
  ],
  review: [
    "Zoom in to 100% on a dark area in each photo. At what ISO does grain become distracting <i>to you</i>?",
    "Which low-ISO shots were blurry from camera shake?",
    "Was the Multi Frame NR shot cleaner than plain ISO 12800?"
  ]},

/* ───────────────────────── UNIT 6 ───────────────────────── */
{ id: "metering", unit: "u6", type: "lesson", track: "camera", mins: 10,
  title: "Metering & exposure compensation",
  kicker: "Why the camera gets fooled, and how to correct it",
  body: `
<p>The camera's light meter measures the scene and tries to make it come out as a <b>middle grey</b> average brightness. Most of the time that's right. But it gets fooled by scenes that are mostly very bright or very dark:</p>
<ul>
<li><b>Snow, white sand, a white wall, a bright sky:</b> the meter makes them grey, so the photo is <b>too dark</b>.</li>
<li><b>A black dog, a dark stage, a night scene:</b> the meter brightens them to grey, so the photo is <b>too bright</b> and washed out.</li>
<li><b>Backlit person:</b> the bright background fools the meter and the face comes out as a dark shape.</li>
</ul>

<h3>Exposure compensation: your brightness dial</h3>
<p>In P, A and S you tell the camera "brighter than you think" or "darker than you think".</p>
<div class="callout a57"><b>On your α57</b> Press the <b>±</b> button on top, turn the control dial, then press again (or half-press the shutter). It's in 1/3 stop steps. With <i>Setting Effect ON</i>, the screen brightens or darkens as you turn. <b>Remember to put it back to 0</b> afterwards.</div>
<table class="set">
<tr><th>Scene</th><th>Try</th></tr>
<tr><td>Beach, snow, white wedding dress</td><td>+0.7 to +1.3</td></tr>
<tr><td>Backlit portrait (no flash)</td><td>+1 to +2</td></tr>
<tr><td>Bright sunset sky (protect the colours)</td><td>−0.7 to −1</td></tr>
<tr><td>Dark subject, black dog, night street</td><td>−0.7 to −1.3</td></tr>
</table>

<h3>Metering modes</h3>
<p>Fn → Metering Mode:</p>
<ul>
<li><b>Multi segment</b> (default): reads 1200 zones and is smart about it. Leave it here most of the time.</li>
<li><b>Center weighted</b>: favours the middle. Predictable for portraits.</li>
<li><b>Spot</b>: reads only a small centre circle. Point it at the face in a backlit scene, or at the bright stage performer.</li>
</ul>

<h3>Lock it: AEL</h3>
<p>Point the centre at the part you want exposed correctly (say, a face), press and hold <b>AEL</b>, then recompose and shoot. The brightness stays locked while you hold it.</p>

<h3>The histogram: the honest judge</h3>
<p>The back screen can lie in sunlight. Press <b>DISP</b> until the histogram shows. It's a graph of brightness: dark on the left, bright on the right.</p>
<ul>
<li>Bunched hard against the <b>right</b> wall: highlights are blown to pure white (lost detail).</li>
<li>Bunched against the <b>left</b> wall: shadows are pure black.</li>
<li>A white scene <i>should</i> sit to the right; a dark scene to the left. There is no "perfect shape".</li>
</ul>

<div class="callout tip"><b>DRO: help for high-contrast scenes</b> Fn → <b>DRO/Auto HDR</b>. <b>DRO Auto</b> lifts dark shadows in bright, contrasty scenes and is a sensible everyday setting. <b>Auto HDR</b> fires three shots and blends them, which works well for still landscapes or rooms with bright windows, but not for movement.</div>
`},

{ id: "meteringpractice", unit: "u6", type: "practice", track: "camera", mins: 30, level: "One setting",
  title: "Fooling the meter",
  kicker: "Change only exposure compensation",
  goal: "Correct the camera when it gets the brightness wrong.",
  setup: ["Mode <b>A</b> at f/8.", "ISO <b>AUTO</b>.", "Metering <b>Multi segment</b>.", "DRO <b>Off</b> for this exercise (so you see the raw effect)."],
  vary: "Exposure compensation (±) only.",
  steps: [
    "Fill the frame with something white (a sheet, a wall, a page). Shoot at 0, +0.7, +1.3. Check which looks truly white.",
    "Fill the frame with something black or dark (a dark jumper, the dog). Shoot at 0, −0.7, −1.3.",
    "Backlit portrait: put someone with a bright sky or window behind them. Shoot at 0, +1, +2.",
    "Now switch metering to <b>Spot</b> (the one change from the setup), put the centre on the face, compensation back to 0, and shoot again.",
    "Sunset or bright sky: shoot at 0 and −1. Which keeps more colour?",
    "Check the histogram on each shot (DISP button in playback).",
    "Finish by setting compensation back to <b>0</b> and metering back to <b>Multi segment</b>."
  ],
  review: [
    "Did 0 make the white wall look grey? Which value fixed it?",
    "For the backlit face, which worked better: +2 compensation or Spot metering?",
    "What happened to the bright sky behind the face as you brightened it? (That's the trade-off.)"
  ]},

{ id: "placement", unit: "u6", type: "lesson", track: "seeing", mins: 8,
  title: "Placement: thirds, balance and space",
  kicker: "Where you put the subject changes how the photo feels",
  body: `
<p>Placing your subject dead centre is natural but often static. Moving it off-centre creates energy and lets the scene around it breathe.</p>

<h3>The rule of thirds</h3>
<p>Imagine the frame split into nine equal boxes by two horizontal and two vertical lines (your grid lines show exactly this). Place important things <b>on the lines</b> or where they <b>cross</b>.</p>
<ul>
<li><b>Portraits:</b> put the nearer eye on or near the top third line.</li>
<li><b>Horizons:</b> put the horizon on the top third (to show more land or sea) or the bottom third (for a dramatic sky). Rarely in the middle.</li>
<li><b>A single small subject</b> (a boat, a tree, a person on a beach): on an intersection, with space around it.</li>
</ul>

<h3>Lead room and looking room</h3>
<p>Give a moving subject or a face <b>space in the direction it's moving or looking</b>. A child running left should be on the right third, running into the space. A person looking out of the frame with no room feels cramped and tense, which you can use on purpose, but it's rarely what you want for family photos.</p>

<h3>Balance</h3>
<p>Think of the frame as a seesaw. A big, bright or colourful element on one side can be balanced by a smaller element on the other. A person on the left third balanced by a tree on the right feels settled.</p>

<h3>Negative space</h3>
<p>Empty space (sky, sea, a plain wall) isn't wasted. A small subject surrounded by lots of space feels calm, lonely or peaceful, and makes the subject stand out even more.</p>

<h3>When to centre</h3>
<p>Break thirds when the scene is <b>symmetrical</b> (reflections, doorways, a road vanishing ahead), or for strong, direct portraits looking straight into the camera. Centring works best when it's a clear decision, not a default.</p>

<div class="callout rule"><b>Habit to build</b> Before you press the shutter, ask: centre or third? Then commit.</div>
`},

{ id: "placementpractice", unit: "u6", type: "practice", track: "both", mins: 30, level: "One setting",
  title: "Thirds, space and balance",
  kicker: "Same subject, different placement",
  goal: "Feel how placement changes the mood of the same photo.",
  setup: ["Mode <b>A</b>, ISO AUTO, grid lines <b>on</b>.", "AF-S with AF area <b>Local</b>: Fn → AF area → Local, then use the control button to move the focus point onto your subject (press the centre AF button first if it doesn't move)."],
  vary: "Only where you place the subject (and the focus point to match).",
  steps: [
    "Horizon: shoot a horizon (beach, park, street) on the top third, middle and bottom third.",
    "Portrait: put someone's eye on the top-left intersection, then top-right. Move the focus point to their eye each time.",
    "Lead room: photograph someone walking or looking to one side: once with space in front of them, once with space behind.",
    "Negative space: make a small subject take up less than a tenth of the frame, surrounded by sky, sand, grass or wall.",
    "Balance: find two elements (person + tree, cup + plate) and place them on opposite thirds.",
    "Symmetry: find one truly symmetrical scene and centre it perfectly."
  ],
  review: [
    "Which horizon position suits which scene? Was the middle ever the best?",
    "How did the 'space behind' version of the walking shot feel compared to 'space in front'?",
    "Which negative space photo feels calmest?"
  ]},

/* ───────────────────────── UNIT 7 ───────────────────────── */
{ id: "focus", unit: "u7", type: "lesson", track: "camera", mins: 10,
  title: "Focus: sharp where it matters",
  kicker: "Focus modes, focus areas, manual focus and peaking",
  body: `
<p>A slightly dark photo can be saved. A photo focused on the wrong thing can't. Viewers look at the sharpest part of the image first, so focus is how you tell them where to look.</p>

<h3>Focus mode: how the camera focuses</h3>
<p>Fn → Autofocus Mode:</p>
<table class="set">
<tr><th>Mode</th><th>What it does</th><th>Use for</th></tr>
<tr><td><b>AF-S</b> Single</td><td>Focuses once on half-press and locks</td><td>Still subjects, portraits, landscapes, focus-and-recompose</td></tr>
<tr><td><b>AF-C</b> Continuous</td><td>Keeps refocusing while you hold half-press</td><td>Anything moving: kids, pets, sport</td></tr>
<tr><td><b>AF-A</b> Automatic</td><td>Starts as AF-S, switches to AF-C if the subject moves</td><td>General use when you're not sure</td></tr>
</table>

<h3>Focus area: where it focuses</h3>
<p>Fn → AF area. The α57 has 15 focus points:</p>
<ul>
<li><b>Wide</b>: the camera picks from all 15. Easy, but it often picks the nearest or most contrasty thing, which isn't always your subject.</li>
<li><b>Zone</b>: you choose a group of points, and the camera picks within it.</li>
<li><b>Spot</b>: the centre point only. Most reliable; it's also one of the camera's 3 extra-accurate "cross" points.</li>
<li><b>Local</b>: you move a single point around with the control button. Most precise.</li>
</ul>

<h3>Focus and recompose</h3>
<p>With <b>AF-S + Spot</b>: put the centre point on the subject's eye, half-press and hold, then move the camera to your chosen composition and press fully. Fast and accurate for still subjects. At very wide apertures and close distances, use Local instead, because tilting the camera can shift the focus slightly.</p>

<h3>Faces and eyes</h3>
<p><b>Fn → Face Detection → On</b> makes the camera find faces and prioritise them. For portraits, the <b>nearer eye</b> must be sharp. If it isn't, the photo will feel "off" even when everything else is right.</p>

<h3>Manual focus and peaking</h3>
<p>Flip the focus switch to <b>MF</b> (on the body, and on the lens if it has a switch). Turn the focus ring. With <b>Peaking</b> on, edges that are in focus glow in colour (MENU → Peaking Color to choose red, yellow or white). Use the <b>Focus Magnifier</b> to zoom in on the screen for critical focus. Use MF when autofocus hunts: through glass, very close-ups, low light, or scenes with no contrast.</p>

<div class="callout warn"><b>The kit lens switch</b> The SAM kit lens has its own AF/MF switch. If autofocus suddenly "stops working", check both switches.</div>

<div class="callout tip"><b>Self-timer for sharpness</b> Drive → Self-timer 2 sec. When the camera is on a tripod or wall, this removes the shake from pressing the button.</div>
`},

{ id: "focuspractice", unit: "u7", type: "practice", track: "camera", mins: 40, level: "One setting",
  title: "Focus drills",
  kicker: "One focus setting at a time",
  goal: "Know which focus setting to reach for, and nail focus on eyes and moving subjects.",
  setup: ["Mode <b>A</b> at the <b>widest aperture</b> and <b>55mm</b> (shallow depth of field shows focus mistakes clearly).", "ISO AUTO."],
  vary: "One focus setting per drill. Change nothing else.",
  steps: [
    "Drill 1, AF area <b>Wide</b> vs <b>Spot</b> (AF-S): line up three objects at different distances. Shoot with Wide and see which it picks. Then use Spot to choose each one in turn.",
    "Drill 2, <b>Focus and recompose</b> (AF-S, Spot): photograph a face with the eye on a third line. Lock on the eye, recompose, shoot. 5 tries.",
    "Drill 3, <b>Local</b> point (AF-S): same portrait, but move the point onto the eye instead of recomposing. Compare.",
    "Drill 4, <b>AF-S vs AF-C</b> (AF area Wide, and Mode S at 1/500 for this drill only): someone walks or runs toward you. 5 shots in AF-S, 5 in AF-C.",
    "Drill 5, <b>Manual focus with peaking</b>: switch to MF and focus on a flower or the texture of bark, using peaking and the Focus Magnifier.",
    "Return the focus switch to <b>AF</b> when finished."
  ],
  review: [
    "In Drill 1, what did Wide choose? Was it what you wanted?",
    "In Drills 2 vs 3, which gave sharper eyes, and which was faster?",
    "In Drill 4, how many AF-C shots were sharp compared with AF-S?",
    "Which drill do you want to repeat? Repeat it."
  ]},

{ id: "lines", unit: "u7", type: "lesson", track: "seeing", mins: 8,
  title: "Lines, frames & patterns",
  kicker: "Guide the viewer's eye through the photo",
  body: `
<p>The eye follows lines, enters through openings and is drawn to patterns, especially when a pattern is broken. Use these to steer the viewer to your subject.</p>

<h3>Leading lines</h3>
<p>Paths, roads, fences, railings, shorelines, rows of trees and even shadows draw the eye into the image. They don't have to be straight or continuous. A winding path or boardwalk slats do the job. Make sure they lead <b>to</b> something: your subject, not out of the frame.</p>
<ul>
<li>Get low and close to the line so it starts near the bottom corner of the frame.</li>
<li>Use a wide focal length (18mm) to stretch lines and exaggerate depth.</li>
</ul>

<h3>Diagonals</h3>
<p>Horizontal lines feel calm. Vertical lines feel strong and still. <b>Diagonal</b> lines feel dynamic and full of movement. Tilting the composition so a line runs corner to corner adds energy. (Tilting the whole camera so the horizon is crooked usually just looks like a mistake. Keep horizons level.)</p>

<h3>Frames within the frame</h3>
<p>Shoot through a doorway, window, arch, gap in the trees or even between two people's shoulders. The frame wraps the subject, adds depth and tells the viewer exactly where to look.</p>

<h3>Patterns, repetition and breaking them</h3>
<p>Rows of chairs, tiles, waves or stacked cups make satisfying photos. They become <b>great</b> when something breaks the pattern: one red umbrella among black ones, one child looking the other way.</p>

<h3>The rule of odds</h3>
<p>Groups of three (or five) usually feel more natural than pairs or fours. With an odd number, the eye settles on the middle one and the group feels complete. Handy when arranging food, flowers or objects.</p>

<h3>Symmetry and reflections</h3>
<p>Puddles, still water, windows and polished floors make perfect reflections. For symmetry, centre exactly and keep everything straight. Small misalignment looks accidental.</p>

<div class="callout rule"><b>Habit to build</b> When you arrive somewhere, look for the lines first. Then put your subject where they lead.</div>
`},

{ id: "linespractice", unit: "u7", type: "practice", track: "both", mins: 40, level: "One setting",
  title: "Lines & frames walk",
  kicker: "A walk looking only for structure",
  goal: "Find and use five kinds of visual structure.",
  setup: ["Mode <b>A</b> at <b>f/8</b> (plenty of depth for lines that run into the distance).", "ISO AUTO, AF-S, AF area <b>Local</b>.", "Zoom anywhere; try 18mm for lines."],
  vary: "Focus point position only. Put it on the subject the lines lead to.",
  steps: [
    "Leading line: a path, fence or shoreline that leads to a subject. Get low so it starts in a bottom corner.",
    "Diagonal: a line or shadow running corner to corner.",
    "Frame within a frame: shoot through a doorway, window, arch or foliage.",
    "Pattern: fill the frame with repetition.",
    "Broken pattern: find (or create) one thing that breaks it.",
    "Odds: arrange three objects and photograph them.",
    "Reflection: a puddle, window or still water."
  ],
  review: [
    "Do your leading lines lead to something, or out of the frame?",
    "Which structure suited your neighbourhood best?",
    "Did focusing on the subject (not the line) make a difference?"
  ]},

/* ───────────────────────── UNIT 8 ───────────────────────── */
{ id: "colour", unit: "u8", type: "lesson", track: "camera", mins: 9,
  title: "White balance & Creative Style",
  kicker: "Getting colours right, then making them yours",
  body: `
<p>Light has colour. Candles and household lamps are orange, shade is blue, midday sun is fairly neutral. Your eyes adjust automatically; the camera needs <b>white balance (WB)</b> to make white look white.</p>

<h3>Colour temperature in Kelvin</h3>
<div class="kelvin"><span style="--c:#ff9b3d">2700K<br>lamps</span><span style="--c:#ffc27a">3500K<br>sunrise</span><span style="--c:#fff3de">5500K<br>sun</span><span style="--c:#dfe9ff">6500K<br>cloud</span><span style="--c:#a9c4ff">7500K+<br>shade</span></div>

<h3>Your α57's options (Fn → White Balance)</h3>
<table class="set">
<tr><th>Setting</th><th>Use when</th></tr>
<tr><td><b>Auto WB</b></td><td>Most of the time outdoors. Very good in daylight.</td></tr>
<tr><td><b>Daylight</b></td><td>Sunsets and golden hour: keeps the warm glow (Auto often "corrects" it away).</td></tr>
<tr><td><b>Shade / Cloudy</b></td><td>Open shade or overcast: warms up the blue cast, flattering for skin.</td></tr>
<tr><td><b>Incandescent</b></td><td>Indoor lamps: removes the orange.</td></tr>
<tr><td><b>Fluor.</b> (4 types)</td><td>Fluorescent tubes; try each to remove the green tint.</td></tr>
<tr><td><b>C.Temp/Filter</b></td><td>Dial in a Kelvin value directly (2500–9900K).</td></tr>
<tr><td><b>Custom</b></td><td>Photograph a white or grey card in the light you're in. Most accurate under mixed or odd light.</td></tr>
</table>
<p>White balance is also a creative tool: set Shade in sunlight for warm, cosy images, or Incandescent outdoors for a cool, blue twilight.</p>

<h3>Creative Style: the look of your JPEGs</h3>
<p>Fn → Creative Style. Choose <b>Standard, Vivid, Portrait, Landscape, Sunset</b> or <b>B/W</b>, then fine-tune <b>contrast, saturation and sharpness</b> (−3 to +3) with the control button.</p>
<ul>
<li><b>Standard</b>: the everyday default.</li>
<li><b>Portrait</b>: softer, kinder skin tones.</li>
<li><b>Landscape</b>: punchier blues and greens, crisper.</li>
<li><b>B/W</b>: black and white with the preview in black and white. Great for learning to see light and shape.</li>
</ul>
<p>With <i>Setting Effect ON</i> you see each style in the viewfinder before shooting.</p>

<div class="callout tip"><b>Picture Effects</b> (Fn → Picture Effect) such as Toy Camera, Posterisation and Partial Colour are fun, but they're baked into the JPEG. Try them, then go back to Off.</div>
`},

{ id: "colourpractice", unit: "u8", type: "practice", track: "camera", mins: 30, level: "One setting",
  title: "The white balance ladder",
  kicker: "Change only white balance",
  goal: "See how WB changes mood, and learn when Auto gets it wrong.",
  setup: ["Mode <b>A</b>, ISO AUTO, Creative Style <b>Standard</b>.", "Choose a scene with a person or something with white in it."],
  vary: "White balance only.",
  steps: [
    "Outdoors in open shade: shoot with Auto, Daylight, Shade and Cloudy.",
    "Indoors under lamps at night: shoot with Auto, Daylight and Incandescent.",
    "At sunset: shoot with Auto, then Daylight, then Shade.",
    "Use <b>C.Temp</b>: same scene at 3000K, 5500K and 8000K.",
    "Set a <b>Custom</b> WB from a white sheet of paper in tricky indoor light. Compare it with Auto.",
    "Bonus (one more single change): keep WB on Auto and try each Creative Style on the same scene, including B/W.",
    "Reset WB to <b>Auto</b> and Creative Style to <b>Standard</b>."
  ],
  review: [
    "Where did Auto look most accurate? Where did it look wrong?",
    "Which sunset version felt most like being there?",
    "Did the B/W style make you notice light and shape more?"
  ]},

{ id: "mood", unit: "u8", type: "lesson", track: "seeing", mins: 6,
  title: "Colour & mood",
  kicker: "Use colour on purpose",
  body: `
<p>Colour is emotional. Before you notice the subject, you feel the colours.</p>

<h3>Warm and cool</h3>
<p><b>Warm</b> colours (reds, oranges, yellows) feel cosy, energetic and nostalgic. They also come forward in the frame. <b>Cool</b> colours (blues, greens) feel calm, fresh or lonely, and recede. A warm subject on a cool background pops.</p>

<h3>Complementary colours</h3>
<p>Colours opposite each other on the colour wheel (<b>orange & blue, red & green, yellow & purple</b>) look more vivid side by side. A child in a yellow raincoat against a purple-blue wall, or an orange sunset over blue water, has natural punch.</p>

<h3>Harmony</h3>
<p>Photos built from a narrow range of similar colours (all greens and yellows, all soft pastels) feel calm and unified. Sometimes the best colour choice is taking colours <i>away</i>: wait until the bright red car leaves the frame.</p>

<h3>One colour accent</h3>
<p>A small pop of strong colour in a muted scene (red umbrella on a grey street) becomes the subject instantly. Look for it.</p>

<h3>Black and white</h3>
<p>Black and white strips away colour so you see <b>light, shape, texture and expression</b>. It works when colour is distracting, the light is dramatic, or emotion is the point. It won't rescue a flat, dull-light photo. Black and white needs contrast.</p>

<div class="callout rule"><b>Habit to build</b> Name the main colours in the scene before you shoot. Do they work together? Can you remove one?</div>
`},

/* ───────────────────────── UNIT 9 ───────────────────────── */
{ id: "together", unit: "u9", type: "lesson", track: "camera", mins: 11, sim: true,
  title: "Choosing settings: a decision method",
  kicker: "From one setting to all of them, including full manual",
  body: `
<p>You now know what each setting does. The skill now is <b>deciding</b>. Use this order every time.</p>

<h3>The four questions</h3>
<ol class="big">
<li><b>What matters most here: depth or motion?</b><br>Depth (blurry background or everything sharp) → use <b>A</b>. Motion (freeze or blur) → use <b>S</b>.</li>
<li><b>Set that priority value.</b> e.g. f/4 for a portrait, 1/500 for kids running.</li>
<li><b>Check the other value the camera chose.</b> In A, is the shutter fast enough for the subject and your hands? In S, is the aperture flashing?</li>
<li><b>Adjust ISO</b> until both are acceptable. Then fine-tune brightness with ±.</li>
</ol>

<h3>Manual mode on the α57</h3>
<p>M is just doing step 3 yourself. Use it when the light is constant and you want every shot to match (indoors, a sunset, night scenes), or when the meter keeps getting fooled.</p>
<div class="callout a57"><b>Driving M on your α57</b>
<ul>
<li>Mode dial → <b>M</b>.</li>
<li><b>Control dial</b> = shutter speed.</li>
<li>Hold the <b>AV (±) button</b> + turn the control dial = aperture.</li>
<li>Press <b>ISO</b> and pick a fixed value (start at 100 outdoors, 800–1600 indoors).</li>
<li>Watch the <b>MM (Metered Manual) scale</b> at the bottom of the display: 0 is the camera's idea of correct; + is brighter, − is darker. Use it as advice, not a rule.</li>
<li>With Setting Effect ON, the viewfinder shows the brightness you'll get.</li>
</ul></div>

<h3>Sunny 16: a sanity check</h3>
<p>In bright sun, a correct exposure is roughly <b>f/16 at 1/ISO</b> (f/16, 1/125, ISO 100). Each step of cloud or shade adds about a stop. You don't need to use it; it helps you notice when the meter is wrong.</p>

<h3>Exposure-equivalent pairs</h3>
<p>Once you have a good exposure in M, you can trade: open the aperture one stop and speed the shutter one stop. Brightness stays the same; depth and motion change. This is the exposure triangle working for you, not against you.</p>
<table class="set">
<tr><th>Aperture</th><th>Shutter</th><th>Effect</th></tr>
<tr><td>f/4</td><td>1/1000</td><td>Freeze action, blurry background</td></tr>
<tr><td>f/5.6</td><td>1/500</td><td>Balanced</td></tr>
<tr><td>f/8</td><td>1/250</td><td>More depth</td></tr>
<tr><td>f/11</td><td>1/125</td><td>Landscape depth</td></tr>
<tr><td>f/16</td><td>1/60</td><td>Maximum depth, watch for shake</td></tr>
</table>
<p class="muted">All the same brightness at the same ISO.</p>
`},

{ id: "twosettings", unit: "u9", type: "practice", track: "camera", mins: 40, level: "Two settings",
  title: "Two settings at once",
  kicker: "Priority value plus ISO",
  goal: "Hold one creative choice steady and use ISO to protect it.",
  setup: ["Exposure compensation 0, WB Auto, AF-A, AF area Wide or Local."],
  vary: "Two settings: your priority (aperture <i>or</i> shutter) and ISO.",
  steps: [
    "Round 1, mode <b>A</b> + ISO: indoors in evening light, photograph a person at <b>f/4</b> (or widest). Start at ISO 400 and raise ISO until the shutter reaches at least <b>1/125</b>.",
    "Round 1 continued: move to a darker corner. Keep f/4 and the 1/125 minimum, and adjust ISO only.",
    "Round 2, mode <b>S</b> + ISO: kids or a pet moving indoors or in shade. Set <b>1/500</b>. Raise ISO until the aperture stops flashing.",
    "Round 2 continued: go outside into sun. Lower ISO as far as you can while keeping 1/500.",
    "Round 3, aperture + shutter in <b>A</b> mode: choose f/8 for a group or scene, and watch the shutter. If it drops below safe, add ISO. Shoot 5.",
    "Write down the ISO you needed in each location. This becomes your 'light memory'."
  ],
  review: [
    "Were any shots blurry despite your rules? Was it motion or focus?",
    "Compare the grain in your highest-ISO shot with the shake you'd have had without it. Was it worth it?",
    "How quickly could you make the two changes? Speed comes with repetition."
  ]},

{ id: "manualpractice", unit: "u9", type: "practice", track: "camera", mins: 45, level: "Full control",
  title: "Full manual challenge",
  kicker: "Aperture, shutter and ISO, all yours",
  goal: "Make confident exposures in M, and use the meter as advice.",
  setup: ["Mode dial → <b>M</b>.", "Choose a fixed ISO (not AUTO).", "Setting Effect ON (so the screen shows the result).", "Histogram visible (DISP)."],
  vary: "Everything: aperture, shutter and ISO.",
  steps: [
    "Sunny 16 check: outdoors in full sun, set f/16, 1/125, ISO 100. Shoot. Compare with the MM scale.",
    "Trade stops: from that exposure, shoot f/11 at 1/250, f/8 at 1/500, f/5.6 at 1/1000. Same brightness?",
    "Portrait in M: set f/4–5.6 first, then 1/250 for safety, then choose ISO to bring the MM scale near 0.",
    "Action in M: set 1/1000 first, then widest aperture, then ISO.",
    "Deliberate mood: photograph the same scene once 'correct' (MM at 0) and once 1 stop darker for drama.",
    "Indoor consistency: set M in one room (e.g. f/5.6, 1/125, ISO 1600) and shoot 10 photos of family life. Notice every shot matches.",
    "Sunset in M: expose for the sky (MM around −1), then shoot a silhouette of a person or tree against it."
  ],
  review: [
    "Did the Sunny 16 shot look right? What did the MM scale say?",
    "In the stop-trading set, which combination looks best and why?",
    "Is M slower for you than A/S? Where did it help, and where would A/S have been easier?"
  ]},

{ id: "perspective", unit: "u9", type: "lesson", track: "seeing", mins: 8,
  title: "Perspective & point of view",
  kicker: "Move your feet. Change your height. Add depth.",
  body: `
<p>Most people take every photo standing up, from eye height, wherever they happened to be standing. That's why most photos look the same. Changing your point of view is the quickest way to make a photo look considered.</p>

<h3>Height changes everything</h3>
<ul>
<li><b>Get down to their level</b> for kids and pets. Eye-level photos feel intimate and respectful; shooting down makes them look small.</li>
<li><b>Get low</b> (knees, or the flip-out screen at ground level) to make subjects look tall and powerful, use the sky as a clean background, or bring foreground grass and flowers into the frame.</li>
<li><b>Go high</b> (stairs, a chair, arm up with the tilting screen) for patterns, flat-lays of food and toys, or to remove a messy horizon.</li>
</ul>
<div class="callout a57"><b>On your α57</b> The fully articulating screen makes low and high angles easy. Flip it out and shoot from your hip, the ground or above your head without lying in the dirt.</div>

<h3>Focal length and distance</h3>
<p>Zoom changes more than size:</p>
<ul>
<li><b>Wide (18mm) and close</b> exaggerates depth. The near things look big and far things small. Dramatic for landscapes and interiors, but it distorts faces if you're very close.</li>
<li><b>Longer (55mm) from further back</b> flattens and compresses the scene. Backgrounds look bigger and closer. Flattering for portraits and good for stacking layers (hills, rows of houses).</li>
</ul>
<p>Choose the look first, then walk to the distance that gives it. "Zoom with your feet" means moving, not just turning the zoom ring.</p>

<h3>Layers: foreground, middle, background</h3>
<p>Photos feel three-dimensional when they have something near, something in the middle and something far. For a beach shot: shells or rocks in the foreground, a person in the middle, the headland and sky behind. Use f/8–f/11 to keep the layers sharp, or a wide aperture to soften the foreground into a frame.</p>

<h3>Work the scene</h3>
<p>Professionals rarely take one photo of a scene. They take 20, moving around it: wider, closer, lower, higher, from the left, from behind. The best one is rarely the first.</p>

<div class="callout rule"><b>Habit to build</b> After your first shot, take three more from completely different positions.</div>
`},

{ id: "perspectivepractice", unit: "u9", type: "practice", track: "both", mins: 45, level: "Full control",
  title: "Work the scene",
  kicker: "Full control, many viewpoints",
  goal: "Combine everything: settings chosen for the look, plus deliberate viewpoint.",
  setup: ["Your choice of <b>A, S or M</b>. Decide using the four questions.", "Grid on, focus area Local."],
  vary: "Everything, including where you stand.",
  steps: [
    "Pick a scene with a person or subject in it: the backyard, a playground, a café table.",
    "Shot 1: eye level, where you stand. The 'before'.",
    "Get down to the subject's eye level.",
    "Get low to the ground with the screen flipped out.",
    "Go high and shoot down.",
    "Wide and close at 18mm.",
    "Long and far at 55mm (walk back to keep the subject the same size). Compare the backgrounds.",
    "Build three layers: foreground, subject, background. Choose f/8–f/11 for all sharp, or wide open for a soft foreground.",
    "Take at least 20 frames, moving between each few."
  ],
  review: [
    "Which viewpoint beat your 'before' shot?",
    "In the 18mm vs 55mm pair, how did the background change size?",
    "Which settings did you choose for the layered shot, and why?"
  ]},

/* ───────────────────────── UNIT 10 ───────────────────────── */
{ id: "portraits", unit: "u10", type: "lesson", track: "both", mins: 10,
  title: "Recipe: people & portraits",
  kicker: "Settings, light and direction for flattering portraits",
  body: `
<h3>Starting settings</h3>
<table class="set">
<tr><th>Setting</th><th>Value</th></tr>
<tr><td>Mode</td><td>A</td></tr>
<tr><td>Aperture</td><td>Widest (f/5.6 at 55mm on the kit lens); f/5.6–8 for groups</td></tr>
<tr><td>Zoom</td><td>40–55mm, standing back a little</td></tr>
<tr><td>Shutter (check)</td><td>1/125 or faster; 1/250 for kids</td></tr>
<tr><td>ISO</td><td>AUTO, or the lowest that keeps the shutter fast</td></tr>
<tr><td>Focus</td><td>AF-S + Local point on the nearer eye (or Face Detection on)</td></tr>
<tr><td>Creative Style</td><td>Portrait (softer skin)</td></tr>
<tr><td>WB</td><td>Auto; Shade if in open shade and it looks blue</td></tr>
</table>

<h3>Light</h3>
<ul>
<li><b>Best:</b> open shade, overcast days, window light, golden hour.</li>
<li><b>Look for catchlights</b>: small reflections of the light in the eyes. They make eyes come alive. Face the person toward the open sky or window.</li>
<li><b>Backlit at golden hour</b>: sun behind them, +1 to +1.7 exposure compensation, for a glowing rim of hair light.</li>
<li><b>Midday?</b> Move into shade. If you can't, use fill-flash (Fn → Flash Mode → Fill-flash) to soften shadows under the eyes.</li>
</ul>

<h3>Composition</h3>
<ul>
<li>Nearer eye on the top third line.</li>
<li>Don't crop at joints (wrists, elbows, knees, ankles). Crop between them.</li>
<li>Give them looking room.</li>
<li>Clean background, far behind them.</li>
</ul>

<h3>Direction (getting real expressions)</h3>
<ul>
<li>Talk the whole time. People relax when they're doing something.</li>
<li>Give an action instead of a pose: "walk towards me", "whisper something to her", "look at the sky, then at me".</li>
<li>For kids: games, not instructions. "Don't you dare smile" works surprisingly well.</li>
<li>Shoot in bursts; the shot is usually just after the laugh.</li>
<li>Have them shift weight onto the back foot and turn their body slightly. Square-on to the camera looks wide and stiff.</li>
</ul>
`},

{ id: "portraitpractice", unit: "u10", type: "practice", track: "both", mins: 60, level: "Full control",
  title: "Portrait session",
  kicker: "A 20-minute mini-shoot with a family member",
  goal: "Make five portraits you'd happily print.",
  setup: ["Use the portrait recipe as your starting point.", "Choose your location by the light first."],
  vary: "Everything. Adjust as the light and subject demand.",
  steps: [
    "Scout: find open shade or a window. Check the background.",
    "Tight headshot: nearer eye on the top third, catchlights visible.",
    "Half-body: crop at the waist, not the wrist or elbow.",
    "Environmental portrait: wider (24–35mm), showing where they are and what they love doing.",
    "Action prompt: 'walk towards me', 'spin around', 'tell me a joke'. Bursts.",
    "Backlit shot: sun behind them, +1 to +1.7 compensation.",
    "Candid: keep shooting after the 'posed' bit ends.",
    "Pick five keepers that night."
  ],
  review: [
    "Is the nearer eye sharp in every keeper?",
    "Which light gave the most flattering result?",
    "Were the best expressions posed or candid?"
  ]},

{ id: "action", unit: "u10", type: "lesson", track: "both", mins: 7,
  title: "Recipe: kids, pets & action",
  kicker: "Fast-moving, unpredictable subjects",
  body: `
<h3>Starting settings</h3>
<table class="set">
<tr><th>Setting</th><th>Value</th></tr>
<tr><td>Mode</td><td>S (or M in steady light)</td></tr>
<tr><td>Shutter</td><td>1/500 general play; 1/1000+ running, jumping, sport</td></tr>
<tr><td>ISO</td><td>AUTO (outdoors); expect 1600–6400 indoors</td></tr>
<tr><td>Focus</td><td>AF-C, AF area Wide or Zone (Wide follows unpredictable subjects; Zone keeps it away from the background)</td></tr>
<tr><td>Drive</td><td>Continuous Advance Hi</td></tr>
<tr><td>Zoom</td><td>Whatever keeps you out of the way; 55mm for sport from the sideline</td></tr>
</table>

<h3>Technique</h3>
<ul>
<li><b>Half-press early</b> and keep holding as they move so AF-C tracks them, then burst at the key moment.</li>
<li><b>Get ahead of the action.</b> Position yourself where they're going (the bottom of the slide, the finish line).</li>
<li><b>Get low</b> to their eye level, especially for pets and toddlers.</li>
<li><b>Shoot loose</b>: leave room around them and crop later. Moving subjects escape tight frames.</li>
<li><b>Panning</b> for a sense of speed: S at 1/30–1/60, follow the subject smoothly, burst through the pass.</li>
<li><b>Indoors</b>: move the action toward the window light if you can. If shutter speed still can't reach 1/250 at ISO 6400, use flash or accept some motion blur as part of the feel.</li>
</ul>

<div class="callout a57"><b>On your α57</b> The α57 is quick: roughly 8–10 frames per second in continuous Hi, and up to 12fps in the Tele-zoom mode at reduced resolution. Fast bursts fill the buffer, so fire short bursts of 3–6 frames rather than holding the button down.</div>
`},

{ id: "actionpractice", unit: "u10", type: "practice", track: "both", mins: 45, level: "Full control",
  title: "Action session",
  kicker: "Freeze it, then show the speed",
  goal: "Three sharp action peaks and one good panning shot.",
  setup: ["Use the action recipe as your starting point."],
  vary: "Everything.",
  steps: [
    "Park, beach, backyard or dog park.",
    "Frozen peak: a jump, kick or throw at 1/1000. Bursts.",
    "Head-on approach: AF-C, someone running toward you. Half-press early and hold.",
    "Low angle: get down to a child's or pet's eye level for a moving shot.",
    "Panning: S at 1/40, someone on a bike or scooter passing across you. 10+ tries.",
    "Indoor action: move to the brightest room and find the settings that work. Record the ISO.",
    "Keep the three best peaks and the best pan."
  ],
  review: [
    "What percentage of AF-C shots were sharp? (50% is good for running kids.)",
    "Did shooting loose and cropping later help?",
    "What was your indoor ISO? Is the grain acceptable?"
  ]},

{ id: "landscape", unit: "u10", type: "lesson", track: "both", mins: 8,
  title: "Recipe: landscapes & travel",
  kicker: "Front-to-back sharpness, great light, strong layers",
  body: `
<h3>Starting settings</h3>
<table class="set">
<tr><th>Setting</th><th>Value</th></tr>
<tr><td>Mode</td><td>A</td></tr>
<tr><td>Aperture</td><td>f/8–f/11</td></tr>
<tr><td>ISO</td><td>100–200 (raise only if the shutter gets too slow handheld)</td></tr>
<tr><td>Focus</td><td>AF-S, Local point about one third of the way into the scene</td></tr>
<tr><td>Creative Style</td><td>Landscape (or Standard)</td></tr>
<tr><td>WB</td><td>Daylight at sunrise/sunset to keep the warmth</td></tr>
<tr><td>DRO</td><td>DRO Auto; Auto HDR for still scenes with bright sky and dark land</td></tr>
</table>

<h3>Make it look great</h3>
<ul>
<li><b>Time it.</b> Golden hour and blue hour beat midday every time. On grey days, shoot closer details: textures, a single tree, a café scene.</li>
<li><b>Foreground interest.</b> Rocks, flowers, a path, a person. Something near makes the distance feel far.</li>
<li><b>Horizon on a third</b>, and <b>level</b>. The grid helps.</li>
<li><b>Sky rule:</b> interesting sky, give it two thirds; boring sky, give it one third or less.</li>
<li><b>Protect the sky</b>: try −0.3 to −0.7 compensation so it doesn't blow out to white.</li>
<li><b>Add scale</b>: a small person in a big landscape tells the viewer how vast it is.</li>
<li><b>Panoramas:</b> the <b>Sweep Panorama</b> mode on the dial stitches as you sweep the camera smoothly. Hold it upright and sweep at a steady pace.</li>
</ul>

<h3>Travel story</h3>
<p>Mix the big view with people and details: a street sign, food, hands, textures, the family in the scene. Ten years from now, the photos with your family in them will matter more than the postcard views.</p>
`},

{ id: "landscapepractice", unit: "u10", type: "practice", track: "both", mins: 60, level: "Full control",
  title: "Golden hour landscape",
  kicker: "Plan the light, build the layers",
  goal: "One landscape with foreground, middle and background in beautiful light.",
  setup: ["Use the landscape recipe.", "Check today's sunset time and arrive 60 minutes before."],
  vary: "Everything.",
  steps: [
    "Scout the spot before the light peaks. Find foreground interest.",
    "Wide shot at 18mm with foreground, middle and background. f/8–f/11.",
    "Same scene with the horizon on the top third, then the bottom third.",
    "Daylight WB vs Auto WB as the light turns golden.",
    "Silhouette: expose for the sky (M or −1 to −2 compensation) with a person or tree in front.",
    "Detail shot: the golden light on a texture (sand, bark, grass).",
    "Stay 20 minutes after sunset for blue hour. Brace the camera, use the 2-sec self-timer.",
    "Try one Sweep Panorama."
  ],
  review: [
    "Is everything from front to back acceptably sharp?",
    "Was the sky blown out in any shots? What compensation fixed it?",
    "Which shot was best: golden hour, sunset or blue hour?"
  ]},

{ id: "lowlight", unit: "u10", type: "lesson", track: "both", mins: 9,
  title: "Recipe: low light, flash & night",
  kicker: "Indoors, evenings and long exposures",
  body: `
<h3>Indoors without flash</h3>
<table class="set">
<tr><th>Setting</th><th>Value</th></tr>
<tr><td>Mode</td><td>A at the widest aperture (or M)</td></tr>
<tr><td>Shutter (check)</td><td>At least 1/60 for still people, 1/250 for kids</td></tr>
<tr><td>ISO</td><td>1600–6400</td></tr>
<tr><td>WB</td><td>Auto or Incandescent under warm lamps</td></tr>
<tr><td>Position</td><td>Subject facing a window or the brightest lamp</td></tr>
</table>

<h3>Using the built-in flash well</h3>
<ul>
<li>Direct pop-up flash is flat and harsh, but it freezes motion and can save a dark moment.</li>
<li><b>Fill-flash outdoors</b>: in harsh sun or backlight, it lifts shadows on faces. Very useful.</li>
<li><b>Flash compensation</b> (Fn → Flash Comp.): try −0.7 to −1 so flash looks natural, not blasted.</li>
<li><b>Slow Sync</b> (Fn → Flash Mode): flash lights the person, while the slow shutter lets in the warm room or city lights behind. Great for evening portraits. Hold steady.</li>
<li>The built-in flash reaches only a few metres and syncs up to 1/160 sec. Beyond that, it can't help.</li>
</ul>

<h3>Night and long exposure</h3>
<table class="set">
<tr><th>Setting</th><th>Value</th></tr>
<tr><td>Support</td><td>Tripod, wall, bean bag or a rolled-up jacket</td></tr>
<tr><td>Mode</td><td>M (or A at f/8 and let the shutter go long)</td></tr>
<tr><td>Aperture</td><td>f/8–f/11 (streetlights become stars)</td></tr>
<tr><td>Shutter</td><td>2–30 sec; Bulb for longer</td></tr>
<tr><td>ISO</td><td>100–400 (on a tripod, no need for high ISO)</td></tr>
<tr><td>Focus</td><td>AF on a bright light, then switch to MF so it doesn't hunt; or MF with peaking</td></tr>
<tr><td>Drive</td><td>Self-timer 2 sec</td></tr>
<tr><td>SteadyShot</td><td><b>Off</b> on a tripod</td></tr>
<tr><td>Long Exposure NR</td><td>On (the camera takes a second 'dark' frame, so wait)</td></tr>
</table>
<p><b>Ideas:</b> car light trails, city skylines at blue hour, sparklers, moonlit beaches, silky waves.</p>
`},

{ id: "lowlightpractice", unit: "u10", type: "practice", track: "both", mins: 60, level: "Full control",
  title: "Evening session",
  kicker: "Indoor, flash and long exposure",
  goal: "One great indoor natural-light photo, one good flash photo and one long exposure.",
  setup: ["Use the low-light recipe.", "Tripod or a steady surface for part 3."],
  vary: "Everything.",
  steps: [
    "Indoor natural: a family member near the brightest window or lamp. Widest aperture, 1/125, ISO as needed.",
    "Same scene with direct flash. Then with flash compensation −1. Compare.",
    "Slow Sync: an evening portrait with lights behind, using Slow Sync flash.",
    "Outdoors in harsh sun or backlight (another day): fill-flash on a face.",
    "Long exposure: car light trails or a city scene at blue hour. f/8, ISO 100, 5–20 sec, self-timer 2 sec, SteadyShot off.",
    "Try three shutter speeds for the trails: 2, 8, 20 seconds.",
    "Turn SteadyShot back <b>on</b> afterwards."
  ],
  review: [
    "How did flash at −1 compare with full flash?",
    "Which shutter speed gave the best light trails?",
    "Was the natural-light photo grainy? Would you rather have had flash?"
  ]},

/* ───────────────────────── UNIT 11 ───────────────────────── */
{ id: "review", unit: "u11", type: "lesson", track: "seeing", mins: 9,
  title: "Review, choose & edit",
  kicker: "The half of photography that happens after the shot",
  body: `
<p>You learn as much reviewing photos as taking them. Professionals keep a small fraction of what they shoot. Being ruthless is a skill.</p>

<h3>Cull in three passes</h3>
<ol>
<li><b>Technical pass:</b> delete anything blurry (when it's not on purpose), badly focused or hopelessly dark.</li>
<li><b>Duplicates pass:</b> from each burst or similar set, keep one. The sharpest eye and best expression wins.</li>
<li><b>Heart pass:</b> of what's left, which make you feel something? Star those.</li>
</ol>

<h3>Critique questions</h3>
<p>For each favourite, answer honestly:</p>
<ul>
<li>What is the subject, and is it obvious within a second?</li>
<li>Is the most important part sharp?</li>
<li>Where is the light coming from? Is it helping?</li>
<li>Is there anything distracting at the edges or in the background?</li>
<li>Would it be stronger from a different position or with a tighter crop?</li>
<li>What settings did I use? (Check them: press DISP in playback, or the photo's info on a computer.) Would I change any?</li>
</ul>

<h3>Light editing</h3>
<p>A free editor (Snapseed on a phone, the Photos app, or Lightroom) is plenty. In this order:</p>
<ol>
<li><b>Crop & straighten</b>: level the horizon, tighten the composition.</li>
<li><b>Exposure / brightness</b>.</li>
<li><b>Highlights down, shadows up</b> for contrasty scenes.</li>
<li><b>White balance / warmth</b> if colours look off.</li>
<li>A <b>little</b> contrast or vibrance. Subtle is better. If you can see the editing, it's usually too much.</li>
</ol>

<h3>When to try RAW</h3>
<p>Once you're comfortable, set <b>MENU → Quality → RAW & JPEG</b>. You'll get your normal JPEG plus a RAW file holding far more information, so it's easier to fix white balance and recover bright skies and dark shadows. RAW files are bigger and need editing software. Try it for special trips and golden hour sessions.</p>

<h3>Learn from others</h3>
<p>When a photo stops you (in a book, a gallery, online), ask the same critique questions about it. Where's the light? Where's the subject placed? What did the photographer leave out? Then try it yourself.</p>
`},

{ id: "challenge", unit: "u11", type: "practice", track: "both", mins: 15, level: "Full control", ongoing: true,
  title: "The 30-day challenge",
  kicker: "One small assignment a day. Tick them off as you go.",
  goal: "Build a daily habit. The more you shoot, the better you get.",
  setup: ["Any mode you like. Choose deliberately.", "Carry the camera. The best camera is the one you have with you."],
  vary: "Everything.",
  steps: [
    "Day 1: Window light portrait",
    "Day 2: Something red",
    "Day 3: Leading lines",
    "Day 4: Shadows only",
    "Day 5: Reflection",
    "Day 6: A frozen splash (1/1000+)",
    "Day 7: Golden hour, backlit",
    "Day 8: Black and white texture",
    "Day 9: From ground level",
    "Day 10: From above",
    "Day 11: Frame within a frame",
    "Day 12: Hands at work",
    "Day 13: Negative space",
    "Day 14: Panning",
    "Day 15: Breakfast still life (rule of odds)",
    "Day 16: Blue hour",
    "Day 17: A pattern, then the pattern broken",
    "Day 18: An f/16 landscape",
    "Day 19: The widest-aperture close-up",
    "Day 20: Silhouette",
    "Day 21: Complementary colours",
    "Day 22: A story in three photos",
    "Day 23: Indoor, no flash, ISO 3200+",
    "Day 24: Fill-flash outdoors",
    "Day 25: Full manual, all day",
    "Day 26: Symmetry",
    "Day 27: A candid laugh",
    "Day 28: Light trails or silky water",
    "Day 29: Recreate a photo you admire",
    "Day 30: Your best photo of the month, printed"
  ],
  review: [
    "Which day's photo surprised you?",
    "Which assignments were hardest? Repeat those.",
    "Make a small printed album or wall of your 10 best."
  ]}
];

/* ───────────── FIELD GUIDE ───────────── */
const GUIDE = [
{ id: "where", title: "Where is it on my α57?", icon: "dial", body: `
<table class="set">
<tr><th>I want to change…</th><th>How</th></tr>
<tr><td>Who controls exposure</td><td>Mode dial (top left): AUTO, P, A, S, M</td></tr>
<tr><td>Aperture (A mode)</td><td>Turn control dial</td></tr>
<tr><td>Shutter speed (S, M)</td><td>Turn control dial</td></tr>
<tr><td>Aperture (M mode)</td><td>Hold AV (±) button + turn control dial</td></tr>
<tr><td>Program Shift (P)</td><td>Turn control dial</td></tr>
<tr><td>ISO</td><td>ISO button (top) → control dial</td></tr>
<tr><td>Brighter / darker</td><td>± button (top) → control dial</td></tr>
<tr><td>Focus mode (AF-S/C/A)</td><td>Fn → Autofocus Mode</td></tr>
<tr><td>Focus area</td><td>Fn → AF area (Wide, Zone, Spot, Local)</td></tr>
<tr><td>Move the focus point</td><td>AF area Local, then control button (press centre AF button first if needed)</td></tr>
<tr><td>Manual focus</td><td>Focus mode switch to MF (body, and lens switch if present)</td></tr>
<tr><td>Peaking</td><td>MENU → Peaking Level / Peaking Color</td></tr>
<tr><td>Metering</td><td>Fn → Metering Mode</td></tr>
<tr><td>Lock exposure</td><td>Hold AEL</td></tr>
<tr><td>White balance</td><td>Fn → White Balance</td></tr>
<tr><td>Look of JPEGs</td><td>Fn → Creative Style</td></tr>
<tr><td>Shadow lift / HDR</td><td>Fn → DRO/Auto HDR</td></tr>
<tr><td>Face Detection</td><td>Fn → Face Detection</td></tr>
<tr><td>Flash mode</td><td>Fn → Flash Mode</td></tr>
<tr><td>Flash strength</td><td>Fn → Flash Comp.</td></tr>
<tr><td>Burst / self-timer</td><td>Drive button on the control button</td></tr>
<tr><td>Histogram</td><td>DISP (shooting or playback)</td></tr>
<tr><td>Grid lines</td><td>MENU → Grid Line</td></tr>
<tr><td>JPEG / RAW</td><td>MENU → Quality</td></tr>
<tr><td>Stabiliser</td><td>MENU → SteadyShot</td></tr>
<tr><td>Built-in tips</td><td>? button while shooting</td></tr>
</table>`},

{ id: "recipes", title: "Settings recipes", icon: "book", body: `
<p class="muted">Starting points, not rules. Check the result and adjust.</p>
<table class="set compact">
<tr><th>Scene</th><th>Mode</th><th>Aperture</th><th>Shutter</th><th>ISO</th><th>Focus</th></tr>
<tr><td>Portrait</td><td>A</td><td>Widest</td><td>≥1/125</td><td>Auto</td><td>AF-S, Local on eye</td></tr>
<tr><td>Group</td><td>A</td><td>f/5.6–8</td><td>≥1/125</td><td>Auto</td><td>AF-S, Spot on a front face</td></tr>
<tr><td>Kids playing</td><td>S</td><td>auto</td><td>1/500</td><td>Auto</td><td>AF-C, Wide, burst</td></tr>
<tr><td>Sport / running</td><td>S</td><td>auto</td><td>1/1000</td><td>Auto</td><td>AF-C, Zone, burst</td></tr>
<tr><td>Landscape</td><td>A</td><td>f/8–11</td><td>auto</td><td>100</td><td>AF-S, Local ⅓ in</td></tr>
<tr><td>Close-up / flower</td><td>A</td><td>f/5.6–8</td><td>≥1/125</td><td>Auto</td><td>MF + peaking</td></tr>
<tr><td>Indoor no flash</td><td>A</td><td>Widest</td><td>≥1/60</td><td>1600–6400</td><td>AF-S, Spot</td></tr>
<tr><td>Backlit portrait</td><td>A</td><td>Widest</td><td>auto</td><td>Auto</td><td>AF-S, +1 to +1.7 EV</td></tr>
<tr><td>Sunset</td><td>A / M</td><td>f/8</td><td>auto</td><td>100</td><td>−0.7 EV, WB Daylight</td></tr>
<tr><td>Silky water</td><td>S / M</td><td>f/11–16</td><td>½–2 s</td><td>100</td><td>Tripod, 2 s timer</td></tr>
<tr><td>Night city</td><td>M</td><td>f/8</td><td>5–20 s</td><td>100</td><td>MF, tripod, SteadyShot off</td></tr>
<tr><td>Panning</td><td>S</td><td>auto</td><td>1/30–1/60</td><td>Auto</td><td>AF-C, burst</td></tr>
</table>`},

{ id: "fix", title: "Troubleshooting", icon: "wrench", body: `
<div class="faq"><b>Everything is blurry, even still things</b><p>Camera shake. Raise shutter speed (handheld rule: 1 ÷ (focal length × 1.5)), raise ISO to get there, check SteadyShot is on, and use a better grip.</p></div>
<div class="faq"><b>Background is sharp, subject is blurry</b><p>The camera focused on the wrong thing. Use AF area Spot or Local and put the point on the subject.</p></div>
<div class="faq"><b>Moving subject is blurry, background sharp</b><p>Shutter too slow for the motion. Use S mode at 1/500+ and AF-C.</p></div>
<div class="faq"><b>Photo too dark or too bright in A/S/P</b><p>The meter's been fooled. Use ± exposure compensation, or Spot metering on the subject. Check the histogram.</p></div>
<div class="faq"><b>The aperture or shutter number is flashing</b><p>The camera can't get a correct exposure. Raise or lower ISO, or change your priority value.</p></div>
<div class="faq"><b>Photos are grainy</b><p>ISO is high. Find more light, open the aperture, slow the shutter (if safe), or use Multi Frame NR for still subjects.</p></div>
<div class="faq"><b>Colours look orange or blue</b><p>White balance. Try Incandescent for lamps, Shade for blue shade, or set Custom WB.</p></div>
<div class="faq"><b>Autofocus won't work</b><p>Check the AF/MF switch on the body <i>and</i> the lens. In low light or on plain surfaces, focus on an edge with contrast or use MF.</p></div>
<div class="faq"><b>Sky is pure white</b><p>Overexposed. Use −0.7 to −1 EV, try DRO Auto or Auto HDR, or recompose with less sky.</p></div>
<div class="faq"><b>Every photo has the same weird setting</b><p>Something was left on from practice: check ± is 0, WB Auto, Creative Style Standard, Picture Effect Off, focus switch AF.</p></div>`},

{ id: "reset", title: "Everyday reset", icon: "reset", body: `
<p>After every practice session, return to these so the next day starts clean:</p>
<ul class="checks">
<li>Mode dial: <b>A</b> (great default) or P</li>
<li>ISO: <b>AUTO</b></li>
<li>Exposure compensation: <b>0</b></li>
<li>Metering: <b>Multi segment</b></li>
<li>White balance: <b>Auto</b></li>
<li>Creative Style: <b>Standard</b></li>
<li>Picture Effect: <b>Off</b></li>
<li>DRO: <b>DRO Auto</b></li>
<li>Focus: <b>AF-A</b>, AF area <b>Wide</b> (or your favourite)</li>
<li>Focus switch: <b>AF</b></li>
<li>SteadyShot: <b>On</b></li>
<li>Drive: <b>Single</b></li>
<li>Flash: closed / Off</li>
</ul>`},

{ id: "composition", title: "Composition checklist", icon: "grid", body: `
<p>Run through this before pressing the shutter:</p>
<ol>
<li><b>Subject:</b> what is this photo about?</li>
<li><b>Light:</b> where's it coming from? Is it flattering? Could I move?</li>
<li><b>Background:</b> clean? Any mergers?</li>
<li><b>Edges:</b> anything poking in or cut in half?</li>
<li><b>Placement:</b> centre or third? Room to look or move?</li>
<li><b>Lines:</b> anything leading to the subject?</li>
<li><b>Height:</b> would lower or higher be better?</li>
<li><b>Distance:</b> can I get closer?</li>
<li><b>Horizon:</b> level?</li>
<li><b>Moment:</b> am I waiting for the peak?</li>
</ol>`},

{ id: "glossary", title: "Glossary", icon: "abc", body: `
<dl class="gloss">
<dt>Aperture</dt><dd>The opening in the lens; written as an f-number.</dd>
<dt>AF-S / AF-C / AF-A</dt><dd>Single, continuous and automatic autofocus.</dd>
<dt>APS-C</dt><dd>The α57's sensor size; multiply focal lengths by 1.5 to compare with full frame.</dd>
<dt>Bokeh</dt><dd>The quality of the out-of-focus blur.</dd>
<dt>Catchlight</dt><dd>A reflection of the light source in a subject's eyes.</dd>
<dt>Depth of field</dt><dd>How much of the scene, near to far, looks sharp.</dd>
<dt>DRO</dt><dd>Dynamic Range Optimizer: Sony's shadow-lifting feature for contrasty scenes.</dd>
<dt>EV / stop</dt><dd>A doubling or halving of light.</dd>
<dt>EVF</dt><dd>Electronic viewfinder; on the α57 it previews the exposure.</dd>
<dt>Exposure compensation</dt><dd>Telling the camera to make the photo brighter (+) or darker (−) than it measured.</dd>
<dt>Focal length</dt><dd>The zoom setting in mm. Lower is wider.</dd>
<dt>Golden hour</dt><dd>The low, warm light around sunrise and sunset.</dd>
<dt>Histogram</dt><dd>A graph of the photo's brightness from dark (left) to bright (right).</dd>
<dt>ISO</dt><dd>Sensor amplification; higher is brighter but noisier.</dd>
<dt>Metering</dt><dd>How the camera measures the light.</dd>
<dt>Noise</dt><dd>Grain or speckles, mostly from high ISO.</dd>
<dt>Peaking</dt><dd>Coloured outlines showing what's in focus during manual focus.</dd>
<dt>RAW</dt><dd>Unprocessed sensor data with more editing latitude than JPEG.</dd>
<dt>SAM</dt><dd>Smooth Autofocus Motor: the motor type in the kit lens.</dd>
<dt>SLT</dt><dd>Single-Lens Translucent: Sony's fixed semi-transparent mirror design.</dd>
<dt>SteadyShot</dt><dd>The α57's in-body stabilisation.</dd>
<dt>White balance</dt><dd>Correcting the colour of the light so whites look white.</dd>
</dl>`},

{ id: "sources", title: "Sources & further reading", icon: "link", body: `
<p>Camera details were checked against Sony's specifications and the α57 handbook. Composition and learning advice draws on widely taught photography principles from these guides:</p>
<ul class="links">
<li><a href="https://www.sony.com.au/electronics/support/a-mount-body-slt-a50-series/slt-a57/specifications" target="_blank" rel="noopener">Sony Australia – SLT-A57 specifications</a></li>
<li><a href="https://www.manualowl.com/m/Sony/SLT-A57/Manual/274660" target="_blank" rel="noopener">Sony SLT-A57 α Handbook (online)</a></li>
<li><a href="https://www.dpreview.com/reviews/sony-alpha-slt-a57" target="_blank" rel="noopener">DPReview – Sony SLT-A57 in-depth review</a></li>
<li><a href="https://www.bhphotovideo.com/explora/node/129836" target="_blank" rel="noopener">B&amp;H Explora – The basics of photography composition</a></li>
<li><a href="https://expertphotography.com/rules-of-composition" target="_blank" rel="noopener">ExpertPhotography – Rules of composition</a></li>
<li><a href="https://www.adobe.com/creativecloud/photography/technique/composition.html" target="_blank" rel="noopener">Adobe – Photography composition techniques</a></li>
<li><a href="https://www.photoworkout.com/photography-tips" target="_blank" rel="noopener">PhotoWorkout – Photography tips for beginners</a></li>
<li><a href="https://photographylife.com/photography-tips" target="_blank" rel="noopener">Photography Life – Photography tips</a></li>
</ul>`}
];
