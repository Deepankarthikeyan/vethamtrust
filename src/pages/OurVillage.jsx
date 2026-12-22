import { Helmet } from 'react-helmet-async';
import OurVillageClassicSections from '../components/homepage/OurVillageClassicSections';
import NewVillageSections from '../components/homepage/NewVillageSections';
import SpiritualAboutSection from '../components/homepage/SpiritualAboutSection';
import SpiritualHomePage from '../components/homepage/SpiritualHomePage';
import CinematicPageHero from '../components/cinematic/CinematicPageHero';
import { SITE } from '../config/site';

export default function OurVillage() {
  return (
    <>
      <Helmet>
        <title>Vethathiri Maharishi Spiritual Village in Coimbatore | {SITE.name}</title>
        <meta
          name="description"
          content="Discover Vethathiri Maharishi Spiritual Village in Coimbatore. Explore peaceful retirement living, spiritual learning, meditation, vegetarian food and community living."
        />
      </Helmet>
      <CinematicPageHero title="Our Village" crumbs={['Our Village']} imageKey="villagePageBanner" />
      <NewVillageSections />
      <SpiritualHomePage showAboutSection={false} hideHeader showVillageIntro />
      <OurVillageClassicSections />
      <SpiritualAboutSection className="sh-about--village-footer" />
    </>
  );
}
