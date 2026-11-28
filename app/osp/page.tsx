import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: 'https://www.b-tec.org/osp' },
  title: 'OSP — Open Storage Platform | b-tec Research',
  description:
    'OSP is modern storage management software a business can own instead of rent. Isolated instances, portable data, and an agent-native service layer. Self-storage first, not self-storage only.',
};

const failures = [
  {
    title: 'The Per-Unit Tax',
    body: 'Pricing scales with unit count, not with value delivered. Grow the business and the software gets a bigger cut of it, every month, forever.',
  },
  {
    title: 'Closed by Design',
    body: 'Data access, integrations, and automation are gated behind what the vendor decides to expose. The operator rents visibility into their own operation.',
  },
  {
    title: 'You Absorb Their Roadmap',
    body: 'Price increases, feature changes, acquisitions, and end-of-life decisions land on the operator with no vote and no recourse.',
  },
  {
    title: 'Switching Is the Punishment',
    body: 'Migration friction is not an accident. Lock-in is part of the business model, and everyone building it knows that.',
  },
  {
    title: 'Built for Clicking, Not for Agents',
    body: 'Most platforms assume a human clicking through screens. Businesses are increasingly run through APIs, automation, and digital agents. The category has not caught up.',
  },
];

const thesisPoints = [
  {
    title: 'Isolated',
    body: 'Each client runs its own instance and its own database. No shared multi-tenant blob holding your data next to a competitor\u2019s.',
  },
  {
    title: 'Portable',
    body: 'Hosted clients get a contractual path to leave, with the repo and a complete database export. Ownership means being able to walk.',
  },
  {
    title: 'Yours, Financially',
    body: 'The client always owns its Stripe account. Money moves through the client\u2019s infrastructure, not ours.',
  },
  {
    title: 'Agent-Native',
    body: 'The human UI, the REST API, and MCP/digital agents all run through the same service layer. Nothing is a second-class integration bolted on later. That\u2019s no longer just a design principle: it\u2019s something you can use today. The osp command line, published on npm as @b-tec/osp, connects Claude Code and Codex to that same service layer with one command: npx @b-tec/osp setup.',
  },
  {
    title: 'Governed Autonomy',
    body: 'Agent actions carry server-enforced permissions, approval gates, idempotency, and audit trails. Automation without a paper trail is not a feature.',
  },
];

const ownershipModel = [
  {
    title: 'Buy once, use forever',
    body: 'A perpetual license. Remember those? Pay a one-time fee and the software is yours. No per-unit fees, no per-user fees, no annual renewal, no contract that expires and takes your operation offline with it. Four locations under one company, 100 units or 10,000, same price. There\u2019s no renewal date on your calendar and no new quote arriving every spring. Separate legal entities get separate purchases because they get separate books and separate customer data (healthy data boundaries by design). Security and feature updates keep coming at no cost, for as long as you want them.',
  },
  {
    title: 'You own your software',
    body: 'No new tier, no renegotiated contract, no end-of-life notice that quietly turns your license back into a subscription. No acquisition that changes your terms, no roadmap you have to absorb because a vendor decided your workflow wasn\u2019t worth keeping. On hosted instances, improvements and security patches arrive as we ship them, so you stay current without lifting a finger. What you own is the license and the code, and neither can be revoked, repriced, or taken away.',
  },
  {
    title: 'You own your data',
    body: 'Your instance, your database. Your tenants, leases, ledger, and payment history sit in a system that\u2019s yours alone, not in a shared table next to a competitor\u2019s. Your Stripe account stays yours, so rent moves through your infrastructure and never through ours. Every change is logged with who made it and what it changed, human or agent, so the audit trail belongs to you too. If you ever leave, you leave with a complete database export. No exit fee, no ransom, no hostage negotiation, no waiting on us to decide how much of your own operation you get back.',
  },
  {
    title: 'Full source code included',
    body: 'The complete source ships with your purchase. No black box, no vendor dependency. Audit it, review it, hand it to your own developer. You can read exactly how a late fee gets calculated, or how a payment posts to the ledger. You get a link to a snapshot of the codebase, refreshed as the platform evolves, so what you own stays current. If b-tec ever disappeared, your business keeps running on the code you already have.',
  },
  {
    title: 'Subscription optional',
    body: 'The license is yours outright. What\u2019s optional is everything after: support, customizations, automations, integration work. Take it if you want it, skip it if you don\u2019t, and the software works either way. Hosting is priced separately, and that\u2019s covered below.',
  },
  {
    title: 'Hosted by us or by you',
    body: 'Run OSP on b-tec\u2019s managed infrastructure with zero ops overhead. During beta that\u2019s the default and it\u2019s what most operators want. If you\u2019ve got the people and the accounts to run it yourself, we\u2019ll set you up with your own deployment and database and hand you the keys. Same software either way. You\u2019ll always know which infrastructure your data sits on and whose account it\u2019s in. Hybrid arrangements and a fully independent path are planned after beta.',
  },
  {
    title: 'Built for independent operators',
    body: 'OSP is built for the operator who runs the business and works the counter. The home screen opens on what needs attention today and the jobs you start most often. Bring your existing rent roll and the facilities create themselves out of the file. The feature list came from asking independent operators what they actually use, which is why there\u2019s nothing in here priced to justify an enterprise sales team. Per-user feature visibility is on the way, so the employee who keeps breaking the map can stop seeing the map.',
  },
  {
    title: 'Live inventory on website',
    body: 'Your website can show what\u2019s actually available, priced and updated in real time, because it can read from the same system you run the business on. Show exact units or just unit-type summaries, whichever you\u2019d rather publish. Connecting it to your website is an optional one-time setup we can handle, or your web developer can, working from the same API the platform itself runs on. No more price sheets from 2019 and no more phone tag over whether you\u2019ve got a 10x10. No more premiums to reveal your own data.',
  },
];

const builtFeatures = [
  'Unit inventory and status board: full CRUD, search, and real-time availability across every facility',
  'Tenant records and lease lifecycle: move-in and move-out run as resumable, auditable workflows, not simple status flags',
  'Stripe card payments and manually recorded cash/check, both driven by a dedicated payment state machine so a failed or disputed charge never corrupts the books',
  'Automated recurring billing: nightly rent charges, late fees, and prorated move-ins and move-outs',
  'Append-only financial ledger, reconciled to the penny, with balances always computed and never stored',
  'Delinquency tracking and end-of-day, occupancy, and receivables reporting, available through the API as well as the UI',
  'Append-only audit log on every state change, human or agent-initiated, recording actor, action, and before/after values',
  'Agent-native by design: every operation above is exposed as both a REST API and an MCP tool, so a digital agent runs the business through the identical service layer a staff member uses, not a bolted-on integration',
  'Command-line access for agents: osp (npm: @b-tec/osp) signs in through the browser, then connects Claude Code and Codex to this same service layer. The sign-in acts as that person, with exactly their role and facilities, and stops working if their role changes or their account is deactivated. The CLI itself is read-only; write actions run through the connected assistant, under the same approval thresholds and audit trail as everything else, and every sign-in is visible and revocable from OSP\u2019s Settings',
  'Security enforced at the database, not just the app: row-level tenant isolation, idempotency keys on every money-moving action, and approval gates that route anything above a configurable threshold to a human review queue, even when an agent initiated it',
];

export default function OSPPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="mb-16">
          <p className="text-accent font-mono text-sm tracking-widest mb-4">b-tec // OSP</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-[1.1]">
            Stop being a tenant of your own software.
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-3xl leading-relaxed mb-8">
            b-tec built OSP, the Open Storage Platform: an owner-controlled, agent-native, healthy
            alternative to a rented storage-management SaaS.
          </p>
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-accent/30 bg-accent/10 w-fit">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-mono text-foreground/80">Private beta is active</span>
            </div>
            <div className="w-full max-w-[260px] aspect-[1464/1700] rounded-2xl overflow-hidden border border-white/10 bg-black/20">
              <video
                className="w-full h-full object-contain"
                src="https://media.b-tec.org/OSP/PreviewOSP.mp4"
                title="OSP — 90 second preview"
                controls
                playsInline
                preload="metadata"
              />
            </div>
          </div>
        </div>

        {/* The category is overdue for a reset */}
        <section className="my-20">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">01 / THE RESET</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">The storage software category is overdue for a reset.</h2>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-3xl">
            Storage-management software became critical infrastructure for thousands of operators, and then quietly
            became a landlord over that infrastructure. Per-unit SaaS pricing, closed data, and structural lock-in
            were never inevitable. They were a business model choice, made at a time when there was no practical
            alternative.
          </p>
        </section>

        {/* Structural failures */}
        <section className="my-20 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">02 / THE FAILURES</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">Five ways the current model works against you.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {failures.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-black/20 p-6">
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 max-w-md mx-auto">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/20">
              <Image
                src="/images/osp/sitelink-meme.png"
                alt="A therapist's couch meme captioned 'Show me on the doll where SiteLink hurt you,' referencing operator frustration with legacy storage-management software."
                width={1536}
                height={1024}
                className="w-full h-auto"
              />
            </div>
            <p className="text-center text-sm text-foreground/50 mt-3 font-mono">
              If you&apos;ve run a facility on legacy storage software, you already know.
            </p>
          </div>
        </section>

        {/* Why we're building this */}
        <section className="my-20">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">03 / WHY WE&apos;RE BUILDING THIS</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">This didn&apos;t start as a startup idea.</h2>
          <div className="max-w-3xl space-y-6 text-lg text-foreground/80 leading-relaxed">
            <p>
              For decades, b-tec has supported storage businesses and the legacy management systems they depend on.
              We&apos;ve worked with the software companies, lived through their limitations, built around their closed
              systems, and helped clients absorb the consequences: rising fees, forced changes, weak interoperability,
              and technology aging in place because switching cost too much.
            </p>
            <p>
              We kept waiting for a better option. It never arrived.
            </p>
            <p className="text-foreground font-medium">
              So we&apos;re building one: modern storage management software that businesses can own, understand, extend,
              and leave with, the way critical infrastructure should work.
            </p>
          </div>
        </section>

        {/* Why now */}
        <section className="my-20 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-white/[0.03] to-transparent p-6 md:p-10">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">04 / WHY NOW</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Digital-agent-assisted engineering changed the economics.</h2>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-3xl">
            Giving every client an isolated, portable instance used to be an operational cost a small technology
            company couldn&apos;t sustain. That is no longer true. Digital-agent-assisted engineering makes it economically
            practical for a small, experienced, and competent team to maintain a secure upstream platform while each client runs a
            fully separate, exportable system of their own. This changes what the ownership model can look like rather than just a UI refresh with a chatbot bolted on.
            </p>
            <p className="text-foreground font-medium">
            For most operators, OSP will cost a company less than most traditional storage SaaS implementation fees. That&apos;s it.
          </p>
        </section>

        {/* The thesis */}
        <section className="my-20">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">05 / THE THESIS</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">Ownable. Portable. Isolated. Agent-first.</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {thesisPoints.map((t) => (
              <div key={t.title} className="rounded-2xl border border-accent/20 bg-accent/5 p-6">
                <h3 className="text-xl font-bold mb-3 text-accent">{t.title}</h3>
                <p className="text-foreground/75 leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What buying instead of renting means */}
        <section id="ownership" className="my-20 scroll-mt-28">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">06 / THE OWNERSHIP MODEL</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">What buying instead of renting actually means.</h2>
          <div className="space-y-6">
            {ownershipModel.map((o) => (
              <div key={o.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-accent">{o.title}</h3>
                <p className="text-foreground/75 leading-relaxed">{o.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How we're proving it */}
        <section className="my-20 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-10">
          <div className="mb-4 text-accent font-mono text-xs tracking-widest">07 / HOW WE&apos;RE PROVING IT</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Disciplined engineering, not promises.</h2>
          <p className="text-foreground/70 leading-relaxed max-w-3xl mb-8">
            The current build covers move-in and move-out workflows, lease and signature handling, Stripe payments
            and webhooks, and receipts. It has gone through multiple rounds of internal review and adversarial
            red-team analysis by separate engineering passes. Here is what has actually been built and tested:
          </p>
          <ul className="grid md:grid-cols-2 gap-4">
            {builtFeatures.map((f) => (
              <li key={f} className="flex gap-3 rounded-xl border border-white/10 bg-black/25 p-4 text-foreground/80 leading-relaxed">
                <span className="text-accent font-mono mt-0.5">&bull;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="text-foreground/70 leading-relaxed max-w-3xl mb-6">
              The map below lays out how this was built end to end, from product definition through
              incremental milestone development, adversarial red teaming, release validation, and the assurance
              evidence produced along the way. We&apos;re sharing it publicly so anyone evaluating OSP, or evaluating
              custom software development in general, can see the discipline behind the process.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-black/20">
              <Image
                src="/images/osp/public-assurance-map.png"
                alt="Public Assurance Map: a disciplined, human-led software development process, accelerated by digital agents and verified at every milestone, from product definition through incremental development, advanced red teaming, release validation, and assurance evidence."
                width={1672}
                height={941}
                className="w-full h-auto"
              />
            </div>
            <p className="text-foreground/70 leading-relaxed max-w-3xl mt-6">
              Ask your current provider to share their Engineering Assurance Record (a documented account of how
              their system was built, tested, and verified). Ours is in the repository.
            </p>
          </div>
        </section>

        {/* Current progress / private beta invitation */}
        <section
          id="interest"
          className="my-20 rounded-3xl border border-accent/30 bg-accent/5 p-8 md:p-12 text-center scroll-mt-28"
        >
          <p className="text-accent font-mono text-xs tracking-widest mb-3">08 / STATUS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Private beta is now active.</h2>

          <div className="max-w-2xl mx-auto mt-6 mb-10 rounded-2xl border border-white/10 bg-black/20 p-6 text-left">
            <p className="text-accent font-mono text-xs tracking-widest mb-3">NEW: TALK TO OSP FROM A TERMINAL</p>
            <p className="text-foreground/80 leading-relaxed mb-4">
              Ask a connected assistant something like: &ldquo;Who is behind at FauxStore St. Charles, and by how
              much?&rdquo; It answers from live OSP data in seconds, with a table of tenants, units, amounts and days
              late. Or: &ldquo;What&apos;s available in 10x10 climate controlled at FauxStore Algonquin, and at what
              rate?&rdquo;
            </p>
            <p className="text-foreground/70 leading-relaxed mb-4">
              Setup is one command (Node.js 20 or later required):
            </p>
            <code className="block rounded-lg bg-black/40 border border-white/10 px-4 py-3 font-mono text-sm text-accent mb-4">
              npx @b-tec/osp setup
            </code>
            <p className="text-sm text-foreground/60 leading-relaxed">
              Published on npm as{' '}
              <a
                href="https://www.npmjs.com/package/@b-tec/osp"
                target="_blank"
                rel="noreferrer"
                className="text-accent hover:underline"
              >
                @b-tec/osp
              </a>
              . Live on the OSP demo during the private beta. FauxStore names, tenants, and dollar figures are
              synthetic demo data, not real customer information. Want to see it live? Email{' '}
              <a href="mailto:hello@b-tec.org" className="text-accent hover:underline">hello@b-tec.org</a>{' '}
              and we&apos;ll set you up.
            </p>
          </div>

          <h3 className="text-2xl font-bold mt-10 mb-4">Help shape the alternative.</h3>
          <p className="text-foreground/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            We&apos;re inviting a small number of storage operators who believe their software should work for them,
            not own them. If that&apos;s you, tell us about your operation, or just email{' '}
            <a href="mailto:hello@b-tec.org" className="text-accent hover:underline">hello@b-tec.org</a>, and
            we&apos;ll follow up.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-background font-bold rounded-full hover:bg-accent-dim transition-all hover:scale-105"
          >
            Request Private Beta Access
          </Link>
        </section>

        {/* Back to research */}
        <div className="mt-16 text-center">
          <Link href="/research" className="text-accent hover:text-accent-dim font-medium inline-flex items-center gap-2">
            &larr; Back to Research
          </Link>
        </div>
      </div>
    </div>
  );
}
