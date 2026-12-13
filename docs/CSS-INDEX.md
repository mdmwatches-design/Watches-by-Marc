# CSS-Index · Version 104

Dieser Index listet die exakten Variablendeklarationen und responsiven Bedingungen aus den Stylesheets auf. Selektoren und Gültigkeitsbereiche stehen in den angegebenen Originaldateien. Zeilenangaben beziehen sich auf den unveränderten Stand. Dynamische Maße kommen zusätzlich aus den JavaScript-Modulen, insbesondere aus folio-layout.mjs.

Die öffentlichen Stylesheets folgen ihrer Ladereihenfolge. Am Ende stehen die administrativen und globalen Stile.

## public/heritage-tokens.css

- Zeile 3 · `--color-folio-surface: #111F27`
- Zeile 4 · `--folio-radius: 10px`
- Zeile 5 · `--folio-duration: 340ms`
- Zeile 6 · `--card-frame-space: 20px`
- Zeile 7 · `--card-frame-space-compact: 10px`
- Zeile 8 · `--card-frame-gap: 12px`
- Zeile 9 · `--card-frame-radius: 3px`
- Zeile 10 · `--card-media-ratio: 1 / 1`
- Zeile 11 · `--detail-media-ratio: 4 / 3`
- Zeile 12 · `--palette-ink: #192A33`
- Zeile 13 · `--palette-gallery: #FAFAF8`
- Zeile 14 · `--palette-mineral: #E7E9E8`
- Zeile 15 · `--palette-white: #FFFFFF`
- Zeile 16 · `--palette-copper: #926249`
- Zeile 17 · `--palette-light-copper: #D8AD94`
- Zeile 18 · `--color-heading-accent: var(--palette-copper)`
- Zeile 19 · `--color-heading-accent-on-dark: var(--palette-light-copper)`
- Zeile 20 · `--text-reading-measure: 68ch`
- Zeile 21 · `--space-editorial-section: clamp(40px,6vw,104px)`
- Zeile 22 · `--palette-slate: #4F5C63`
- Zeile 23 · `--palette-border: #D2D7D8`
- Zeile 25 · `--color-brand: var(--palette-ink)`
- Zeile 26 · `--color-page: var(--palette-gallery)`
- Zeile 27 · `--color-stone: var(--palette-mineral)`
- Zeile 28 · `--color-card: var(--palette-white)`
- Zeile 29 · `--color-muted: var(--palette-slate)`
- Zeile 30 · `--color-border: var(--palette-border)`
- Zeile 32 · `--color-control-border: #738087`
- Zeile 33 · `--color-accent: var(--palette-copper)`
- Zeile 34 · `--color-accent-text: #7D503A`
- Zeile 35 · `--color-hover: #304752`
- Zeile 36 · `--color-focus: var(--palette-ink)`
- Zeile 37 · `--color-disabled: var(--palette-slate)`
- Zeile 38 · `--color-surface-disabled: var(--palette-mineral)`
- Zeile 39 · `--color-surface-selected: #DCE2E4`
- Zeile 40 · `--color-surface-raised: var(--palette-white)`
- Zeile 41 · `--color-surface: var(--palette-white)`
- Zeile 42 · `--color-action-primary: var(--palette-ink)`
- Zeile 43 · `--color-action-secondary: var(--palette-white)`
- Zeile 44 · `--color-on-action: var(--palette-white)`
- Zeile 45 · `--color-text-primary: var(--palette-ink)`
- Zeile 46 · `--color-background-primary: var(--palette-gallery)`
- Zeile 47 · `--color-background-secondary: var(--palette-mineral)`
- Zeile 48 · `--color-background-card: var(--palette-white)`
- Zeile 49 · `--color-editorial: var(--palette-ink)`
- Zeile 50 · `--color-background-journal: var(--palette-gallery)`
- Zeile 51 · `--color-surface-boutique: var(--palette-ink)`
- Zeile 52 · `--color-surface-cabinet: var(--palette-mineral)`
- Zeile 53 · `--color-surface-discovery: #223640`
- Zeile 54 · `--color-surface-arrivals: var(--palette-ink)`
- Zeile 55 · `--color-dark-control: #293F4A`
- Zeile 56 · `--color-dark-control-hover: #344D59`
- Zeile 57 · `--color-header-background: var(--palette-ink)`
- Zeile 58 · `--color-header-text: var(--palette-gallery)`
- Zeile 59 · `--color-on-dark-muted: #D2DADD`
- Zeile 60 · `--color-border-on-dark: #8B9BA3`
- Zeile 61 · `--color-track-on-dark: #3E505A`
- Zeile 62 · `--color-photo-dark: #101D24`
- Zeile 63 · `--color-overlay: #101D24EB`
- Zeile 64 · `--color-shadow: color-mix(in srgb, var(--palette-ink) 10%, transparent)`
- Zeile 65 · `--color-available: var(--palette-ink)`
- Zeile 66 · `--color-reserved: var(--color-accent-text)`
- Zeile 67 · `--color-warning: #765321`
- Zeile 68 · `--color-warning-surface: #F5EDDE`
- Zeile 69 · `--color-error: #9B3038`
- Zeile 70 · `--color-error-surface: #F9EBEC`
- Zeile 71 · `--color-success: #28604D`
- Zeile 72 · `--color-success-surface: #E8F2ED`

## public/refinement.css

- Zeile 2 · `--paper:var(--color-page)`
- Zeile 2 · `--ink:var(--color-brand)`
- Zeile 2 · `--muted:var(--color-muted)`
- Zeile 2 · `--line:var(--color-border)`
- Zeile 2 · `--orange:var(--color-accent-text)`
- Zeile 2 · `@media(max-width:1000px)`
- Zeile 2 · `@media(max-width:800px)`
- Zeile 2 · `@media(max-width:560px)`
- Zeile 3 · `@media(prefers-reduced-motion:reduce)`

## public/cms-public.css

- Zeile 1 · `@media(prefers-reduced-motion:reduce)`

## public/collectibles.css

- Zeile 8 · `--archive-gap:22px`
- Zeile 8 · `--archive-width:calc((100% - 66px)/4)`
- Zeile 20 · `@media (min-width:801px) and (max-width:1100px)`
- Zeile 20 · `--archive-width:calc((100% - 44px)/3)`
- Zeile 21 · `@media (max-width:800px)`
- Zeile 21 · `--archive-gap:25px`
- Zeile 21 · `--archive-width:calc((100% - 25px)/2)`
- Zeile 22 · `@media (max-width:560px)`
- Zeile 22 · `--archive-gap:14px`
- Zeile 22 · `--archive-width:88%`
- Zeile 23 · `@media (hover:hover) and (pointer:fine)`
- Zeile 25 · `@media (prefers-reduced-motion:reduce)`

## public/boutique.css

- Zeile 3 · `@media(max-width:1000px)`
- Zeile 4 · `@media(max-width:800px)`
- Zeile 5 · `@media(max-width:560px)`
- Zeile 6 · `@media(prefers-reduced-motion:reduce)`
- Zeile 8 · `@media(max-width:560px)`
- Zeile 17 · `@media(prefers-reduced-motion:reduce)`
- Zeile 27 · `@media(max-width:560px)`

## public/showroom.css

- Zeile 3 · `@media(min-width:1500px)`
- Zeile 4 · `@media(max-width:1100px)`
- Zeile 5 · `@media(max-width:640px)`
- Zeile 6 · `@media(prefers-reduced-motion:reduce)`
- Zeile 8 · `--ink:var(--color-page)`
- Zeile 8 · `--muted:var(--color-border)`
- Zeile 8 · `--line:color-mix(in srgb, var(--color-card) 18.82%, transparent)`
- Zeile 16 · `--ink:var(--color-brand)`
- Zeile 16 · `--muted:var(--color-muted)`
- Zeile 16 · `--line:var(--color-border)`
- Zeile 16 · `--paper:var(--color-brand)`
- Zeile 33 · `--ink:var(--color-brand)`
- Zeile 33 · `--muted:var(--color-muted)`
- Zeile 33 · `--line:var(--color-border)`
- Zeile 38 · `@media(max-width:640px)`
- Zeile 42 · `--action-fill:var(--color-brand)`
- Zeile 42 · `--action-label:var(--color-page)`
- Zeile 42 · `--action-border:color-mix(in srgb, var(--color-brand) 27.06%, transparent)`
- Zeile 50 · `--action-fill:var(--color-page)`
- Zeile 50 · `--action-label:var(--color-brand)`
- Zeile 50 · `--action-border:color-mix(in srgb, var(--color-page) 30.2%, transparent)`
- Zeile 57 · `@media(max-width:640px)`
- Zeile 58 · `@media(prefers-reduced-motion:reduce)`

## public/journal.css

- Zeile 1 · `@media(max-width:640px)`
- Zeile 3 · `--ink:var(--color-page)`
- Zeile 3 · `--muted:var(--color-on-dark-muted)`
- Zeile 3 · `--line:color-mix(in srgb, var(--color-page) 20.0%, transparent)`
- Zeile 9 · `--action-fill:var(--color-page)`
- Zeile 9 · `--action-label:var(--color-editorial)`
- Zeile 9 · `--action-border:color-mix(in srgb, var(--color-page) 36.08%, transparent)`

## public/article.css

- Zeile 2 · `--article-hero-surface:var(--color-editorial)`
- Zeile 2 · `--article-paper-surface:var(--color-page)`
- Zeile 2 · `--reading-size:20px`
- Zeile 2 · `--reading-size:23px`
- Zeile 2 · `--reading-size:26px`
- Zeile 3 · `@media(max-width:1000px)`
- Zeile 4 · `@media(max-width:640px)`
- Zeile 4 · `--reading-size:18px`
- Zeile 4 · `--reading-size:21px`
- Zeile 4 · `--reading-size:24px`
- Zeile 5 · `@media(prefers-reduced-motion:reduce)`

## public/heritage.css

- Zeile 3 · `--paper:var(--color-page)`
- Zeile 3 · `--ink:var(--color-brand)`
- Zeile 3 · `--muted:var(--color-muted)`
- Zeile 3 · `--line:var(--color-border)`
- Zeile 3 · `--orange:var(--color-accent-text)`
- Zeile 14 · `--action-fill:var(--color-brand)`
- Zeile 14 · `--action-label:var(--color-page)`
- Zeile 14 · `--action-border:var(--color-control-border)`
- Zeile 30 · `--photo-surface:var(--color-page)`
- Zeile 31 · `--photo-surface:var(--color-brand)`
- Zeile 32 · `--paper:var(--photo-surface)`
- Zeile 46 · `--ink:var(--color-page)`
- Zeile 46 · `--muted:var(--color-on-dark-muted)`
- Zeile 47 · `--line:color-mix(in srgb,var(--color-page) 24%,transparent)`
- Zeile 48 · `--color-focus:var(--color-page)`
- Zeile 64 · `--article-hero-surface:var(--color-editorial)`
- Zeile 64 · `--article-paper-surface:var(--color-page)`
- Zeile 65 · `--color-focus:var(--color-page)`
- Zeile 70 · `--color-focus:var(--color-page)`
- Zeile 77 · `--color-focus:var(--color-page)`
- Zeile 78 · `--color-focus:var(--color-brand)`
- Zeile 82 · `--ink:var(--color-brand)`
- Zeile 82 · `--muted:var(--color-muted)`
- Zeile 82 · `--line:var(--color-border)`
- Zeile 83 · `--paper:var(--color-page)`
- Zeile 83 · `--photo-surface:var(--color-page)`
- Zeile 83 · `--color-focus:var(--color-brand)`
- Zeile 104 · `--muted:var(--color-brand)`
- Zeile 130 · `@media(min-width:1101px) and (max-width:1499px)`
- Zeile 131 · `@media(max-width:1100px)`
- Zeile 132 · `@media(max-width:640px)`
- Zeile 136 · `--ink:var(--color-brand)`
- Zeile 136 · `--muted:var(--color-muted)`
- Zeile 136 · `--line:color-mix(in srgb,var(--color-brand) 24.0%,transparent)`
- Zeile 165 · `--ink:var(--color-brand)`
- Zeile 165 · `--muted:var(--color-muted)`
- Zeile 165 · `--line:color-mix(in srgb,var(--color-brand) 24.0%,transparent)`
- Zeile 168 · `@media(max-width:640px)`
- Zeile 196 · `@media(max-width:640px)`
- Zeile 238 · `@media(hover:hover) and (pointer:fine)`
- Zeile 245 · `@media(max-width:1100px)`
- Zeile 246 · `@media(max-width:640px)`
- Zeile 247 · `@media(prefers-reduced-motion:reduce)`
- Zeile 275 · `@media(hover:hover)`
- Zeile 276 · `@media(max-width:640px)`
- Zeile 277 · `@media(prefers-reduced-motion:reduce)`
- Zeile 284 · `--ink:var(--color-text-primary)`
- Zeile 284 · `--muted:var(--color-muted)`
- Zeile 285 · `--line:var(--color-control-border)`
- Zeile 285 · `--color-focus:var(--color-brand)`
- Zeile 307 · `--color-focus:var(--color-header-text)`
- Zeile 326 · `@media(max-width:1000px)`
- Zeile 327 · `@media(max-width:640px)`
- Zeile 335 · `@media(prefers-reduced-motion:reduce)`
- Zeile 350 · `@media(max-width:640px)`
- Zeile 359 · `@media(max-width:800px)`

## public/cabinet.css

- Zeile 2 · `@media(hover:hover)`
- Zeile 3 · `@media(max-width:1100px)`
- Zeile 4 · `@media(max-width:640px)`
- Zeile 5 · `@media(prefers-reduced-motion:reduce)`

## public/inquiries.css

- Zeile 2 · `@media(max-width:900px)`
- Zeile 2 · `@media(max-width:540px)`
- Zeile 3 · `@media(max-width:540px)`
- Zeile 17 · `@media(max-width:600px)`

## public/i18n/language.css

- Zeile 6 · `@media(max-width:1100px)`
- Zeile 7 · `@media(max-width:640px)`

## public/catalog-responsive.css

- Zeile 4 · `@container boutique (min-width:620px)`
- Zeile 5 · `@container boutique (min-width:620px)`
- Zeile 6 · `@container boutique (min-width:900px)`
- Zeile 7 · `@container boutique (min-width:1320px)`
- Zeile 23 · `@container boutique (max-width:619px)`
- Zeile 43 · `@media(max-width:640px)`

## public/watch-detail.css

- Zeile 49 · `@media(min-width:1000px) and (min-height:780px)`
- Zeile 50 · `@media(max-width:800px)`
- Zeile 61 · `@media(max-width:380px)`
- Zeile 67 · `@media(max-width:800px)`
- Zeile 86 · `@media(max-width:800px)`

## public/midnight-theme.css

- Zeile 4 · `--ink:var(--color-page)`
- Zeile 4 · `--muted:var(--color-on-dark-muted)`
- Zeile 4 · `--line:var(--color-track-on-dark)`
- Zeile 5 · `--color-focus:var(--color-page)`
- Zeile 5 · `--color-disabled:var(--color-on-dark-muted)`
- Zeile 10 · `--paper:var(--color-card)`
- Zeile 10 · `--photo-surface:var(--color-card)`
- Zeile 18 · `--muted:var(--color-on-dark-muted)`
- Zeile 18 · `--ink:var(--color-page)`
- Zeile 18 · `--line:var(--color-track-on-dark)`
- Zeile 18 · `--color-focus:var(--color-page)`
- Zeile 27 · `--color-focus:var(--color-brand)`
- Zeile 40 · `--ink:var(--color-brand)`
- Zeile 40 · `--muted:var(--color-muted)`
- Zeile 40 · `--line:var(--color-border)`
- Zeile 40 · `--color-focus:var(--color-brand)`
- Zeile 71 · `--ink:var(--color-page)`
- Zeile 71 · `--muted:var(--color-on-dark-muted)`
- Zeile 71 · `--line:var(--color-border-on-dark)`
- Zeile 72 · `--color-focus:var(--color-page)`
- Zeile 72 · `--color-disabled:var(--color-on-dark-muted)`
- Zeile 104 · `--ink:var(--color-brand)`
- Zeile 104 · `--muted:var(--color-muted)`
- Zeile 104 · `--line:var(--color-border)`
- Zeile 104 · `--color-focus:var(--color-brand)`

## public/editorial-frame.css

- Zeile 2 · `--frame-space:var(--card-frame-space)`
- Zeile 55 · `@container boutique (max-width:619px)`
- Zeile 56 · `--frame-space:var(--card-frame-space-compact)`
- Zeile 65 · `@media(max-width:640px)`
- Zeile 66 · `--frame-space:12px`
- Zeile 94 · `@media(prefers-reduced-motion:reduce)`

## public/editorial-folio.css

- Zeile 9 · `--ink:var(--color-page)`
- Zeile 9 · `--muted:var(--color-on-dark-muted)`
- Zeile 9 · `--line:var(--color-track-on-dark)`
- Zeile 10 · `--paper:var(--color-folio-surface)`
- Zeile 10 · `--color-focus:var(--color-page)`
- Zeile 80 · `@container boutique (max-width:619px)`
- Zeile 86 · `@media(prefers-reduced-motion:reduce)`

## public/responsive-shell.css

- Zeile 3 · `--layout-gutter:clamp(20px,4%,96px)`
- Zeile 10 · `@media(min-width:1024px)`
- Zeile 17 · `@media(max-width:640px)`
- Zeile 57 · `@media(max-width:1000px)`
- Zeile 67 · `@media(max-width:640px)`
- Zeile 68 · `--layout-gutter:20px`
- Zeile 96 · `@media(max-width:800px)`
- Zeile 109 · `@media(max-width:760px)`
- Zeile 116 · `@media(min-width:761px)`
- Zeile 119 · `@media(max-width:760px)`

## public/journal-mosaic.css

- Zeile 14 · `@media(hover:hover)`
- Zeile 15 · `@media(max-width:700px)`
- Zeile 16 · `@media(prefers-reduced-motion:reduce)`
- Zeile 19 · `@media(max-width:700px)`

## public/cinematic-hero.css

- Zeile 26 · `@media(max-width:760px)`
- Zeile 35 · `@media(prefers-reduced-motion:reduce)`

## public/ivory-noir.css

- Zeile 3 · `--color-heading-accent:var(--color-accent-text)`
- Zeile 5 · `--color-heading-accent:var(--color-heading-accent-on-dark)`
- Zeile 46 · `@media(min-width:1920px)`
- Zeile 50 · `@media(max-width:900px)`
- Zeile 56 · `@media(max-width:600px)`
- Zeile 67 · `@media(prefers-reduced-motion:reduce)`

## public/about-tapisserie.css

- Zeile 5 · `--motif-opacity: .86`
- Zeile 6 · `--tile: 42px`
- Zeile 7 · `--motif-stone: var(--color-stone)`
- Zeile 8 · `--motif-porcelain: var(--color-stone)`
- Zeile 9 · `--motif-fade: radial-gradient(ellipse 78% 110% at 86% 44%, #000 0%, rgba(0,0,0,.92) 28%, rgba(0,0,0,.36) 60%, transparent 88%)`
- Zeile 42 · `@media (min-width:761px) and (max-width:1100px)`
- Zeile 44 · `--motif-fade:radial-gradient(ellipse 90% 100% at 100% 70%, #000 0%, rgba(0,0,0,.65) 38%, transparent 90%)`
- Zeile 47 · `@media (max-width:760px)`
- Zeile 49 · `--motif-fade:radial-gradient(ellipse 105% 90% at 100% 95%, #000 0%, rgba(0,0,0,.65) 40%, transparent 92%)`
- Zeile 56 · `@media (forced-colors:active)`
- Zeile 65 · `--motif-stone:var(--color-stone)`
- Zeile 66 · `--motif-porcelain:var(--color-stone)`
- Zeile 67 · `--color-header-text:#252320`
- Zeile 68 · `--color-focus:#252320`
- Zeile 69 · `--color-border-on-dark:#8B8276`
- Zeile 70 · `--motif-fade:radial-gradient(ellipse 90% 180% at 90% 50%, #000 12%, rgba(0,0,0,.75) 60%, transparent 100%)`
- Zeile 87 · `@media(max-width:760px)`
- Zeile 91 · `@media(forced-colors:active)`
- Zeile 92 · `--color-header-text:CanvasText`

## app/admin/admin.css

- Zeile 3 · `--paper:var(--color-page)`
- Zeile 3 · `--ink:var(--color-brand)`
- Zeile 3 · `--line:var(--color-border)`
- Zeile 3 · `--muted:var(--color-muted)`
- Zeile 3 · `--accent:var(--color-accent-text)`
- Zeile 3 · `@media(min-width:1600px)`
- Zeile 3 · `@media(max-width:1150px)`
- Zeile 3 · `@media(max-width:850px)`
- Zeile 3 · `@media(max-width:600px)`
- Zeile 3 · `@media(prefers-reduced-motion:reduce)`
- Zeile 16 · `--admin-radius:12px`
- Zeile 17 · `@media(min-width:1400px)`
- Zeile 18 · `@media(max-width:1200px)`
- Zeile 19 · `@media(max-width:850px)`
- Zeile 20 · `@media(max-width:600px)`
- Zeile 29 · `@media(max-width:1000px)`

## app/globals.css

- Zeile 22 · `--background: #ffffff`
- Zeile 23 · `--foreground: #171717`
- Zeile 24 · `--card: #ffffff`
- Zeile 25 · `--card-foreground: #171717`
- Zeile 26 · `--popover: #ffffff`
- Zeile 27 · `--popover-foreground: #171717`
- Zeile 28 · `--primary: #171717`
- Zeile 29 · `--primary-foreground: #fafafa`
- Zeile 30 · `--secondary: #f5f5f5`
- Zeile 31 · `--secondary-foreground: #171717`
- Zeile 32 · `--muted: #f5f5f5`
- Zeile 33 · `--muted-foreground: #737373`
- Zeile 34 · `--accent: #f5f5f5`
- Zeile 35 · `--accent-foreground: #171717`
- Zeile 36 · `--destructive: #e7000b`
- Zeile 37 · `--border: #e5e5e5`
- Zeile 38 · `--input: #e5e5e5`
- Zeile 39 · `--ring: #a1a1a1`
- Zeile 40 · `--chart-1: #f54900`
- Zeile 41 · `--chart-2: #009689`
- Zeile 42 · `--chart-3: #104e64`
- Zeile 43 · `--chart-4: #ffb900`
- Zeile 44 · `--chart-5: #fe9a00`
- Zeile 45 · `--radius: 0.625rem`
- Zeile 46 · `--sidebar: #fafafa`
- Zeile 47 · `--sidebar-foreground: #171717`
- Zeile 48 · `--sidebar-primary: #171717`
- Zeile 49 · `--sidebar-primary-foreground: #fafafa`
- Zeile 50 · `--sidebar-accent: #f5f5f5`
- Zeile 51 · `--sidebar-accent-foreground: #171717`
- Zeile 52 · `--sidebar-border: #e5e5e5`
- Zeile 53 · `--sidebar-ring: #a1a1a1`
- Zeile 57 · `--color-background: var(--background)`
- Zeile 58 · `--color-foreground: var(--foreground)`
- Zeile 59 · `--color-card: var(--card)`
- Zeile 60 · `--color-card-foreground: var(--card-foreground)`
- Zeile 61 · `--color-popover: var(--popover)`
- Zeile 62 · `--color-popover-foreground: var(--popover-foreground)`
- Zeile 63 · `--color-primary: var(--primary)`
- Zeile 64 · `--color-primary-foreground: var(--primary-foreground)`
- Zeile 65 · `--color-secondary: var(--secondary)`
- Zeile 66 · `--color-secondary-foreground: var(--secondary-foreground)`
- Zeile 67 · `--color-muted: var(--muted)`
- Zeile 68 · `--color-muted-foreground: var(--muted-foreground)`
- Zeile 69 · `--color-accent: var(--accent)`
- Zeile 70 · `--color-accent-foreground: var(--accent-foreground)`
- Zeile 71 · `--color-destructive: var(--destructive)`
- Zeile 72 · `--color-border: var(--border)`
- Zeile 73 · `--color-input: var(--input)`
- Zeile 74 · `--color-ring: var(--ring)`
- Zeile 75 · `--color-chart-1: var(--chart-1)`
- Zeile 76 · `--color-chart-2: var(--chart-2)`
- Zeile 77 · `--color-chart-3: var(--chart-3)`
- Zeile 78 · `--color-chart-4: var(--chart-4)`
- Zeile 79 · `--color-chart-5: var(--chart-5)`
- Zeile 80 · `--color-sidebar: var(--sidebar)`
- Zeile 81 · `--color-sidebar-foreground: var(--sidebar-foreground)`
- Zeile 82 · `--color-sidebar-primary: var(--sidebar-primary)`
- Zeile 83 · `--color-sidebar-primary-foreground: var(--sidebar-primary-foreground)`
- Zeile 84 · `--color-sidebar-accent: var(--sidebar-accent)`
- Zeile 85 · `--color-sidebar-accent-foreground: var(--sidebar-accent-foreground)`
- Zeile 86 · `--color-sidebar-border: var(--sidebar-border)`
- Zeile 87 · `--color-sidebar-ring: var(--sidebar-ring)`
- Zeile 88 · `--radius-sm: calc(var(--radius) - 4px)`
- Zeile 89 · `--radius-md: calc(var(--radius) - 2px)`
- Zeile 90 · `--radius-lg: var(--radius)`
- Zeile 91 · `--radius-xl: calc(var(--radius) + 4px)`
- Zeile 92 · `--font-sans: Arial, Helvetica, sans-serif`
- Zeile 93 · `--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Liberation Mono", "Courier New", monospace`
- Zeile 97 · `@media (prefers-color-scheme: dark)`
- Zeile 99 · `--background: #0a0a0a`
- Zeile 100 · `--foreground: #ededed`
- Zeile 101 · `--card: #171717`
- Zeile 102 · `--card-foreground: #ededed`
- Zeile 103 · `--popover: #171717`
- Zeile 104 · `--popover-foreground: #ededed`
- Zeile 105 · `--primary: #ededed`
- Zeile 106 · `--primary-foreground: #171717`
- Zeile 107 · `--secondary: #262626`
- Zeile 108 · `--secondary-foreground: #ededed`
- Zeile 109 · `--muted: #262626`
- Zeile 110 · `--muted-foreground: #a1a1a1`
- Zeile 111 · `--accent: #262626`
- Zeile 112 · `--accent-foreground: #ededed`
- Zeile 113 · `--destructive: #ff6467`
- Zeile 114 · `--border: #ffffff1a`
- Zeile 115 · `--input: #ffffff26`
- Zeile 116 · `--ring: #737373`
- Zeile 117 · `--chart-1: #8e51ff`
- Zeile 118 · `--chart-2: #00bc7d`
- Zeile 119 · `--chart-3: #fe9a00`
- Zeile 120 · `--chart-4: #ad46ff`
- Zeile 121 · `--chart-5: #ff2056`
- Zeile 122 · `--sidebar: #171717`
- Zeile 123 · `--sidebar-foreground: #ededed`
- Zeile 124 · `--sidebar-primary: #8e51ff`
- Zeile 125 · `--sidebar-primary-foreground: #ededed`
- Zeile 126 · `--sidebar-accent: #262626`
- Zeile 127 · `--sidebar-accent-foreground: #ededed`
- Zeile 128 · `--sidebar-border: #ffffff1a`
- Zeile 129 · `--sidebar-ring: #737373`
