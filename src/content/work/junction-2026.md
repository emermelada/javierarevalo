---
title: Junction 2026
tagline: Two podiums at one of Europe's biggest hackathons. Our team split across four challenges, one each. Mine was Arduino's, where SuoKuulo, an edge AI listening station for restored peatlands, took 3rd place.
year: '2026'
role: Team Elysa's Secret · SuoKuulo, Arduino challenge (3rd place)
stack: [Arduino UNO Q, Python, BirdNET v2.4, TensorFlow Lite, C++ (Zephyr), LoRa payload]
summary: At Junction 2026 in Espoo, 1,800+ participants selected from 4,700 applicants, team Elysa's Secret split into four projects and two reached the podium. I built SuoKuulo for the Arduino challenge, a bird-biodiversity monitor running BirdNET on the Arduino UNO Q, and it took 3rd place. The team also took 2nd in the AfterQuery challenge.
order: 0
status: shipped
cv: false
youtube:
  id: lyk4S5Ximk4
  title: How SuoKuulo listens
  poster: /work/suokuulo-explainer.jpg
  caption: An animated explainer of how the station listens to the bog and scores it.
highlights:
  - value: 3rd
    label: Arduino challenge, with SuoKuulo
  - value: 2nd
    label: AfterQuery challenge, team Elysa's Secret
  - value: 1,800+
    label: participants, selected from 4,700 applicants
  - value: 88%
    label: bird recordings confirmed in testing
  - value: 465 ms
    label: per 3-second audio window, on the board
  - value: 16 bytes
    label: hourly LoRa summary; no audio leaves the device
links:
  - label: Repository
    url: https://github.com/emermelada/suokuulo
  - label: Watch the demo
    url: '#demo'
gallery:
  - src: /work/suokuulo-dashboard.jpg
    alt: An Arduino UNO Q held in front of a laptop. Its LED matrix shows the health score, 16, which matches the SuoKuulo dashboard behind it, listing indicator species and detections per hour.
    width: 1500
    height: 844
---

## Problem

Junction is one of the biggest hackathons in Europe: in November 2026 it
brought more than 1,800 participants, selected from 4,700 applicants, to
Espoo for one weekend. Our team, Elysa's Secret, split into four projects,
one challenge each. Two of them reached the podium: **2nd in the AfterQuery
challenge** and **3rd in the Arduino challenge**, which was mine.

Arduino asked for "The Green European Renaissance": edge AI on the new
Arduino UNO Q, a board with a Linux processor and a microcontroller on one
PCB. I picked peatlands. Finland has drained about half of its original
mires for forestry and peat. Restoring one means blocking its ditches so the
peat rewets, and the open-bog birds return when that works. Checking whether
it worked still means sending people out to listen, a few mornings a year.

## Solution

SuoKuulo ("suo" is bog, "kuulo" is hearing) is a listening station that is
left alone on the bog. No audio leaves the device.

<figure class="case-figure">
  <img src="/work/suokuulo-hardware.jpg" alt="The SuoKuulo hardware on a table: a USB microphone and an Arduino USB-C hub connected to an Arduino UNO Q, with a Modulino buzzer wired to its Qwiic connector." width="1500" height="844" loading="lazy" decoding="async" />
  <figcaption>The whole station: USB microphone, hub, Arduino UNO Q and Modulino buzzer.</figcaption>
</figure>

- **Bird recognition on the board.** A USB microphone records continuously.
  A 3-second window, high-passed at 1 kHz, goes to BirdNET v2.4 every two
  seconds on the board's Linux side, in about 465 ms. Twelve bog indicator
  species are judged one by one, so two birds calling together are both
  counted.
- **A health score for the bog, not a list of birds.** The station compares
  what it heard with what a healthy restored bog should sound like at that
  season and time of day: 60% richness (share of the expected species heard)
  and 40% activity (minutes each one was heard), from 0 to 100. The
  expectation starts from a configured baseline and is learned from the
  device's own log after three days, so the same station can compare a bog
  before and after rewetting.

<figure class="case-figure">
  <img src="/work/suokuulo-dashboard.jpg" alt="An Arduino UNO Q held in front of a laptop. Its LED matrix shows the health score, 16, which matches the SuoKuulo dashboard behind it, listing indicator species and detections per hour." width="1500" height="844" loading="lazy" decoding="async" />
  <figcaption>The LED matrix and the dashboard served by the board show the same health score.</figcaption>
</figure>

- **Both processors used for what they are good at.** Linux runs the model.
  The STM32 microcontroller packs an hourly summary into a 16-byte LoRa
  payload and watches the Linux side: the office can tell a dead device from
  a crashed analysis from a healthy but quiet bog.
- **All year round.** A peatland expert pointed out that most indicators are
  summer migrants, so migration and winter species were added, winter reads
  as "off season" instead of a falling score, and an acoustic index runs
  every minute with no species at all.
- **Seen on site.** The LED matrix shows the health number, and anyone on the
  same network can open the dashboard on the board.

<figure class="case-figure" id="demo">
  <a class="video-facade" href="https://youtu.be/q85BXkgT-C0" data-youtube="q85BXkgT-C0" aria-label="Play video: SuoKuulo demo">
    <img src="/work/suokuulo-demo-poster.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async" />
    <span class="video-facade__play" aria-hidden="true">Watch the demo</span>
  </a>
  <figcaption>The demo at Junction, with the station in its 3D-printed birdhouse enclosure.</figcaption>
</figure>

## Result

SuoKuulo took **3rd place in the Arduino challenge**, and the team took
**2nd place in the AfterQuery challenge** with another of its four projects.

<figure class="case-figure case-figure--pair">
  <img src="/work/junction-arduino-podium.jpg" alt="The Junction stage with the Arduino challenge results on screen. Third place reads SuoKuulo by Elysa's Secret." width="900" height="1600" loading="lazy" decoding="async" />
  <img src="/work/junction-afterquery-podium.jpg" alt="The Junction stage with the AfterQuery challenge results on screen. Second place reads Elysa's Secret." width="900" height="1600" loading="lazy" decoding="async" />
  <figcaption>Results on the Junction stage: 3rd in Arduino with SuoKuulo, 2nd in AfterQuery.</figcaption>
</figure>

Before the demo I measured the detector instead of trusting it, on 81
recordings of the eight breeding species and on background noise:

| Measure | Result |
|---|---|
| Bird clips confirmed | 88% (78% before the fixes) |
| Audio before the first bird event (median) | 3 s |
| Golden plover confirmed on clips without one | 0 |
| Birds under speech at the same level | 74% |
| Two species overlaid, both confirmed | 51 of 66 pairs |
| Inference per window on the board | about 465 ms |
| RAM in use on the board | 631 of 1,738 MB |

The weak spots are written down in the repository. No LoRa module was fitted
yet, so payloads print on the microcontroller's serial port. The power draw
has not been measured. The expected activity is an estimate until a device
has learned its own site. Detecting disturbance (people, machinery) was cut,
because BirdNET's machinery labels missed too often for a field product.
