export type PostImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type PostVideo = {
  src: string;
  /** Still shown before the video plays. */
  poster: string;
  label: string;
  width: number;
  height: number;
  caption?: string;
};

export type PostBlock =
  /** Paragraph text can hold links written as `[label](https://...)`. */
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang?: string; code: string }
  /** `wide` lets the media run past the text column on large screens. */
  | ({ type: "image"; wide?: boolean } & PostImage)
  | ({ type: "video"; wide?: boolean } & PostVideo)
  | { type: "gallery"; images: PostImage[] };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, e.g. "2026-09-21" */
  date: string;
  tags: string[];
  /** Drafts render in `next dev` only and never in production builds. */
  draft?: boolean;
  body: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "still-going",
    title: "Still going.",
    summary:
      "Over 1,000 applications, a trip to New York, and a job driving for UPS. Here's what I've been up to since I left my last role.",
    date: "2026-12-04",
    tags: ["Career status"],
    body: [
      {
        type: "p",
        text: "I ended my last post by telling everyone to keep going, so here's what that has looked like for me. Since leaving my last role I've sent out over 1,000 applications, flown to New York to interview with a company I'm not allowed to name (NDA), and made it to the sixth round of interviews more than once. I don't have the job yet, but I'm a much better developer than when I left. It's almost laughable how often I look back at the work I did in my previous role and realize how much simpler everything could have been.",
      },
      {
        type: "p",
        text: "I've been getting a lot of responses lately. I basically cracked my resume, portfolio, LinkedIn, and approach. It's still not enough, and that's pretty discouraging. But no one wants a pity party, especially me. I'd take a job instead.",
      },
      {
        type: "p",
        text: "So I took one. I'm working as a UPS driver for the holidays until I land my next role. It's a long way from writing software, but it's work, and I'm still applying and learning the whole time.",
      },
      { type: "h2", text: "What I've been doing" },
      {
        type: "p",
        text: "Early on I demoed Oakrift, my media intelligence startup, in person like crazy and went to a bunch of networking events. At Claude Code Build Day I presented [Water Neighbor](https://github.com/AlexanderLos/WaterNeighbor), which I built with Cesar Melendez for people dealing with the water crisis in Puerto Rico. After that I went to the Grok Bot kickoff in Miami, and the networking hasn't stopped since.",
      },
      {
        type: "gallery",
        images: [
          {
            src: "/blog/still-going-build-day.webp",
            alt: "Presenting Water Neighbor at a podium with the app on the big screen",
            width: 1206,
            height: 1050,
            caption: "Presenting Water Neighbor",
          },
          {
            src: "/blog/still-going-palma-labs.webp",
            alt: "Standing in front of a Palma Labs banner at the Grok Bot kickoff in Miami",
            width: 1094,
            height: 952,
            caption: "Grok Bot kickoff in Miami",
          },
        ],
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-kickoff-crowd.webp",
        alt: "A packed room posing for a group selfie at the Grok Bot kickoff in Miami",
        width: 1206,
        height: 886,
        caption: "Full house at the Grok Bot kickoff, I'm in the green circle",
      },
      {
        type: "p",
        text: "To keep up with all the applications, I built a job monitor. It checks around 890 company career boards every 10 minutes and messages me on Telegram when a new role comes up. If the role, level, location, and pay all line up, it's a strong fit. If something is a little off, it's a possible fit.",
      },
      {
        type: "image",
        src: "/blog/still-going-job-monitor.webp",
        alt: "Job monitor alerts on Telegram marking one role a strong fit and another a possible fit",
        width: 760,
        height: 534,
        caption: "My job monitor",
      },
      {
        type: "p",
        text: "I also built [Alert Preview](https://alert-preview.vercel.app) as a take home project. You pick a location, a price, and a timeout, and it shows how often an alert on Texas electricity prices would have gone off on past data. I built it in TypeScript with Claude Code, one pull request at a time, and nothing deploys unless CI passes.",
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-alert-preview.webp",
        alt: "Alert Preview showing notification counts above a chart of Texas electricity prices",
        width: 1726,
        height: 667,
        caption: "Alert Preview",
      },
      {
        type: "p",
        text: "Continuing to learn has been my anchor, because the knowledge ceiling for developers keeps expanding. Boot.dev is a constant. System design takes up most of the rest, and right now I'm listening to Designing Data-Intensive Applications. Interview prep and relearning languages never stop either, because the criteria keep changing. It's a lot to juggle for one role, so yeah, I'm tired. But it's hard to feel burnt out when I can see how much better I've gotten.",
      },
      {
        type: "image",
        src: "/blog/still-going-audiobook.webp",
        alt: "Designing Data-Intensive Applications in an audiobook app",
        width: 1060,
        height: 238,
      },
      {
        type: "p",
        text: "I got good at system design and sharpened my C# and SQL. I've also solved over 560 lessons on boot.dev since the end of August, which put me in the top 12% of learners. I finished their object oriented programming course in Python. TypeScript, Linux, and a few others like CI/CD are still in the works, but the fundamentals for all of that are essentially covered. Git and Docker are next, so I can go deeper on tools I already use. I genuinely thought boot.dev was just a small learning platform, and I couldn't have been more wrong. It's great for upskilling, and I've made some solid connections there, which surprised me.",
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-boot-dev.webp",
        alt: "Boot.dev profile showing 561 lessons solved, top 11.8% on the leaderboard, and an activity chart",
        width: 1720,
        height: 426,
        caption: "Boot.dev since August",
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-typescript.webp",
        alt: "Boot.dev TypeScript course with 12 of 15 chapters finished",
        width: 1917,
        height: 426,
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-linux.webp",
        alt: "Boot.dev Linux course with 3 of 7 chapters finished and the fourth in progress",
        width: 1747,
        height: 292,
      },
      {
        type: "p",
        text: "Then there are the interviews. Getting to the sixth round and getting dropped is rough every time, but one hurt the most. I spent over a month and a half preparing for it, and by the final round I was really in my head and didn't perform well. But you don't get to a sixth round by accident.",
      },
      {
        type: "p",
        text: "Most recently I flew to New York for the sixth round of a forward deployed engineer role. I can't name the company, but it's an important one that does great work, and it was a privilege to even get to go.",
      },
      {
        type: "p",
        text: "I met the other candidates on day one and made a great connection with all of them. We were all there for the same role, and we still hung out after hours and explored the city together. I didn't get the job, but I came home with friends.",
      },
      {
        type: "image",
        wide: true,
        src: "/blog/still-going-new-york.webp",
        alt: "A group selfie with friends on the New York subway",
        width: 1206,
        height: 880,
        caption: "New friends in New York",
      },
      { type: "h2", text: "Messing around with AI media" },
      {
        type: "p",
        text: "I've been using AI for creative stuff too. In my free time I've been making digital art and messing around with different concepts. This one is a rough draft of a promo ad for Oakrift.",
      },
      {
        type: "video",
        wide: true,
        src: "/blog/still-going-oakrift-promo.mp4",
        poster: "/blog/still-going-oakrift-promo-poster.webp",
        label: "Animated promo ad for Oakrift",
        width: 1920,
        height: 1080,
        caption: "Oakrift promo, rough draft",
      },
      {
        type: "p",
        text: "I've even come up with some comedic short form content that's gotten some views on social media, but hey, let's focus on what's important.",
      },
      {
        type: "image",
        src: "/blog/still-going-ai-character.webp",
        alt: "Two goofy animated characters eating at a real looking Chinese restaurant while a worker looks on",
        width: 1186,
        height: 1250,
      },
      { type: "h2", text: "What's next" },
      {
        type: "p",
        text: "I'm still interested in software engineering, specifically backend, but I'm looking more into platform engineering, DevOps, and cloud. I'm not starting from zero either. I'm a Certified Kubernetes Administrator and an AWS Certified Developer, I worked with Terraform and Azure at Optum, and I'm working through Linux now.",
      },
      {
        type: "p",
        text: "I'm also pausing Oakrift until I land my next role. It's a side project, and it's a lot easier to give it the right focus once my main priority is in place.",
      },
      {
        type: "p",
        text: "If you're hiring for any of that, my links are in the footer and I'd love to talk.",
      },
      {
        type: "p",
        text: "All of this happened between applications. I can't wait to see what I can do once I land the role.",
      },
    ],
  },
  {
    slug: "why-i-left-what-i-built-and-whats-next",
    title: "Why I left, what I built, and what's next.",
    summary:
      "There's a lot a resume can't capture. So here's the extra context, starting with why I left my last role, what building Oakrift taught me, and the role I'm looking for next.",
    date: "2026-09-21",
    tags: ["Career status"],
    body: [
      {
        type: "p",
        text: "I figured it would be a good idea to start a blog because there is so much a resume can't capture, and a bit of extra context is always worth having. The best place to start is probably why I left my previous role, because there were a few reasons.",
      },
      {
        type: "p",
        text: "A major one is that in my short time in the industry I've only ever been a contractor, and I felt easily disposable. I also started at Optum with a team of seven developers, and over time every one of them moved on for their own reasons. That part still stings, because it was an amazing team. A senior who showed me a lot, a junior who did nothing but amaze me, and two great scrum masters I got along with really well. I'll never forget them.",
      },
      {
        type: "p",
        text: "There are plenty of great stories from those years too. At Accenture I built healthcare data pipelines with Azure Data Factory and Databricks, and dug through an environment with 400+ pipelines to track down errors and duplicate records. At Optum I built a microservice that became a monolith down the line once more chefs entered the kitchen. Through all of it, my domain knowledge and my ability to think through a feature, produce it, and talk through it became a really, really valuable skill to have.",
      },
      {
        type: "p",
        text: "So when I left, I figured it was a good time to find a role that would actually fix that feeling of being disposable. But first I wanted to get uncomfortable.",
      },
      { type: "h2", text: "Building Oakrift" },
      {
        type: "p",
        text: "I decided to build my own business, so I developed Oakrift. It's an AI powered SaaS that captures sentiment for brands and topics across news and social media. After building out the infrastructure, data, and application layers, I demoed the product to multiple companies. It was a short lived dream, but it was my dream, and what it gave back for the hard work was exponential. I built an entire application end to end and learned the tradeoffs between tools, along with stewardship, managing finances, leadership, and building properly with agentic tooling, guardrails, and tests. You name it. It made me a better developer.",
      },
      {
        type: "p",
        text: "Today Oakrift is live and stable, and I maintain and improve it in the background. It is not a second job. Truth be told, I don't think I'm at a stage where I want to operate a company solo full time, especially when competitors run businesses like this with teams of 200 or more. It feels like the right time to join something larger than myself and learn as much as I can from a team that builds and ships daily and owns its features.",
      },
      {
        type: "p",
        text: "Recruiters and CEOs always get nervous when they see I run a project outside of work, because they assume I'll be secretly juggling priorities. The reality is that running a business like this, especially now with AI, is a lot more like working on a car in your garage, and it's better that way. With modern tools like Sentry and a bit of decent logging, I can spot what's broken or what needs work, dispatch a team of agents to build it or fix it, and be left with a smoke test and hopefully no extra revisions. But I digress.",
      },
      { type: "h2", text: "What's next" },
      {
        type: "p",
        text: "The landscape for software engineering has changed a lot, and even though I've been getting some interviews lately, the criteria keep changing. As much as this part of the job application sucks, it's actually been really good for growth. I've gone to networking events solo, I built and presented a project at a Claude Code event, and this week I'm going to a Grok event and a Latino Claude event.",
      },
      {
        type: "p",
        text: "So here is what I'm looking for. A full stack role building with LLM APIs and agentic tools, on a team that ships daily and owns its features. If that sounds like your team, I made sure the contact links in the footer work!",
      },
      {
        type: "p",
        text: "And to any developer who ends up in my situation or something similar, KEEP GOING! It's the only thing we can do.",
      },
      {
        type: "p",
        text: "Thanks for reading if you made it this far. I'll leave you with this quote.",
      },
      { type: "quote", text: "Little strokes fell great oaks." },
    ],
  },
];

const showDrafts = process.env.NODE_ENV === "development";

export function getPosts(): Post[] {
  return posts
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
