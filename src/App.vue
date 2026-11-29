<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import MapCanvas from './components/MapCanvas.vue'
import { ELEMENTS, CATEGORIES, CATA, byCat, DADES } from './data/mapa.js'

const TABS = [
  { id: 'explora', nom: 'Explora', emoji: '🗺️' },
  { id: 'troba', nom: 'Troba’l al mapa', emoji: '🖱️' },
  { id: 'endevina', nom: 'Qui sóc?', emoji: '🤔' },
  { id: 'dades', nom: 'Dades curioses', emoji: '💡' },
]

const tab = ref('explora')

// Navegació per hash → permet obrir directament una pestanya (#troba, #endevina…)
const HASHES = { '#explora': 'explora', '#troba': 'troba', '#endevina': 'endevina', '#dades': 'dades' }
function syncFromHash() {
  const h = HASHES[location.hash]
  if (h && h !== tab.value) tab.value = h
}
onMounted(() => {
  syncFromHash()
  window.addEventListener('hashchange', syncFromHash)
  record.value = Number(localStorage.getItem('relleu_cv_record') || 0)
})
watch(tab, (v) => {
  if (location.hash !== '#' + v) location.replace('#' + v)
})

// ── Explora ──
const catsActives = ref([...CATA])
const seleccionat = ref(null)
const fonsExplora = ref(false)

function toggleCat(c) {
  const i = catsActives.value.indexOf(c)
  if (i >= 0) catsActives.value.splice(i, 1)
  else catsActives.value.push(c)
  seleccionat.value = null
}

const pinsExplora = computed(() =>
  ELEMENTS.filter((e) => catsActives.value.includes(e.cat)).map((e) => e.id),
)

// ── Rècord guardat ──
const record = ref(0)
onMounted(() => { record.value = Number(localStorage.getItem('relleu_cv_record') || 0) })

// ── Mode "Troba'l al mapa" ──
const puntuacio = ref(0)
const encerts = ref(0)
const intents = ref(0)
const racha = ref(0)
const millorRacha = ref(0)
const pregunta = ref(null)          // element objectiu
const revelat = ref(false)
const feedback = ref(null)
const missatge = ref('')
const animMsg = ref(0)
const confetti = ref([])
const iniciat = ref(false)
const tempsRestant = ref(0)
const crono = ref(null)
const modeTemps = ref(false)

function novaPregunta() {
  const pool = ELEMENTS.filter((e) => catsActives.value.includes(e.cat))
  const llista = pool.length >= 4 ? pool : ELEMENTS
  let p
  do { p = llista[Math.floor(Math.random() * llista.length)] } while (llista.length > 1 && p.id === pregunta.value?.id)
  pregunta.value = p
  revelat.value = false
  feedback.value = null
  missatge.value = ''
}

function iniciarTroba() {
  iniciat.value = true
  puntuacio.value = 0
  encerts.value = 0
  intents.value = 0
  racha.value = 0
  millorRacha.value = 0
  novaPregunta()
  if (modeTemps.value) {
    tempsRestant.value = 60
    clearInterval(crono.value)
    crono.value = setInterval(() => {
      tempsRestant.value--
      if (tempsRestant.value <= 0) { clearInterval(crono.value); finalitzar() }
    }, 1000)
  }
}

function finalitzar() {
  clearInterval(crono.value)
  if (puntuacio.value > record.value) {
    record.value = puntuacio.value
    localStorage.setItem('relleu_cv_record', String(record.value))
  }
}

const distMax = 6.5 // % de tolerància

function onMapClick({ x, y }) {
  if (!iniciat.value || revelat.value || !pregunta.value) return
  const d = Math.hypot(x - pregunta.value.x, y - pregunta.value.y)
  const ok = d <= distMax
  intents.value++

  if (ok) {
    const bonus = racha.value >= 3 ? 15 : 10
    puntuacio.value += bonus
    encerts.value++
    racha.value++
    millorRacha.value = Math.max(millorRacha.value, racha.value)
    missatge.value = racha.value >= 3 ? `Molt bé! Racha de ${racha.value} 🔥 +${bonus}` : `Correcte! +${bonus}`
    if (racha.value >= 3) llencarConfetti()
  } else {
    racha.value = 0
    missatge.value = `Oh! Era a prop… Mira on era 👀`
  }
  feedback.value = { x, y, ok, k: Date.now() }
  revelat.value = true
  animMsg.value++
  if (puntuacio.value > record.value) {
    record.value = puntuacio.value
    localStorage.setItem('relleu_cv_record', String(record.value))
  }
  setTimeout(() => { if (iniciat.value) novaPregunta() }, ok ? 1500 : 2300)
}

function llencarConfetti() {
  const colors = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7']
  for (let i = 0; i < 26; i++) {
    const id = Date.now() + i
    confetti.value.push({
      id, left: Math.random() * 100, delay: Math.random() * 0.3,
      color: colors[i % colors.length], rot: Math.random() * 360,
    })
  }
  setTimeout(() => { confetti.value = [] }, 2200)
}

// ── Mode "Qui sóc?" ──
const endevinaOpcions = ref([])
const endevinaTarget = ref(null)
const endevinaResposta = ref(null)
const endevinaPunts = ref(0)
const endevinaEncerts = ref(0)
const endevinaIntents = ref(0)
const endevinaIniciat = ref(false)

function iniciarEndevina() {
  endevinaIniciat.value = true
  endevinaPunts.value = 0
  endevinaEncerts.value = 0
  endevinaIntents.value = 0
  novaEndevina()
}

function novaEndevina() {
  endevinaResposta.value = null
  const pool = ELEMENTS.filter((e) => catsActives.value.includes(e.cat))
  const base = pool.length >= 4 ? pool : ELEMENTS
  const correcte = base[Math.floor(Math.random() * base.length)]
  const distractius = ELEMENTS
    .filter((e) => e.id !== correcte.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
  endevinaTarget.value = correcte
  endevinaOpcions.value = [correcte, ...distractius].sort(() => Math.random() - 0.5)
}

function responderEndevina(el) {
  if (endevinaResposta.value) return
  endevinaIntents.value++
  const ok = el.id === endevinaTarget.value.id
  endevinaResposta.value = { id: el.id, ok }
  if (ok) {
    endevinaPunts.value += 10
    endevinaEncerts.value++
    llencarConfetti()
  }
  setTimeout(() => novaEndevina(), 1500)
}

// ── Reset global en canviar de pestanya ──
watch(tab, () => {
  iniciat.value = false
  endevinaIniciat.value = false
  seleccionat.value = null
  clearInterval(crono.value)
})

const colorCat = (c) => CATEGORIES[c].color

function buttonStyle(o) {
  const res = endevinaResposta.value
  if (!res) return { background: '#fff', color: '#0f172a', border: '3px solid ' + colorCat(o.cat) }
  if (o.id === endevinaTarget.value?.id) return { background: '#22c55e', color: '#fff', border: '3px solid #16a34a' }
  if (res.id === o.id) return { background: '#f43f5e', color: '#fff', border: '3px solid #e11d48' }
  return { background: '#f1f5f9', color: '#94a3b8', border: '3px solid #e2e8f0' }
}
</script>

<template>
  <div class="min-h-full bg-gradient-to-b from-sky-900 via-sky-800 to-cyan-900 text-slate-800">
    <!-- Confetti -->
    <div class="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <span
        v-for="c in confetti" :key="c.id"
        class="confetti absolute top-0 block h-3 w-2 rounded-sm"
        :style="{ left: c.left + '%', background: c.color, animationDelay: c.delay + 's', transform: `rotate(${c.rot}deg)` }"
      ></span>
    </div>

    <!-- Capçalera -->
    <header class="sticky top-0 z-30 backdrop-blur bg-sky-900/85 border-b-4 border-sky-500/50">
      <div class="mx-auto max-w-4xl px-3 pt-3 pb-2">
        <div class="flex items-center gap-3">
          <div class="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-2xl shadow-lg shadow-orange-500/30">⛰️</div>
          <div class="min-w-0 flex-1">
            <h1 class="truncate text-lg font-black leading-tight text-white sm:text-xl">Relleu CV</h1>
            <p class="truncate text-[11px] font-semibold text-sky-300 sm:text-xs">Aprén el mapa de la Comunitat Valenciana</p>
          </div>
          <div class="rounded-xl bg-white/10 px-3 py-1.5 text-center">
            <div class="text-[10px] font-bold uppercase leading-none text-sky-300">Rècord</div>
            <div class="text-base font-black leading-tight text-amber-300">⭐ {{ record }}</div>
          </div>
        </div>

        <nav class="mt-3 flex gap-1.5 overflow-x-auto scrollbar-thin pb-1">
          <button
            v-for="t in TABS" :key="t.id"
            @click="tab = t.id"
            class="flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-bold transition"
            :class="tab === t.id
              ? 'bg-white text-sky-900 shadow-lg shadow-black/20'
              : 'bg-white/10 text-sky-100 hover:bg-white/20'"
          >
            <span>{{ t.emoji }}</span>{{ t.nom }}
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-4xl px-3 pb-24 pt-4">

      <!-- ══════════ EXPLORA ══════════ -->
      <section v-if="tab === 'explora'" class="space-y-3">
        <div class="rounded-2xl bg-white p-3 shadow-xl shadow-black/20">
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Què vols veure?</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="c in CATA" :key="c"
              @click="toggleCat(c)"
              class="flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-bold transition active:scale-95"
              :style="catsActives.includes(c)
                ? { background: CATEGORIES[c].color, color: '#fff', boxShadow: '0 4px 12px ' + CATEGORIES[c].color + '55' }
                : { background: '#f1f5f9', color: '#94a3b8' }"
            >
              <span>{{ CATEGORIES[c].emoji }}</span>{{ CATEGORIES[c].nom }}
            </button>
            <button
              @click="fonsExplora = !fonsExplora"
              class="rounded-full bg-slate-100 px-3 py-2 text-[13px] font-bold text-slate-500 active:scale-95"
            >{{ fonsExplora ? '🔕 Amaga etiquetes' : '🔔 Mostra etiquetes' }}</button>
          </div>
        </div>

        <div class="rounded-2xl bg-white p-2 shadow-xl shadow-black/20">
          <MapCanvas
            mode="explora"
            :visible="pinsExplora"
            :show-labels="fonsExplora"
            @select="seleccionat = $event"
          />
        </div>

        <!-- Ficha -->
        <div v-if="seleccionat" class="float-in rounded-2xl p-4 shadow-xl shadow-black/20" :style="{ background: CATEGORIES[seleccionat.cat].colorSoft }">
          <div class="flex items-start gap-3">
            <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-2xl shadow" :style="{ background: colorCat(seleccionat.cat) }">{{ CATEGORIES[seleccionat.cat].emoji }}</span>
            <div class="min-w-0 flex-1">
              <h2 class="text-lg font-black leading-tight" :style="{ color: colorCat(seleccionat.cat) }">{{ seleccionat.nom }}</h2>
              <p v-if="seleccionat.altitud" class="text-xs font-bold text-slate-500">⛰️ {{ seleccionat.altitud }}</p>
              <p class="mt-1 text-sm font-medium leading-snug text-slate-700">{{ seleccionat.desc }}</p>
              <p v-if="seleccionat.dada" class="mt-2 inline-block rounded-lg bg-white/70 px-2 py-1 text-xs font-bold text-slate-600">📌 {{ seleccionat.dada }}</p>
            </div>
            <button @click="seleccionat = null" class="rounded-full bg-white/70 px-2.5 py-1 text-sm font-black text-slate-500">✕</button>
          </div>
        </div>

        <p class="text-center text-xs font-semibold text-sky-300">Toca qualsevol punt del mapa per aprendre’n més.</p>
      </section>

      <!-- ══════════ TROBA'L AL MAPA ══════════ -->
      <section v-else-if="tab === 'troba'" class="space-y-3">
        <!-- Selector / marcador -->
        <div class="rounded-2xl bg-white p-3 shadow-xl shadow-black/20">
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="c in CATA" :key="c"
              @click="toggleCat(c)"
              class="flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[12px] font-bold transition active:scale-95"
              :style="catsActives.includes(c)
                ? { background: CATEGORIES[c].color, color: '#fff' }
                : { background: '#f1f5f9', color: '#94a3b8' }"
            >{{ CATEGORIES[c].emoji }} {{ CATEGORIES[c].nom }}</button>
          </div>
        </div>

        <!-- Pregunta -->
        <div v-if="!iniciat" class="rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 p-6 text-center text-white shadow-2xl shadow-purple-500/30">
          <div class="text-6xl">🖱️</div>
          <h2 class="mt-3 text-2xl font-black">Troba’l al mapa!</h2>
          <p class="mx-auto mt-2 max-w-sm text-sm font-medium text-indigo-100">
            T’estem donant un nom i tu has de fer clic on creus que està. A més, com més ràpid encistes, més punts!
          </p>
          <label class="mx-auto mt-4 flex w-fit cursor-pointer items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
            <input type="checkbox" v-model="modeTemps" class="h-4 w-4 accent-amber-400" />
            ⏱️ Mode repte (60 s)
          </label>
          <button
            @click="iniciarTroba"
            class="mt-4 w-full rounded-2xl bg-amber-400 px-6 py-4 text-lg font-black text-amber-950 shadow-lg transition active:scale-95"
          >▶️ Juga ara</button>
        </div>

        <!-- Joc -->
        <template v-else>
          <div class="grid grid-cols-3 gap-2">
            <div class="rounded-2xl bg-white p-2 text-center shadow-lg">
              <div class="text-[10px] font-bold uppercase text-slate-400">Punts</div>
              <div class="text-xl font-black text-emerald-500">{{ puntuacio }}</div>
            </div>
            <div class="rounded-2xl bg-white p-2 text-center shadow-lg">
              <div class="text-[10px] font-bold uppercase text-slate-400">Encerts</div>
              <div class="text-xl font-black text-sky-500">{{ encerts }}/{{ intents }}</div>
            </div>
            <div class="rounded-2xl bg-white p-2 text-center shadow-lg">
              <div class="text-[10px] font-bold uppercase text-slate-400">{{ modeTemps ? 'Temps' : 'Racha' }}</div>
              <div class="text-xl font-black" :class="modeTemps ? 'text-rose-500' : 'text-amber-500'">
                {{ modeTemps ? tempsRestant + 's' : '🔥 ' + racha }}
              </div>
            </div>
          </div>

          <div
            :key="pregunta?.id"
            class="float-in rounded-2xl px-4 py-4 text-center shadow-xl shadow-black/20"
            :style="{ background: pregunta ? CATEGORIES[pregunta.cat].colorSoft : '#f8fafc' }"
          >
            <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Troba este element</div>
            <div
              v-if="pregunta"
              class="mt-1 break-words text-2xl font-black leading-tight sm:text-3xl"
              :style="{ color: colorCat(pregunta.cat) }"
            >{{ CATEGORIES[pregunta.cat].emoji }} {{ pregunta.nom }}</div>
          </div>

          <div
            v-if="missatge"
            :key="animMsg"
            class="float-in rounded-2xl px-4 py-3 text-center text-base font-black shadow-lg"
            :class="feedback?.ok ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600'"
          >{{ missatge }}</div>

          <div class="rounded-2xl bg-white p-2 shadow-xl shadow-black/20">
            <MapCanvas
              mode="cerca"
              :visible="[]"
              :target="pregunta"
              :reveal="revelat"
              :feedback="feedback"
              @click-map="onMapClick"
            />
          </div>

          <button @click="finalitzar(); iniciat = false" class="w-full rounded-2xl bg-white/10 py-3 text-sm font-bold text-sky-200">⏹️ Eixir i guardar puntuació</button>
        </template>
      </section>

      <!-- ══════════ QUI SOC? ══════════ -->
      <section v-else-if="tab === 'endevina'" class="space-y-3">
        <div class="rounded-2xl bg-white p-3 shadow-xl shadow-black/20">
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Categories</p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="c in CATA" :key="c"
              @click="toggleCat(c)"
              class="flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-bold transition active:scale-95"
              :style="catsActives.includes(c)
                ? { background: CATEGORIES[c].color, color: '#fff' }
                : { background: '#f1f5f9', color: '#94a3b8' }"
            >{{ CATEGORIES[c].emoji }} {{ CATEGORIES[c].nom }}</button>
          </div>
        </div>

        <div v-if="!endevinaIniciat" class="rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-center text-white shadow-2xl shadow-emerald-500/30">
          <div class="text-6xl">🤔</div>
          <h2 class="mt-3 text-2xl font-black">Qui sóc?</h2>
          <p class="mx-auto mt-2 max-w-sm text-sm font-medium text-emerald-100">
            Veuràs un punt botant en el mapa. Has d’endevinar quin element és: un riu, una serra, una ciutat…
          </p>
          <button @click="iniciarEndevina" class="mt-4 w-full rounded-2xl bg-white px-6 py-4 text-lg font-black text-emerald-700 shadow-lg transition active:scale-95">
            ▶️ Juga ara
          </button>
        </div>

        <template v-else>
          <div class="grid grid-cols-2 gap-2">
            <div class="rounded-2xl bg-white p-2 text-center shadow-lg">
              <div class="text-[10px] font-bold uppercase text-slate-400">Punts</div>
              <div class="text-xl font-black text-emerald-500">{{ endevinaPunts }}</div>
            </div>
            <div class="rounded-2xl bg-white p-2 text-center shadow-lg">
              <div class="text-[10px] font-bold uppercase text-slate-400">Encerts</div>
              <div class="text-xl font-black text-sky-500">{{ endevinaEncerts }}/{{ endevinaIntents }}</div>
            </div>
          </div>

          <div class="rounded-2xl bg-white p-2 shadow-xl shadow-black/20">
            <MapCanvas
              mode="opcions"
              :visible="[]"
              :target="endevinaTarget"
              :reveal="!!endevinaResposta"
            />
          </div>

          <div class="grid gap-2">
            <button
              v-for="o in endevinaOpcions" :key="o.id"
              @click="responderEndevina(o)"
              class="rounded-2xl px-4 py-3.5 text-left text-sm font-black shadow-lg transition active:scale-[0.98]"
              :style="buttonStyle(o)"
            >
              <span class="mr-2">{{ CATEGORIES[o.cat].emoji }}</span>{{ o.nom }}
              <span v-if="endevinaResposta && o.id === endevinaTarget.id" class="float-in float-right">✅</span>
              <span v-else-if="endevinaResposta && endevinaResposta.id === o.id" class="float-in float-right">❌</span>
            </button>
          </div>

          <p v-if="endevinaResposta" class="float-in rounded-2xl bg-white p-3 text-center text-sm font-bold text-slate-600">
            {{ endevinaTarget.desc }}
          </p>

          <button @click="endevinaIniciat = false" class="w-full rounded-2xl bg-white/10 py-3 text-sm font-bold text-sky-200">⏹️ Eixir</button>
        </template>
      </section>

      <!-- ══════════ DADES CURIOSOS ══════════ -->
      <section v-else class="space-y-3">
        <div class="rounded-2xl bg-white p-4 shadow-xl shadow-black/20">
          <h2 class="text-lg font-black text-sky-800">💡 Cinc dades per brillar</h2>
          <ul class="mt-3 space-y-2.5">
            <li v-for="d in DADES" :key="d.t" class="flex items-start gap-3 rounded-xl bg-sky-50 p-3">
              <span class="text-2xl">{{ d.emoji }}</span>
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wide text-slate-400">{{ d.t }}</div>
                <div class="text-sm font-black text-slate-700">{{ d.v }}</div>
              </div>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl bg-white p-4 shadow-xl shadow-black/20">
          <h2 class="text-lg font-black text-amber-700">⛰️ Com llegir un mapa físic</h2>
          <ul class="mt-2 space-y-2 text-sm font-medium leading-relaxed text-slate-700">
            <li>🟫 <b>Colors marrons i taronges</b> = terres altes (muntanyes).</li>
            <li>🟩 <b>Verd fosc i verd clar</b> = terres baixes (planes i costes).</li>
            <li>🔵 <b>Blau</b> = rius, embassaments i el mar.</li>
            <li>▲ <b>Triangle negre</b> = cim de muntanya, amb la seua altura en metres.</li>
            <li>📏 <b>La barreta de dalt a l’esquerra</b> et diu quina altura té cada color.</li>
          </ul>
        </div>

        <div class="rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-700 p-4 text-white shadow-xl">
          <h2 class="text-lg font-black">🗺️ El nostre relleu en 30 segons</h2>
          <p class="mt-2 text-sm font-medium leading-relaxed text-sky-50">
            Al <b>nord</b> tenim el <b>Sistema Ibèric</b>, amb cims com el
            <b>Tossal del Rei</b> i la <b>Penyagolosa</b>. Al centre, la
            <b>Serra Calderona</b> i les planes del <b>Túria</b> i el <b>Xúquer</b>.
            Al <b>sud</b>, la <b>Cordillera Subbètica</b> i l’<b>Aitana</b>, el sostre
            d’Alacant. I tot això banya al <b>Mediterrani</b>, amb el famós
            <b>Albufera</b> ple d’arròs. 🌾
          </p>
        </div>

        <div class="rounded-2xl bg-white p-4 shadow-xl shadow-black/20">
          <h2 class="text-lg font-black text-emerald-700">🌊 Els nostres rius</h2>
          <div class="mt-2 space-y-2">
            <div v-for="r in byCat('rius')" :key="r.id" class="flex items-center gap-3 rounded-xl bg-sky-50 p-2.5">
              <span class="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-500 text-sm font-black text-white">🌊</span>
              <div class="min-w-0">
                <div class="truncate text-sm font-black text-slate-700">{{ r.nom }}</div>
                <div class="truncate text-xs font-medium text-slate-500">{{ r.dada }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="pb-6 text-center text-[11px] font-semibold text-sky-400">
      Fet amb ⛰️ per aprendre la Comunitat Valenciana · Instal·la’t la PWA!
    </footer>
  </div>
</template>
