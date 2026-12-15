<script setup lang="ts">
const navigation = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Notre Église', href: '#eglise' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Ministères', href: '#ministeres' },
  { label: 'Médias', href: '#medias' },
  { label: 'Dîmes & offrandes', href: '/dimes-et-offrandes' }
]

const ministries = [
  {
    title: 'Louange & adoration',
    description: 'Élever le nom de Dieu par le chant, la musique et une adoration sincère.',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85',
    alt: 'Chant et louange pendant un rassemblement',
    icon: 'i-lucide-music-2'
  },
  {
    title: 'Enseignements',
    description: 'Approfondir la Parole de Dieu et construire une foi solide au quotidien.',
    image: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=1000&q=85',
    alt: 'Bible ouverte pendant un temps de méditation',
    icon: 'i-lucide-book-open'
  },
  {
    title: 'Communion & service',
    description: 'Développer les liens fraternels et mettre nos talents au service des autres.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85',
    alt: 'Groupe de personnes réunies',
    icon: 'i-lucide-heart-handshake'
  }
]

const pillars = [
  {
    number: '01',
    title: 'Gagner les âmes',
    description: 'Annoncer Jésus-Christ avec amour, ici à Kinshasa et partout où Dieu nous envoie, afin que chacun puisse découvrir une relation vivante avec Lui.'
  },
  {
    number: '02',
    title: 'Réussir sa vie',
    description: 'Fortifier les personnes et les familles par la Parole, la prière et des repères chrétiens pour avancer avec foi dans les réalités de chaque jour.'
  },
  {
    number: '03',
    title: 'Être utile aux autres',
    description: 'Mettre notre foi en pratique par le service, l’entraide et des gestes concrets qui font du bien à nos proches et à notre communauté.'
  }
]

const mediaItems = [
  {
    title: 'Louange & célébrations',
    description: 'Retrouvez nos moments de louange.',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85'
  },
  {
    title: 'Prédications',
    description: 'Écoutez et méditez la Parole.',
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1000&q=85'
  },
  {
    title: 'Vie communautaire',
    description: 'Revivez les temps forts de l’Église.',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85'
  }
]

const youtubeUrl = 'https://www.youtube.com/@communautechretiennesouffl7942'
const facebookUrl = 'https://web.facebook.com/communautechretiennesouffledevie'
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=639+avenue+Begonias+Limete+Kinshasa'

const menuOpen = ref(false)
const currentYear = new Date().getFullYear()

useSeoMeta({
  title: 'Communauté Chrétienne Souffle de Vie | Kinshasa',
  description: 'Parler de Jésus-Christ et gagner les âmes. Gagner les âmes, réussir sa vie et être utile aux autres.',
  ogTitle: 'Communauté Chrétienne Souffle de Vie',
  ogDescription: 'Une communauté portée par la foi, la croissance et le service.',
  ogType: 'website'
})
</script>

<template>
  <div>
    <div class="bg-[#172B4D] py-2 text-xs text-white/80">
      <div class="container-site flex items-center justify-between gap-4">
        <span>Communauté Chrétienne Souffle de Vie · Kinshasa, RDC</span>
        <span class="hidden sm:block">Une communauté, une vision, une mission.</span>
      </div>
    </div>

    <header class="sticky top-0 z-50 border-b border-[#172B4D]/10 bg-[#FBF8F1]/95 backdrop-blur-xl">
      <nav class="container-site flex min-h-[78px] items-center justify-between gap-5" aria-label="Navigation principale">
        <a href="#accueil" class="flex shrink-0 items-center gap-3" aria-label="Souffle de Vie, accueil">
          <span class="grid size-12 place-items-center rounded-full border border-[#C49A52] font-display text-lg font-extrabold text-[#C49A52]">SV</span>
          <span class="leading-tight">
            <span class="block font-display text-sm font-extrabold tracking-wide text-[#172B4D]">SOUFFLE DE VIE</span>
            <span class="block text-[.62rem] tracking-[.13em] text-[#687386]">COMMUNAUTÉ CHRÉTIENNE</span>
          </span>
        </a>

        <div class="hidden items-center gap-7 lg:flex">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            class="text-sm font-semibold text-[#172B4D] transition hover:text-[#A77D38]"
          >
            {{ item.label }}
          </a>
          <UButton
            href="#contact"
            color="primary"
            class="!bg-[#C49A52] !text-[#172B4D] hover:!bg-[#D6B271]"
            trailing-icon="i-lucide-arrow-up-right"
          >
            Nous rejoindre
          </UButton>
        </div>

        <UButton
          class="lg:hidden"
          color="neutral"
          variant="ghost"
          :icon="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        />
      </nav>

      <div v-if="menuOpen" class="border-t border-[#172B4D]/10 bg-[#FBF8F1] px-5 py-5 lg:hidden">
        <div class="container-site flex flex-col gap-4">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            class="font-semibold text-[#172B4D]"
            @click="menuOpen = false"
          >
            {{ item.label }}
          </a>
          <UButton href="#contact" color="primary" class="!bg-[#C49A52] !text-[#172B4D]" @click="menuOpen = false">
            Nous rejoindre
          </UButton>
        </div>
      </div>
    </header>

    <main>
      <section id="accueil" class="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#172B4D]">
        <img
          src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=2200&q=90"
          alt=""
          aria-hidden="true"
          class="absolute inset-0 -z-20 size-full object-cover"
        >
        <div class="hero-overlay absolute inset-0 -z-10" />
        <div class="container-site py-28 sm:py-36">
          <div class="max-w-3xl">
            <span class="eyebrow text-[#E6C78E]">Bienvenue à la CCSV</span>
            <h1 class="mt-5 font-display text-5xl font-extrabold leading-[1.06] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Une vie transformée.<br>
              <span class="text-[#E3BC78]">Une foi vivante.</span>
            </h1>
            <p class="mt-7 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
              À Kinshasa, au cœur de nos quartiers et de nos familles, nous annonçons Jésus-Christ. Nous voulons voir des vies affermies dans la foi, des foyers fortifiés et une communauté qui sert son prochain.
            </p>
            <div class="mt-9 flex flex-wrap gap-3">
              <UButton href="#eglise" size="xl" color="primary" class="!bg-[#C49A52] !font-bold !text-[#172B4D] hover:!bg-[#D6B271]" trailing-icon="i-lucide-arrow-up-right">
                Découvrir notre Église
              </UButton>
              <UButton href="#contact" size="xl" color="neutral" variant="outline" class="!border-white/60 !text-white hover:!bg-white hover:!text-[#172B4D]">
                Nous rendre visite
              </UButton>
            </div>
            <UButton href="/dimes-et-offrandes" size="xl" color="neutral" variant="outline" class="!border-[#E6C78E]/70 !text-[#E6C78E] hover:!bg-[#E6C78E] hover:!text-[#172B4D]">Dîmes & offrandes</UButton>
            <p class="mt-14 border-l-2 border-[#C49A52] pl-4 text-sm italic text-white/75">
              « Gagner les âmes, réussir sa vie et être utile aux autres. »
            </p>
          </div>
        </div>
      </section>

      <section id="eglise" class="section-space">
        <div class="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div class="relative pb-5 pr-4">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85"
              alt="Communauté réunie dans un moment de partage"
              class="h-[390px] w-full rounded-sm object-cover sm:h-[510px]"
              loading="lazy"
            >
            <div class="absolute -bottom-1 right-0 max-w-[230px] border-b-[3px] border-[#C49A52] bg-[#172B4D] p-6 text-white shadow-xl sm:-right-4">
              <strong class="block font-display text-xl text-[#E6C78E]">Une famille de foi</strong>
              <span class="mt-1 block text-sm text-white/75">Grandir ensemble dans la présence de Dieu.</span>
            </div>
          </div>

          <div>
            <span class="eyebrow">Qui sommes-nous ?</span>
            <h2 class="section-title mt-4">Une communauté portée par une vision.</h2>
            <p class="section-lead mt-6">
              La Communauté Chrétienne Souffle de Vie est une famille de foi établie à Kinshasa. Dans nos réalités quotidiennes — au sein des familles, dans les quartiers, à l’école, au travail et dans la société — nous voulons faire connaître Jésus-Christ et accompagner chacun dans sa marche avec Dieu.
            </p>
            <p class="section-lead mt-4">
              Nous croyons en une foi vivante qui se voit aussi dans nos actes : aimer son prochain, soutenir les familles, encourager la jeunesse, traverser les épreuves avec espérance et servir avec intégrité.
            </p>
            <div class="gold-rule mt-7" />
            <p class="mt-5 font-display font-bold text-[#172B4D]">Une foi qui inspire. Une vie qui porte du fruit.</p>
            <UButton href="#contact" class="mt-7 !bg-[#172B4D] !text-white hover:!bg-[#263E64]" trailing-icon="i-lucide-arrow-up-right">
              Rencontrer la communauté
            </UButton>
          </div>
        </div>
      </section>

      <section class="section-space bg-[#172B4D] text-white">
        <div class="container-site">
          <div class="max-w-2xl">
            <span class="eyebrow">Notre engagement</span>
            <h2 class="mt-4 font-display text-4xl font-extrabold tracking-[-.04em] text-white sm:text-5xl">
              Une vision qui donne du sens à notre mission.
            </h2>
            <p class="mt-5 leading-8 text-white/70">
              Trois dimensions complémentaires guident notre engagement au quotidien.
            </p>
          </div>
          <div class="mt-12 grid gap-5 md:grid-cols-3">
            <article
              v-for="pillar in pillars"
              :key="pillar.number"
              class="min-h-[235px] border border-white/15 p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[.05] sm:p-8"
            >
              <span class="font-display text-3xl font-extrabold text-[#C49A52]">{{ pillar.number }}</span>
              <h3 class="mt-5 font-display text-xl font-bold text-white">{{ pillar.title }}</h3>
              <p class="mt-3 text-sm leading-7 text-white/70">{{ pillar.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="ministeres" class="section-space">
        <div class="container-site">
          <div class="max-w-2xl">
            <span class="eyebrow">La vie de l’Église</span>
            <h2 class="section-title mt-4">Grandir, servir et célébrer ensemble.</h2>
            <p class="section-lead mt-5">
              À travers la louange, l’enseignement biblique et la communion fraternelle, nous avançons ensemble. Chacun est accueilli et encouragé à prendre sa place dans la vie de l’Église.
            </p>
          </div>
          <div class="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <article
              v-for="ministry in ministries"
              :key="ministry.title"
              class="group overflow-hidden bg-white shadow-[0_16px_50px_rgba(23,43,77,.08)]"
            >
              <div class="overflow-hidden">
                <img :src="ministry.image" :alt="ministry.alt" class="h-[235px] w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">
              </div>
              <div class="p-7">
                <UIcon :name="ministry.icon" class="size-6 text-[#C49A52]" />
                <h3 class="mt-4 font-display text-xl font-bold text-[#172B4D]">{{ ministry.title }}</h3>
                <p class="mt-3 text-sm leading-7 text-[#687386]">{{ ministry.description }}</p>
                <a :href="ministry.title === 'Louange & adoration' ? youtubeUrl : '#medias'" class="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#A77D38] hover:gap-3">
                  En savoir plus <UIcon name="i-lucide-arrow-up-right" class="size-4" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="leadership" class="section-space bg-[#F0EDE5]">
        <div class="container-site grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85"
              alt="Portrait provisoire en attendant la photographie officielle du pasteur"
              class="h-[430px] w-full object-cover object-center sm:h-[520px]"
              loading="lazy"
            >
            <p class="mt-2 text-xs text-[#687386]">Visuel temporaire — à remplacer par un portrait officiel.</p>
          </div>
          <div>
            <span class="eyebrow">Leadership pastoral</span>
            <h2 class="section-title mt-4">Une vision portée par le leadership et le service.</h2>
            <p class="mt-5 font-semibold text-[#A77D38]">Pasteur Henri Papa Mulaja · Visionnaire</p>
            <p class="section-lead mt-5">
              La communauté est associée au ministère du Pasteur Henri Papa Mulaja. Son leadership s’inscrit dans une vision centrée sur la proclamation de Jésus-Christ, la croissance des croyants et leur contribution à la société.
            </p>
            <p class="mt-4 text-sm leading-7 text-[#687386]">
              Cette présentation éditoriale reste à confirmer par l’Église. La biographie officielle, les responsabilités pastorales et les portraits des membres du leadership seront intégrés après validation.
            </p>
            <UButton href="#contact" class="mt-7 !bg-[#172B4D] !text-white hover:!bg-[#263E64]" trailing-icon="i-lucide-arrow-up-right">
              Contacter la communauté
            </UButton>
          </div>
        </div>
      </section>

      <section id="medias" class="section-space bg-white">
        <div class="container-site">
          <div class="max-w-2xl">
            <span class="eyebrow">Nos ressources</span>
            <h2 class="section-title mt-4">Retrouvez la vie de notre communauté.</h2>
            <p class="section-lead mt-5">
              Enseignements, célébrations et moments de louange : restez connectés à nos contenus.
            </p>
          </div>
          <div class="mt-12 grid gap-5 md:grid-cols-3">
            <a
              v-for="media in mediaItems"
              :key="media.title"
              :href="youtubeUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="group relative min-h-[285px] overflow-hidden bg-[#172B4D]"
            >
              <img :src="media.image" :alt="media.title" class="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" loading="lazy">
              <div class="absolute inset-0 bg-gradient-to-t from-[#0A1628]/95 via-[#0A1628]/15 to-transparent" />
              <div class="absolute inset-x-0 bottom-0 p-6 text-white">
                <UIcon name="i-lucide-play-circle" class="mb-3 size-7 text-[#E6C78E]" />
                <h3 class="font-display text-xl font-bold text-white">{{ media.title }}</h3>
                <p class="mt-1 text-sm text-white/75">{{ media.description }}</p>
              </div>
            </a>
          </div>
          <UButton :href="youtubeUrl" target="_blank" rel="noopener noreferrer" class="mt-9 !bg-[#172B4D] !text-white hover:!bg-[#263E64]" trailing-icon="i-lucide-arrow-up-right">
            Visiter notre chaîne YouTube
          </UButton>
        </div>
      </section>

      <section class="section-space bg-[#172B4D] text-white">
        <div class="container-site grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div class="max-w-2xl">
            <span class="eyebrow">Générosité & engagement</span>
            <h2 class="mt-4 font-display text-3xl font-extrabold tracking-[-.04em] text-white sm:text-4xl">Faisons avancer l’œuvre avec un cœur reconnaissant.</h2>
            <p class="mt-4 leading-8 text-white/75">Les dîmes, les offrandes et les dons sont des actes de foi et de reconnaissance. Découvrez les repères bibliques et les moyens de contribution adaptés à la RDC.</p>
          </div>
          <UButton href="/dimes-et-offrandes" size="xl" class="!bg-[#C49A52] !font-bold !text-[#172B4D] hover:!bg-[#D6B271]" trailing-icon="i-lucide-arrow-up-right">Découvrir comment donner</UButton>
        </div>
      </section>

      <section id="contact" class="section-space">
        <div class="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span class="eyebrow">Nous rencontrer</span>
            <h2 class="section-title mt-4">Votre place est parmi nous.</h2>
            <p class="section-lead mt-5">
              Nous serons heureux de vous accueillir et de vous accompagner dans votre cheminement spirituel.
            </p>

            <div class="mt-9 space-y-7">
              <div class="flex gap-4">
                <span class="grid size-11 shrink-0 place-items-center rounded-full bg-[#172B4D] text-[#C49A52]">
                  <UIcon name="i-lucide-map-pin" class="size-5" />
                </span>
                <div>
                  <h3 class="font-display font-bold text-[#172B4D]">Notre adresse</h3>
                  <p class="mt-1 text-sm leading-6 text-[#687386]">N° 639, avenue Bégonias, 11e Rue<br>Quartier Résidentiel, Limete, Kinshasa</p>
                </div>
              </div>
              <div class="flex gap-4">
                <span class="grid size-11 shrink-0 place-items-center rounded-full bg-[#172B4D] text-[#C49A52]">
                  <UIcon name="i-lucide-phone" class="size-5" />
                </span>
                <div>
                  <h3 class="font-display font-bold text-[#172B4D]">Téléphone</h3>
                  <a href="tel:+243850618624" class="mt-1 block text-sm text-[#687386] hover:text-[#A77D38]">+243 850 618 624</a>
                  <p class="mt-1 text-xs text-[#687386]">Coordonnée à confirmer avant publication.</p>
                </div>
              </div>
              <div class="flex gap-4">
                <span class="grid size-11 shrink-0 place-items-center rounded-full bg-[#172B4D] text-[#C49A52]">
                  <UIcon name="i-lucide-video" class="size-5" />
                </span>
                <div>
                  <h3 class="font-display font-bold text-[#172B4D]">Suivez-nous</h3>
                  <div class="mt-1 flex gap-4 text-sm text-[#687386]">
                    <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#A77D38]">Facebook</a>
                    <a :href="youtubeUrl" target="_blank" rel="noopener noreferrer" class="hover:text-[#A77D38]">YouTube</a>
                  </div>
                </div>
              </div>
            </div>
            <UButton :href="mapUrl" target="_blank" rel="noopener noreferrer" class="mt-9 !bg-[#C49A52] !text-[#172B4D] hover:!bg-[#D6B271]" trailing-icon="i-lucide-arrow-up-right">
              Trouver notre adresse
            </UButton>
          </div>

          <div class="flex min-h-[390px] flex-col items-center justify-center bg-[#E8E5DE] p-8 text-center">
            <UIcon name="i-lucide-map-pinned" class="size-10 text-[#A77D38]" />
            <h3 class="mt-5 font-display text-xl font-bold text-[#172B4D]">Communauté Chrétienne Souffle de Vie</h3>
            <p class="mt-3 text-sm leading-7 text-[#687386]">639, avenue Bégonias<br>Limete, Kinshasa, RDC</p>
            <UButton :href="mapUrl" target="_blank" rel="noopener noreferrer" class="mt-6 !bg-[#172B4D] !text-white hover:!bg-[#263E64]" trailing-icon="i-lucide-external-link">
              Ouvrir Google Maps
            </UButton>
          </div>
        </div>
      </section>
    </main>

    <footer class="bg-[#101F38] py-16 text-white/70">
      <div class="container-site">
        <div class="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-3 md:gap-14">
          <div>
            <div class="font-display text-lg font-extrabold tracking-wide text-white">SOUFFLE DE VIE</div>
            <p class="mt-4 max-w-sm text-sm leading-7">
              Parler de Jésus-Christ et gagner les âmes. Une famille de foi à Kinshasa : nous célébrons Jésus-Christ, grandissons dans sa Parole et apprenons à nous soutenir les uns les autres.
            </p>
          </div>
          <div>
            <h3 class="font-display font-bold text-white">Navigation</h3>
            <div class="mt-4 grid gap-3 text-sm">
              <a v-for="item in navigation" :key="item.href" :href="item.href" class="transition hover:text-[#E6C78E]">{{ item.label }}</a>
              <a href="#contact" class="transition hover:text-[#E6C78E]">Nous contacter</a>
            </div>
          </div>
          <div>
            <h3 class="font-display font-bold text-white">Restons connectés</h3>
            <div class="mt-4 grid gap-3 text-sm">
              <a :href="facebookUrl" target="_blank" rel="noopener noreferrer" class="transition hover:text-[#E6C78E]">Facebook</a>
              <a :href="youtubeUrl" target="_blank" rel="noopener noreferrer" class="transition hover:text-[#E6C78E]">YouTube</a>
            </div>
          </div>
        </div>
        <div class="flex flex-col gap-3 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>© {{ currentYear }} Communauté Chrétienne Souffle de Vie. Tous droits réservés.</span>
          <span>Un site réalisé avec soin par Bydeka.</span>
        </div>
      </div>
    </footer>
  </div>
</template>
