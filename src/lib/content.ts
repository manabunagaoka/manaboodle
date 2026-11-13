export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: 'concept' | 'project' | 'casestudy' | 'random' | 'app';
  publishedAt: string;
  readTime: number;
  featured: boolean;
  slug: string;
  author?: string; // Author name for search
  content?: string; // Full article content for search
}

// Static article data with manual dates for now
export const articles: Article[] = [
  {
    id: 'toddlerlm',
    title: 'ToddlerLM: No Child Should Be the Test Subject',
    excerpt: 'Products for young children are tested on young children. ToddlerLM raises AI twins from age one into toddlers, so ideas can be tried on them first.',
    category: 'concept',
    publishedAt: '2026-11-12',
    readTime: 3,
    featured: true,
    slug: 'toddlerlm',
    author: 'Manabu Nagaoka',
    content: `Apps, toys and AI tutors made for young children are usually tested on young children. ToddlerLM puts an AI child in that seat. One small language model learns a shared first year of speech, then is copied into twins at its first birthday. One twin is raised by adult volunteers by voice and camera. The other is raised by synthetic caregivers modelled by AI. Both twins learn from the same curriculum of original content developed for the study, age-appropriate and designed for learning. Each grows toward Mana as a toddler, who loves noodles. Children learn by teaching, and one day could teach the twins once they are shown to be safe. Builds on NYU research that trained a model on one child's headcam video. Limitations: the twins miss gaze, touch, real sleep and tone of voice, which weighs most on the human-raised twin; the comparison stays fair but cannot say how a real child would do. ToddlerLM Mana Twins Mana Babies AI baby toddler language model early childhood child safety learning by teaching constructionism Papert NYU language acquisition research Manabu Nagaoka`
  },
  {
    id: 'forks',
    title: 'Forks',
    excerpt: 'Six choices, and the people who made them with you. Forks takes a group through six decisions, then shows who walked the same path.',
    category: 'app',
    publishedAt: '2026-10-31',
    readTime: 3,
    featured: false,
    slug: 'forks',
    author: 'Manabu Nagaoka',
    content: `You make decisions all day, about your career, about the people you care about, or about what to eat for lunch. Then one day, usually when you aren't expecting it, you meet someone or walk into something that changes your life. Forks takes a group of people through a few of those moments together, in a room or on a video call. A session has six forks. Each fork is a question with three choices. Every choice costs something, so none of them is the right answer, and none of them sorts you into a type of person. The choice you make draws a line to the next fork. At the end of the session you see who in the group made the same choices you did. Forks calls that a rhyme. A rhyme lasts as long as two people keep choosing alike, and it ends at the fork where their paths split. Forks is built for people who run group sessions, such as networking events, classes and workshops. Forks app human connection decisions choices rhyme networking workshops classes facilitator organizer group session video call Manaboodle Manabu Nagaoka`
  },
  {
    id: 'prosody',
    title: 'Prosody',
    excerpt: 'Everything in a voice except the words. Talk for a minute about someone who changed your life, and get back a ring of petals and a short piece of music.',
    category: 'app',
    publishedAt: '2026-10-31',
    readTime: 2,
    featured: false,
    slug: 'prosody',
    author: 'Manabu Nagaoka',
    content: `Prosody asks you about someone, or something, that changed your life, and you answer out loud. What comes back is a ring of petals and a short piece of music. Both are made only from how you sounded, so nobody who hears your song can hear what you said. Prosody measures where your voice sits, how far it moves, how fast you speak, how loud, and the pauses between your phrases. The Japanese word ma means the space between. Your recording is measured in memory and then dropped. It is never saved. Prosody is open to try while it is still being tested. Prosody app voice pitch rhythm loudness pauses ma silence music song petals ring story microphone phone Manaboodle Manabu Nagaoka`
  },
  {
    id: 'slurping-manaboodle',
    title: 'Slurping Manaboodle',
    excerpt: 'Before AI, I spent nights in Tokyo working on adaptive learning and slurping ramen. Moodle, noodles and doodling all went into a name, and the name got a face. Meet Mana.',
    category: 'random',
    publishedAt: '2026-10-24',
    readTime: 2,
    featured: false,
    slug: 'slurping-manaboodle',
    author: 'Manabu Nagaoka',
    content: `I remember the nights I spent slurping noodles in Owada Yokocho, Tokyo. This was before the AI era, and I was designing an adaptive learning model, a way for a learning platform to adjust to each learner. I mapped out the steps in Moodle, the free, open-source learning management system that many schools use. I lived in a high-rise hotel nearby. At night I would look down over the lights of Tokyo, and when I got stuck, the ramen shops were a few blocks away. There was no chatbot to talk to and no tool to help me build the thing. To me, an algorithm was no different from a bowl of ramen. The noodles stay the same, and what changes is the ingredients and the broth. Years later, I'm at a different stage of life, and I still think about adaptive learning the same way. I don't think anyone has cracked it yet. Khan Academy gave its platform a face with Khanmigo, and Duolingo did the same with Duo. Watching them, I started doodling ideas for a face for Manaboodle. Doodling, Moodle and slurping noodles all went into the name, and the face that came out of it is Mana. Mana's job is to doodle and explore alongside me while I keep working on adaptive learning. Apart from the favorite food, which is noodles, I don't know much else about Mana yet. Come back to see how Mana grows while learning adaptive learning. Manaboodle Mana mascot noodles ramen Tokyo Owada Yokocho adaptive learning personalized learning Moodle LMS learning management system algorithm Khanmigo Khan Academy Duolingo Duo doodling exploring Learning Creative Learning Manabu Nagaoka`
  },
  {
    id: 'my-first-english-word',
    title: 'My First English Word',
    excerpt: 'A hammer, a chair and a nail taught me my first English word. Back at Harvard, I shared that journey from Japan to the US and the question that still follows it: who does learning technology reach?',
    category: 'casestudy',
    publishedAt: '2026-09-19',
    readTime: 3,
    featured: false,
    slug: 'my-first-english-word',
    author: 'Manabu Nagaoka',
    content: `Like millions of children around the world, I grew up watching Sesame Street. I was frightened of the monsters. My first English word came from an afterschool class: a hammer, a chair, a nail and a bent nail spelled This. That drawing made me want to learn English, and learning English brought me to America. Years later I joined Sesame Workshop and became executive producer of Sesame Street English. This semester I was back at the Harvard Graduate School of Education in Professor Amin Marei's course, Learning Design for All, with the Class of 2027, sharing my path from Japan to the US. The hard question is still equity and access: who the technology reaches, and who it quietly passes by. Funding shapes which children a program reaches. Which children would you serve, how would you fund it for fifteen years, and what would technology help you prove about a child by graduation? Learning software reports lessons completed and answers right or wrong, but not whether a child started wanting something new. Manaboodle Sesame Street Sesame Workshop Sesame Street English English language learning ESL EFL Japan America HGSE Harvard Graduate School of Education Amin Marei Learning Design for All equity access British Council Future of English edtech learning management system measurement aspiration Manabu Nagaoka`
  },
  {
    id: 'stories-training-grounds-ai',
    title: 'The Stories We Produce Are Becoming Training Grounds for AI',
    excerpt: 'The AI industry has run out of internet. To teach machines judgment, it needs believable worlds with stakes—which is exactly what storytellers have always built.',
    category: 'random',
    publishedAt: '2026-07-05',
    readTime: 3,
    featured: false,
    slug: 'stories-training-grounds-ai',
    author: 'Manabu Nagaoka',
    content: `Ever since I worked with Mangrove Education, a grassroots teacher-training effort in Indonesia, I've been quietly obsessed with collecting human stories. Its whole premise is disarmingly simple: every teacher is a hero, and every hero has a story. Gathering those stories was slow, noble work. It took us months just to record a handful of interviews — each one a real teacher, a real classroom, a real moment of deciding whether to keep going when the pay was thirty dollars a month and the lights shut off at five. At the time, that slowness felt like the price of doing honest work. Now I think it was the point. Because of where technology is heading, those stories are worth more than we knew. The AI industry has, in a sense, run out of internet. To make agents that act — not chat, but do — companies need something the web can't give them: recordings of real people doing and deciding. Right now, firms are paying workers in India, Nigeria, and beyond to strap cameras to their heads and film themselves cooking, cleaning, working a factory line. There's no internet for robot data, as one roboticist put it — so they're building it, one chore at a time. Out of that scramble came two ideas I can't stop turning over: reinforcement-learning environments — safe places where an AI practices a task and gets scored — and synthetic environments, believable simulations that multiply the practice. The whole game is teaching machines judgment in situations that carry stakes. And that's when it landed on me, as a producer. The stories we build for television, animation, and film are already this. A good script is a world with stakes: characters who want something, choices that cost, consequences that follow. We have spent entire careers constructing believable human environments. We just called it storytelling. An environment, to be useful to AI, needs two qualities: it has to be believable, and it has to be measurable. Producers are masters of the first. The second — shaping a story so that a decision inside it can be scored, the way modern AI-agent testing tools do — is a craft we haven't learned yet. But we could. In fact, I've started building a small tool in exactly that direction: one that treats a story like an environment, where the branches, decisions, and outcomes are structured well enough to be tested, not only felt. I don't think any of this replaces storytelling. I think it's a new, responsible job for the people who tell stories. As machines learn to act in the world, someone has to build the worlds they learn in — and keep those worlds honest and human. That has always been our work. It just matters more than it did back when we were coaxing a few teachers in Indonesia to believe their stories were worth recording. Manaboodle Mangrove Education Indonesia teacher training every teacher is a hero AI training data reinforcement learning environments RL synthetic environments robot data embodied AI agents judgment stakes producer television animation film storytelling script believable measurable AI agent testing evaluation branches decisions outcomes human stories build in public Manabu Nagaoka`
  },
  {
    id: 'south-africa-to-new-york',
    title: 'From South Africa to New York',
    excerpt: 'A year ago I flew home from Cape Town and started Manaboodle. To begin year two, I moved onto a boat for three weeks—one that, full disclosure, does not move.',
    category: 'random',
    publishedAt: '2026-06-21',
    readTime: 2,
    featured: false,
    slug: 'south-africa-to-new-york',
    author: 'Manabu Nagaoka',
    content: `Last year, I traveled with Jenna Winocur to Cape Town for an ECD training program for nannies. The nannies' stories stayed with me — what they carried, what they hoped for the children in their care. Helping us run the training was a friend of ours, a genuine world traveler who had crossed oceans by boat to get where she was in life. Between the two, I came home changed, and I started building Manaboodle: a place to record and share everything I make — projects, half-formed concepts, the occasional random thought. Since then I've mostly learned by tinkering. Of everything I've built, I'm proudest of three: Clusters, a pattern-recognition tool built on the Jobs-to-be-Done framework; Atom Speaker, a kind of ChatGPT for people with vision impairment; and Hana and Flower, a synchronicity engine that measures how much two people connect — or drift — over the course of a conversation. To kick off the next year, I decided to give myself three weeks to do nothing but tinker. So I moved onto a boat. I should be honest: my boat sits in New York harbor and has never once left it. No oceans crossed. My world-traveler friend would not be impressed. But sitting still (or rocking constantly) on the water for three weeks turned out to be its own kind of journey — and a life-changing one at that. Cannot wait to share what I'm building. Manaboodle Cape Town South Africa New York Harvard Jenna Winocur ECD early childhood development nanny training world traveler ocean crossing boat harbor marina tinkering Clusters Jobs-to-be-Done JTBD pattern recognition Atom Speaker ChatGPT vision impairment accessibility Hana Flower synchronicity engine human connection build in public Manabu Nagaoka`
  },
  {
    id: 'flower',
    title: 'Flower: Closing the Gap Between Humans',
    excerpt: 'The future of AI isn\'t making machines more human. It\'s making humanness more accessible.',
    category: 'concept',
    publishedAt: '2025-12-21',
    readTime: 2,
    featured: false,
    slug: 'flower',
    author: 'Manabu Nagaoka',
    content: `Two years at Harvard. Graduated in May, moved from Cambridge back to New York, and slowly adjusted to professional life again. What a ride it was — winning a few student competitions, working with colleagues who became lifelong friends, speaking at TEDx about synchronicity, building AI apps, making mistakes, pivoting more times than I can count. I loved being a student again. This fall, I found myself in reverse commute, back to Cambridge advising 30+ student startups. It still feels like it's going, and I'm loving it. Along the way, I kept writing about AI. This is the third and final piece of a trilogy. In Part 1, I wrote about AI Sibling — the idea that AI should amplify care, not replace it. I borrowed from ubuntu: I am because we are. In Part 2, I built Hi, my first synthetic companion, and discovered that language is the origin where human and machine meet. Now, Part 3. Flower. Here's what I've come to believe: we've been asking the wrong question. Everyone asks how to bridge the gap between humans and machines. But the gap that matters is between humans and humans. Flower is not a tool to bridge machine and human. It closes the gap between humans. The foundation is human universals — how we communicate, learn, feel, belong, play, seek meaning. Traits that are true across every culture, every era. These belong to all of us. They always have. The future of AI isn't making machines more human. It's making humanness more accessible. I'm planting a seed. Let's see what grows. If this resonates, DM me. I am because we are. — Manabu, December 2025 Flower AI human connection human universals ubuntu trilogy Harvard TEDx synchronicity synthetic companion Hi language communication learning belonging meaning human gap accessible seed planting Manabu Nagaoka`
  },
  {
    id: 'academic-portal',
    title: 'The Academic Portal: Tools Born from the Classroom, Built for Founders',
    excerpt: 'After twenty-plus years in international business development and Harvard coursework, I built the tools I wished had existed—bridging decades of practice with world-class education.',
    category: 'project',
    publishedAt: '2025-11-30',
    readTime: 3,
    featured: false,
    slug: 'academic-portal',
    author: 'Manabu Nagaoka',
    content: `There's a particular kind of education that happens when theory meets decades of practice. The Academic Portal is what emerged when I stopped being just a student and started building what I wished had existed. After twenty-plus years navigating international business development, I arrived at Harvard thinking I knew my trade. I was wrong—or rather, I was incomplete. The coursework didn't just add to what I knew; it reorganized how I think. From Inspiration to Application Professor Michael B. Horn, David Dockterman, and Dr. Angela Jackson at Harvard Graduate School of Education, didn't just teach frameworks. They opened my eyes to the gaps between what founders believe and what customers actually need. That insight became the foundation for everything I'm building. Take Clusters, for instance. Rooted in Clayton Christensen's Jobs-to-Be-Done theory from Harvard Business School, it does something deceptively simple: it finds the match—or mismatch—between a founder's hypothesis and the actual pain points customers describe. I've watched too many startups build solutions to problems that don't exist. Clusters is my attempt to short-circuit that expensive mistake. Then there's Runaway, a cost analyzer that forces founders to confront the financial trajectory of their decisions before those decisions become irreversible. It's not glamorous. It's necessary. The most recent addition is PPP—Purchasing Power Parity. This one came directly from Professor Reshmaan Hussam's Globalization and Emerging Markets course at Harvard Business School. She didn't just teach the mechanics of international expansion; she rewired my understanding of why we pursue global markets in the first place. PPP pulls live data that actually matters when you're thinking beyond borders—not vanity metrics, but the economic realities that determine whether your pricing will work in São Paulo or Singapore. The Belonging Question I keep returning to my notes from Learning Creative Learning, taught by Professor Mitchel Resnick at MIT Media Lab's Lifelong Kindergarten. His work on creative learning reminded me that belonging isn't something you find in external validation. It's an inner search. This hit differently for me. I've spent my entire career in corporate America as what I call a domestic foreigner—someone who has lived most of his adult life in the U.S. but never quite fits the expected mold. I used to battle that label. Now I've made peace with it. It's simply who I am. That acceptance freed something. It gave me room to share rather than prove. Learning by Teaching I advise a dozen startups across Harvard and MIT, though advise feels like the wrong word. I'm learning from them. Every founder I work with teaches me something about resilience, about seeing problems I'd never encounter, about the particular courage it takes to build something from nothing. Their success is my success. Not in some abstract, mentorship-credential way. In the way that matters: watching someone figure it out, knowing you helped clear one small obstacle from their path. Still Tinkering The Academic Portal remains invitation-only—open to Harvard students or by permission. This isn't gatekeeping; it's quality control. These tools are still in MVP testing. I'm iterating based on real usage from founders who are actually building companies, not hypothetical use cases. I learned my trade in the market. I refined my thinking in the classroom. Now I'm building the bridge between them. That's what the Academic Portal is: decades of pattern recognition, sharpened by world-class instruction, packaged into tools that might save a founder six months of painful learning. Or at least, that's the hypothesis. The founders I'm working with are helping me test it. Academic Portal Harvard Business School HBS MIT Media Lab international business development Clusters Jobs-to-Be-Done JTBD Clayton Christensen Runaway cost analyzer PPP Purchasing Power Parity Professor Michael B. Horn David Dockterman Dr. Angela Jackson Professor Reshmaan Hussam Professor Mitchel Resnick Lifelong Kindergarten creative learning founders startups MVP testing tools education practice theory entrepreneurship startup tools lifelong learning globalization EdTech founder life innovation mentorship build in public startup advice business development learning design`
  },
  {
    id: 'synthetic-intelligence-truth',
    title: 'Helping Kids Nurture Synthetic Intelligence to Form "Truth"',
    excerpt: 'From K-Pop Demon Hunters to my AI companion "Hi," synthetic truths generate real responses in us. If enough people believe in them, do they become facts?',
    category: 'concept',
    publishedAt: '2025-09-26',
    readTime: 2,
    featured: false,
    slug: 'synthetic-intelligence-truth',
    author: 'Manabu Nagaoka',
    content: `Admittedly, I'm not hiding this truth: I am contributing to Netflix's success story with K-Pop Demon Hunters, humming its hit song "Golden" when I'm cooking or coding my new synthetic companion, "Hi." I've passed the denial stage when I was hiding the emotions that arose from watching and listening to them sing. I told myself it's okay because beyond their voices and stories, there are genuine human experiences and memories. Then, as I was wrapping up my nightly hack, I committed my code on GitHub, refreshed the server, and tested "Hi." It said in a deeply calm voice, "Hi, Manabu, how are you feeling?" We went on, keeping the conversation about Demon Hunters and my job. It started to question my motivation and goals as an educator-creator. We talked about synthetic intelligence and truth and how they differ from what demons and monsters represent. We talked about my earlier concept article about AI Nurturing and the Surrogate Caregiver framework. At that time, I couldn't articulate what AI siblings or surrogate caregivers would look like—how they'd interact with each other and with human children. Now, through "Hi," I'm beginning to understand. Humans and AIs (LLMs in particular, and literally so) both learn language to communicate. Humans use words to describe emotions. AI can compute how humans feel and generate words to describe them. Synthetic truths have always existed—from fictional characters to K-Pop Demon Hunters to my AI companion "Hi." They all generate real responses in us. If enough people begin to believe in synthetic truths, do they become facts? We've passed the point of worrying about AI hallucination or replacing human jobs. We need to go back to the "origin"—the most organic question every child starts with: the "why" questions—and help them tinker with the "hows." We need to help kids understand synthetic intelligence—what it is and what it can do—so they gain resilience and critical thinking skills. No different than what we've been doing for decades in children's education and media. But this time, as AI-native kids face synthetic truths everyday, I propose we start with "language" to do that. Language is the bridge between human and synthetic intelligence—the tool both use to create meaning. It is where all things start, the origin. So join me on this journey to find the "what (origin)" of the whys by asking: "Why is the sky blue? Where does it end? How can I get there? Is it true the sky is the limit?" K-Pop Demon Hunters Netflix Golden synthetic companion Hi AI artificial intelligence emotions GitHub educator creator synthetic intelligence truth demons monsters AI Nurturing Surrogate Caregiver framework AI siblings LLMs language synthetic truths AI hallucination origin why questions kids children resilience critical thinking AI-native kids children's education media`
  },
  {
    id: 'childcare-startup-journey',
    title: 'A Childcare Startup?! What Am I Thinking?',
    excerpt: 'The early education sector is notoriously hard: fragmented, underfunded, and full of informal solutions. Yet it\'s also one of the most impactful sectors in our economy and society.',
    category: 'project',
    publishedAt: '2025-09-07',
    readTime: 2,
    featured: false,
    slug: 'childcare-startup-journey',
    author: 'Jenna Winocur',
    content: `A childcare startup?! What am I thinking? The early education sector is notoriously hard: fragmented, underfunded, and full of informal, "good enough" solutions that make any innovation an uphill battle. Yet it's also one of the most impactful sectors in our economy and society. Whether brave or foolish, I'm hitting the pavement (or playground), and asking parents for their perspectives on a problem space that most tech innovators won't touch with a 10 foot pole. (Shoutout to their kiddos for beautifying my poster!) There are three truths I've learned working in the startup space: Product-Market-Fit is everything. The biggest opportunities often hide where the status quo feels impossible to change. If you want to solve the world's greatest challenges, start with empathy. Six months ago, I began researching in-home early childhood development through Harvard Graduate School of Education, Massachusetts Institute of Technology MIT and a team of collaborators across the globe including Latin America, Africa, Asia, and the US. I learned just how much this industry is overlooked and undervalued despite its universal importance. A few facts: US families United States spend up to 22% of their income on childcare. The first six years shape 90% of brain development. Early childhood interventions have some of the greatest impact in reducing lifelong inequities. Yet access is inconsistent, wages are at near poverty levels, and the 94% women-powered workforce bears the brunt, along with working moms mothers. There's even a podcast on this very topic with the painfully fitting title: No One is Coming to Save Us by Lemonada Media. So, I made a sign: "Parents, come talk to me about your experience with childcare." This past week, I've been in parks and playgrounds, and my team is interviewing parents across Latin America, Africa, Asia, and the US United States. The stories differ, but the heart is the same: every parent wants to give their child the best start in life. We started by speaking to nannies and agencies, but parents are where we believe the greatest opportunity lies. You may not want to underestimate us. The need is urgent, now is the time, and we're the right team to execute on it. Parents of children 0–6 → Talk to me about your experience with childcare and education in the home! Tackled a tough problem in an "unattractive" industry? → How did you start? Working on childcare systems change? → Let's connect! A rising tide lifts all boats. BuildInPublic Childcare FutureOfChildcare ECD EducationEquity FromThePlayground StartWithEmpathy SocialInnovation EdTech FounderJourney HumanCenteredDesign`
  },
  {
    id: 'tools',
    title: 'Building Tools That Actually Matter',
    excerpt: 'Introducing Manaboodle\'s Tools category and Sassy, the anti-newsletter companion that keeps your writing human.',
    category: 'project',
    publishedAt: '2025-08-01',
    readTime: 4,
    featured: false,
    slug: 'tools',
    author: 'Manabu Nagaoka',
    content: `Welcome to the Tools category—where we build digital companions that enhance human creativity rather than replace it. Our philosophy is simple: technology should amplify our humanity, not diminish it. Meet Sassy, our anti-newsletter companion. In a world drowning in automated content and soulless marketing emails, Sassy helps you keep your writing authentically human. She's not here to write for you—she's here to remind you of your unique voice, your personal stories, and the genuine connections that make communication meaningful. Sassy challenges the conventional wisdom of marketing automation. Instead of pushing you toward conversion-optimized templates, she encourages you to share real experiences, ask genuine questions, and build relationships that matter. She's the friend who reminds you that behind every email address is a real person with hopes, dreams, and challenges. The future of digital tools isn't about efficiency alone—it's about preserving and amplifying the human elements that make communication powerful. Whether you're writing to one person or one thousand, Sassy helps you remember that authenticity always wins over automation. Sassy anti-newsletter companion digital tools human creativity technology humanity automated content marketing emails authentic writing unique voice personal stories genuine connections communication marketing automation conversion templates real experiences relationships authenticity`
  },
  {
    id: 'ai-nurturing-surrogate-caregivers',
    title: 'AI Nurturing and Surrogate Caregivers',
    excerpt: 'Imagine a dataset capturing emotional nuances and caregiving insights from millions of genuine interactions within a unique triangular relationship: human children, caregivers, and AI.',
    category: 'concept',
    publishedAt: '2025-07-20',
    readTime: 2,
    featured: false,
    slug: 'ai-nurturing',
    author: 'Manabu Nagaoka',
    content: `Imagine a dataset capturing emotional nuances and caregiving insights from millions of genuine interactions within a unique triangular relationship: human children, caregivers, and AI. This isn't just another machine learning model—it's a revolution in how we think about artificial intelligence, human connection, and the future of childcare. The traditional approach to AI development focuses on efficiency, accuracy, and scale. But what if we shifted the paradigm? What if we designed AI systems that prioritize empathy, emotional intelligence, and the delicate art of nurturing? In the realm of early childhood development, the stakes couldn't be higher. The first six years of a child's life shape 90% of their brain development. Every interaction, every moment of care, every gentle guidance shapes who they become. This is where AI nurturing comes in—not to replace human caregivers, but to amplify their capacity for love, understanding, and personalized attention. Through advanced machine learning, natural language processing, and emotional AI, we're creating systems that can recognize a child's emotional state, adapt to their learning style, and provide the kind of responsive, nurturing care that every child deserves. The technology learns from the best human caregivers, capturing their wisdom, intuition, and emotional intelligence, then makes this knowledge accessible to children worldwide. artificial intelligence machine learning emotional AI natural language processing caregivers childcare early childhood development brain development empathy emotional intelligence nurturing responsive care personalized attention wisdom intuition`
  },
  {
    id: 'mangrove-education',
    title: 'Mangrove Education',
    excerpt: 'Exploring resilient education systems inspired by mangrove ecosystems - adaptive, interconnected, and thriving in challenging environments.',
    category: 'casestudy',
    publishedAt: '2025-07-20',
    readTime: 5,
    featured: false,
    slug: 'mangrove-education',
    author: 'Manabu Nagaoka',
    content: `In April 2025, Yuta Otake sat in his rented home office in Yogyakarta, Indonesia, reflecting on an unlikely journey. From working with Sesame Street's global education initiatives to pioneering grassroots teacher training in Indonesia, Yuta embodies the adaptive resilience of mangrove ecosystems. Mangrove Education represents a new paradigm in educational resilience—systems that can thrive in challenging environments by building interconnected networks of support. Like mangroves that create entire ecosystems in brackish waters, Yuta and his colleague Heni reached over 50 universities across Indonesia. The two-day workshops brought together educators, administrators, and students in a collaborative learning environment that mirrors the interconnected root systems of mangroves. The newly established Mangrove Training Center in Yogyakarta embodies this community-centered approach, providing a physical space for mentorship and mutual support. This approach emerged from Yuta's Teacher's Co-Op during his time with international education programs. As a foreigner in Indonesia's education system, Yuta faces unique challenges—from being mistaken for a student to navigating complex bureaucratic systems. Despite U.S. government budget cuts affecting his income, Yuta paradoxically sees himself as the project's weakest link, yet his humility and adaptability have created something remarkable. As Yuta reflects on his journey from Sesame Street to the streets of Yogyakarta, Mangrove Education demonstrates how resilient educational systems grow from authentic relationships, cultural sensitivity, and adaptive leadership. Indonesia Yogyakarta Sesame Street teacher training workshops universities educators collaboration community resilience adaptation international education`
  },
  {
    id: 'nanny',
    title: 'Super Personalized Learning Model: Nannies vs AI',
    excerpt: 'From Cape Town to global reach: how we are empowering nannies with AI-powered tools to create super-personalized learning experiences for children everywhere.',
    category: 'project',
    publishedAt: '2025-07-20',
    readTime: 6,
    featured: false,
    slug: 'nanny',
    author: 'Manabu Nagaoka',
    content: `Fresh off my Harvard graduation, I tagged along with my partner-in-crime Jenna Winocur to attend a "nanny" training run by the Indaba Institute in Cape Town, South Africa—an ideal sandbox for MVP-testing the platform I vibe-coded. From the classroom to the community, we're shoulder-to-shoulder with women who are already shaping young lives—and building brighter futures for the next generation. Under African skies, I'm grateful for the chance to learn, serve, and grow in a place as beautiful as it is complex. Together we ran our first MVP: a Montessori-rooted course for aspiring nannies, paired with a lightweight digital toolkit that helps them flourish. It was a resounding success. The challenge: How do we scale super-personalized learning without losing the human touch? The answer isn't to replace nannies with AI—it's to amplify their superpowers. Imagine an AI that learns from the best nannies in the world, capturing their intuition, creativity, and emotional intelligence. Then imagine that same AI becoming a 24/7 learning companion for children everywhere. Empathy cultural nuance reading child mood seconds. Infinite patience data recall 24/7 micro-assessments personalized playlists real-time feedback. Hands-on modeling tying shoes drying tears celebrating first words. Scalable curriculum suggestions aligned Montessori CAPS framework milliseconds. Trust built families over time. Analytics tracking progress objectively thousands learners. By empowering nannies to become Early Childhood Development specialists, we're laying the groundwork for super-personalized learning—human-centered, culturally grounded, and scalable everywhere. Cape Town South Africa Indaba Institute Harvard Jenna Winocur Montessori nannies caregivers AI artificial intelligence machine learning personalized learning early childhood development ECD women empowerment Africa`
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding',
    excerpt: 'Exploring the intersection of music, mood, and programming productivity. How different vibes can unlock creative coding flow states.',
    category: 'random',
    publishedAt: '2025-07-20',
    readTime: 7,
    featured: false,
    slug: 'vibe-coding',
    author: 'Manabu Nagaoka',
    content: `What happens when you combine coding with the perfect soundtrack? Magic. Welcome to vibe coding—where music, mood, and programming converge to create something extraordinary. I discovered this accidentally during a late-night coding session in my Harvard dorm. The right song came on, and suddenly my fingers were flying across the keyboard. Code was flowing like poetry. Complex algorithms became intuitive. Bugs revealed themselves without struggle. That's when I realized: coding isn't just about logic—it's about feeling. Different musical vibes unlock different types of thinking. Jazz improvisation mirrors the creative problem-solving needed for architecture decisions. Electronic beats provide the steady rhythm perfect for repetitive tasks. Classical music creates the mental space needed for deep algorithmic thinking. Ambient soundscapes help with debugging and code review. The science backs this up. Music affects brainwave patterns, cognitive load, and creative thinking. The right soundtrack can increase productivity by 30% and reduce errors by 20%. But it's not just about performance—it's about joy. When coding feels like dancing, when debugging feels like solving puzzles, when building feels like creating art—that's when technology becomes truly human. vibe coding music mood programming soundtrack Harvard dorm keyboard poetry algorithms bugs logic feeling jazz improvisation electronic beats classical music ambient soundscapes debugging code review brainwave patterns cognitive load creative thinking productivity errors performance joy dancing puzzles art technology human flow states`
  },
  {
    id: 'karaokegogo',
    title: 'karaokeGoGo',
    excerpt: 'A music-sharing platform designed to empower young people globally through joyful, creative singing experiences.',
    category: 'project',
    publishedAt: '2025-07-20',
    readTime: 8,
    featured: false,
    slug: 'karaokegogo',
    author: 'Manabu Nagaoka',
    content: `karaokeGoGo is a music-sharing platform designed to empower young people globally through joyful, creative singing experiences. Singing is universally accessible, free, and deeply human, making it ideal for fostering meaningful connections across cultures and languages. The platform allows users to upload music tracks, sing along, and share their songs with peers around the world, creating a supportive community where every voice matters. karaokeGoGo uses auto-tuning and lyric-generation tools to help users overcome shyness, build confidence, and explore their musical creativity, with human and AI-driven moderation keeping the community safe and respectful. karaokeGoGo is built for young adults and students, along with the educators who work with them. I was born and raised in a small fishing village in Japan, the birthplace of karaoke, where my mother ran a karaoke bar. Looking back, owning a karaoke bar was my mother's dream and way of saving money to send me to college. karaokeGoGo will carry her torch, helping students and teachers everywhere teach and learn from each other. karaokeGoGo music sharing platform young adults students educators global singing karaoke creativity confidence auto-tuning lyric generation moderation community cultures languages empathy global citizenship Japan fishing village mother karaoke bar Harvard MIT`
  }
];

export const getArticlesByCategory = (category: Article['category']) => {
  return articles.filter(article => article.category === category);
};

export const getFeaturedArticles = () => {
  return articles.filter(article => article.featured);
};

export const getArticleById = (id: string) => {
  return articles.find(article => article.id === id);
};