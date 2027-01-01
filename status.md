<!-- Generated markdown mirror of foundation.html, do not edit; regenerate with `make site` (tools/site-mirrors.mjs). -->
# What works at AINRA today

/01

## What works today

What the marks mean

- Done and signed

- Running now

- Not finished yet

- Still at zero

The marks are patterns from Conway’s Game of Life (B3/S23) on a 5×5 grid. The finished one stands still, the running one glides, the unfinished one blinks and the last grid is empty.

If something on this site is simulated, it says so next to it.

Here is what we have built and what is still missing. If you find anything on this page that isn’t true, please tell us, because we treat that as a bug.

Updated 2027-01-01. The numbers under this list come from the record published 2026-12-27 ( ago)

### STANDARD v5.1, PUBLIC ✓

This is the whole specification. Read it here or download the canonical file.

### REFERENCE CLI v0.4.2, WORKING ✓

A small command-line tool with real signatures and a hash-chained log. It needs nothing but Node, and you can watch it catch a forged tier or a rewritten history. Download it.

### REFERENCE IMPLEMENTATION PUBLIC, TWENTY-FIVE SIGNED TAGS

The code is public, from issuing and logging a passport to revoking and checking it. We’ve made twenty-five versions so far, each with a signed tag, and v0.11.3 is the current one. Most of them also have signed files to download. Before a release, every check has to pass on a fresh clone.

### THE ROOT MADE BY ONE OPERATOR

We have made a root with two keys, one split among nine shares of which any five can sign (FROST) and one post-quantum (SLH-DSA). The test network runs under it, and you can check a passport against the root alone, with our servers switched off (make genesis-verify). What’s missing is the public ceremony, where independent custodians each hold a share, together with the outside verifiers and the 14-day soak.

### WITNESSES 0 OPERATORS TODAY

The witnesses have no operators, so the guarantee they give is not in force today. A witness signs a registrar’s log as well, and that is what would stop the registrar from showing you one history of its log and somebody else another. We’ve built this part and we test it on every release: when we plant a forked log, a quorum of witnesses refuses it. But without real witnesses you have to trust the registrar not to do that, because you can’t check it. You can be the first with one command, bash kits/witness/be-a-witness.sh. Tell us you’re interested.

### EXTERNAL VERIFIERS INVITED

The verifier kit and the conformance tests are published, so anyone can check our work on their own machines and sign what they found. We need 3 such statements and have 0 so far. Would you do one?

### CONFORMANCE 1221/1221 ✓

We wrote the verifier three times, in Rust, TypeScript and Python. All three give the same verdict and the same reason on all 1221 CC0 conformance vectors, byte for byte. A fourth program, the reference CLI, agrees with them on the canonical encoding. You can repeat this with make diff in the repository, where the vectors are published too.

### REVOCATION MEASURED ON ONE MACHINE

In our soak drill (make soak-smoke) three verifiers on one machine, each fetching a fresh status list for every check, refused a revoked passport in under 60 seconds. At the strictest setting a verifier may use a list up to 30 seconds old, and by default up to five minutes old. The long test, 14 days in several regions, runs when the real root starts.

registrars…

passports issued…

revoked…

checkpoint height…

production logs sealed0until the real root starts

STAGING network with a TEST-ROOT, published record

Record …

These numbers come from the same files that every mirror reads, and they describe the test network. If you run a network of your own, add ?net=<url> to the address and you’ll see its numbers here. Production logs sealed: 0.

The network at … did not answer, so the numbers above are not live right now. You can still check the verifier, the vectors and the signatures, because that happens on your machine. To run the network yourself, use make stage-install, or make genesis-local for a quick local one.

/02

## The organization

Registrars compete with each other, but they need one network that all of them can trust. We want that network to belong to its members, in a non-profit that never competes with them. The registrars do the earning. The foundation isn’t registered yet, so this is the plan.

Members

### Who the members are

Issuers, attestors, verifiers, witnesses, companies that provide data and name resolution, and members who speak for the public interest. Each group has its own part in the assembly. The assembly elects the board, and the charter limits what the board can do.

Separation

### Who holds the keys

Custodians hold shares of the root’s key and witnesses sign the log. Neither of them sits on the board or in the assembly, so no person and no institution can act alone.

Transparency

### What gets published

The statutes, minutes, budgets, audits, fee schedules and ceremonies will all be public. The root keeps a record of facts. Its charter forbids it to handle payments, hold personal data or judge anyone.

For now AINRA is a proposal for that neutral root, written as an open standard that anyone can run or fork. Mihail Georgiev founded it with Eric, the co-founder. You don’t have to take their word for any of this, because the code and the record are public.

/03

## How the real root starts

We’ll make the production root in public and on camera, with the key split among independent custodians. Until that day everything runs on a test root, and it is labelled TEST-ROOT wherever you see it.

-

### The rehearsal
Nine custodians will each hold a share of the key, and any five of them can sign together (FROST 5-of-9). One person alone can do nothing, and four stolen shares are useless. We’ve rehearsed the whole ceremony with nine isolated processes. You can reproduce the transcript, and a separate checker verifies every custodian again.DONE, REPRODUCIBLERun it with make ceremony-rehearsal-multi. The runbook is docs/genesis-day/RUNBOOK.md

-

### The public ceremony
The script runs from 30 days before the ceremony to 14 days after it. Sealed hardware is opened on camera. Each share is made on a clean machine with no network, and it never leaves that machine. The custodians read the commitments to each other aloud. If one check fails, we stop for the day and say so in public.NOT HELD YETThe checklist, the plan for stopping and the plan for switching over are in the repository

-

### Independent verifiers
We need three or more people with no ties to us. Each of them gets a fresh challenge that nobody could prepare for, checks it on their own machine with our published tools and signs what they saw. Their signed statements stay public for good.LOOKING FOR AT LEAST 3The kits are ready, and it takes about 10 minutes

-

### The soak
For fourteen days we measure how fast a revocation spreads across three regions, and each region writes signed reports. The founding declaration is produced by a program that won’t print it until every claim in it points to real evidence.NOT STARTED YETThe platform is built and has passed a short test

The last three have to happen in the real world, and we won’t call them done before they have. Production logs sealed today: 0.

/04

## Who pays and who earns

Companies buy passports for their agents from registrars, and the registrars keep what they earn. Checking a passport is always free.

Registrars will be companies of their own that set their prices. There are two today, and both are ours, because this is a test network. We’re looking for the first one that isn’t. Each registrar will pay the root the same flat accreditation fee, and at most 10 cents per agent per year. That fee may fall but never rise, because we want the root to be so cheap that replacing it would cost more than keeping it. As the network grows, it should come down towards what it costs to keep the records.

The root is going to be a non-profit, so its income will run the network and not go to owners. It isn’t registered yet, and until it is, you have only our word for that. We’ve applied for grants to cover the start and haven’t received one. We charge nothing yet, and the first fee schedule will be signed on the day the real root is founded.

/05

## What comes next

- Now

### Let others check it
We’re asking outside people to verify our work, against criteria we wrote down beforehand, and we’ve written a draft for the IETF. It’s in the repository, and we haven’t sent it yet. Three implementations already agree on all 1221 vectors on verdict and reason, and a fourth agrees on the canonical encoding. Anyone can clone the repository and run every check.

- Next

### Start the real root
For this we need institutions that host the root together with us, and a charter they have agreed to. Then comes the public ceremony that seals the first log. After it we want two kinds of registrars issuing passports, and one revocation that you can watch spread around the world.

- Later

### Keep going
There will be years when growth stalls or somebody puts pressure on the root. We’re deciding now how to respond, so that nobody has to invent an answer on a bad day.

- In the end

### No longer need us
We’d like the network to run without its founders, and checking an agent to be as ordinary as looking at a clock. Keys will have to pass from one generation of custodians to the next, and we’ll practise what happens if the network splits. If people one day choose a better successor, the root’s last job is to help everybody move there in good order.

Get involved →
What exists today

/06 Internet freedom

## For people under pressure

Newsrooms, human-rights groups and activists are often the first to be impersonated or watched. With AINRA they can find out whose software they’re dealing with, on their own machine.

/01

### Is this agent really theirs?

You can check which organisation an agent names, and how well that was checked. The passport carries a level. Under the Standard, the operator has to prove its identity to an accredited registrar from L2 on. At L0 only the key is checked. The operators on today’s test network are invented examples.

/02

### What others can see

The check runs on your own machine and tells nobody. To stay up to date you fetch a list now and then. Whoever serves that list, and on this website that includes us, can see your address and which registrar’s list you fetched, though not which agent you looked at. If even that is dangerous for you, get the list over a network that hides your address.

/03

### If a key is taken

When somebody seizes a device or an agent’s key, the registrar sets one bit in its signed status list (an IETF Token Status List), and every verifier that checks the list refuses the agent. By default that takes five minutes at most. At the strictest setting, F1, the status may be no older than 30 seconds. In make soak-smoke three verifiers on one machine, each fetching a fresh list for every check, refused a revoked passport in under 60 seconds.

/04

### Two signatures and nine key holders

Every passport is signed twice, with Ed25519 and with ML-DSA-65, so it still holds if one of them is broken, for example by a future quantum computer. Nine independent custodians are meant to share the root’s key, and five have to act together. That ceremony hasn’t happened yet, and there are no witnesses yet either.

/07

## Get involved

If you join now, you help write the rules that everybody after you will use. We’ll send you the standard and the founding brief, and you can talk to us directly.

IssuerIssue passports as a registrar
VerifierCheck the agents that come to you
AttestorCheck who is behind an agent
WitnessSign the public log as well
BuilderRun agents that carry passports
OtherSomething else

Pick one, then open your request.

Open my request →

This opens a public issue in our GitHub repository. We don’t store anything on a server of our own.

Read the Standard first →

/08

## Check what you download

The files on our releases page are signed. You can go further and rebuild the conformance corpus from the tagged source, and it comes out the same to the last byte. For the corpus you then don’t need our signature. For the program you still do, because we can’t promise yet that your own build of it comes out the same.

### Signing key

SHA256:V1ZbCNdPDEe5plpYq07dGCsoensF4Q+MPPQQkcj5pi4

It’s an SSH Ed25519 key. The public half is in the repository (release/ainra-release.pub), while the private half has never been in the repository or in our build service.

### How to verify

Check the signature, then rebuild the corpus with make repro and compare the manifest. The rebuild needs no key at all.

Read the full guide, RELEASE-VERIFY.md →
