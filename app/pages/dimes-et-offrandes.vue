<script setup lang="ts">
const facebookUrl = 'https://web.facebook.com/communautechretiennesouffledevie'
const homeUrl = '/'

const paymentMethods = [
  { name: 'M-Pesa', network: 'Vodacom', mark: 'M', tone: 'bg-emerald-700', number: '+243 000 000 001' },
  { name: 'Airtel Money', network: 'Airtel', mark: 'A', tone: 'bg-red-600', number: '+243 000 000 002' },
  { name: 'Orange Money', network: 'Orange', mark: 'O', tone: 'bg-orange-500', number: '+243 000 000 003' },
  { name: 'Afrimoney', network: 'Africell', mark: 'Af', tone: 'bg-blue-700', number: '+243 000 000 004' }
]

useSeoMeta({
  title: 'Dîmes et offrandes | Communauté Chrétienne Souffle de Vie',
  description: 'Découvrez les fondements bibliques de la générosité et les moyens de soutenir la Communauté Chrétienne Souffle de Vie à Kinshasa.',
  ogTitle: 'Dîmes et offrandes | CCSV',
  ogDescription: 'Donner avec foi, amour et reconnaissance.',
  ogType: 'website'
})
</script>

<template>
  <div>
    <div class="bg-[#172B4D] py-2 text-xs text-white/80">
      <div class="container-site flex items-center justify-between gap-4">
        <span>Communauté Chrétienne Souffle de Vie · Kinshasa, RDC</span>
        <a :href="homeUrl" class="hidden hover:text-[#E6C78E] sm:block">Retour à l’accueil</a>
      </div>
    </div>

    <header class="sticky top-0 z-50 border-b border-[#172B4D]/10 bg-[#FBF8F1]/95 backdrop-blur-xl">
      <nav class="container-site flex min-h-[78px] items-center justify-between gap-5" aria-label="Navigation principale">
        <a href="/" class="flex items-center gap-3" aria-label="Souffle de Vie, accueil">
          <span class="grid size-12 place-items-center rounded-full border border-[#C49A52] font-display text-lg font-extrabold text-[#C49A52]">SV</span>
          <span class="leading-tight">
            <span class="block font-display text-sm font-extrabold tracking-wide text-[#172B4D]">SOUFFLE DE VIE</span>
            <span class="block text-[.62rem] tracking-[.13em] text-[#687386]">COMMUNAUTÉ CHRÉTIENNE</span>
          </span>
        </a>
        <div class="flex items-center gap-3">
          <a href="/" class="hidden text-sm font-semibold text-[#172B4D] hover:text-[#A77D38] sm:inline">Accueil</a>
          <UButton href="/#contact" color="neutral" variant="outline" class="!border-[#172B4D]/25 !text-[#172B4D]">Nous contacter</UButton>
        </div>
      </nav>
    </header>

    <main>
      <section class="relative isolate overflow-hidden bg-[#172B4D] py-24 text-white sm:py-32">
        <div class="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(196,154,82,.24),transparent_48%)]" />
        <div class="container-site max-w-4xl">
          <span class="eyebrow text-[#E6C78E]">Générosité · Foi · Reconnaissance</span>
          <h1 class="mt-5 font-display text-4xl font-extrabold leading-tight tracking-[-.05em] text-white sm:text-6xl">
            Donner avec un cœur reconnaissant.
          </h1>
          <p class="mt-7 max-w-2xl text-lg leading-8 text-white/80">
            La générosité fait partie de notre marche avec Dieu. Par nos dîmes, nos offrandes et nos dons, nous exprimons notre reconnaissance et contribuons, selon nos possibilités, à la vie et à la mission de l’Église.
          </p>
          <a href="#moyens-de-don" class="mt-9 inline-flex items-center gap-2 rounded-sm bg-[#C49A52] px-6 py-4 font-bold text-[#172B4D] transition hover:bg-[#D6B271]">
            Découvrir les moyens de donner <UIcon name="i-lucide-arrow-down" class="size-4" />
          </a>
        </div>
      </section>

      <section class="section-space">
        <div class="container-site grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <div>
            <span class="eyebrow">Le sens de notre générosité</span>
            <h2 class="section-title mt-4">Donner par amour, jamais par contrainte.</h2>
            <p class="section-lead mt-6">
              La Bible nous invite à donner avec joie, liberté et sincérité. Notre contribution n’est ni le prix d’une bénédiction ni une obligation destinée à mesurer la foi d’une personne. Elle est une réponse de reconnaissance envers Dieu et un engagement au service de son œuvre.
            </p>
            <blockquote class="mt-8 border-l-2 border-[#C49A52] bg-white px-6 py-5">
              <p class="font-display text-xl font-bold leading-relaxed text-[#172B4D]">« Que chacun donne comme il l’a résolu en son cœur, sans tristesse ni contrainte. »</p>
              <cite class="mt-3 block text-sm not-italic text-[#687386]">2 Corinthiens 9:7</cite>
            </blockquote>
          </div>
          <div class="bg-[#F0EDE5] p-8 sm:p-10">
            <span class="eyebrow">Nos formes de contribution</span>
            <div class="mt-7 space-y-6">
              <div>
                <h3 class="font-display text-lg font-bold text-[#172B4D]">La dîme</h3>
                <p class="mt-2 text-sm leading-7 text-[#687386]">Une pratique de fidélité et de reconnaissance, vécue selon la compréhension biblique et l’enseignement de l’Église.</p>
              </div>
              <div class="border-t border-[#172B4D]/10 pt-6">
                <h3 class="font-display text-lg font-bold text-[#172B4D]">L’offrande</h3>
                <p class="mt-2 text-sm leading-7 text-[#687386]">Un don libre présenté avec gratitude à Dieu, selon ses moyens et son désir de participer à la vie de la communauté.</p>
              </div>
              <div class="border-t border-[#172B4D]/10 pt-6">
                <h3 class="font-display text-lg font-bold text-[#172B4D]">Les dons et actions de grâce</h3>
                <p class="mt-2 text-sm leading-7 text-[#687386]">Une contribution ponctuelle pour soutenir une activité, exprimer sa reconnaissance ou accompagner une initiative de l’Église.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="moyens-de-don" class="section-space bg-white">
        <div class="container-site">
          <div class="max-w-3xl">
            <span class="eyebrow">Contribuer depuis la RDC</span>
            <h2 class="section-title mt-4">Le Mobile Money, simplement et en toute prudence.</h2>
            <p class="section-lead mt-5">
              À Kinshasa, les portefeuilles mobiles facilitent les transferts et les paiements au quotidien. Pour cette maquette, les numéros ci-dessous sont fictifs et servent uniquement à illustrer la présentation des moyens de contribution.
            </p>
          </div>

          <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <article v-for="method in paymentMethods" :key="method.name" class="border border-[#172B4D]/10 bg-[#FBF8F1] p-6">
              <div class="flex items-center gap-3">
                <span :class="[method.tone, 'grid size-11 place-items-center rounded-full text-sm font-extrabold text-white']">{{ method.mark }}</span>
                <div>
                  <h3 class="font-display font-bold text-[#172B4D]">{{ method.name }}</h3>
                  <p class="text-xs text-[#687386]">{{ method.network }}</p>
                </div>
              </div>
              <p class="mt-5 font-display text-lg font-extrabold tracking-wide text-[#172B4D]">{{ method.number }}</p>
              <span class="mt-2 inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-[.65rem] font-extrabold uppercase tracking-wider text-amber-800">Numéro fictif · Démonstration</span>
            </article>
          </div>

          <div class="mt-8 border border-[#C49A52]/50 bg-[#FBF8F1] p-6 sm:p-8">
            <div class="flex items-start gap-4">
              <UIcon name="i-lucide-shield-check" class="mt-1 size-7 shrink-0 text-[#A77D38]" />
              <div>
                <h3 class="font-display text-xl font-bold text-[#172B4D]">Avant d’effectuer un transfert</h3>
                <ul class="mt-4 space-y-3 text-sm leading-7 text-[#687386]">
                  <li>• Les numéros affichés sur cette maquette sont des exemples fictifs : ne faites aucun transfert vers ces coordonnées.</li>
                  <li>• Avant toute contribution réelle, demandez au secrétariat les coordonnées officielles et vérifiez le nom du bénéficiaire.</li>
                  <li>• Conservez le message de confirmation de votre transaction et demandez un accusé de réception si nécessaire.</li>
                  <li>• Ne communiquez jamais votre code PIN, votre mot de passe ou un code OTP à qui que ce soit.</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="mt-8 flex flex-col items-start justify-between gap-5 bg-[#172B4D] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div class="max-w-xl">
              <h3 class="font-display text-xl font-bold text-white">Besoin des coordonnées de paiement ?</h3>
              <p class="mt-2 text-sm leading-7 text-white/75">Les numéros de cette page sont uniquement des exemples visuels. Contactez le secrétariat pour obtenir les vraies coordonnées avant tout transfert.</p>
            </div>
            <UButton :href="facebookUrl" target="_blank" rel="noopener noreferrer" size="lg" class="shrink-0 !bg-[#C49A52] !font-bold !text-[#172B4D] hover:!bg-[#D6B271]" trailing-icon="i-lucide-arrow-up-right">
              Contacter la CCSV
            </UButton>
          </div>
        </div>
      </section>

      <section class="section-space">
        <div class="container-site mx-auto max-w-3xl text-center">
          <span class="eyebrow">Une même mission</span>
          <h2 class="section-title mt-4">Ensemble, continuons à faire connaître Jésus-Christ.</h2>
          <p class="section-lead mt-5">
            Chaque contribution doit être reçue avec transparence, gérée avec responsabilité et consacrée à la mission de l’Église. Merci de prendre part à cette œuvre dans la mesure de vos possibilités.
          </p>
          <p class="mt-6 font-display text-lg font-bold text-[#172B4D]">« Gagner les âmes, réussir sa vie et être utile aux autres. »</p>
          <UButton href="/" class="mt-8 !bg-[#172B4D] !text-white hover:!bg-[#263E64]" trailing-icon="i-lucide-arrow-left">
            Retour au site de l’Église
          </UButton>
        </div>
      </section>
    </main>

    <footer class="bg-[#101F38] py-10 text-white/70">
      <div class="container-site flex flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <span>© {{ new Date().getFullYear() }} Communauté Chrétienne Souffle de Vie.</span>
        <a href="/" class="hover:text-[#E6C78E]">Retour à l’accueil</a>
      </div>
    </footer>
  </div>
</template>
