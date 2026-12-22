import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../../config/images';
import LazyImage from '../LazyImage';

const pillars = [
  ['01', 'Spiritual Growth & Self-Realisation', 'Learn and understand the philosophies of Vethathiri Maharishi through regular Satsang, spiritual discussions and guided learning opportunities.'],
  ['02', 'Physical Well-Being', 'Participate in physical activities, exercise, walking and suitable wellness practices that encourage an active lifestyle.'],
  ['03', 'Healthy Food & Nutrition', 'Experience a community dining concept with clean vegetarian food and a focus on naturally grown vegetables.'],
  ['04', 'Friendship & Community Living', 'Build meaningful relationships with like-minded individuals and enjoy companionship, shared experiences and a supportive community.'],
  ['05', 'Happiness & Recreation', 'Enjoy leisure time, indoor and outdoor activities, recreational opportunities and a relaxed retreat-style lifestyle.'],
];

const holistic = [
  ['Physical Well-Being', 'Daily physical exercises, evening walks and suitable wellness activities.'],
  ['Material Well-Being', 'Develop awareness of balanced living and responsible management of material needs.'],
  ['Friendship & Relationship Well-Being', 'Build friendships, maintain healthy relationships and enjoy community participation.'],
  ['Spiritual Well-Being', 'Explore self-realisation, inner awareness and the deeper meaning of human existence.'],
];

const faqs = [
  ['What is Vethathiri Maharishi Spiritual Village?', 'It is a spiritual retirement and community living initiative by Vetham Kuzhumam Spiritual Trust in Coimbatore, inspired by the teachings of Vethathiri Maharishi.'],
  ['Where is the spiritual village located?', 'Marisettipatti Village, near Madukkarai, Coimbatore District, Tamil Nadu – 641032.'],
  ['Who can join the spiritual village?', 'Retired individuals, people who have completed their family responsibilities and those genuinely interested in spiritual and peaceful community living can enquire.'],
  ['What spiritual activities are available?', 'The village vision includes regular Satsang sessions, spiritual discussions, meditation, self-awareness and opportunities for spiritual learning.'],
  ['What types of residential units are planned?', 'The residential plan includes 1 BHK and 2 BHK units under a lease agreement. Contact the Trust for current availability and terms.'],
  ['Are the houses available for private ownership?', 'No. The residential arrangement is based on a lease agreement and is not private property ownership. Successor nomination is permitted according to the agreement.'],
  ['Is vegetarian food available?', 'The village’s proposed common dining facility is planned to provide clean vegetarian food.'],
  ['Are recreational activities included?', 'Yes. The village development plan includes indoor and outdoor games, gardens, recreational facilities and community activities.'],
  ['Can I visit the village before joining?', 'Interested individuals can contact the Trust to enquire about a village visit and available short-term stay arrangements.'],
  ['How can I get more information?', 'Call or WhatsApp the Vetham Kuzhumam Spiritual Trust at +91 99445 11067 or email vethamkuzhumam@gmail.com.'],
];

export default function OurVillageClassicSections() {
  useEffect(() => {
    const elements = document.querySelectorAll('.ov-page [data-ov-reveal]');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px' });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="ov-page">
      <section className="ov-section ov-hero-copy" data-ov-reveal>
        <div className="ov-container ov-hero-grid">
          <div className="ov-hero-copy__text">
            <h2>A Peaceful, Joyful and Purposeful Life Begins Here</h2>
            <p className="ov-lead">Discover a new way of living at Vetham Kuzhumam Spiritual Trust, Coimbatore, Tamil Nadu.</p>
            <p>Have you completed your family responsibilities? Are you looking forward to spending the next chapter of your life with peace, happiness, good health and spiritual awareness?</p>
            <p>Welcome to a thoughtfully envisioned spiritual retirement community where peaceful living, spiritual growth, friendship, nature and recreation come together.</p>
            <p className="ov-highlight">Live Peacefully. Stay Healthy. Discover Yourself. Enjoy Every Moment.</p>
          </div>
          <div className="ov-project-visual" aria-label="Village project views">
            <figure className="ov-project-visual__main ov-image">
              <LazyImage
                src={img('projectVillageRender')}
                alt="Vethathiri Maharishi Spiritual Village project view"
              />
            </figure>
            <figure className="ov-project-visual__detail ov-image">
              <LazyImage
                src={img('projectMeditationRender')}
                alt="Meditation hall and village project view"
              />
            </figure>
            <div className="ov-project-visual__caption">
              <span>Village vision</span>
              <strong>Peaceful community living</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="ov-section ov-section--cream" id="ov-life" data-ov-reveal>
        <div className="ov-container ov-split">
          <div>
            <p className="ov-eyebrow">A meaningful next chapter</p>
            <h2>A New Chapter of Life. A New Meaning of Happiness.</h2>
            <p>We spend much of our lives building careers, earning money, raising families and fulfilling responsibilities. But after completing these responsibilities, an important question remains:</p>
            <p className="ov-quote">How do we spend the rest of our lives with true happiness, inner peace and fulfilment?</p>
            <p>Vethathiri Maharishi Spiritual Village is being developed with this purpose in mind. It is envisioned as a peaceful community for people who want to move beyond their everyday responsibilities and dedicate time to physical well-being, spiritual learning, meaningful relationships and joyful living.</p>
            <p>Here, life is not just about having a place to stay. It is about discovering a better way to live.</p>
          </div>
          <figure className="ov-image">
            <LazyImage src={img('villageAbout')} alt="Vethathiri Maharishi Spiritual Village Coimbatore" />
          </figure>
        </div>
      </section>

      <section className="ov-section" id="ov-pillars" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Why Choose Us</p>
            <h2>Why Choose Vethathiri Maharishi Spiritual Village?</h2>
            <p>A peaceful environment can create opportunities for a more balanced and meaningful lifestyle.</p>
          </header>
          <div className="ov-card-grid ov-card-grid--5">
            {pillars.map(([number, title, text]) => (
              <article className="ov-card" key={title} data-ov-reveal>
                <span className="ov-card__number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ov-section ov-section--sage" id="ov-wisdom" data-ov-reveal>
        <div className="ov-container ov-split ov-split--reverse">
          <div>
            <p className="ov-eyebrow">Wisdom for everyday life</p>
            <h2>Discover the Wisdom of Vethathiri Maharishi</h2>
            <p>True happiness is not simply about material wealth. It begins with clarity of thought, understanding of life and awareness of the self.</p>
            <p>The village draws inspiration from the teachings of Yogiraj Vethathiri Maharishi, whose philosophy emphasises individual peace as a foundation for world peace.</p>
            <h3>Spiritual Activities &amp; Learning</h3>
            <ul className="ov-list">
              <li>Regular Satsang sessions.</li>
              <li>Spiritual discussions and explanations.</li>
              <li>Learning about the philosophy of Vethathiri Maharishi.</li>
              <li>Self-awareness and introspection.</li>
              <li>Understanding the purpose of human life.</li>
              <li>Spiritual learning and community activities.</li>
            </ul>
            <p>Our objective is to create an environment where spiritual learning becomes a natural part of everyday living.</p>
          </div>
          <figure className="ov-image">
            <LazyImage src={img('projectMeditationRender')} alt="Spiritual meditation hall at Vethathiri Maharishi Village" />
          </figure>
        </div>
      </section>

      <section className="ov-section" id="ov-lifestyle" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">A balanced life</p>
            <h2>A Holistic Lifestyle for a Better Life</h2>
            <p>We believe that a meaningful life requires balance between physical, material, social and spiritual well-being.</p>
          </header>
          <div className="ov-card-grid ov-card-grid--4">
            {holistic.map(([title, text]) => (
              <article className="ov-card ov-card--plain" key={title} data-ov-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ov-section ov-section--cream" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Community and recreation</p>
            <h2>Experience the Joy of Retreat-Style Community Living</h2>
            <p>Spiritual living does not mean giving up happiness and enjoyment. We believe that every stage of life should include recreation, friendship, laughter and memorable experiences.</p>
          </header>
          <ul className="ov-feature-list">
            <li>Indoor and outdoor games</li>
            <li>Recreational activities</li>
            <li>Community gatherings</li>
            <li>Themed gardens and nature spaces</li>
            <li>Individual meditation spaces</li>
            <li>Opportunities for social interaction</li>
            <li>Spiritual and cultural programmes</li>
          </ul>
        </div>
      </section>

      <section className="ov-section" data-ov-reveal>
        <div className="ov-container ov-split">
          <div>
            <p className="ov-eyebrow">Nourishment and community</p>
            <h2>Healthy Vegetarian Food. Convenient Community Dining.</h2>
            <p>Spend less time worrying about daily cooking and more time enjoying life.</p>
            <p>The village vision includes a common dining facility designed to provide residents with clean and hygienic vegetarian food.</p>
            <h3>Our Food &amp; Lifestyle Principles</h3>
            <ul className="ov-list">
              <li>Common community kitchen.</li>
              <li>Vegetarian dining.</li>
              <li>Naturally grown vegetables as part of the food concept.</li>
              <li>Fresh milk from the proposed cow-rearing initiative.</li>
              <li>A disciplined and healthy community lifestyle.</li>
            </ul>
          </div>
          <figure className="ov-image">
            <LazyImage src={img('villagePlanHighlight')} alt="Community living facilities at Vetham Kuzhumam Spiritual Trust" />
          </figure>
        </div>
      </section>

      <section className="ov-section ov-location" data-ov-reveal>
        <div className="ov-container ov-location__inner">
          <p className="ov-eyebrow">Coimbatore, Tamil Nadu</p>
          <h2>A Beautiful Natural Environment in Coimbatore</h2>
          <p>Located at Marisettipatti Village, near Madukkarai, Coimbatore District, the Vethathiri Maharishi Spiritual Village is envisioned as a peaceful living destination surrounded by nature.</p>
          <p>Away from the everyday rush of city life, the location offers an environment for spiritual learning, meditation, relaxation and community living.</p>
          <address>Marisettipatti Village, Kumitipathi Post, Madukkarai Taluk, Coimbatore District, Tamil Nadu – 641032.</address>
        </div>
      </section>

      <section className="ov-section" id="ov-facilities" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Development plan</p>
            <h2>Village Facilities &amp; Development Plan</h2>
            <p>The village is being developed with a vision of creating a complete spiritual community.</p>
          </header>
          <div className="ov-columns">
            <div>
              <h3>Existing Facilities</h3>
              <ul className="ov-list"><li>Mini Meditation Hall.</li><li>Gurukul for spiritual learning.</li><li>Landscaped garden spaces.</li></ul>
            </div>
            <div>
              <h3>Proposed Facilities</h3>
              <ul className="ov-list">
                <li>128 residential units in multi-storey buildings.</li>
                <li>Common dining hall with a proposed capacity of 200 people.</li>
                <li>Large meditation hall planned across 4 acres, with a proposed capacity of 400 people.</li>
                <li>Themed gardens, including a Vrindavan-inspired garden.</li>
                <li>Individual meditation units.</li>
                <li>Indoor and outdoor recreational areas.</li>
                <li>Swimming pool.</li>
              </ul>
            </div>
          </div>
          <p className="ov-note">Facilities are subject to development progress and availability. Contact the Trust for the latest status.</p>
        </div>
      </section>

      <section className="ov-section ov-section--cream" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Residential options</p>
            <h2>Residential Options</h2>
            <p>The village has proposed residential accommodation for people interested in peaceful community living.</p>
          </header>
          <div className="ov-residence-grid">
            <article className="ov-residence" data-ov-reveal><h3>1 BHK Residential Unit</h3><strong>600 sq. ft.</strong><p>Listed indicative price: ₹18 Lakhs</p></article>
            <article className="ov-residence" data-ov-reveal><h3>2 BHK Residential Unit</h3><strong>1,000 sq. ft.</strong><p>Listed indicative price: ₹27 Lakhs</p></article>
          </div>
          <div className="ov-note ov-note--wide">
            <h3>Important Residential Information</h3>
            <p>Residential accommodation is offered under a lease agreement and not as private property ownership. Successor nomination is permitted as per the applicable agreement.</p>
            <p>Contact the Trust to confirm current pricing, availability, lease conditions and residential eligibility.</p>
          </div>
        </div>
      </section>

      <section className="ov-section" data-ov-reveal>
        <div className="ov-container ov-split">
          <div>
            <p className="ov-eyebrow">Community eligibility</p>
            <h2>Who Can Become Part of This Community?</h2>
            <p>Vethathiri Maharishi Spiritual Village is envisioned for individuals who genuinely wish to experience a peaceful and purposeful lifestyle. It may be suitable for:</p>
            <ul className="ov-list">
              <li>Retired individuals.</li>
              <li>People who have completed their family responsibilities.</li>
              <li>Individuals approaching retirement.</li>
              <li>Spiritual seekers.</li>
              <li>People interested in meditation and self-realisation.</li>
              <li>Individuals who value healthy and disciplined community living.</li>
              <li>Those who wish to spend their later years with meaningful activities and companionship.</li>
            </ul>
            <p>If you believe that life has a deeper purpose beyond material achievements, this community welcomes your enquiry.</p>
          </div>
          <div className="ov-principles">
            <p className="ov-eyebrow">Shared values</p>
            <h2>A Disciplined Lifestyle. A Harmonious Community.</h2>
            <p>To maintain the peaceful atmosphere and shared values of the village, residents are expected to follow certain lifestyle principles.</p>
            <ul className="ov-list">
              <li>No smoking within the village.</li>
              <li>No alcohol consumption within the village.</li>
              <li>No consumption of non-vegetarian food within the village.</li>
              <li>Respect for all community members.</li>
              <li>Participation in a peaceful and disciplined lifestyle.</li>
            </ul>
            <p>These guidelines are intended to maintain a healthy and harmonious community environment.</p>
          </div>
        </div>
      </section>

      <section className="ov-section ov-section--sage" data-ov-reveal>
        <div className="ov-container ov-centre ov-container--narrow">
          <p className="ov-eyebrow">Experience before deciding</p>
          <h2>Short-Term Spiritual Stay &amp; Experience</h2>
          <p>Would you like to understand the village lifestyle before making a long-term decision?</p>
          <p>The Trust has described opportunities for short-term stays of 3 to 30 days, subject to availability and arrangements.</p>
          <p>Experience the environment, participate in spiritual activities and learn more about the community.</p>
          <Link to="/contact" className="ov-btn ov-btn--primary">Enquire About Short-Term Stay</Link>
        </div>
      </section>

      <section className="ov-section" data-ov-reveal>
        <div className="ov-container">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Our greater purpose</p>
            <h2>A Community Built on a Greater Purpose</h2>
            <p>Vetham Kuzhumam Spiritual Trust is developing this initiative with a vision of creating a self-sustaining spiritual community inspired by the teachings of Vethathiri Maharishi.</p>
          </header>
          <ul className="ov-feature-list ov-feature-list--purpose">
            <li>Individual peace and harmony</li>
            <li>Spiritual awareness</li>
            <li>Care and respect for elders</li>
            <li>Healthy community living</li>
            <li>Friendship and mutual support</li>
            <li>A meaningful approach to later life</li>
          </ul>
        </div>
      </section>

      <section className="ov-section ov-section--cream" data-ov-reveal>
        <div className="ov-container ov-container--narrow">
          <header className="ov-section-head">
            <p className="ov-eyebrow">Questions</p>
            <h2>Frequently Asked Questions</h2>
          </header>
          <div className="ov-faq">
            {faqs.map(([question, answer], index) => (
              <details key={question} open={index === 0} data-ov-reveal>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ov-final" data-ov-reveal>
        <div className="ov-container ov-centre ov-container--narrow">
          <p className="ov-eyebrow">Vethathiri Maharishi Spiritual Village</p>
          <h2>Your Next Chapter Begins With a Meaningful Choice</h2>
          <p>You have spent years fulfilling responsibilities for your family. Now, give yourself an opportunity to explore a life filled with peace, happiness, friendship and spiritual awareness.</p>
          <p className="ov-highlight">A Place to Live. A Community to Belong. A Journey to Discover Yourself.</p>
          <Link to="/contact" className="ov-btn ov-btn--light">Enquire Now</Link>
          <address>
            Vetham Kuzhumam Spiritual Trust<br />
            Marisettipatti Village, Coimbatore District, Tamil Nadu – 641032.<br />
            Phone: <a href="tel:+919944511067">+91 99445 11067</a><br />
            Email: <a href="mailto:vethamkuzhumam@gmail.com">vethamkuzhumam@gmail.com</a>
          </address>
        </div>
      </section>
    </main>
  );
}
