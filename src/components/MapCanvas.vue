<script setup>
/**
 * Mapa interactiu.
 * - `mode` : 'explora' | 'cerca' | 'opcions'
 *  - explora  → mostra tots els pins de les categories actives
 *  - cerca    → el jugador fa clic sobre el mapa (emmet click-map)
 *  - opcions  → mostra un marcador de l’element objectiu
 */
import { ref, computed, watch, nextTick } from 'vue'
import { IMG, CATEGORIES, ELEMENTS } from '../data/mapa.js'

const props = defineProps({
  mode: { type: String, default: 'explora' },
  visible: { type: Array, default: () => ELEMENTS.map((e) => e.id) },
  target: { type: Object, default: null },      // element a trobar / endevinar
  reveal: { type: Boolean, default: false },     // mostra la resposta
  feedback: { type: Object, default: null },     // {x,y,ok} marca de clic
  compact: { type: Boolean, default: false },
  showLabels: { type: Boolean, default: true },  // mostra els noms sobre els pins
})

const emit = defineEmits(['click-map', 'select'])

const imgOk = ref(false)
const wrap = ref(null)
const pulsos = ref([])

function onMapClick(ev) {
  if (props.mode !== 'cerca') return
  const r = wrap.value.getBoundingClientRect()
  const x = ((ev.clientX - r.left) / r.width) * 100
  const y = ((ev.clientY - r.top) / r.height) * 100
  const id = Date.now() + Math.random()
  pulsos.value.push({ id, x, y, ok: props.feedback?.ok })
  setTimeout(() => { pulsos.value = pulsos.value.filter((p) => p.id !== id) }, 1000)
  emit('click-map', { x, y })
}

const pins = computed(() => {
  const vis = new Set(props.visible)
  return ELEMENTS.filter((e) => vis.has(e.id))
})

// quan canvia l’objectiu, reinicia els polsos
watch(() => props.target?.id, () => { pulsos.value = [] })

function select(el) {
  emit('select', el)
}
</script>

<template>
  <div ref="wrap" class="map-wrap" @click="onMapClick">
    <img
      class="map-img"
      :src="IMG.src"
      alt="Mapa físic de la Comunitat Valenciana"
      draggable="false"
      @load="imgOk = true"
    />

    <!-- Pinos modo exploración -->
    <template v-if="mode === 'explora'">
      <button
        v-for="el in pins"
        :key="el.id"
        class="marker pop"
        :style="{ left: el.x + '%', top: el.y + '%' }"
        @click.stop="select(el)"
      >
        <span
          class="grid place-items-center rounded-full border-2 border-white shadow-lg text-white font-bold"
          :style="{
            background: CATEGORIES[el.cat].color,
            width: compact ? '20px' : '24px',
            height: compact ? '20px' : '24px',
            fontSize: compact ? '10px' : '12px',
          }"
        >{{ CATEGORIES[el.cat].emoji }}</span>
        <span
          v-if="showLabels"
          class="pointer-events-none absolute left-1/2 top-full mt-0.5 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-[1px] text-[9px] font-black leading-tight text-white shadow sm:text-[10px]"
          :style="{ background: CATEGORIES[el.cat].color }"
        >{{ el.nom }}</span>
      </button>
    </template>

    <!-- Marcador objectiu en modo opciones -->
    <template v-if="mode === 'opcions' && target">
      <div
        class="marker bounce z-10"
        :style="{ left: target.x + '%', top: target.y + '%' }"
      >
        <span class="block h-6 w-6 rounded-full border-[3px] border-white bg-rose-500 shadow-[0_0_0_4px_rgba(244,63,94,.35)]"></span>
      </div>
      <div
        v-if="reveal"
        class="marker pop z-20"
        :style="{ left: target.x + '%', top: target.y + '%' }"
      >
        <span class="whitespace-nowrap rounded-md bg-emerald-600 px-2 py-1 text-[11px] font-bold text-white shadow-lg">
          {{ target.nom }}
        </span>
      </div>
    </template>

    <!-- Respuesta en modo cerca -->
    <template v-if="mode === 'cerca' && reveal && target">
      <div class="marker pop z-20" :style="{ left: target.x + '%', top: target.y + '%' }">
        <span class="grid h-7 w-7 place-items-center rounded-full border-[3px] border-white bg-emerald-500 text-white shadow-lg">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap rounded-md bg-emerald-700 px-2 py-1 text-[11px] font-bold text-white shadow">
          {{ target.nom }}
        </span>
      </div>
    </template>

    <!-- Pulsos del clic -->
    <div
      v-for="p in pulsos"
      :key="p.id"
      class="pin"
      :style="{ left: p.x + '%', top: p.y + '%' }"
    >
      <span
        class="ripple block h-8 w-8 rounded-full"
        :class="p.ok ? 'bg-emerald-400' : 'bg-rose-500'"
        style="position:absolute"
      ></span>
      <span
        class="grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white text-sm font-black shadow-lg"
        :class="p.ok ? 'bg-emerald-500' : 'bg-rose-500'"
      >{{ p.ok ? '✓' : '✗' }}</span>
    </div>

    <!-- Feedback flotante del intento -->
    <div
      v-if="feedback"
      :key="feedback.k"
      class="pin pop"
      :style="{ left: feedback.x + '%', top: feedback.y + '%' }"
    >
      <span
        class="grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white text-lg font-black shadow-xl"
        :class="feedback.ok ? 'bg-emerald-500' : 'bg-rose-500'"
      >{{ feedback.ok ? '🎯' : '💥' }}</span>
    </div>
  </div>
</template>
