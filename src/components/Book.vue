<script setup lang="ts">
import TableOfContents from './TableOfContents.vue'
import WhatItIs from './chapters/WhatItIs.vue'
import FirstHour from './chapters/FirstHour.vue'
import Comparison from './chapters/Comparison.vue'
import Editions from './chapters/Editions.vue'
import Download from './chapters/Download.vue'
import Mods from './chapters/Mods.vue'
import Cheats from './chapters/Cheats.vue'
import Tips from './chapters/Tips.vue'
import Colophon from './chapters/Colophon.vue'
</script>

<template>
  <div class="page">
    <a class="skip" href="#what-it-is">Skip to the first chapter</a>
    <div class="book">
    <header id="cover" class="cover">
      <p class="kicker">A fan-made guide</p>
      <h1>Cities: Skylines</h1>
      <p class="credit-line">
        Developed by Colossal Order. Published by Paradox Interactive.
      </p>
      <p class="disclaimer">
        A fan-made guide. This site is not affiliated with Colossal Order or
        Paradox Interactive.
      </p>
      <p class="lede">
        A guide for a first encounter with the game, and a reference for players.
      </p>
    </header>
    <TableOfContents />
    <main>
      <WhatItIs />
      <FirstHour />
      <Comparison />
      <Editions />
      <Download />
      <Mods />
      <Cheats />
      <Tips />
      <Colophon />
    </main>
    </div>
  </div>
</template>
