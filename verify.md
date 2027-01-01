<!-- Generated markdown mirror of verify.html, do not edit; regenerate with `make site` (tools/site-mirrors.mjs). -->
# Verify an AINRA passport

For anyone who lets agents in

## Checking anagent’s passport

When an agent comes to your service, you can check its passport on your own machine. It takes milliseconds, and it still works when our root is offline, because everything you need is a public file you already hold.

The check itself tells nobody. If you want a passport for an agent of your own, go to Network.

- 1. The agent asksIts request arrives signed, and the signature says which passport key made it.

- 2. You check who vouchedYou follow the signatures from the passport to the registrar and on to the root, with keys you already have. You also follow who gave the agent its authority.

- 3. You check it still countsA fresh status list tells you the passport hasn’t been revoked, and a proof shows it’s in the registrar’s signed log.

- 4. You decideIt’s your policy. You choose the lowest level you accept, what kinds of authority you allow, which permissions you need and what happens when a check can’t finish.

How fresh the status must be. The Standard sets three limits (Part I, section 9), and the verifier picks one. For L3 and L4 it allows five minutes at most (section 8), and our verifiers don’t check that for you.

### F1 For payments
WORKS TODAY

The signed status may be no older than 30 seconds. If it’s missing or older, the check refuses.

### F2 For most services
WORKS TODAY

The status list may be up to five minutes old. An older one is refused. The SDK uses this limit when you set none.

### F3 Without a network
WORKS TODAY

You check against a saved list that is up to 24 hours old. All the signatures are still checked, and after 24 hours the check refuses.

- You can use today: the reference CLIIt’s a small command-line tool that needs only Node. It issues, checks and revokes passports with real signatures and keeps its own hash-chained log. Change somebody’s tier or rewrite a line in the log, and it tells you exactly why it refuses. Download v0.4.2 and try to break it.

- You can use today: the full codeWith the SDK (@ainra/sdk on npm, ainra on PyPI) you can check a passport in five lines. There’s also a gate to put in front of your service, and a registrar you can start with one command. All the conformance vectors are public under CC0, so you can test your own verifier without asking us.

Anyone who passes the public vectors can call their verifier conformant.

/01 Takes about 20 seconds

## Check a passport,then try to forge one

The list below has all 23 passports from the public record, issued by 2 registrars. 14 of them are revoked. Source: net/registry.json

This is the real AINRA verifier, the same code that passes all our conformance vectors, and it runs in your browser. Pick a passport and check it. Then change something in it and check again, and you’ll see it refused with the reason. If the passport comes with the short-lived credential of a running copy, that is checked too (how running copies work). Nothing is uploaded, and the root is never contacted.

### The passport
STAGING · TEST-ROOT

Choose a passport

Verify in my browser
Check with today’s clock
↺ Undo the forgery

Use a passport of your own, or check as a named service

### Paste your own bundle

You can paste a conformance vector, an {anchors, presentation} pair, or just a presentation, which is then checked against the registrar you picked above. It stays in this tab.

Bundle JSON

Verify what I pasted
Back to the picker

This verifier's audience

A running copy’s credential (ADR-019) names the one service it may be shown to. If you want to check as that service, type its identifier here. If you leave this blank, such a credential is refused, because the verifier can’t tell whether it was meant for you.

### The verdict
RUNS ON YOUR MACHINE

…

Choose a passport and press the button.

How this check wentFrom the verifier above

Status list, bits 0–15 of the selected passport's registrar list

Source: net/registry.json. The boxes only repeat what the verifier wrote above.

Forge it: change one thing and check again

Raise the tierchanges the signed text → sig_invalid
Break the signaturechanges one byte → sig_invalid
Use an old statusan outdated revocation list → stale_status
Forge the log proofa proof that doesn’t fit → not_logged

The verifier runs in your browser and needs JavaScript. You can also download the reference CLI, which needs only node. It’s a separate and simpler program.

/02

## Who stands behindan agent

Every passport says what kind of authority the agent has. When authority is passed on, it can only get smaller. Some registrars bind their chains, and there each party shows its own passport, so you can follow the authority back to where it started. Elsewhere you have the registrar’s word for it. Agents that act entirely on their own have a class too. Pick one to read about it.

A1 HUMAN
A2 ORGANIZATION
A3 AGENT-DELEGATED
A4 AUTONOMOUS

A1 HUMAN-DELEGATED

A real person stands behind the agent. The registrar checked who they are and keeps the evidence, while the root and everyone who checks the passport see only a digest of it, so the person stays private. The passport lists what the agent may do and says when it ends. It has no field for how much the agent may spend. A limit is one more word in that list, for example “pay:max-50-eur”, and the shop has to read it and hold the agent to it. The Standard has mandates for such limits. In a passport today a mandate is only an id and the id of the one above it, and you can’t withdraw it by itself yet, because we haven’t built that.

act_chain: [principal → agent:orchestrator@3 → agent:invoicing@4.2.1] // each step may only have less than the one before

/03

## Using it withwhat you have

You don’t have to replace anything. If your system already looks up keys or identities somewhere, that’s the place where AINRA plugs in.

What stays
What you add
What you get

### Payment networks

What staysYour agent programs, tokens and checkout.

What you addLook up agent keys through the root.

What you getYou recognise agents from other networks, and a switch-off reaches all of you.

### Edge & bot defense

What staysYour signature checks and traffic rules.

What you addKeep a copy of the root’s directory behind them.

What you getFor every signature you know the operator, the tier and the current status, so you can let good agents through.

### Enterprise identity

What staysYour internal list of agents, who owns them and your audits.

What you addGet a passport for an agent before it leaves your company.

What you getOthers can check the agent too, and see who gave it its authority.

### Merchants, apps & APIs

What staysEverything you run today.

What you addOne piece of middleware, and the lowest tier you accept.

What you getYou can let good agents in and set prices or limits by how well they were checked.

/04

## The five levels

The level, or tier, tells you how thoroughly somebody checked the operator behind an agent. You choose the lowest one you accept. Under the charter anybody can have L0, and each step up opens more doors.

L0 DECLARED
L1 ANCHORED
L2 OPERATED
L3 BACKED
L4 REGULATED

L3 BACKED

The company behind the agent is verified (KYB), the person or company it acts for is checked, and there is proof of liability insurance. This is the lowest level for consumer payments and for signing contracts.

## Get a passport

The Network page shows how your own agent gets one from the test registrar. Then you can come back and check it here.

Go to Network

## Run it yourself

terminalCOPY

$ ainra init ./reg registrar-07
$ ainra issue ./reg --operator acme --lineage invoicing --version 1.0.0 --tier L2 --cap read:data
$ ainra verify ./reg ainra:registrar-07:acme:invoicing@1.0.0
VALID

These commands are for the Rust version of ainra. In a clone of the repository, cargo build --release -p ainra-cli-rs puts it at ./target/release/ainra. The zip above is the Node version, and its commands are different.

More about the CLI
