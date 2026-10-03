> **Location (MEDIA-1, 2026-09-13):** the files live in `apps/web/public/img/` (webp only; the jpg/avif variants stay on branch `feat/placeholder-media`) and the manifest is `apps/web/src/lib/media-manifest.json`. References below to `assets/img/` mean those paths.

# Media licences

One row per file under `assets/img/`. Every file here is a **placeholder**
(`"placeholder": true` in `assets/img/index.json`) — see
`IMG_1_PLACEHOLDER_PHOTOGRAPHY.md` for the sourcing rules and
`docs/media/` conventions this table follows. When a real Nemocnica Snina
photo replaces a row, delete that row here and drop `placeholder`/`credit`
from its `index.json` entry (§6 of the sourcing brief).

Verification for every row below: text grep (RC/phone/email patterns, all
14 `SEED.physicians` names), image metadata (EXIF/PNG `tEXt`, via Pillow +
`sips`), and manual visual review — zero identifiable people, zero real
facility branding, zero resolution below the slot's target long edge. See
`assets/img/README.md` for the full method and the OCR re-verification
step for future re-captures.

| Slot ID | Filename (base) | Source | Photographer / author | Licence | Source URL | Downloaded |
|---|---|---|---|---|---|---|
| `patients-nurse` | `patients-nurse-1600` | Pexels | Mikhail Nilov | Pexels License | https://www.pexels.com/photo/8943327/ | 2026-09-08 |
| `careers-1` | `careers-1-1600` | Pexels | Antoni Shkraba | Pexels License | https://www.pexels.com/photo/5214962/ | 2026-09-08 |
| `careers-2` | `careers-2-1600` | Unsplash | Luis Melendez | Unsplash License | https://unsplash.com/photos/Pd4lRfKo16U | 2026-09-08 |
| `careers-3` | `careers-3-1600` | Pexels | Raven Domingo | Pexels License | https://www.pexels.com/photo/hands-of-person-doing-cpr-on-training-dummy-11655091/ | 2026-09-08 |
| `diag-3` | `diag-3-1600` | Pexels | Pavel Danilyuk | Pexels License | https://www.pexels.com/photo/photo-of-an-ultrasound-machine-7108390/ | 2026-09-08 |
| `dept-chirurgia` | `dept-chirurgia-1600` | Wikimedia Commons | Keeve | **CC BY-SA 4.0 — attribution + share-alike required, render credit on-page** | https://commons.wikimedia.org/wiki/File:Moderner_Operationssaal_2017.jpg | 2026-09-08 |
| `dept-gynekologia` | `dept-gynekologia-1600` | Wikimedia Commons | Arneb | **CC BY-SA (GFDL dual) — attribution required, render credit on-page** | https://commons.wikimedia.org/wiki/File:Entbindungsbett.jpg | 2026-09-08 |
| `dept-pediatria` | `dept-pediatria-1600` | Pexels | kall | Pexels License | https://www.pexels.com/photo/colorful-kids-playroom-with-bright-decor-29752372/ | 2026-09-08 |
| `dept-fro` | `dept-fro-1600` | Pexels | Ahmet Kurt | Pexels License | https://www.pexels.com/photo/25599832/ | 2026-09-08 |
| `careers-hero` | `careers-hero-2400` | Unsplash | Defrino Maasy | Unsplash License | https://unsplash.com/photos/eOXkUnxC4PU | 2026-09-08 |
| `departments-hero` | `departments-hero-2400` | Unsplash | Fabio Sasso | Unsplash License | https://unsplash.com/photos/jhSkpyCwJI0 | 2026-09-08 |
| `home-care-1` | `home-care-1-1600` | Unsplash | Camila Mofsovich | Unsplash License | https://unsplash.com/photos/DAIa7BuKTd8 | 2026-09-08 |
| `about-hero` | `about-hero-2400` | Unsplash | Troy Spoelma | Unsplash License | https://unsplash.com/photos/DSqKAWX0LDY | 2026-09-08 |
| `education-hero` | `education-hero-2400` | Pexels | Tima Miroshnichenko | Pexels License | https://www.pexels.com/photo/a-person-using-digital-tablet-6010864/ | 2026-09-08 |
| `clinics-hero` | `clinics-hero-2400` | Pexels | Los Muertos Crew (Cristian Rojas) | Pexels License | https://www.pexels.com/photo/waiting-room-in-a-hospital-8459996/ | 2026-09-08 |
| `diagnostics-hero` | `diagnostics-hero-2400` | Wikimedia Commons | Daniel Sone / National Cancer Institute | Public domain | https://commons.wikimedia.org/wiki/File:Model_positioned_in_computed_tomography_scanner.jpg | 2026-09-08 |
| `services-hero` | `services-hero-2400` | Pexels | Stéf -b. | Pexels License | https://www.pexels.com/photo/rear-view-of-a-patient-walking-with-crutches-on-a-hospital-corridor-24193871/ | 2026-09-08 |
| `physicians-hero` | `physicians-hero-2400` | Pexels | Tima Miroshnichenko | Pexels License | https://www.pexels.com/photo/medical-professionals-talking-together-5452190/ | 2026-09-08 |
| `news-hero` | `news-hero-2400` | Pexels | Mathias Reding | Pexels License | https://www.pexels.com/photo/low-angle-shot-of-a-hospital-building-9741531/ | 2026-09-08 |
| `booking-hero` | `booking-hero-2400` | Unsplash | Elly Brian | Unsplash License | https://unsplash.com/photos/z0frqVZLZ_c | 2026-09-08 |
| `teleconsult-hero` | `teleconsult-hero-2400` | Pexels | Vitaly Gariev | Pexels License | https://www.pexels.com/photo/doctor-consulting-patient-via-online-video-call-39192424/ | 2026-09-08 |
| `disclosure-hero` | `disclosure-hero-2400` | Unsplash | Bernd Dittrich | Unsplash License | https://unsplash.com/photos/wlHPKAnctyM | 2026-09-08 |
| `home-care-2` | `home-care-2-1600` | Unsplash | National Cancer Institute | Unsplash License | https://unsplash.com/photos/a-doctor-talking-to-a-patient-in-front-of-a-x-ray-NzjSwGLhY5U | 2026-09-08 |
| `home-care-3` | `home-care-3-1600` | Unsplash | Jair Lázaro | Unsplash License | https://unsplash.com/photos/0lrJo37r6Nk | 2026-09-08 |
| `patients-pharmacy` | `patients-pharmacy-1600` | Unsplash | David Trinks | Unsplash License | https://unsplash.com/photos/mLaIFEtUZFs | 2026-09-08 |
| `patients-room` | `patients-room-1600` | Unsplash | Navy Medicine (photo: Chris Smith) | Unsplash License | https://unsplash.com/photos/a-hospital-room-with-a-bed-and-iv-pole-oeAA95bfcrI | 2026-09-08 |
| `patients-visit` | `patients-visit-1600` | Pexels | VIVO Ken | Pexels License | https://www.pexels.com/photo/compassionate-care-holding-hands-in-hospital-35697429/ | 2026-09-08 |
| `diag-1` | `diag-1-1600` | Unsplash | National Cancer Institute | Unsplash License | https://unsplash.com/photos/e6XXhDKo1nk | 2026-09-08 |
| `diag-2` | `diag-2-1600` | Wikimedia Commons | National Cancer Institute | Public domain (US federal government work) | https://commons.wikimedia.org/wiki/File:Pipetting_culture_medium_(1).jpg | 2026-09-08 |
| `dept-interne` | `dept-interne-1600` | Unsplash | Irshad Pathan | Unsplash License | https://unsplash.com/photos/3EIraOmufG4 | 2026-09-08 |
| `dept-neonatologia` | `dept-neonatologia-1600` | Wikimedia Commons | Realistroot | CC0 1.0 | https://commons.wikimedia.org/wiki/File:Night_at_NICU.jpg | 2026-09-08 |
| `dept-oaim` | `dept-oaim-1600` | Wikimedia Commons | Pittigrilli | **CC BY-SA 4.0 — attribution + share-alike required, render credit on-page** | https://commons.wikimedia.org/wiki/File:Patient_lying_in_bed_in_intensive_care_unit_of_hospital_with_apparatuses_and_hemodialysis_machine.jpg | 2026-09-08 |

## Brand assets

| Asset | Source | Notes |
|---|---|---|
| N/A this sprint | — | `assets/polonix-platforms-*.png` (parent-company marks) is documented in `docs/marketing/README.md`, not this table — it isn't a placeholder photo. |
