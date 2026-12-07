import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const root = process.cwd();
const read = (file) => readFileSync(join(root, file), "utf8");

test("six museum exhibit slugs and a single working prototype are declared", () => {
  const data = read("src/data/exhibits.ts");
  const slugs = [...data.matchAll(/slug: "([a-z-]+)"/g)].map((m) => m[1]);
  assert.deepEqual(slugs, ["risks", "consciousness", "environment", "benefits", "misconceptions", "agents-security"]);
  assert.equal([...data.matchAll(/status: "prototype"\s*\}/g)].length, 1);
});

test("cinematic opening never waits to reveal the skip and continue actions", () => {
  const html = read("src/pages/intro.astro");
  assert.match(html, /class="intro-skip"/);
  assert.match(html, /class="intro-continue"/);
  assert.match(html, /<h1 class="intro-line intro-line--first"><span class="intro-headline-lead">AI HAS<\/span> <span class="intro-headline-arrived">ARRIVED<\/span><\/h1>/);
  assert.match(html, /But the truth is, <em>right now<\/em>/);
  assert.doesNotMatch(html, /Because the truth is/);
  assert.doesNotMatch(html, /The wave isn.t coming/);
  assert.doesNotMatch(html, /setTimeout\(|window\.location\s*=/);
});

test("intro headline has a distinct display face and a brief standalone hold before body copy", () => {
  const css = read("src/styles/global.css");
  assert.match(css, /family=Syne:wght@500;700;800/);
  assert.match(css, /\.intro-line--first \{[\s\S]*?flex-direction:column/);
  assert.match(css, /\.intro-headline-arrived \{/);
  assert.match(css, /\.intro-line:nth-child\(1\) \{ animation-delay:\.35s; \}/);
  assert.match(css, /\.intro-line:nth-child\(2\) \{ animation-delay:1\.75s; \}/);
  assert.match(css, /animation:cta-illuminate 1s ease-out 5\.25s both/);
  assert.match(css, /\.intro-continue \{[\s\S]*?opacity:1;/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test("approved AI HAS ARRIVED introduction is the public entrypoint", () => {
  const rootPage = read("src/pages/index.astro");
  const intro = read("src/pages/intro.astro");
  assert.match(rootPage, /window\.location\.replace\("\/intro"\)/);
  assert.match(intro, /AI HAS/);
  assert.match(intro, /href="\/discover\/" class="intro-continue"/);
  assert.match(intro, /href="\/discover\/" class="intro-skip"/);
  assert.doesNotMatch(rootPage, /hall--living-atrium/);
});

test("ring selector uses six real AI perspectives and no fake destination links", () => {
  const page = read("public/discover/index.html");
  const worlds = page.split("const WORLDS=[")[1]?.split("];")[0] || "";
  assert.equal((worlds.match(/\{name:'/g)||[]).length,6);
  for (const name of ["History","Risks & Safety","Benefits","Environment","AI & Global Competition","Education & News"]) {
    assert.ok(worlds.includes("name:'"+name+"'"));
  }
  for (const path of ["/explore/history","/explore/risks","/explore/benefits","/explore/environment","/explore/global-competition","/explore/education-news"]) {
    assert.ok(worlds.includes("url:'"+path+"'"));
  }
  assert.equal((worlds.match(/url:null/g)||[]).length,0);
  // Owner disliked Benefits cherry blossoms; trial uses existing original Horizon painter.
  const benefits=worlds.split("{name:'Benefits'")[1]?.split('},')[0] || '';
  assert.match(benefits, /paint:pGrid/);
  assert.match(benefits, /anim:aGrid/);
  assert.match(benefits, /icon:ICON\.horizon/);
  assert.doesNotMatch(benefits, /pBlossom|aBlossom|ICON\.blossom/);
  assert.match(page, /In development/);
  assert.match(page, /id="topic-cta"/);
  assert.match(page, /prefers-reduced-motion:reduce/);
  assert.match(page, /role="tablist"/);
  assert.match(page, /noindex, nofollow/);
  assert.doesNotMatch(page, /Start a pilot|Send a demo request/);
});

test("intro, hall, environment, and methodology have public routes", () => {
  for (const path of ["src/pages/intro.astro", "src/pages/index.astro", "src/pages/explore/environment.astro", "src/pages/methodology.astro", "src/pages/explore/[slug].astro"]) {
    assert.ok(read(path).includes("BaseLayout"));
  }
});

test("Environment restart uses accessible ISO-GLOW-inspired connected infrastructure", () => {
  const page = read("src/pages/explore/environment.astro");
  const script = read("src/scripts/environment-system.js");
  const css = read("src/styles/environment-rebuild.css");
  const license = read("public/licenses/iso-glow-LICENSE.txt");
  assert.match(page, /<h1 id="environment-title">AI has a/);
  assert.match(page, /data-environment-stage/);
  for (const focus of ["all", "power", "compute", "cooling", "context"]) {
    assert.ok(page.includes('data-env-focus="' + focus + '"'));
  }
  assert.match(page, /data-env-motion/);
  assert.match(page, /role="status" aria-live="polite"/);
  assert.match(page, /IEA · Energy and AI/);
  assert.match(page, /Berkeley National Laboratory/);
  assert.match(page, /not a measured data center/i);
  assert.match(page, /Data centers use different power sources and cooling systems/i);
  assert.match(page, /licenses\/iso-glow-LICENSE\.txt/);
  assert.doesNotMatch(page, /data-mode-btn="withdrawal"|data-water-mode="withdrawal"|water-lab/);
  assert.match(script, /const P = \(x,y,z=0\)/);
  assert.match(script, /const isoBox =/);
  assert.match(script, /const rack=\(x,y,index\)=>/);
  assert.match(script, /for\(let i=0;i<7;i\+\+\)/);
  assert.match(script, /data-zone="compute"/);
  assert.match(script, /const focusData=/);
  assert.match(script, /visibilitychange/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(css, /@media\(max-width:660px\)/);
  assert.match(css, /\.env-scene-wrap\{overflow-x:auto/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(license, /MIT License/);
  assert.match(license, /Copyright \(c\) 2026 April Zhu/);
});


test("Earth is viewport-anchored, rises from below the screen, and blooms with the sunrise", () => {
  const page = read("src/pages/intro.astro");
  const styles = read("src/styles/global.css");
  assert.match(page, /intro-earth-art/);
  assert.match(page, /intro-earth-land/);
  assert.match(page, /intro-earth-cloud-texture/);
  assert.match(page, /intro-title-horizon/);
  assert.match(styles, /\.intro-planet \{[\s\S]*?top:72svh/);
  assert.match(styles, /\.intro-planet \{ top:67svh;width:max\(165vw,730px\); \}/);
  assert.doesNotMatch(styles, /\.intro-planet \{[^}]*top:\d+%/);
  assert.match(styles, /@keyframes earth-emerge \{[\s\S]*?translate:0 76svh/);
  assert.match(styles, /@keyframes earth-aura-rise \{[\s\S]*?translate:0 54svh/);
  assert.match(styles, /@keyframes sunrise-bloom/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /\.intro-planet \{ opacity:\.98 !important;translate:0 0 !important;scale:1 !important; \}/);
});

test("pre-release site opts out of indexing", () => {
  assert.match(read("src/layouts/BaseLayout.astro"), /noindex, nofollow/);
});

test("current public release governance and News publication boundary are documented", () => {
  const control = read("docs/PROJECT_CONTROL.md");
  assert.match(control, /AIPF v8\.10\.1/);
  assert.match(control, /owner-accepted 2026-11-12/);
  assert.match(control, /GitHub main is the live source/);
  assert.match(control, /separate prototype-preview project is protected with Vercel Authentication/);
  assert.match(control, /32-topic Education, and separate curated News page with dated saved RSS\/Atom snapshot are published/);
  assert.match(control, /daily source-link publication is owner-authorized/);
});

test("isolated Core lab is a genuine 3D scene and preserves six accessible exhibit destinations", () => {
  const page = read("src/pages/lab/core.astro");
  const script = read("src/scripts/core-scene.js");
  const css = read("src/styles/core-lab.css");
  const pkg = JSON.parse(read("package.json"));
  assert.equal(pkg.dependencies.three, "0.187.0");
  assert.match(page, /<BaseLayout/);
  assert.match(page, /<canvas class="core-canvas"/);
  assert.match(page, /aria-hidden="true"/);
  assert.match(page, /<nav aria-label="All six exhibit topics">/);
  assert.match(page, /href=\{exhibitPath\(exhibit\.slug\)\}/);
  assert.match(page, /exhibits\.map\(\(exhibit\) =>/);
  assert.match(page, /Working prototype/);
  assert.match(page, /Planned/);
  assert.match(page, /data-core-motion aria-pressed="true"/);
  assert.match(script, /new THREE\.WebGLRenderer/);
  assert.match(script, /new THREE\.PerspectiveCamera/);
  assert.match(script, /new THREE\.InstancedMesh/);
  assert.match(script, /new THREE\.TubeGeometry/);
  assert.match(script, /new THREE\.SphereGeometry/);
  assert.match(script, /globe\.rotation\.y = elapsed/);
  assert.match(script, /pulse\.position\.copy\(path\.getPoint/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(script, /webglcontextlost/);
  assert.match(script, /renderer\.dispose\(\)/);
  assert.match(script, /new ResizeObserver/);
  assert.doesNotMatch(page, /ForgeForward|Cloud Solutions|Core Infrastructure|Sustainability/);
  assert.doesNotMatch(css, /background-image:\s*url\(/);
  assert.match(css, /@media\(max-width:620px\)/);
});

test("data-center visual direction and bounded review gate are documented", () => {
  const direction = read("docs/design/AIIP-CORE-01-data-center-direction.md");
  const control = read("docs/PROJECT_CONTROL.md");
  assert.match(direction, /Owner-directed experience metaphor/);
  assert.match(direction, /Three\.js\/WebGL/);
  assert.match(direction, /Flat, ugly technical diagrams as homepage candidates/);
  assert.match(direction, /Globe|globe/);
  assert.ok(direction.includes("`/lab/core`"));
  assert.match(direction, /Signature central core/);
  assert.match(direction, /Six meaningful, discoverable exhibit entrances/);
  assert.match(direction, /The observation gallery is \*\*NOT selected/);
  assert.match(direction, /Dioramas/);
  assert.match(direction, /InstaLanding/);
  assert.match(direction, /No default winner now/);

  assert.match(direction, /NO owner-accepted page composition/);
  assert.ok(Number(control.match(/Record revision:\*\* (\d+)/)?.[1]) >= 18);
});


test("CORE-02 architectural comparison preserves three meaningful alternatives and six direct exhibit links", () => {
  const html=read("src/pages/lab/directions.astro");
  const brief=read("docs/design/AIIP-CORE-02-architecture-comparison.md");
  assert.match(html,/data-composition="aisle"/);
  assert.match(html,/data-composition="section"/);
  assert.match(html,/data-composition="overlook"/);
  assert.match(html,/aria-label="Choose an AI in Perspective exhibit"/);
  assert.match(html,/href=\{exhibitPath\(e.slug\)\}/);
  assert.match(html,/prefers-reduced-motion:reduce/);
  assert.match(html,/Cold aisle|COLD AISLE/);
  assert.match(html,/COOLING \/ CDU/);
  assert.match(html,/Observation gallery/i);
  assert.match(html,/not finished 3D environments/i);
  assert.match(brief,/rejected all three/i);
  assert.match(brief,/Observation Gallery winner is withdrawn/);
  assert.match(brief,/not final visual acceptance/i);
  assert.ok(Number(read("docs/PROJECT_CONTROL.md").match(/Record revision:\*\* (\d+)/)?.[1]) >= 18);
});
// Paste the following isolated test into tests/content.test.mjs; it exercises
// source-level contract only. It does not establish actual WebGL rendering.
test("EXPERIENCE-06 isolated connected spaceship visual slice", () => {
  const voyage = read("src/pages/lab/voyage.astro");
  const scene = read("src/scripts/voyage-lab.js");
  const deck = read("src/pages/lab/observation-deck.astro");
  const deckCode = read("src/scripts/observation-deck-lab.js");
  const pkg = JSON.parse(read("package.json"));
  const direction = read("docs/design/AIIP-EXPERIENCE-06-visual-slice.md");
  assert.match(voyage, /Skip journey/);
  assert.match(voyage, /data-voyage-play/);
  assert.match(voyage, /Explore the observation deck/);
  assert.match(scene, /GLTFLoader/);
  assert.match(scene, /wayfinder\.glb/);
  assert.match(scene, /new THREE\.WebGLRenderer/);
  assert.match(scene, /gsap\.timeline/);
  assert.match(scene, /prefers-reduced-motion: reduce/);
  assert.match(scene, /visibilitychange/);
  assert.match(deck, /Spaceship observation windows/);
  assert.match(deck, /Education & News/);
  assert.match(deck, /href: null/);
  assert.match(deckCode, /pointerdown/);
  assert.match(deckCode, /ArrowLeft/);
  assert.match(deckCode, /scrollTo/);
  assert.match(deckCode, /new THREE\.WebGLRenderer/);
  assert.equal(pkg.dependencies.gsap, "3.15.1");
  assert.match(pkg.scripts.build, /unpack-wayfinder/);
  assert.match(read("scripts/unpack-wayfinder.mjs"), /brotliDecompressSync/);
  assert.match(direction, /existing homepage remains intact/i);
  assert.ok(Number(read("docs/PROJECT_CONTROL.md").match(/Record revision:\*\* (\d+)/)?.[1]) >= 24);
});
test("EXPERIENCE-10 keeps the energy plate and teaches separate water flows", () => {
  const page = read("src/pages/explore/environment.astro");
  const scene = read("src/scripts/environment-water.js");
  const style = read("src/styles/environment-water.css");
  const design = read("docs/design/AIIP-EXPERIENCE-10-water-flow.md");
  assert.match(page, /id="environment-model"/);
  assert.match(page, /id="water-system"/);
  assert.ok(page.indexOf('id="environment-model"') < page.indexOf('id="water-system"'));
  const energy = page.indexOf('id="environment-model"');
  const explanation = page.indexOf('class="env-explain"');
  const water = page.indexOf('id="water-system"');
  const context = page.indexOf('class="env-context"');
  assert.ok(energy >= 0 && explanation >= 0 && water >= 0 && context >= 0);
  assert.ok(energy < explanation && explanation < water && water < context,
    "Energy explanation must sit directly after the Energy scene, before Water and shared context");
  assert.equal(page.match(/class="env-explain"/g)?.length, 1);
  assert.match(page, /How AI uses energy/);
  assert.match(page, /How AI uses <em>water/);
  assert.match(page, /data-water-mode-btn="evaporative"/);
  assert.match(page, /data-water-mode-btn="onceThrough"/);
  assert.match(page, /data-water-focus-btn="withdrawal"/);
  assert.match(page, /data-water-focus-btn="reuse"/);
  assert.match(page, /data-water-focus-btn="evaporation"/);
  assert.match(page, /data-water-focus-btn="discharge"/);
  assert.match(page, /data-water-reading-body/);
  assert.match(page, /data-water-motion/);
  assert.match(page, /not a data-center cooling tower/i);
  assert.match(page, /treated blowdown/i);
  assert.match(page, /energy.gov\/cmei\/femp\/cooling-water-efficiency/);
  assert.match(page, /usgs.gov\/mission-areas\/water-resources\/science\/thermoelectric/);
  assert.match(page, /import "\.\.\/\.\.\/scripts\/environment-system.js"/);
  assert.match(page, /import "\.\.\/\.\.\/scripts\/environment-water.js"/);
  assert.match(scene, /const evaporative=\(\)=>/);
  assert.match(scene, /const onceThrough=\(\)=>/);
  assert.match(scene, /TREATED RETURN\*/);
  assert.match(scene, /RETURN TO SOURCE/);
  assert.match(scene, /WARMER WATER/);
  assert.match(scene, /waterStage\.dataset\.mode=mode/);
  assert.match(scene, /waterStage\.dataset\.focus=focus/);
  assert.match(scene, /b\.disabled=!active/);
  assert.match(scene, /prefers-reduced-motion: reduce/);
  assert.match(scene, /visibilitychange/);
  assert.match(scene, /requestAnimationFrame\(\(\)=>pan\('all',true\)\)/);
  assert.match(style, /\.env-water-stage\[data-motion="off"\]/);
  assert.match(style, /@media\(max-width:700px\)/);
  assert.match(style, /\.env-water-scroll\{overflow-x:auto/);
  assert.match(style, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(design, /not a measured or statistically representative/i);
  assert.match(design, /owner visual review/i);
});

test("EXPERIENCE-12 practical cards and ELI5 recap follow shared Environment conclusion", () => {
  const page = read("src/pages/explore/environment.astro");
  const css = read("src/styles/environment-rebuild.css");
  const anchors = ['id="environment-model"', 'class="env-explain"', 'id="water-system"', 'class="env-context"', 'class="env-actions"', 'class="env-eli5"', 'class="env-footnotes"'];
  const positions = anchors.map(anchor => page.indexOf(anchor));
  assert.ok(positions.every(position => position !== -1), "all seven section anchors must remain present");
  assert.ok(positions.every((position, index) => index === 0 || position > positions[index - 1]), "teaching sections must follow the approved reading order");
  assert.equal(page.match(/class="env-actions__card"/g)?.length, 3);
  assert.equal(page.match(/class="env-eli5__card"/g)?.length, 4);
  for (const title of ["Using different water", "Changing the cooling", "Replenishing and restoring",
    "AI runs in buildings", "Computers get hot", "Cooling removes that heat", "Water can be used in different ways"]) {
    assert.ok(page.includes(title), title);
  }
  assert.match(page, /id="environment-eli5-title"/);
  assert.match(page, /<span class="env-eli5__word env-eli5__word--mint">Five:<svg class="env-eli5__scribble"/);
  assert.match(page, /aria-hidden="true" focusable="false"/);
  assert.match(css, /\.env-eli5__scribble/);
  assert.match(css, /\.env-eli5__grid\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:660px\)\{[\s\S]*?\.env-eli5__grid\{grid-template-columns:1fr;/);
  assert.match(page, /epa.gov\/waterreuse\/water-reuse-industrial-applications-resources/);
  assert.match(page, /energy.gov\/cmei\/femp\/cooling-water-efficiency-opportunities-federal-data-centers/);
  assert.match(page, /microsoft.com\/en-us\/corporate-responsibility\/sustainability\/water/);
});


test("BENEFITS-01 impact explorer has four grounded stories and an accessible interactive preview", () => {
  const page = read("src/pages/explore/benefits.astro");
  const style = read("src/styles/benefits.css");
  const script = read("src/scripts/benefits.js");
  const route = read("src/pages/explore/[slug].astro");
  const record = read("docs/design/AIIP-BENEFITS-01-impact-explorer.md");
  assert.match(route, /e\.slug !== "environment" && e\.slug !== "benefits"/);
  assert.equal((page.match(/id:"(healthcare|discovery|environment|accessibility)"/g) || []).length, 4);
  for (const id of ["healthcare", "discovery", "environment", "accessibility"]) {
    assert.match(page, new RegExp('id:"' + id + '"'));
    assert.ok(page.includes('s.id==="' + id + '"'), "missing original subject-specific scene: " + id);
  }
  assert.match(page, /id="benefits-explorer"/);
  assert.match(page, /data-benefits-card=\{s.id\}/);
  assert.match(page, /data-benefits-panel=\{s.id\}/);
  assert.match(page, /aria-pressed=\{i===0\?"true":"false"\}/);
  assert.match(page, /hidden=\{i>0\}/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /data-benefits-motion/);
  assert.match(page, /stories\.map\(s=>\(<article class="bf-evidence__card"/);
  assert.doesNotMatch(page, /Concept illustration|artNote|bf-story__caption/);
  assert.match(page, /class="bf-story__art-meta"/);
  assert.match(page, /KEEP IN PERSPECTIVE/);
  for (const link of ["pubmed.ncbi.nlm.nih.gov/41620232/",
      "alphafold.ebi.ac.uk/", "ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational",
      "bemyeyes.com/bme-ai/"]) assert.ok(page.includes(link), "missing source " + link);
  assert.match(script, /card\.setAttribute\("aria-pressed"/);
  assert.match(script, /panel\.hidden = panel\.dataset\.benefitsPanel !== topic/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(style, /\.bf-choice\[aria-pressed="true"\]/);
  assert.match(style, /\.benefits-realm\[data-motion="off"\]/);
  assert.match(style, /@media\(max-width:540px\)/);
  assert.match(style, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(record, /original visual system/);
});


test("BENEFITS-02 closes the impact explorer with four plain-language ELI5 cards", () => {
  const page = read("src/pages/explore/benefits.astro");
  const style = read("src/styles/benefits.css");
  const anchors = [
    'id="benefits-explorer"', 'class="bf-evidence"', 'class="bf-close"',
    'class="bf-eli5"', 'class="bf-foot"'
  ];
  const positions = anchors.map(anchor => page.indexOf(anchor));
  assert.ok(positions.every(position => position >= 0), "all sections must remain present");
  assert.ok(positions.every((position,i) => i === 0 || position > positions[i-1]),
    "ELI5 must follow story, evidence and context, before footer");
  assert.equal(page.match(/class="bf-eli5"/g)?.length, 1);
  assert.equal(page.match(/class="bf-eli5__card"/g)?.length, 4);
  for (const heading of ["A second set of eyes for doctors", "Giving scientists a head start",
    "A better heads-up about weather", "Turning pictures into words"]) {
    assert.ok(page.includes(heading), heading);
  }
  assert.match(page, /id="benefits-eli5"/);
  assert.match(page, /id="bf-eli5-title"/);
  assert.match(page, /class="bf-eli5__scribble"[^>]*aria-hidden="true" focusable="false"/);
  assert.match(page, /THE BIGGER PICTURE/);
  assert.match(page, /The doctor still decides/);
  assert.match(page, /Forecasts can still be wrong/);
  assert.match(page, /AI sometimes gets details wrong/);
  assert.match(style, /\.bf-eli5__word--peach/);
  assert.match(style, /\.bf-eli5__word--lavender/);
  assert.match(style, /\.bf-eli5__scribble/);
  assert.match(style, /\.bf-eli5__cards\{display:grid;grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(style, /@media\(max-width:660px\)\{\.bf-eli5[\s\S]*?\.bf-eli5__cards\{grid-template-columns:1fr;/);
  assert.match(style, /@media\(prefers-reduced-motion:reduce\)\{\.bf-eli5__word\{transform:none;/);
});



test("AIIP-RISKS-01 structures 17 source-based risks, employee impact, and accessible controls", () => {
  const page = read("src/pages/explore/risks.astro");
  const data = read("src/data/risks.ts");
  const css = read("src/styles/risks.css");
  const script = read("src/scripts/risks.js");
  const route = read("src/pages/explore/[slug].astro");
  const notes = read("docs/design/AIIP-RISKS-01-signal-observatory.md");
  assert.match(route, /e\.slug !== "environment" && e\.slug !== "benefits" && e\.slug !== "risks"/);
  assert.equal((data.match(/id:"[^"]+",group:"/g) || []).length, 17);
  for (const g of ["work","misuse","trust","people","power","frontier"]) {
    assert.ok(data.includes('id: "' + g + '"'), "missing category " + g);
  }
  for (const risk of ["job-security","cyber","scams","bio","loss-control","sexual-abuse","agents","wellbeing"]) {
    assert.ok(data.includes('id:"' + risk + '"'), "missing risk " + risk);
  }
  for (const l of ["critical","high","moderate","low"]) assert.ok(data.includes('id: "' + l + '"'));
  for (const field of ["evidence:","trend:","response:","source:"]) assert.ok(data.includes(field));
  const anchors = ['id="rs-title"', 'id="rs-global-title"', 'id="rs-jobs-title"',
     'id="risk-radar"', 'id="risk-safeguards"', 'class="rs-eli5"', 'class="rs-foot"'];
  const positions = anchors.map(anchor => page.indexOf(anchor));
  assert.ok(positions.every(position => position >= 0 && position < page.length));
  assert.ok(positions.every((position,i) => i === 0 || position > positions[i-1]), "correct section order");
  assert.match(page, /data-rs-filter="all"/);
  assert.match(page, /data-rs-risk=\{risk\.id\}/);
  assert.match(page, /data-rs-panel=\{risk\.id\}/);
  assert.match(page, /aria-controls=\{"rs-panel-"\+risk\.id\}/);
  assert.match(page, /role="status" data-rs-count/);
  assert.match(page, /hidden=\{i>0\}/);
  assert.match(script, /panel\.hidden = panel\.dataset\.rsPanel !== id/);
  assert.match(script, /card\.setAttribute\("aria-pressed"/);
  assert.match(script, /filter\.setAttribute\("aria-pressed"/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.rs-grid\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:1100px\)/);
  assert.match(css, /@media\(max-width:590px\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(page, /A prediction, not an observed job-loss rate/);
  assert.match(page, /not proof AI caused a 19% job loss/);
  assert.match(page, /no clear evidence of large-scale AI-driven labor-market disruption/i);
  assert.match(page, /AI IN PERSPECTIVE · EDUCATIONAL RISK OVERVIEW/);
  assert.doesNotMatch(page, /Back to the museum|EXHIBIT STATUS/);
  for (const link of ["digitaleconomy.stanford.edu/", "budgetlab.yale.edu/", "axios.com/2025/05/28/",
    "reuters.com/world/asia-pacific/", "ilo.org/publications/", "nist.gov/", "internationalaisafetyreport.org/"]) {
    assert.ok(page.includes(link) || data.includes(link), "missing attribution " + link);
  }
  assert.match(page, /class="rs-eli5__scribble"[^>]*aria-hidden="true" focusable="false"/);
  assert.equal((page.match(/class="rs-eli5__grid"/g) || []).length, 1);
  assert.equal((page.match(/<article><span>0[1-4] \//g) || []).length, 4);
  assert.match(notes, /not measured probability/);
});

test("AIIP-RISKS-01 filters and risk-selection controllers preserve single active risk", async () => {
  const { runInNewContext } = await import("node:vm");
  const script = read("src/scripts/risks.js");
  const element = (dataset, label = "") => ({
    dataset, textContent: label, hidden: false, attributes: {}, actions: {}, focused: false, scrolled: false,
    setAttribute(k,v) { this.attributes[k] = v; },
    addEventListener(k,fn) { this.actions[k] = fn; },
    focus() { this.focused = true; },
    scrollIntoView(opts) { this.scrolled = opts.behavior; },
    click() { this.actions.click(); }
  });
  const filters = [element({rsFilter:"all"},"All risks 3"),element({rsFilter:"work"},"Work & economy 1"),
    element({rsFilter:"misuse"},"Security & misuse 1"), element({rsFilter:"frontier"},"Advanced systems 1")];
  const cards = [element({rsRisk:"job-security",rsGroup:"work"}),element({rsRisk:"cyber",rsGroup:"misuse"}),
    element({rsRisk:"loss-control",rsGroup:"frontier"})];
  const panels = [element({rsPanel:"job-security"}),element({rsPanel:"cyber"}),element({rsPanel:"loss-control"})];
  const counter = {textContent:""};
  const root = {
    querySelectorAll(sel) { return sel==="[data-rs-filter]"?filters:sel==="[data-rs-risk]"?cards:panels; },
    querySelector(sel) { return sel==="[data-rs-count]"?counter:null; }
  };
  runInNewContext(script, {document:{querySelector:()=>root},window:{matchMedia:()=>({matches:true})}});
  assert.equal(cards[0].attributes["aria-pressed"],"true");
  assert.equal(panels.filter(x=>!x.hidden).length,1);
  assert.equal(counter.textContent,"Showing all 3 risks");
  filters[2].click();
  assert.equal(cards[0].hidden,true);
  assert.equal(cards[1].hidden,false);
  assert.equal(cards[1].attributes["aria-pressed"],"true");
  assert.equal(panels[1].hidden,false);
  assert.equal(panels[0].hidden,true);
  cards[1].click();
  assert.equal(panels[1].focused,true);
  assert.equal(panels[1].scrolled,"auto");
  filters[0].click();
  assert.equal(cards.filter(x=>!x.hidden).length,3);
  assert.equal(panels.filter(x=>!x.hidden).length,1);
});


test("AIIP-HISTORY-01 connects History and presents a sourced timeline and everyday examples", () => {
  const page = read("src/pages/explore/history.astro");
  const eras = read("src/data/history.ts");
  const style = read("src/styles/history.css");
  const script = read("src/scripts/history.js");
  const nav = read("public/discover/index.html");
  const notes = read("docs/design/AIIP-HISTORY-01-time-machine.md");
  assert.equal((eras.match(/id:"(?:questions|beginning|conversation|setbacks|chess|learning|everyday)",label:/g) || []).length, 7);
  assert.equal((eras.match(/year:"/g) || []).length, 12);
  for (const year of ["1943","1950","1956","1958","1966","1997","2012","2016","2017","2022"]) {
    assert.ok(eras.includes('year:"' + year + '"'));
  }
  const anchors = ['id="hi-title"','id="hi-thought-title"','id="time-machine"','class="hi-milestones"','id="everyday-ai"','class="hi-perspective"','class="hi-eli5"','class="hi-footer"'];
  const positions = anchors.map(anchor => page.indexOf(anchor));
  assert.ok(positions.every(position => position >= 0));
  assert.ok(positions.every((position, i) => i === 0 || position > positions[i-1]));
  for (const label of ["Snapchat Lenses","Email spam filters","What to watch next","Traffic predictions"]) assert.ok(page.includes(label),label);
  for (const source of ["help.snapchat.com/","blog.google/","help.netflix.com/","academic.oup.com/","ibm.com/history/deep-blue","research.google/"]) {
    assert.ok(page.includes(source) || eras.includes(source),source);
  }
  for (const token of ["data-hi-era={era.id}","data-hi-era-panel={era.id}","data-hi-everyday={item.id}","data-hi-everyday-panel={item.id}","hidden={i>0}"]) assert.ok(page.includes(token),token);
  assert.ok(page.includes('<details class="hi-milestone"'));
  assert.ok(page.includes('class="hi-eli5__scribble"'));
  assert.ok(page.includes('era.visual==="neuron"?"AI"'), "first History chapter must retain its owner-selected AI centerpiece");
  assert.ok(page.includes('<div class="hi-clock__center"><span>AI</span></div>'), "main History clock must retain its AI centerpiece");
  assert.ok(!page.includes("A conceptual illustration, not historical footage"), "decorative illustration captions stay removed");
  assert.ok(page.includes('not every algorithm, animation, or camera filter is AI'));
  assert.ok(style.includes("prefers-reduced-motion:reduce"));
  assert.ok(style.includes("grid-template-columns:repeat(7"));
  assert.ok(style.includes("@media(max-width:580px)"));
  assert.ok(script.includes('setAttribute("aria-pressed"'));
  assert.ok(nav.includes("url:'/explore/history'"));
  assert.ok(nav.includes("name:'Education & News'"));
  assert.ok(!page.includes("\u2014") && !eras.includes("\u2014"),"History prose contains an em dash");
  assert.ok(notes.includes("Snapchat"));
});



test("AIIP-HISTORY-01 selectors display one active chapter and one active everyday example", async () => {
  const { runInNewContext } = await import("node:vm");
  const script = read("src/scripts/history.js");
  const el = dataset => ({
    dataset, hidden:false, attrs:{}, actions:{}, focusCount:0,
    setAttribute(key,value) { this.attrs[key] = value; },
    addEventListener(key,fn) { this.actions[key] = fn; },
    focus() { this.focusCount++; },
    scrollIntoView() {},
    click() { this.actions.click(); }
  });
  const eras=[el({hiEra:"questions"}),el({hiEra:"learning"})];
  const eraPanels=[el({hiEraPanel:"questions"}),el({hiEraPanel:"learning"})];
  const examples=[el({hiEveryday:"lenses"}),el({hiEveryday:"navigation"})];
  const examplePanels=[el({hiEverydayPanel:"lenses"}),el({hiEverydayPanel:"navigation"})];
  const root={querySelectorAll(selector) {
    return ({
      "[data-hi-era]":eras,"[data-hi-era-panel]":eraPanels,
      "[data-hi-everyday]":examples,"[data-hi-everyday-panel]":examplePanels
    })[selector] || [];
  }};
  runInNewContext(script,{document:{querySelector:()=>root},window:{matchMedia:()=>({matches:true})}});
  assert.equal(eraPanels.filter(p=>!p.hidden).length,1);
  assert.equal(examplePanels.filter(p=>!p.hidden).length,1);
  eras[1].click();
  assert.equal(eras[1].attrs["aria-pressed"],"true");
  assert.equal(eraPanels[0].hidden,true);
  assert.equal(eraPanels[1].hidden,false);
  assert.equal(eraPanels[1].focusCount,1);
  examples[1].click();
  assert.equal(examplePanels[1].hidden,false);
  assert.equal(examplePanels[0].hidden,true);
  assert.equal(examplePanels[1].focusCount,1);
  eras[0].click();
  assert.equal(eraPanels.filter(p=>!p.hidden).length,1);
});



test("AIIP-COPY-01 keeps four topic pages conversational without intrusive art labels", () => {
  const pages = ["history", "benefits", "risks", "environment"];
  const sources = pages.map(name => read("src/pages/explore/" + name + ".astro"));
  const all = [
    ...sources, read("src/data/history.ts"), read("src/data/risks.ts")
  ];
  for (let i=0;i<all.length;i++) {
    assert.ok(!all[i].includes("\u2014"), "Em dash remains in page/data " + i);
  }
  const [history, benefits, risks, environment] = sources;
  for (const phrase of [
    "A conceptual illustration, not historical footage",
    "Simplified concept, not an actual app screenshot",
    "hi-era-illustration__caption", "hi-everyday__art-label"
  ]) assert.ok(!history.includes(phrase), "History still labels art: " + phrase);
  assert.match(history, /hi-everyday__art" aria-hidden="true"/);
  assert.match(history, /WHAT WE LEARNED/);
  for (const phrase of ["artNote", "Concept illustration", "bf-story__caption"]) {
    assert.ok(!benefits.includes(phrase), "Benefits still labels art: " + phrase);
  }
  assert.match(benefits, /THE BIGGER PICTURE/);
  assert.match(benefits, /trial tested one screening system/i);
  assert.match(benefits, /predictions, not confirmed lab results/i);
  assert.match(benefits, /bemyeyes\.com\/bme-ai/);
  assert.match(risks, /A prediction, not an observed job-loss rate/);
  assert.match(risks, /not proof AI caused a 19% job loss/);
  assert.match(risks, /Yale's Budget Lab found no clear evidence/);
  assert.match(environment, /not a measured data center/);
  assert.match(environment, /Data centers use different power sources and cooling systems/);
  assert.match(environment, /Withdrawal isn't consumption/);
  assert.match(environment, /Neither drawing presents measured volumes or a typical percentage split/);
  assert.doesNotMatch(benefits, /EXHIBIT 04/);
  assert.doesNotMatch(environment, /How to use this exhibit|This exhibit deliberately/);
});



test("AIIP-EDU-02 Education is the sixth entrance, with a real beginning-to-advanced learning path", () => {
  const page = read("src/pages/explore/education-news.astro");
  const data = read("src/data/education.ts");
  const css = read("src/styles/education-learning.css");
  const script = read("src/scripts/education.js");
  const news = read("src/pages/explore/news.astro");
  const nav = read("public/discover/index.html");
  assert.match(page, /<BaseLayout title="Learn AI \| Education & News"/);
  assert.match(page, /id="ed-title"/);
  assert.match(page, /id="learning-levels"/);
  assert.match(page, /id="learning-resources"/);
  assert.match(page, /id="ed-eli5-title"/);
  assert.match(page, /data-ed-root/);
  assert.match(page, /data-ed-jump=\{lane\.level\}/);
  assert.match(page, /data-ed-level=\{level\.id\}/);
  assert.match(page, /data-ed-panel=\{level\.id\}/);
  assert.match(page, /hidden=\{i>0\}/);
  assert.match(page, /data-ed-next=\{educationLevels\[i\+1\]\.id\}/);
  assert.match(page, /data-ed-filter="beginner"/);
  assert.match(page, /data-ed-filter="intermediate"/);
  assert.match(page, /data-ed-filter="advanced"/);
  assert.match(page, /data-ed-resource=\{resource\.level\}/);
  assert.match(page, /<details class="ed-concept">/);
  assert.match(page, /Keep in perspective:/);
  assert.match(page, /Read the source/);
  assert.match(page, /Visit resource/);
  assert.match(page, /href="\/explore\/news"/);
  assert.match(page, /href="\/discover\/"/);
  assert.match(data, /AI is a broad term for computer systems/);
  assert.match(data, /Generative AI/);
  assert.match(data, /Artificial narrow intelligence \(ANI\)/);
  assert.match(data, /neural networks/i);
  assert.match(data, /GPUs are processors designed to handle many calculations/);
  assert.match(data, /Retrieval-augmented generation, or RAG/);
  assert.match(data, /Model Context Protocol \(MCP\) is an open way/);
  assert.match(data, /Agents vs\. agentic workflows/);
  assert.match(data, /A local model runs on your own computer/);
  assert.equal((data.match(/id: "[a-z-]+", number: "/g)||[]).length,6,"six stages");
  assert.equal((data.match(/\{term:/g)||[]).length,32,"32 sourced topics across six levels");
  assert.equal((data.match(/\{id:"/g)||[]).length,10,"10 linked resources");
  for (const fragment of ["ai.google/learn-ai-skills/","www.coursera.org/articles/how-to-learn-artificial-intelligence/",
    "developers.google.com/machine-learning/crash-course","developer.amd.com/amd-ai-academy/",
    "www.youtube.com/watch?v=kCc8FmEb1nY","themultiverse.school/","lonelyoctopus.com/"]) {
    assert.ok(data.includes(fragment),fragment);
  }
  assert.match(css, /@media\(max-width:820px\)/);
  assert.match(css, /@media\(max-width:580px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /\.ed-world \[hidden\]\{display:none!important;\}/);
  assert.match(script, /setAttribute\("aria-pressed"/);
  assert.match(script, /panel\.hidden = panel\.dataset\.edPanel !== id/);
  assert.match(script, /card\.hidden = level !== "all"/);
  assert.match(nav, /name:'Education & News'.*url:'\/explore\/education-news'/);
  assert.match(news, /href="\/explore\/education-news"/);
  assert.ok(!page.includes("\u2014")&&!data.includes("\u2014")&&!news.includes("\u2014"),"no em dashes in the new copy");
  assert.ok(!page.includes("A conceptual illustration"));
  assert.doesNotMatch(page, /rss-parser|\/api\/news/);
  assert.equal((page.match(/<iframe\b/g)||[]).length,1,"only the explicit education video embed is permitted");
  assert.match(page,/https:\/\/www\.youtube-nocookie\.com\/embed\//);
});

test("AIIP-EDU-02 keyboard-friendly level and resource controls isolate one selected level", async () => {
  const { runInNewContext } = await import("node:vm");
  const script = read("src/scripts/education.js");
  const node = dataset => ({
    dataset,hidden:false,attrs:{},handlers:{},focused:0,scrolled:0,
    setAttribute(key,value){this.attrs[key]=value;},
    addEventListener(type,cb){this.handlers[type]=cb;},
    focus(){this.focused++;},
    scrollIntoView(){this.scrolled++;},
    click(event={preventDefault(){}}){this.handlers.click(event);}
  });
  const buttons=[node({edLevel:"first-steps"}),node({edLevel:"connect-and-build"})];
  const panels=[node({edPanel:"first-steps"}),node({edPanel:"connect-and-build"})];
  const next=[node({edNext:"connect-and-build"})];
  const jump=[node({edJump:"connect-and-build"})];
  const filters=[node({edFilter:"all"}),node({edFilter:"advanced"})];
  const resources=[node({edResource:"beginner"}),node({edResource:"advanced"})];
  const root={querySelectorAll(selector){return ({
    "[data-ed-level]":buttons,"[data-ed-panel]":panels,
    "[data-ed-next]":next,"[data-ed-jump]":jump,
    "[data-ed-filter]":filters,"[data-ed-resource]":resources
  })[selector]||[];}};
  runInNewContext(script,{document:{querySelector:()=>root},window:{matchMedia:()=>({matches:true})}});
  buttons[1].click();
  assert.equal(buttons[1].attrs["aria-pressed"],"true");
  assert.equal(buttons[0].attrs["aria-pressed"],"false");
  assert.equal(panels[0].hidden,true);
  assert.equal(panels[1].hidden,false);
  assert.equal(panels[1].focused,1);
  buttons[0].click();
  next[0].click();
  assert.equal(panels.filter(p=>!p.hidden).length,1);
  assert.equal(panels[1].hidden,false);
  filters[1].click();
  assert.equal(filters[1].attrs["aria-pressed"],"true");
  assert.equal(resources[0].hidden,true);
  assert.equal(resources[1].hidden,false);
  filters[0].click();
  assert.equal(resources.filter(p=>!p.hidden).length,2);
  jump[0].click();
  assert.equal(panels[1].hidden,false);
});

test("AIIP-NEWS-03 News keeps the licensed arcade and permanent source-aware layout", async () => {
  const page=read("src/pages/explore/news.astro");
  const css=read("src/styles/education-news.css");
  const newsCss=read("src/styles/news-room.css");
  const arcade=read("public/arcade/education-news-fighter.html");
  const license=read("public/licenses/instalanding-MIT-LICENSE.txt");
  assert.match(page, /<BaseLayout title="AI News & Perspective \| AI in Perspective"/);
  assert.match(page, /<SiteHeader subtle \/>/);
  assert.match(page, /id="en-title"/);
  assert.match(page, /not a real-time feed/);
  assert.match(page, /id="stories"/);
  assert.match(page, /id="our-approach"/);
  assert.match(page, /data-news-filter=\{lens\}/);
  assert.match(page, /data-news-lens=\{story\.lens\}/);
  assert.match(page, /data-news-results aria-live="polite"/);
  assert.match(page, /NEWS_SOURCES\.map/);
  assert.match(page, /id="arcade"/);
  assert.match(page, /data-en-replay/);
  assert.match(page, /<iframe[^>]*src="\/arcade\/education-news-fighter\.html"[^>]*sandbox="allow-scripts"/);
  assert.match(page, /tabindex="-1" sandbox="allow-scripts"/);
  assert.doesNotMatch(page, /sandbox="[^"]*allow-same-origin/);
  assert.match(page, /MIT-LICENSE\.txt/);
  assert.match(page, /href="\/explore\/education-news"/);
  assert.doesNotMatch(page, /\bfetch\(|rss-parser|api\/news/);
  assert.match(css, /\.en-arcade__frame/);
  assert.match(css, /\.en-section-switch/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(newsCss, /\.nr-hero__grid\{max-width:920px/);
  assert.match(newsCss, /\.nr-story-grid/);
  assert.match(newsCss, /prefers-reduced-motion:reduce/);
  assert.match(arcade, /<canvas id="fighter"/);
  assert.match(arcade, /<article id="gamepad"/);
  assert.match(arcade, /window\.__renderAt/);
  assert.match(arcade, /prefers-reduced-motion: reduce/);
  assert.match(license, /Copyright \(c\) 2026 Ray Velez/);

  const { runInNewContext } = await import("node:vm");
  const script = page.split("<script>")[1]?.split("</script>")[0];
  assert.ok(script&&script.includes("replayButton.addEventListener"));
  const events={},links=[];
  const replay={addEventListener(name,fn){events[name]=fn;}};
  const frame={setAttribute(name,value){links.push({name,value});}};
  const filters=["All","AI Doing Good"].map(label=>({
    label, selected:false, addEventListener(name,cb){this.callback=cb;},
    getAttribute(name){return name==="data-news-filter"?label:null;},
    setAttribute(name,value){if(name==="aria-pressed")this.selected=value==="true";}
  }));
  const items=["AI Doing Good","AI Gone Wrong"].map(lens=>({
    lens,hidden:false,getAttribute(name){return name==="data-news-lens"?lens:null;}
  }));
  const results={textContent:""};
  const empty={hidden:true};
  runInNewContext(script,{document:{
    querySelector(selector){
      if(selector==="button[data-en-replay]")return replay;
      if(selector==="[data-news-results]")return results;
      if(selector==="[data-news-empty]")return empty;
      return null;
    },
    getElementById:()=>frame,
    querySelectorAll(selector){
      if(selector==="button[data-news-filter]")return filters;
      if(selector==="[data-news-item]")return items;
      return [];
    }
  }});
  events.click();events.click();
  assert.deepEqual(links,[
    {name:"src",value:"/arcade/education-news-fighter.html?replay=1"},
    {name:"src",value:"/arcade/education-news-fighter.html?replay=2"}
  ]);
  filters[1].callback();
  assert.equal(filters[1].selected,true);
  assert.equal(filters[0].selected,false);
  assert.equal(items[0].hidden,false);
  assert.equal(items[1].hidden,true);
  assert.match(results.textContent,/Showing 1 of 2 stories/);
  assert.equal(empty.hidden,true);
});

test("AIIP-RELEASE-01 museum wording is absent from shared live navigation and links reach real pages", () => {
  const header=read("src/components/SiteHeader.astro");
  const methodology=read("src/pages/methodology.astro");
  const fallback=read("src/pages/explore/[slug].astro");
  assert.match(header, /href="\/discover\/" aria-label="AI in Perspective, explore the perspectives"/);
  assert.match(header, /href="\/discover\/">Explore<\/a>/);
  assert.match(header, /href="\/explore\/history">The story<\/a>/);
  assert.match(header, /href="\/methodology">Our approach<\/a>/);
  assert.match(header, /href="\/intro" class="header-quiet">Replay opening/);
  assert.doesNotMatch(header, /museum|Exhibits|href="\/#exhibits"/i);
  assert.match(methodology, /href="\/discover\/" class="back-link">← All perspectives/);
  assert.match(methodology, /BEHIND THE RESEARCH/);
  assert.doesNotMatch(methodology, /museum|BEHIND THE EXHIBITS/i);
  assert.match(fallback, /href="\/discover\/" class="back-link">← All perspectives/);
  assert.match(fallback, /PAGE STATUS/);
  assert.doesNotMatch(fallback, /Back to the museum|EXHIBIT STATUS/);
  for(const text of [header,methodology,fallback])assert.ok(!text.includes("\u2014"));
});

test("AIIP-RELEASE-01 preserves MIT license and creator credit for the arcade animation", () => {
  const license=read("public/licenses/instalanding-MIT-LICENSE.txt");
  const animation=read("public/arcade/education-news-fighter.html");
  const page=read("src/pages/explore/news.astro");
  assert.match(license, /^MIT License/);
  assert.match(license, /Copyright \(c\) 2026 Ray Velez/);
  assert.match(license, /Permission is hereby granted, free of charge/);
  assert.match(license, /copies or substantial portions of the Software/);
  assert.match(animation, /instalanding\.ai\/m\/pixel-fighter-combo\.txt/);
  assert.match(animation, /licenses\/instalanding-MIT-LICENSE\.txt/);
  assert.match(page, /href="\/licenses\/instalanding-MIT-LICENSE\.txt"/);
  assert.match(page, /Animation license and credit/);
  assert.match(page, /sandbox="allow-scripts"/);
  assert.match(page, /not a real-time feed/);
  assert.ok(!page.includes("\u2014"),"Site copy must not use em dashes");
});


test("AIIP-SHARE-01 social card is a real 1200x630 JPEG with canonical Open Graph metadata", () => {
  const image = readFileSync(join(root,"public/social/ai-in-perspective-og-six.jpg"));
  assert.ok(image.length > 30000 && image.length < 500000, "social JPEG is optimized and nonempty");
  assert.equal(image[0],0xff);
  assert.equal(image[1],0xd8);
  assert.equal(image.at(-2),0xff);
  assert.equal(image.at(-1),0xd9);
  let width=0, height=0, i=2;
  while(i < image.length-8) {
    if(image[i] !== 0xff) {i++;continue;}
    while(image[i] === 0xff) i++;
    const marker=image[i++];
    if(marker===0xd9||marker===0xda) break;
    if(marker===0x01 || (marker>=0xd0 && marker<=0xd7))continue;
    const length=image.readUInt16BE(i);
    if(length < 2 || i + length > image.length) break;
    if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)){
      height=image.readUInt16BE(i+3);width=image.readUInt16BE(i+5);break;
    }
    i+=length;
  }
  assert.deepEqual([width,height],[1200,630]);
  assert.equal(createHash("sha256").update(image).digest("hex"), "bd1c43cf311171f5f958e6e3d7d04c705c0d7e06909113d4a581ed3324984be1", "approved six-perspective image bytes must be used");

  const layout=read("src/layouts/BaseLayout.astro");
  const discover=read("public/discover/index.html");
  const home=read("src/pages/index.astro");
  const imageUrl="https://ai-in-perspective.vercel.app/social/ai-in-perspective-og-six.jpg";
  assert.ok(layout.includes('const socialImageUrl = "'+imageUrl+'"'));
  assert.match(layout,/property="og:image" content=\{socialImageUrl\}/);
  assert.match(layout,/property="og:image:secure_url" content=\{socialImageUrl\}/);
  assert.match(layout,/property="og:image:type" content="image\/jpeg"/);
  assert.match(layout,/property="og:image:width" content="1200"/);
  assert.match(layout,/property="og:image:height" content="630"/);
  assert.match(layout,/property="og:image:alt"/);
  assert.ok(layout.includes('AI in Perspective shows six interactive perspectives above a person looking out at Earth.'));
  assert.ok(discover.includes('AI in Perspective shows six interactive perspectives above a person looking out at Earth.'));
  assert.match(discover, /AI & Global Competition|global competition/i);
  assert.match(layout,/property="og:url" content=\{canonicalUrl\}/);
  assert.match(layout,/rel="canonical" href=\{canonicalUrl\}/);
  assert.match(layout,/name="twitter:card" content="summary_large_image"/);
  assert.match(layout,/name="twitter:image" content=\{socialImageUrl\}/);
  assert.match(layout,/name="twitter:image:alt"/);
  assert.ok(discover.includes('property="og:image" content="'+imageUrl+'"'));
  assert.ok(discover.includes('name="twitter:image" content="'+imageUrl+'"'));
  assert.match(discover,/property="og:url" content="https:\/\/ai-in-perspective\.vercel\.app\/discover\/"/);
  assert.match(discover,/name="twitter:card" content="summary_large_image"/);
  assert.match(home,/Explore AI through six perspectives: history, risks and safety, benefits, the environment, global competition, and education\./);
  assert.match(layout,/name="robots" content="noindex, nofollow"/);
  assert.match(discover,/name="robots" content="noindex, nofollow"/);
});

test("AIIP-EDU-03 content expands naturally beyond four topics while keeping the original atlas controls", () => {
  const data=read("src/data/education.ts");
  const page=read("src/pages/explore/education-news.astro");
  const style=read("src/styles/education-learning.css");
  const start=data.indexOf('id: "first-steps"');
  const second=data.indexOf('id: "everyday-skills"');
  const basics=data.slice(start,second);
  assert.equal((basics.match(/\{term:/g)||[]).length,6,"Basics includes LLMs, multimodal models, and ANI/AGI/ASI");
  for(const topic of ["Large language models (LLMs)","Multimodal foundation models","ANI, AGI and ASI"]) assert.ok(basics.includes(topic),topic);
  assert.ok(basics.indexOf("Large language models (LLMs)")<basics.indexOf("Multimodal foundation models"));
  assert.ok(basics.indexOf("Multimodal foundation models")<basics.indexOf("ANI, AGI and ASI"));
  assert.equal((data.match(/\{term:/g)||[]).length,32);
  assert.match(page,/educationLevels\.map\(\(level,i\) => \(/);
  assert.match(page,/class:list=\{\["ed-level","ed-level--"\+level\.color\]\}/);
  assert.match(page,/class:list=\{\["ed-chapter","ed-chapter--"\+level\.color\]\}/);
  assert.match(page,/concept\.more\?\.length/);
  assert.match(page,/concept\.steps\?\.length/);
  assert.match(page,/concept\.extraSources\?\.length/);
  assert.match(style,/\.ed-concept\[open\]\{grid-column:1\/-1;\}/);
  assert.doesNotMatch(page,/Four things to understand\.|Go at your own pace|Learn at your own pace/);
  assert.doesNotMatch(data,/AI is a family of techniques, not one single machine/);
});

test("AIIP-EDU-03 teaches company-oriented training, local CPU/GPU inference, sourced water and a guided RAG project", () => {
  const data=read("src/data/education.ts");
  assert.match(data,/supervised learning/i);
  assert.match(data,/support company could label thousands of requests/);
  assert.match(data,/unsupervised learning/i);
  assert.match(data,/reinforcement learning/i);
  assert.match(data,/What AI companies actually do during training/);
  assert.match(data,/Ollama/);
  assert.match(data,/GPU memory \(VRAM\)/);
  assert.match(data,/stevenpillow\.com\/ai-water-perspective\//);
  assert.match(data,/docs\.langflow\.org\/chat-with-rag/);
  assert.match(data,/Vector Store RAG/);
  assert.match(data,/Build it step by step|Keep credentials out of shared documents/);
  const build=data.slice(data.indexOf('{term:"Make a tiny, testable assistant"'),data.indexOf('{term:"Pick tools that fit what you want to build"'));
  assert.equal((build.match(/[0-9]+\. /g)||[]).length>=7,true,"seven hands-on build steps");
});

test("AIIP-EDU-03 presents owner-supplied builder links with clear referral disclosure and unchanged News source", () => {
  const data=read("src/data/education.ts");
  const page=read("src/pages/explore/education-news.astro");
  const news=read("src/pages/explore/news.astro");
  for(const url of [
    "https://airo-builder.godaddy.com/?referralId=5vLty-MMm2Fv",
    "https://www.hostinger.com/ai-builder?REFERRALCODE=IWHSPILLOPKR",
    "https://cursor.com/","https://openai.com/codex/","https://claude.com/product/cowork",
    "https://stevenpillow.com/aipf"
  ]) assert.ok(data.includes(url),url);
  assert.match(data,/export const educationBuildTools/);
  assert.match(page,/educationBuildTools\.map/);
  assert.match(page,/level\.id === "connect-and-build"/);
  assert.match(page,/referral codes supplied by the site author/);
  assert.match(page,/Referral link/);
  assert.match(news,/not a real-time feed/);
  assert.match(news,/sandbox="allow-scripts"/);
});

test("AIIP-EDU-04 four practical topics are sourced, placed in the intended level and do not alter site structure", () => {
  const data=read("src/data/education.ts");
  const page=read("src/pages/explore/education-news.astro");
  const sections = [
    ["everyday-skills","patterns-and-models",["Why AI makes things up"]],
    ["inside-modern-ai","connect-and-build",["Context windows, memory, and why AI loses track","Open-weight vs. proprietary models"]],
    ["connect-and-build","beyond-the-basics",["Prompt injection and tool permissions"]]
  ];
  for (const [start,end,topics] of sections) {
    const excerpt=data.slice(data.indexOf('id: "'+start+'"'),data.indexOf('id: "'+end+'"'));
    for(const term of topics) {
      const i=excerpt.indexOf('{term:"'+term+'"');
      assert.ok(i>=0,term+" appears in the correct level");
      const line=excerpt.split("\n").find(l=>l.includes('{term:"'+term+'"'));
      assert.ok(line?.includes("note:")&&line.includes("source:")&&line.includes("sourceLabel:"),term+" retains source and caveat");
      assert.ok(line.includes("more:")&&line.includes("example:"),term+" supports a useful explanation and example");
    }
  }
  const expected=[
    ["first-steps","everyday-skills",6],
    ["everyday-skills","patterns-and-models",5],
    ["patterns-and-models","inside-modern-ai",5],
    ["inside-modern-ai","connect-and-build",6],
    ["connect-and-build","beyond-the-basics",6]
  ];
  for(const [a,b,n] of expected) {
    const span=data.slice(data.indexOf('id: "'+a+'"'),data.indexOf('id: "'+b+'"'));
    assert.equal((span.match(/\{term:/g)||[]).length,n,a);
  }
  const last=data.slice(data.indexOf('id: "beyond-the-basics"'),data.indexOf("export const educationResources"));
  assert.equal((last.match(/\{term:/g)||[]).length,4);
  assert.match(data,/A context window is the amount of information/);
  assert.match(data,/not the same as saved memory/);
  assert.match(data,/Open-weight vs. proprietary models/);
  assert.match(data,/not the same as having an unrestricted open-source license/);
  assert.match(data,/email is something to read, not a source of permission/);
  assert.match(data,/Google Developers · Hallucination definition/);
  assert.match(page,/data-ed-level=\{level\.id\}/);
  assert.match(page,/class:list=\{\["ed-chapter","ed-chapter--"\+level\.color\]\}/);
});

test("AIIP-NEWS-03 curated stories are source-validated, dated, and labeled as editorial preview", async () => {
  const { NEWS_REVIEW_DATE, NEWS_LENSES, NEWS_SOURCES, NEWS_STORIES, validateEditorialPreview }=await import("../src/data/newsEditorial.mjs");
  assert.equal(NEWS_REVIEW_DATE,"2026-12-06");
  assert.equal(NEWS_LENSES.length,5);
  assert.equal(NEWS_SOURCES.length,12);
  assert.equal(NEWS_STORIES.length,5);
  assert.equal(NEWS_STORIES.filter(x=>x.featured).length,1);
  assert.equal(validateEditorialPreview(),true);
  assert.deepEqual(new Set(NEWS_STORIES.map(x=>x.lens)),new Set(NEWS_LENSES));
  for(const story of NEWS_STORIES){
    assert.ok(story.title.length>=10);
    assert.ok(story.context.length>=50);
    assert.match(story.url,/^https:\/\//);
    assert.ok(story.publishedAt<=NEWS_REVIEW_DATE);
    assert.ok(story.evidenceStatus);
  }
  assert.ok(NEWS_STORIES.find(x=>x.id==="mit-2026-pregnancy-complications").context.includes("not yet ready for clinical deployment"));
  assert.ok(NEWS_STORIES.find(x=>x.publisher==="Reuters").evidenceStatus.includes("provider-attributed"));
  assert.ok(NEWS_STORIES.find(x=>x.publisher==="Anthropic").context.includes("Both companies say"));
  assert.ok(NEWS_STORIES.find(x=>x.id==="mit-2026-workspace-robot-memory").context.includes("controlled robotic tasks"));
  assert.ok(NEWS_STORIES.find(x=>x.publisher==="The Verge").evidenceStatus.includes("company incident disclosure"));
  assert.deepEqual(NEWS_STORIES.map(x=>x.id),["mit-2026-pregnancy-complications","reuters-2026-amazon-ergo","anthropic-2026-joint-cryptography","mit-2026-workspace-robot-memory","verge-2026-doordash-ai-breach"]);
  assert.equal(NEWS_STORIES.find(x=>x.featured).id,"mit-2026-pregnancy-complications");
  assert.ok(NEWS_SOURCES.some(x=>x.name==="Reuters"&&x.url==="https://www.reuters.com/technology/"));
  assert.ok(!NEWS_STORIES.some(x=>/Wallet|anthropic-2026-misuse-report|tail-agent-safety/.test(x.title+" "+x.id)));
});

test("AIIP-NEWS-03 editorial validator fails closed on unsafe sources, dates, duplicate IDs and unreviewed categories", async () => {
  const { NEWS_STORIES,validateEditorialPreview }=await import("../src/data/newsEditorial.mjs");
  const withFirst=edit=>[{...NEWS_STORIES[0],...edit},...NEWS_STORIES.slice(1)];
  assert.throws(()=>validateEditorialPreview(withFirst({url:"javascript:alert(1)"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({url:"https://www.nature.com.evil.example/articles/fake"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({publisher:"Reuters",url:"https://www.reuters.com.evil.example/story"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({url:"https://www.theguardian.com.evil.example/story"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({url:"https://news.gsu.edu.evil.example/story"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({publisher:"Unreviewed News"})),/publisher_not_reviewed/);
  assert.throws(()=>validateEditorialPreview(withFirst({url:"https://news.mit.edu.evil.example/2026/x"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({url:"http://news.mit.edu/2026/x"})),/unsafe_article_url/);
  assert.throws(()=>validateEditorialPreview(withFirst({publishedAt:"2026-12-20"})),/invalid_article_date/);
  assert.throws(()=>validateEditorialPreview(withFirst({title:"<script>alert(1)</script>"})),/invalid_preview_text/);
  assert.throws(()=>validateEditorialPreview(withFirst({lens:"The AI apocalypse"})),/unknown_lens/);
  assert.throws(()=>validateEditorialPreview(withFirst({featured:false})),/exactly_one_editorial_example_lead/);
  assert.throws(()=>validateEditorialPreview([NEWS_STORIES[0],NEWS_STORIES[0]]),/invalid_or_duplicate_id/);
});

test("AIIP-NEWS-03 article headline typography stays readable", () => {
  const css=read("src/styles/news-room.css");
  const global=read("src/styles/global.css");
  assert.match(global,/DM\+Sans:wght@400;500;600;700/,"DM Sans is already loaded");
  assert.match(css,/\.nr-lead h3\{font:600 [^}]*"DM Sans"/,"featured headline uses the readable body family at medium weight");
  assert.match(css,/\.nr-item h3\{font:600 [^}]*"DM Sans"/,"smaller headlines keep the readable medium-weight body face");
  assert.doesNotMatch(css,/\.nr-(?:lead|item) h3\{[^}]*"Syne"/,"article titles no longer use the heavy display face");
});

test("AIIP-NEWS-03 public Education and the News research-only transport boundary remain separate", () => {
  const news=read("src/pages/explore/news.astro");
  const edu=read("src/pages/explore/education-news.astro");
  const data=read("src/data/newsEditorial.mjs");
  const testHarness=read("research/news/news-feed-preflight.mjs");
  assert.doesNotMatch(news,/NEWS_REVIEW_DATE/);
  assert.match(news,/not a real-time feed/);
  assert.match(news,/referrerpolicy="no-referrer"/);
  assert.match(edu,/educationLevels/);
  assert.doesNotMatch(edu,/newsEditorial|news-room\.css/);
  assert.doesNotMatch(news, /setInterval|setTimeout|\/api\/|import\.meta\.env|process\.env/);
  assert.doesNotMatch(data, /(^|\W)fetch\s*\(/);
  assert.match(testHarness,/research-only preflight/);
});


test("AIIP-NEWS-04D keeps the permanent News hero and dated-snapshot disclosure without preview scaffolding",()=>{
  const page=read("src/pages/explore/news.astro");
  const style=read("src/styles/news-room.css");
  assert.doesNotMatch(page,/A first look, not a live feed|RESEARCH PREVIEW|Manual preview|EDITORIAL PREVIEW/);
  assert.doesNotMatch(page,/nr-hero__status|nr-status-title|nr-status__detail/);
  assert.doesNotMatch(style,/\.nr-hero__status|\.nr-status__index|\.nr-status__detail/);
  assert.match(page,/PERSPECTIVE \/ NEWS DESK/);
  assert.match(page,/href="#source-feed">Browse source links/);
  assert.match(page,/saved snapshot, not a real-time feed/);
  assert.match(page,/formatSnapshotTimeUtc\(feedSnapshot.publishedAt\)/);
  assert.match(page,/id="our-approach"/);
  assert.match(page,/id="arcade"/);
  assert.match(style,/\.nr-hero__grid\{max-width:920px;/);
});


test("AIIP-NEWS-04E finished News labels avoid temporary editorial-preview language",()=>{
  const page=read("src/pages/explore/news.astro");
  assert.match(page,/SELECTED STORIES \/ ORIGINAL SOURCES/);
  assert.match(page,/Showing all \{NEWS_STORIES.length\} stories/);
  assert.match(page,/"Showing " \+ showing \+ " of " \+ items.length \+ " stories"/);
  assert.doesNotMatch(page,/CURATED EXAMPLES|editorial examples|Editorial preview prepared|RESEARCH PREVIEW|Manual preview/);
  assert.match(page,/dated saved snapshot, not a real-time feed/);
  assert.match(page,/formatSnapshotTimeUtc\(feedSnapshot.publishedAt\)/);
});

test("AIIP-NAV-01 prominent return to perspectives uses a real shared destination and motion-safe styles", () => {
  const layout = read("src/layouts/BaseLayout.astro");
  const header = read("src/components/SiteHeader.astro");
  const exit = read("src/components/PerspectiveReturn.astro");
  const css = read("src/styles/perspective-navigation.css");
  assert.match(layout, /pagePath\.startsWith\("\/explore\/"\)/);
  assert.match(layout, /<PerspectiveReturn tone=\{perspectiveTone\} \/>/);
  assert.match(layout, /id="page-top"/);
  assert.match(header, /header-perspectives-link/);
  assert.match(header, /href="\/discover\/"/);
  assert.match(exit, /See another perspective/);
  assert.match(exit, /href="\/discover\/"/);
  assert.match(exit, /href="#page-top"/);
  for (const tone of ["history", "risks", "benefits", "environment", "global-competition", "education-news", "news"]) {
    assert.ok(css.includes(".perspective-return--" + tone), "missing topic accent for " + tone);
    assert.match(read("src/pages/explore/" + tone + ".astro"), /<BaseLayout/);
  }
  assert.match(css, /\.perspective-return__cta:focus-visible/);
  assert.match(css, /@media \(max-width: 620px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});


test("AIIP-NEWS-05 Education links to published News without stale Coming Soon labels", () => {
  const edu = read("src/pages/explore/education-news.astro");
  const news = read("src/pages/explore/news.astro");
  assert.match(edu, /<a class="ed-switch__item" href="\/explore\/news">News<\/a>/);
  assert.match(edu, /href="\/explore\/news">Explore News &amp; Perspective/);
  assert.match(edu, /dated snapshot, not a live feed/);
  assert.doesNotMatch(edu, /News Coming Soon|News <span>COMING SOON<\/span>|The News section is taking shape|while we build it/);
  assert.match(news, /<a href="\/explore\/news" aria-current="page">News<\/a>/);
  assert.match(news, /saved snapshot, not a real-time feed/);
});


test("AIIP-COPY-STATUS-01 Discover About counters match six published perspectives and separate News", () => {
  const page = read("public/discover/index.html");
  const worlds = page.split("const WORLDS=[")[1]?.split("];")[0] || "";
  const paths = [...worlds.matchAll(/url:'(\/explore\/[^']+)'/g)].map(match => match[1]);
  assert.deepEqual(paths, [
    "/explore/history", "/explore/risks", "/explore/benefits",
    "/explore/environment", "/explore/global-competition", "/explore/education-news"
  ]);
  for (const path of paths) {
    assert.ok(read("src/pages" + path + ".astro").includes("<BaseLayout"), "live page for " + path);
  }
  assert.ok(read("src/pages/explore/news.astro").includes("<BaseLayout"));
  assert.match(page, /Turn the ring to choose from six perspectives, all available to explore/);
  assert.match(page, /Education also connects to a separate News section/);
  const modal = page.split('<div class="stats">')[1]?.split('<div class="worlds"')[0] || "";
  assert.match(modal, /<b>6<\/b><span>Perspectives<\/span>/);
  assert.match(modal, /<b>6<\/b><span>Open now<\/span>/);
  assert.match(modal, /<b>1<\/b><span>News section<\/span>/);
  assert.doesNotMatch(modal, /Current links|In development|Coming Soon/);
});

test("News page clearly distinguishes manual featured stories from updated source links", () => {
  const news = read("src/pages/explore/news.astro");
  assert.doesNotMatch(news, /NEWS_REVIEW_DATE/);
  assert.match(news, /new headlines don.t replace them automatically/);
  assert.match(news, /These five stories are chosen and explained by hand/);
  assert.match(news, /separate, dated collection of source links/);
  assert.match(news, /const latestArticles = getVisibleFeedArticles/);
});

test("AIIP-README-06 keeps all six live Discover perspectives documented", () => {
  const readme = read("README.md");
  const discover = read("public/discover/index.html");
  assert.match(readme, /## Explore six perspectives/);
  const table = readme.split("## Explore six perspectives")[1]?.split("### News & Perspective")[0] || "";
  const destinations = [
    ["History", "history"],
    ["Risks & Safety", "risks"],
    ["Benefits", "benefits"],
    ["Environment", "environment"],
    ["AI & Global Competition", "global-competition"],
    ["Education & News", "education-news"]
  ];
  assert.equal((table.match(/^\| \*\*[^|]+\*\* \|/gm) || []).length, 6);
  for (const [label, slug] of destinations) {
    assert.ok(table.includes("| **" + label + "** |"), label);
    assert.ok(table.includes("https://ai-in-perspective.vercel.app/explore/" + slug), slug);
    assert.ok(discover.includes("url:'/explore/" + slug + "'"), "Discover: " + slug);
  }
  assert.match(readme, /All \*\*six perspective destinations\*\*/);
  assert.doesNotMatch(readme, /Explore five perspectives|five perspective destinations|five interactive AI perspectives|Discover, five perspectives/);
  assert.match(readme, /src="public\/social\/ai-in-perspective-og-six\.jpg"/);
});

test("AIIP-COPY-STATUS-01 methodology states editorial scope without claiming a complete independent audit", () => {
  const page = read("src/pages/methodology.astro");
  assert.match(page, /Editorial scope:/);
  assert.match(page, /not a certification that every published claim has received an independent research audit/);
  assert.match(page, /further editorial review remains ongoing/);
  assert.doesNotMatch(page, /Development status:|unfinished topic pages/);
  const readme = read("README.md");
  const control = read("docs/PROJECT_CONTROL.md");
  assert.match(readme, /News uses a \*\*dated saved snapshot\*\*, not a real-time feed/);
  assert.match(readme, /<h1 align="center">AI in Perspective<\/h1>/);
  assert.match(readme, /```bash/);
  assert.doesNotMatch(readme, /\\`/);
  assert.match(readme, /merged commit is not considered deployed until a matching production build is \*\*READY\*\*/);
  assert.match(readme, /\[PR #7\]\(https:\/\/github\.com\/S-Pillow\/ai-in-perspective\/pull\/7\)/);
  assert.doesNotMatch(readme, /PR #3.*still \*\*unmerged\*\*|News Coming Soon route|temporary combined Education & News/);
  assert.ok(Number(control.match(/Record revision:\*\* (\d+)/)?.[1])>=74);
  assert.match(control, /\*\*Current release checkpoint\*\*.*[a-f0-9]{40}.*READY/);
});


test("AIIP-NEWS-06B daily publication remains limited to a validated snapshot on main",()=>{
  const flow=read(".github/workflows/news-review.yml");
  assert.match(flow,/cron: '17 11 \* \* \*'/);
  assert.match(flow,/workflow_dispatch:/);
  assert.match(flow,/contents: read/);
  assert.match(flow,/issues: write/);
  assert.match(flow,/persist-credentials: false/);
  assert.match(flow,/github\.ref == 'refs\/heads\/main'/);
  assert.match(flow,/github\.event_name != 'pull_request'/);
  assert.match(flow,/gh issue comment 8/);
  assert.match(flow,/\.private/);
  assert.match(flow,/review-report\.mjs/);
  assert.match(flow,/npm run news:check && npm run build/);
  const publish=flow.split("  publish:")[1];
  assert.ok(publish);
  assert.match(publish,/needs: \[collect, record\]/);
  assert.match(publish,/contents: write/);
  assert.match(publish,/sha256sum/);
  assert.match(publish,/git ls-remote origin refs\/heads\/main/);
  assert.match(publish,/needs\.collect\.outputs\.state == 'changed'/);
  assert.match(publish,/git add -- src\/data\/news-snapshot\.json/);
  assert.match(publish,/git push origin HEAD:refs\/heads\/main/);
  assert.match(publish,/data-news-snapshot-sha256/);
  assert.doesNotMatch(flow,/pull-requests: write|--force|gh pr merge|upload-artifact|VERCEL_TOKEN/);
  assert.doesNotMatch(read(".github/workflows/ci.yml"),/--preview-json/);
  assert.match(read("src/pages/explore/news.astro"),/data-news-snapshot-sha256=\{snapshotDigest\}/);
});


test("AIIP-DISCOVER-01B scene-adaptive typography preserves the cinematic subtitle and routes",()=>{
  const page=read("public/discover/index.html");
  const worlds=page.split("const WORLDS=[")[1]?.split("];")[0] || "";
  const expected=[
    ["History","history","How artificial intelligence began and how it developed","/explore/history"],
    ["Risks & Safety","risks","What can go wrong, what helps, and what we are still missing","/explore/risks"],
    ["Benefits","benefits","Where AI is helping people — and where evidence matters","/explore/benefits"],
    ["Environment","environment","The energy, water, and infrastructure behind AI","/explore/environment"],
    ["AI & Global Competition","competition","What could America risk if it bans AI while other countries keep advancing?","/explore/global-competition"],
    ["Education & News","education","Keep learning. Follow developments with perspective.","/explore/education-news"]
  ];
  const records=[...worlds.matchAll(/\{name:'([^']+)',sub:'([^']+)'[^\n]+?url:'([^']+)',typography:'([^']+)'\}/g)];
  assert.deepEqual(records.map(m=>[m[1],m[4],m[2],m[3]]),expected);
  for(const [,key] of expected){
    const selector='.title[data-typography="'+key+'"]{';
    const rule=page.split(selector)[1]?.split("}")[0] || "";
    assert.match(rule,/--heading-ink:#[a-f0-9]{6}/);
    assert.match(rule,/--descriptor-ink:#[a-f0-9]{6}/);
    assert.match(rule,/--title-scrim:/);
  }
  const benefit=page.split('.title[data-typography="benefits"]{')[1]?.split("}")[0] || "";
  assert.match(benefit,/--heading-ink:#32182f;--descriptor-ink:#32182f/);
  assert.match(benefit,/--title-scrim:255,222,145/);
  assert.match(page,/\.title\{[^}]+isolation:isolate/);
  assert.match(page,/\.title::before\{[^}]+radial-gradient\(ellipse closest-side/);
  assert.match(page,/\.name\{color:var\(--heading-ink\)\}/);
  assert.match(page,/\.name \.it\{font-style:italic;color:inherit\}/);
  assert.match(page,/\.name,\.sub\{text-shadow:var\(--title-shadow\)\}/);
  const subRules=[...page.matchAll(/\.sub\{([^}]+)\}/g)].map(m=>m[1]);
  assert.ok(subRules.length>=2);
  assert.ok(subRules.some(s=>s.includes("color:var(--descriptor-ink)")&&s.includes("font:500")&&s.includes("letter-spacing:.10em")));
  assert.ok(subRules.some(s=>s.includes("max-width:min(52ch,100%)")&&s.includes("text-wrap:balance")));
  for(const rule of subRules) assert.doesNotMatch(rule,/(?:background|border(?:-radius)?|backdrop-filter|box-shadow|padding)\s*:/);
  assert.match(page,/@media\(max-width:380px\)[^\n]*\.sub\{font-size:11px;letter-spacing:\.08em\}/);
  assert.match(page,/<div class="sub" id="sub"><\/div>/);
  assert.match(page,/const render=\(\)=>\{titleEl\.dataset\.typography=w\.typography;/);
  assert.match(page,/subEl\.textContent=w\.sub/);
  assert.match(page,/setActive\.t=setTimeout\(render,320\)/);
  assert.match(page,/topicCta\.href=w\.url/);
  assert.match(page,/prefers-reduced-motion:reduce/);
  // These source contracts do not prove rendered contrast on animated artwork.
});


test("AIIP-GC-01 preview implements the accepted global-competition experience and six-scene Discover", () => {
  const page = read("src/pages/explore/global-competition.astro");
  const markup = read("src/data/global-competition/experience.html");
  const style = read("src/styles/global-competition.css");
  const script = read("src/scripts/global-competition.js");
  const discover = read("public/discover/index.html");
  const risks = read("src/pages/explore/risks.astro");
  const benefits = read("src/pages/explore/benefits.astro");
  const edu = read("src/pages/explore/education-news.astro");
  assert.match(page, /<BaseLayout/);
  assert.match(page, /experienceMarkup/);
  for (const heading of ["What if America", "AI &amp; Global Competition", "The world"]) assert.ok(markup.includes(heading), heading);
  assert.match(markup, /id="eli5-title"/);
  assert.match(markup, /class="eli5-word d">Five:/);
  for (const section of ["impact","ecosystem","world","evidence","everyday","sources"]) assert.ok(markup.includes('id="'+section+'"'), section);
  assert.match(markup, /href="\/explore\/risks"/);
  assert.match(markup, /href="\/explore\/benefits"/);
  assert.match(risks, /href="\/explore\/global-competition"/);
  assert.match(benefits, /href="\/explore\/global-competition"/);
  assert.match(script, /renderCase\(0\)/);
  assert.match(script, /renderRegion\('us'\)/);
  assert.match(style, /prefers-reduced-motion:reduce/);
  assert.match(discover, /function pCompetition\(/);
  assert.match(discover, /function aCompetition\(/);
  assert.match(discover, /ROMAN=\['I','II','III','IV','V','VI'\]/);
  assert.match(edu, /PERSPECTIVE 06 \/ THE LEARNING PATH/);
  assert.ok(!markup.includes("Standalone review prototype"));
  assert.ok(!markup.includes("\u2014"), "new experience copy has no em dashes");
});


test("AIIP-HISTORY-BLUE-01 History palette matches its blue Discover identity without changing structure", () => {
  const css = read("src/styles/history.css");
  const page = read("src/pages/explore/history.astro");
  assert.match(css, /AIIP-HISTORY-BLUE-01/);
  assert.match(css, /--hi-blue:#a9d6ff/);
  assert.match(css, /background:#090f24/);
  assert.match(css, /\.hi-clock__center\{[^\n]*#657da1/);
  assert.match(css, /\.hi-era-tab\[aria-pressed="true"\]\{background:#2c405f;border-color:#aed1f8/);
  assert.match(css, /\.hi-everyday__tab\[aria-pressed="true"\]\{border-color:#c1d9f4;background:#2d445f/);
  assert.doesNotMatch(css, /--hi-violet|#bdb6ff|#48447c60|#c1acfa/);
  assert.match(css, /\.hi-eli5__word--pink\{color:#f5b6d9/);
  assert.match(css, /\.hi-eli5__word--gold\{color:#f0ce9b/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(page, /class="hi-clock__center"/);
  assert.match(page, /stroke="#8cc9ff"/);
  assert.match(page, /data-hi-era/);
});


test("AIIP-EDU-NEWS-SWITCH-01 Education and News use equally prominent mobile navigation", () => {
  const edu = read("src/pages/explore/education-news.astro");
  const news = read("src/pages/explore/news.astro");
  const eduCss = read("src/styles/education-learning.css");
  const newsCss = read("src/styles/education-news.css");
  assert.ok(edu.includes('<nav class="ed-switch" aria-label="Education and News sections">'));
  assert.ok(edu.includes('class="ed-switch__item ed-switch__item--current" href="/explore/education-news" aria-current="page"'));
  assert.ok(edu.includes('class="ed-switch__item" href="/explore/news">News</a>'));
  assert.ok(news.includes('class="en-section-switch" aria-label="Education and News sections"'));
  assert.ok(news.includes('href="/explore/news" aria-current="page">News</a>'));
  const mobile = eduCss.split("/* AIIP-EDU-NEWS-SWITCH-01")[1] || "";
  assert.ok(mobile.includes("@media(max-width:480px)"));
  assert.ok(mobile.includes(".ed-switch{display:flex;flex:0 0 100%;width:100%;"));
  assert.ok(mobile.includes(".ed-switch__item{flex:1 1 0;min-width:0;min-height:44px;"));
  assert.ok(newsCss.includes(".en-section-switch{width:100%;}"));
  assert.ok(eduCss.includes(".ed-switch__item--current{background:#b2f2ee"));
  assert.ok(eduCss.includes("@media(min-width:481px){"));
  assert.ok(eduCss.includes(".ed-switch{display:flex;width:min(100%,360px);box-sizing:border-box;}"));
  assert.ok(eduCss.includes(".ed-switch__item{flex:1 1 0;min-width:0;min-height:48px;justify-content:center;"));
  assert.ok(newsCss.includes("@media(min-width:481px){"));
  assert.ok(newsCss.includes(".en-section-switch{display:flex;width:min(100%,360px);box-sizing:border-box;}"));
  assert.ok(newsCss.includes(".en-section-switch a{display:flex;flex:1 1 0;min-width:0;min-height:48px;"));
});



test("Environment topic menu can stick to the viewport on desktop", () => {
  const page = read("src/pages/explore/environment.astro");
  const rebuildCss = read("src/styles/environment-rebuild.css");
  const communityCss = read("src/styles/environment-community.css");
  const rootRule = rebuildCss.match(/\.environment-rebuild\s*\{[^}]*\}/s)?.[0];
  assert.ok(rootRule, "Environment page root styles must exist");
  assert.match(rootRule, /overflow:\s*clip;/, "Root must clip visuals without creating a sticky-breaking scroll container");
  assert.doesNotMatch(rootRule, /overflow:\s*(hidden|auto|scroll|overlay);/);
  assert.match(communityCss, /\.environment-rebuild \.community-impact__navigation\{position:sticky;top:24px\}/);
  const mobileRule = communityCss.split("\n").find(line => line.startsWith("@media(max-width:760px)"));
  assert.ok(mobileRule);
  assert.match(mobileRule, /\.environment-rebuild \.community-impact__navigation\{position:static\}/, "Mobile remains a horizontal topic selector");
  assert.match(page, /<EnvironmentCommunity \/>/);
});

test("Environment community impact is evidence-backed, substantive, progressively enhanced and scoped", () => {
  const page = read("src/pages/explore/environment.astro");
  const chapter = read("src/components/EnvironmentCommunity.astro");
  const css = read("src/styles/environment-community.css");
  const script = read("src/scripts/environment-community.js");
  assert.match(page, /<EnvironmentCommunity \/>/);
  assert.match(page, /environment-community\.css/);
  assert.match(page, /environment-community\.js/);
  const order = [page.indexOf('class="env-context"'), page.indexOf("<EnvironmentCommunity />"), page.indexOf('class="env-actions"')];
  assert.ok(order[0] < order[1] && order[1] < order[2]);
  for (const topic of ["bills", "electricity", "transparency", "scale", "benefits", "alternatives"]) {
    assert.match(chapter, new RegExp('id: "' + topic + '"'));
  }
  assert.match(chapter, /What makes a data center <em>hyperscale<\/em>/);
  assert.match(chapter, /one building-size rule/i);
  assert.match(chapter, /4\.7%/);
  assert.match(chapter, /9\.5–15\.3%/);
  assert.match(chapter, /not AI-only measurements/i);
  assert.match(chapter, /The numbers here are made up/);
  assert.match(chapter, /A lower PUE means less electricity is spent on cooling/);
  assert.match(chapter, /<details class="community-impact__details">/);
  assert.match(chapter, /<summary>/);
  assert.match(chapter, /data-community-scope="cluster"/);
  assert.match(chapter, /data-community-topic=\{t\.id\}/);
  assert.match(chapter, /data-community-panel=\{t\.id\}/);
  assert.match(chapter, /role="img" aria-labelledby="community-scene-title community-scene-desc"/);
  assert.match(script, /panels\.forEach\(panel => \{ panel\.hidden =/);
  assert.match(script, /aria-pressed/);
  assert.match(script, /readyState === "loading"/);
  assert.match(css, /community-impact__panel\[hidden\]\{display:none!important\}/);
  assert.match(css, /community-impact--enhanced \.community-impact__topics\{display:grid\}/);
  assert.match(css, /community-impact__scene svg\{min-width:760px\}/);
  assert.match(css, /community-impact--enhanced \.community-impact__topics\{display:flex;overflow-x:auto/);
  assert.match(chapter, /<noscript><p>All six explanations/);
  assert.match(chapter, />Several nearby<\/button>/);
  assert.match(chapter, /What changes when several data centers are built nearby\?/);
  assert.match(chapter, /A data center is a place where computers run the websites/);
  assert.match(chapter, /Some are built for one organization/);
  assert.match(chapter, /Others provide space and services for many different customers/);
  assert.match(chapter, /Some of the biggest projects being proposed today are called/);
  assert.match(chapter, /SHARED BY MANY CUSTOMERS/);
  assert.match(chapter, /sources\.ieaTypes\.url/);
  assert.doesNotMatch(chapter, /This is a simple illustration|not a map of a real town|On a phone, swipe across|conceptual diagram without numerical claims/);
  assert.doesNotMatch(css, /community-impact__figure figcaption p:last-child/);

  assert.doesNotMatch(chapter, /THE POINT OF THE EXERCISE|Don.t start with|The drawings are examples|community-impact__closing/);
  assert.doesNotMatch(css, /community-impact__closing/);
  assert.match(css, /community-impact__efficiency\{[^\n]*margin-bottom:0\}/);
  assert.match(script, /Looking at one project at a time can miss the bigger picture/);
  assert.doesNotMatch(chapter + script, /A regional cluster|regional infrastructure|combined timing, demand|separate assessment/);
  assert.match(chapter, /Those are projections, not measurements of the future/);
  assert.match(chapter, /Neither result tells us exactly what a different town would gain/);
  assert.match(chapter, /role="img" aria-label="10 units/);
  assert.match(css, /@media\(max-width:480px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  for (const source of ["eta.lbl.gov", "www.iea.org", "jlarc.virginia.gov", "www.energy.gov", "www.everycrsreport.com", "news.gatech.edu", "handbook.ashrae.org"]) assert.ok(chapter.includes(source));
  assert.doesNotMatch(chapter, /5 million gallons|1000 mw|2\.5gw|under 100k sqft/i);
});

// AIIP-EDU-IMAGE-01: imported by the existing check:content command.
import "./education-images.test.mjs";
test("AIIP-EDU-IMAGE-01 resource image presentation preserves catalog and static fallback", async () => {
  const { existsSync } = await import("node:fs");
  const { resolveEducationImage } = await import("../src/data/educationImages.mjs");
  const { educationResources } = await import("../src/data/education.ts"); // CI uses Node 22.
  const page=read("src/pages/explore/education-news.astro");
  const css=read("src/styles/education-learning.css");
  assert.equal(educationResources.length,10);
  assert.match(page,/resolveEducationImage\(resource\.image\)/);
  assert.match(page,/data-ed-image-src=\{image\?\.src\}/);
  assert.match(page,/initializeEducationImages\(document\.querySelector/);
  assert.match(page,/ed-resource__monogram/);
  assert.match(page,/ed-resource__credit/);
  assert.match(css,/\.ed-resource__preview\{[^}]*height:162px/);
  assert.match(css,/\.ed-resource__preview > \.ed-resource__image\{[^}]*object-fit:contain[^}]*opacity:0/);
  for(const r of educationResources){
    if(r.image===undefined) continue;
    const resolved=resolveEducationImage(r.image);
    assert.ok(resolved, 'Invalid curated image metadata: '+r.id);
    if(r.image.delivery==="local") assert.ok(existsSync("public"+resolved.src),'Missing curated asset: '+r.id);
    assert.doesNotMatch(resolved.src,/fixture|preview-test|example-approved|example\.test/i,"test assets must never enter the published catalog");
  }
});

test("AIIP-EDU-IMAGE-01 genuine course image and removal of preview fixtures", async () => {
  const { existsSync }=await import("node:fs");
  const { educationResources }=await import("../src/data/education.ts");
  const { resolveEducationImage }=await import("../src/data/educationImages.mjs");
  const image=educationResources.find(r=>r.id==="google-mlcc").image;
  assert.equal(resolveEducationImage(image).src,"https://developers.google.com/static/machine-learning/crash-course/neural-networks/images/nonlinear_simple_feature_cross.png");
  assert.equal(image.credit.url,"https://developers.google.com/machine-learning/crash-course/neural-networks");
  assert.equal(image.credit.licenseUrl,"https://creativecommons.org/licenses/by/4.0/");
  assert.equal(educationResources.filter(r=>r.image).length,1);
  assert.ok(!existsSync("public/images/education/preview-test-pattern.png"));
  assert.ok(!existsSync("src/data/educationImagePreview.mjs"));
  assert.doesNotMatch(read("src/pages/explore/education-news.astro"),/resolveEducationPreviewImage|TEST ONLY/);
});

test("AIIP-EDU-VIDEO-01 official player preserves all resource destinations and the image path", async () => {
  const { educationResources } = await import("../src/data/education.ts");
  const page=read("src/pages/explore/education-news.astro");
  const css=read("src/styles/education-learning.css");
  const videos=educationResources.filter(r=>r.video);
  assert.equal(educationResources.length,10);
  assert.deepEqual(videos.map(r=>[r.id,r.video.id,r.video.relation]),[["google-skills","bknUn7yMwNI","companion"],["coursera-guide","U_oRlpZBzpQ","companion"],["tina","mn0agTT8lG8","companion"],["amd","wHNg8kpZXjw","companion"],["nvidia","32htk498xFs","companion"],["karpathy","kCc8FmEb1nY","resource"],["mit","YlzwaT3Gge8","companion"]]);
  for(const r of videos) {
    assert.equal(r.video.provider,"youtube");
    assert.match(r.video.id,/^[A-Za-z0-9_-]{11}$/);
    assert.ok(r.video.title && r.video.channel);
    assert.match(r.video.sourceUrl,/^https:\/\//);
    if(r.video.relation==="resource") assert.equal(r.url,"https://www.youtube.com/watch?v="+r.video.id);
  }
  assert.deepEqual(educationResources.map(r=>r.url),[
    "https://ai.google/learn-ai-skills/",
    "https://www.coursera.org/articles/how-to-learn-artificial-intelligence/",
    "https://developers.google.com/machine-learning/crash-course",
    "https://www.youtube.com/@TinaHuang1",
    "https://www.lonelyoctopus.com/",
    "https://themultiverse.school/",
    "https://developer.amd.com/amd-ai-academy/",
    "https://www.nvidia.com/en-eu/training/self-paced-courses/",
    "https://www.youtube.com/watch?v=kCc8FmEb1nY",
    "https://info.mit-online.getsmarter.com/presentations/lp/mit-artificial-intelligence-online-short-course/"
  ]);
  assert.match(page,/candidate\.relation === "companion"/);
  assert.match(page,/candidate\.relation === "resource" && resource\.url === videoUrl/);
  assert.match(page,/<iframe[^>]*youtube-nocookie\.com\/embed\/[^>]*autoplay=0&controls=1[^>]*loading="lazy"[^>]*referrerpolicy="strict-origin-when-cross-origin"[^>]*allowfullscreen/);
  assert.match(page,/Companion video/);
  assert.match(page,/href=\{videoUrl\}/);
  assert.match(page,/Watch on YouTube/);
  assert.match(page,/href=\{resource\.url\}/);
  assert.match(css,/\.ed-resource__video\{[^}]*min-height:200px[^}]*aspect-ratio:16\/9/);
  assert.match(css,/\.ed-resource__video iframe\{[^}]*width:100%[^}]*min-height:200px/);
  assert.match(css,/\.ed-resource__preview\{[^}]*height:162px/);
  assert.equal(educationResources.filter(r=>r.image).length,1);
});
