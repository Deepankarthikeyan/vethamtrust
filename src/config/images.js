const V = '/assets/images/vetham';
const G = `${V}/gallery`;
const S = `${V}/services`;

const catalog = {
  logo: [`${V}/logo-org.png`],
  logoFooter: [`${V}/logo-fnt.png`],
  logoFooterBrand: [`${V}/logo-fnt.png`],
  logoFooterWebp: [`${V}/logo-fnt.png`],
  logoFooterPng: [`${V}/logo-fnt.png`],
  favicon: [`${V}/favicon.png`],
  chapterOrigin: [`${V}/IMG_6525.JPG`],
  chapterService: [`${V}/IMG_6513.JPG`],
  chapterFuture: [`${V}/IMG_6481.JPG`],
  purposeImageOrigin: [`${G}/event-photos-10-scaled.jpg`],
  purposeImagePractice: [`${G}/foundation-course-2-scaled.jpg`],
  purposeImageVillage: [`${V}/selected-6504-6527/img_6504.jpg`],
  aboutStoryPrimary: [`${V}/IMG_6504.JPG`],
  aboutStorySecondary: [`${V}/IMG_6480.JPG`],
  banner1: [`${V}/selected-6504-6527/img_6504.jpg`],
  banner2: [`${V}/selected-6504-6527/img_6505.jpg`],
  banner3: [`${V}/selected-6504-6527/img_6506.jpg`],
  banner4: [`${V}/banner-4.jpg`],
  homeHeroLandscape: [`${V}/home-hero-landscape.jpg`],
  homeHeroMeditation: [`${V}/home-hero-meditation-woman.jpg`],
  homeHeroReference: [`${V}/home-hero-reference.png`],
  homeAboutMaharishiReference: [`${V}/maharishi-white-yellow-shawl.png`, `${V}/home-about-maharishi-reference.png`],
  homeAboutMaharishiHq: [`${V}/maharishi-white-yellow-shawl.png`, `${V}/home-about-maharishi-hq.png`],
  maharishiSaffron: [`${V}/maharishi-white-yellow-shawl.png`],
  homePurposeMeditation: [`${V}/selected-6504-6527/img_6518.jpg`],
  homeBrotherhoodHill: [`${V}/selected-6504-6527/img_6519.jpg`],
  homeCtaBanner: [`${V}/selected-6504-6527/img_6527.jpg`],
  homeJourneyCard1: [`${V}/home/journey-card-1.jpg`],
  homeJourneyCard2: [`${V}/home/journey-card-2.jpg`],
  homeJourneyCard3: [`${V}/home/journey-card-3.jpg`],
  homeJourneyCard4: [`${V}/home/journey-card-4.jpg`],
  homeJourneyCard5: [`${V}/home/journey-card-5.jpg`],
  homeDimensionPanel1: [`${V}/home/dimension-panel-1.jpg`],
  homeDimensionPanel2: [`${V}/home/dimension-panel-2.jpg`],
  homeDimensionPanel3: [`${V}/home/dimension-panel-3.jpg`],
  homeDimensionPanel4: [`${V}/home/dimension-panel-4.jpg`],
  homeDimensionPanel5: [`${V}/home/dimension-panel-5.jpg`],
  homeVillageTile1: [`${V}/selected-6504-6527/img_6520.jpg`],
  homeVillageTile2: [`${G}/event-photos-49-scaled.jpg`],
  homeVillageTile3: [`${G}/foundation-course-2-scaled.jpg`],
  homeVillageTile4: [`${G}/event-photos-1-scaled.jpg`],
  homeBalancePhysical: [`${V}/home/balance-physical.jpg`],
  homeBalanceMental: [`${V}/home/balance-mental.jpg`],
  homeBalanceSpiritual: [`${V}/home/balance-spiritual.jpg`],
  homeSectionJourney: [`${V}/home/sections/journey.png`],
  homeSectionDimensions: [`${V}/home/sections/dimensions.png`],
  homeSectionWayOfLife: [`${V}/home/sections/way-of-life.png`],
  homeSectionInnerPeace: [`${V}/home/sections/inner-peace.png`],
  homeSectionPurposeBrotherhood: [`${V}/home/sections/purpose-brotherhood.png`],
  homeSectionVillageLife: [`${V}/home/sections/village-life.png`],
  homeSectionBalance: [`${V}/home/sections/balance.png`],
  homeSectionFinalCta: [`${V}/home/sections/final-cta.png`],
  about1: [`${V}/village-about.jpg`],
  about2: [`${V}/meditation-hall.jpg`],
  galleryMeditationHall: [`${V}/selected-6504-6527/img_6511.jpg`],
  gallerySpiritualVillage: [`${V}/3d/IMG_2557.JPG.jpeg`],
  villageAbout: [`${V}/IMG_6475.JPG`],
  meditationHall: [`${V}/meditation-hall.jpg`],
  construction: [`${V}/construction.jpg`],
  villagePlan: [`${V}/village-plan.jpg`],
  projectRetirementRender: [`${V}/3d/IMG_2545.JPG.jpeg`],
  projectVillageRender: [`${V}/3d/IMG_2548.JPG.jpeg`],
  projectMeditationRender: [`${V}/3d/IMG_2553.JPG.jpeg`],
  villageProgramRender: [`${V}/3d/IMG_2556.JPG.jpeg`],
  villagePlanHighlight: [`${V}/3d/IMG_2546.JPG.jpeg`],
  villageHistoryRender: [`${V}/IMG_6525.JPG`],
  history: [`${V}/history.jpg`],
  mahaan: [`${V}/maharishi-white-yellow-shawl.png`, `${V}/mahaan.png`],
  leader: [`${V}/leader.jpg`],
  aboutGroup: [`${V}/about-group.jpg`],
  trustee1: [`${V}/trustee-gnana-rishi.jpg`],
  trustee2: [`${V}/trustee-selvin.png`],
  trustee3: [`${V}/trustee-balasubramanian.png`],
  trustee4: [`${V}/trustee-sureash.jpg`],
  portraitFounder: [`${V}/trustee-gnana-rishi-uniform.jpg`, `${V}/trustee-gnana-rishi-professional.jpg`],
  portraitPresident: [`${V}/people/Rathakrishnan-org.png`],
  portraitSecretary: [`${V}/people/Selvin-org.png`],
  portraitTreasurer: [`${V}/people/Sureash-org.png`],
  trustee1Pro: [`${V}/trustee-gnana-rishi-uniform.jpg`],
  trustee2Pro: [`${V}/trustee-selvin-uniform.jpg`],
  trustee3Pro: [`${V}/trustee-balasubramanian-uniform.jpg`],
  trustee4Pro: [`${V}/trustee-sureash-uniform.jpg`],
  blog1: [`${V}/blog-1.jpg`],
  blog2: [`${V}/blog-2.jpg`],
  blog3: [`${V}/blog-3.jpg`],
  blog4: [`${V}/blog-4.jpg`],
  blog5: [`${V}/blog-5.jpg`],
  pageTitle: [`${V}/village-about.jpg`],
  villagePageBanner: [`${V}/selected-6504-6527/img_6507.jpg`],
  aboutPageBanner: [`${V}/3d/IMG_2547.JPG.jpeg`],
  coursesPageBanner: [`${V}/3d/IMG_2549.JPG.jpeg`],
  contactPageBanner: [`${V}/3d/IMG_2550.JPG.jpeg`],
  socialPageBanner: [`${V}/3d/IMG_2551.JPG.jpeg`],
  donatePageBanner: [`${V}/3d/IMG_2552.JPG.jpeg`],
  servicesPageBanner: [`${V}/3d/IMG_2553.JPG.jpeg`],
  eventsPageBanner: [`${V}/3d/IMG_2554.JPG.jpeg`],
  leadershipPageBanner: [`${V}/3d/IMG_2556.JPG.jpeg`],
  leaderProfilePageBanner: [`${V}/3d/IMG_2557.JPG.jpeg`],
  discoverPath: [`${V}/selected-6504-6527/img_6508.jpg`],
  quoteBackground: [`${V}/selected-6504-6527/img_6514.jpg`],
  feature1: [`${V}/village-about.jpg`],
  feature2: [`${V}/meditation-hall.jpg`],
  qrCode: [`${V}/qr-code-vkst-scan.png`],
  razorpayLogo: [`${V}/razorpay-logo.png`],
  contactPhone: [`${V}/contact-phone.png`],
  contactEmail: [`${V}/contact-email.png`],
  contactHome: [`${V}/contact-home.png`],
  testimonialBoy: [`${V}/testimonial-boy.png`],
  testimonialWoman: [`${V}/testimonial-woman.png`],
  galleryPreview1: [`${G}/foundation-course-1.jpg`],
  galleryPreview2: [`${G}/foundation-course-2-scaled.jpg`],
  galleryPreview3: [`${G}/event-photos-1-scaled.jpg`],
  galleryPreview4: [`${G}/event-photos-4-scaled.jpg`],
  serviceYyp: [`${S}/service-yyp.png`],
  serviceAwareness: [`${S}/service-awareness.png`],
  serviceManoNirvan: [`${S}/service-mano-nirvan.png`],
  serviceSelfRealization: [`${S}/service-self-realization.png`],
  serviceAppeasement: [`${S}/service-appeasement.png`],
  serviceDonation: [`${S}/service-donation.jpg`],
  servicePhilosophy: [`${S}/service-philosophy.jpg`],
  serviceMeditation: [`${S}/service-meditation.jpg`],
  serviceAshram: [`${S}/service-ashram.jpg`],
  serviceSimplifiedYoga: [`${S}/service-simplified-yoga.jpg`],
  servicePrivate: [`${S}/service-private.jpg`],
  serviceHealing: [`${S}/service-healing.jpg`],
  serviceHatha: [`${S}/service-hatha.jpg`],
  serviceVinyasa: [`${S}/service-vinyasa.jpg`],
  serviceKundalini: [`${S}/service-kundalini.jpg`],
  serviceTeachings: [`${S}/service-teachings.jpg`],
  iconBg1: ['/assets/images/icons/icon-bg-1.png'],
  iconBg2: ['/assets/images/icons/icon-bg-2.png'],
  iconBg3: ['/assets/images/icons/icon-bg-3.png'],
  iconBg4: ['/assets/images/icons/icon-bg-4.png'],
  sidebarBanner: [`${V}/sidebar-banner.jpg`],
  sidebarPost1: [`${V}/sidebar-post-1.jpg`],
  sidebarPost2: [`${V}/sidebar-post-2.jpg`],
  sidebarPost3: [`${V}/sidebar-post-3.jpg`],
};

const VETHAM_ASSET_VERSION = 'optimized-images-v1';

function optimizedSrc(src) {
  const queryIndex = src.indexOf('?');
  const pathname = queryIndex === -1 ? src : src.slice(0, queryIndex);
  const query = queryIndex === -1 ? '' : src.slice(queryIndex);
  if (!/\.(?:png|jpe?g)$/i.test(pathname)) return src;
  return `${pathname}.webp${query}`;
}

export function img(key) {
  const entry = catalog[key];
  if (!entry) return '';
  const src = optimizedSrc(entry[0]);
  if (src.startsWith('/assets/images/vetham/')) {
    const queryIndex = src.indexOf('?');
    const pathname = queryIndex === -1 ? src : src.slice(0, queryIndex);
    const query = queryIndex === -1 ? '' : src.slice(queryIndex);
    return `${pathname}?v=${VETHAM_ASSET_VERSION}${query}`;
  }
  return src;
}

export function imgCdn(key) {
  return img(key);
}

export function imgSrcSet(key) {
  return undefined;
}
