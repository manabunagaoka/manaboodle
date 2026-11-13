// app/concepts/toddlerlm/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Bricolage_Grotesque, Atkinson_Hyperlegible } from 'next/font/google';
import styles from './toddlerlm.module.css';
import article from '../article.module.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  variable: '--font-bricolage',
});
const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
});

// Article metadata for Next.js
export const metadata: Metadata = {
  title: 'ToddlerLM: No Child Should Be the Test Subject',
  description: 'Products for young children are tested on young children. ToddlerLM raises AI twins from age one into toddlers, so ideas can be tried on them first.',
};

export default function ToddlerLMPage() {
  return (
    <div className={styles.outer}>
    <div className={`${styles.page} ${bricolage.variable} ${atkinson.variable}`}>
      <div className={styles.wrap}>

        <header className={styles.header}>
          <div className={styles.meta}>
            <Link href="/concepts" className={styles.back}>← Back to Concepts</Link>
            <span className={styles.eyebrow}>Concept · ToddlerLM</span>
          </div>
          <h1>No child should be the test subject for products made for children.</h1>
          <p className={styles.lede}>So I want to raise AI twins from age one into toddlers, and try ideas on them first.</p>
          <div className={styles.byline}>
            <b>Manabu Nagaoka</b>
            <span>November 12, 2026</span>
            <span>3 min read</span>
          </div>
          <figure className={styles.figure}>
            <div className={styles.heroImg}>
              <Image
                src="/images/toddlerlm-twins.webp"
                alt="Two identical pink felt Mana Babies swaddled in separate woven baskets, one in a wide pink-and-white striped blanket, the other in narrow pinstripes."
                width={1920}
                height={1280}
                priority
              />
            </div>
            <figcaption className={styles.caption}>The Mana Twins at their first birthday. They are identical except for the blanket.</figcaption>
          </figure>
        </header>

        <section className={styles.section}>
          <span className={styles.eyebrow}>Why</span>
          <h2>Reversing who learns from whom</h2>
          <p>Apps, toys and AI tutors for young children are usually tested on young children. The children carry the risk of every early version that doesn&apos;t work.</p>
          <p>ToddlerLM puts an AI child in that seat. Educators can watch how it grows, and see which words stick and how much repetition helps, before a real child ever meets the product.</p>
          <p className={styles.thesis}>Children learn by teaching. One day they could teach the twins, once the twins have shown it is safe.</p>
          <p>That later step draws on learning by teaching (the protégé effect) and on Papert&apos;s constructionism, where a child learns by building something others can see. Here the thing built would be a baby&apos;s language. Until then, no child is involved at all.</p>
          <p>In 2025 I wrote about <Link href="/concepts/ai-nurturing">AI nurturing and surrogate caregivers</Link>, and about <Link href="/concepts/synthetic-intelligence-truth">helping kids nurture synthetic intelligence</Link>. My thinking has evolved since then, after working with experts in the field. ToddlerLM is where it went next.</p>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>The Mana Twins</span>
          <h2>One baby, two upbringings</h2>
          <p>One small language model learns a shared first year of speech, the kind of talk babies hear. At the first birthday it is copied into twins. From then on, each twin learns only from the speech directed to it.</p>
          <div className={styles.raise}>
            <div>
              <span className={styles.tag}>Twin raised by people</span>
              <p>Adult volunteers talk to it through a phone, by voice and camera, on shifts. There is no text box. The volunteers are adults with no young children at home.</p>
            </div>
            <div>
              <span className={styles.tag}>Twin raised by AI</span>
              <p>Synthetic caregivers, modelled by AI, run its day on a visible timetable of circle time, play and story time.</p>
            </div>
          </div>
          <p>Both twins learn from the same curriculum. We will develop original content for this study that is age-appropriate and designed for learning, and each new piece reaches both twins at the same time.</p>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>Where they end up</span>
          <h2>One outcome we can picture</h2>
          <div className={styles.fork} aria-hidden="true">
            <div className={styles.trunk}></div>
            <span className={styles.splitLabel}>Age one: identical</span>
            <div className={styles.trunk}></div>
            <div className={styles.stem}><div></div><div></div></div>
          </div>
          <div className={styles.branches}>
            <div className={styles.branch}>
              <div className={styles.frame}>
                <Image
                  src="/images/toddlerlm-noodles.jpg"
                  alt="Toddler Mana, a pink felt character in a furry hood, slurping ramen with chopsticks at a wooden table."
                  width={1600}
                  height={900}
                />
              </div>
              <h3>Mana the toddler, who loves noodles</h3>
              <p>Talking in short sentences, and asking for more.</p>
            </div>
            <div className={styles.branch}>
              <div className={`${styles.frame} ${styles.unknown}`} role="img" aria-label="An empty frame: the other twin's outcome is unknown.">
                <span>?</span>
              </div>
              <h3>The other twin</h3>
              <p>We don&apos;t know yet. Finding out is the study.</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>Building on</span>
          <h2>A model can learn words from one child&apos;s life</h2>
          <p>In 2024, a team at NYU trained a model on 61 hours of headcam video from a single child, aged six months to two years. It learned to match many everyday words to the things they name.</p>
          <p>That work needed a real child&apos;s camera. ToddlerLM asks what happens with no child in the loop, and whether the people who raise a model change what it becomes.</p>
          <p className={styles.cite}>Vong, Wang, Orhan and Lake, &ldquo;Grounded language acquisition through the eyes and ears of a single child,&rdquo; <i>Science</i> 383 (2024).</p>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>Limitations</span>
          <h2>What the twins will miss</h2>
          <p>A real baby learns language in someone&apos;s arms. They follow a parent&apos;s gaze to the thing being named, they are held when they cry, and they sleep, which is when the day&apos;s learning settles. The twins will have none of this. The human-raised twin hears its volunteers through a phone, and its sleep is a night of training on a computer.</p>
          <p>The twins also never hear a voice. Adults talk to babies in a sing-song voice, and that melody helps babies pick out words. The twins receive what was said as text, so the melody never reaches them. Other work on how people connect through voice is underway here at Manaboodle. Stay tuned.</p>
          <p>These limits weigh most on the twin raised by people, because gaze, touch and voice are what human caregivers give and AI caregivers cannot. Research on infants suggests babies learn more from speech in live interaction than from the same speech on a screen. The human-raised twin may learn less from its caregivers than a child would.</p>
          <p>Both twins share these limits, so the comparison between them stays fair. What it cannot tell us is how a real child would do. ToddlerLM is a step before studies with children, and it does not replace them.</p>
        </section>

        <section className={styles.section}>
          <span className={styles.eyebrow}>Steps</span>
          <h2>Where we are</h2>
          <ol className={styles.steps}>
            <li className={styles.done}><div><h3>Design and characters <span className={styles.pill}>Done</span></h3><p>The twin design, the safeguards and the Mana Babies.</p></div></li>
            <li><div><h3>The technical build <span className={styles.pill}>Next</span></h3><p>Designing the system: the phone app volunteers use, and the server behind it that keeps each twin&apos;s record and trains the twins each night. This runs alongside the curriculum work.</p></div></li>
            <li><div><h3>The curriculum <span className={styles.pill}>Next</span></h3><p>Designing the curriculum and its teaching modules, age-appropriate and built for learning. It starts with the first year of speech the baby hears before it becomes twins.</p></div></li>
            <li><div><h3>The first birthday</h3><p>Train the baby model from scratch and copy it into twins. It is small enough to run on an iPhone.</p></div></li>
            <li><div><h3>A pilot with adult volunteers</h3><p>The human twin&apos;s first caregivers, recruited with consent, ideally through a research study.</p></div></li>
            <li><div><h3>Watching them grow</h3><p>Words heard each day, new words learned and phrase length, compared at matched ages.</p></div></li>
          </ol>
        </section>

        <section className={styles.section}>
          <p>If you study how young children learn and this interests you, I&apos;d like to talk.</p>
        </section>

      </div>
    </div>

      <footer className={`${article.articleFooter} ${styles.footer}`}>
        <div className={article.articleTags}>
          <span className={article.tag}>#ToddlerLM</span>
          <span className={article.tag}>#AI</span>
          <span className={article.tag}>#EarlyChildhood</span>
          <span className={article.tag}>#LanguageAcquisition</span>
          <span className={article.tag}>#ChildSafety</span>
          <span className={article.tag}>#Research</span>
        </div>
        <div className={article.articleActions}>
          <Link href="/" className={article.backHome}>← Back to Home</Link>
        </div>
      </footer>
    </div>
  );
}
