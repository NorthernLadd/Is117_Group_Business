<script setup>
import { ref } from 'vue'
import { useData } from 'vitepress'
const { page } = useData()
const flavors = [
  { name: 'Orange Rush', color: '#ff751e', note: 'Blood orange / tangerine', description: 'Sharp blood orange opens the sip. Sweet tangerine rounds it out with a bright, sparkling finish.' },
  { name: 'Lime Split', color: '#c3d84d', note: 'Key lime / green apple', description: 'Tart key lime meets crisp green apple, with a clean citrus snap at the finish.' },
  { name: 'Berry Relay', color: '#e98bad', note: 'Raspberry / black cherry', description: 'Bright raspberry gives way to deep black cherry in a pleasantly tart finish.' }
]
const selected = ref(0)
</script>
<template>
<header><a class="logo" href="./" aria-label="FUEL home">FUEL<span>®</span></a><nav><a href="./#lineup">The lineup</a><a href="./#story">Our story</a></nav></header>
<main v-if="!page.isNotFound">
<section class="hero">
<div class="hero-copy"><p class="label"><i></i> FUEL ENERGY DRINK</p><h1>ONE MORE<br><em>LAP.</em></h1><p class="intro">For the early starts and the last stretch. Whatever your finish line looks like, make it yours.</p><a class="cta" href="#lineup">Explore the lineup <b aria-hidden="true">↗</b></a></div>
<div class="poster" role="img" aria-label="Orange Rush FUEL can above curved running-track lanes"><div class="track"><div v-for="n in 7" :key="n" :style="{inset:(n*20)+'px'}"></div></div><div class="can"><small>SPARKLING ENERGY</small><strong>FUEL</strong><div class="slashes">///</div><b>ORANGE RUSH</b><small>355 mL • 12 FL OZ</small></div><span class="caption">ORANGE RUSH &nbsp; / &nbsp; ORIGINAL</span></div>
</section>
<section id="lineup" class="lineup"><p class="label"><i></i> THE LINEUP</p><h2>Pick your flavor.</h2><div class="selector"><div class="choices"><button v-for="(f,index) in flavors" :key="f.name" :aria-pressed="selected===index" @click="selected=index"><span class="swatch" :style="{background:f.color}"></span>{{ f.name }}<span class="arrow" aria-hidden="true">↗</span></button></div><article aria-live="polite" :style="{'--accent':flavors[selected].color}"><p class="label">TASTING NOTES</p><h3>{{ flavors[selected].note }}</h3><p>{{ flavors[selected].description }}</p></article></div></section>
<section id="story" class="story"><div><p class="label">OUR STORY</p><h2>The last lap is yours.</h2></div><p>Some days the win is a personal best. Other days it’s lacing up after a long shift. We built FUEL around that second kind of courage. You set the pace. We’ll meet you at the track.</p></section>
</main><main v-else class="lineup"><h1>Off track.</h1><a href="./">Return to FUEL</a></main>
<footer><strong>FUEL</strong><span>IS117 student brand concept</span></footer>
</template>
