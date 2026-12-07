# What Are AI Agents?

A beginner's guide, written in plain English.  
Part of the *Beginner AI Manual* series from **Asdale Dynamics, LLC**.  
Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and guides.

---

## You already know what an agent is

Think about the best assistant you have ever had. Maybe it was a coworker who remembered how you like your charts formatted, a friend who knew exactly which pharmacy was open late, or a nurse preceptor who showed you the shortcuts on the unit. That person did not just answer one question and disappear. They kept context. They learned your preferences. They took initiative. They acted on your behalf.

An **AI agent** is software that does the same thing. It is not a chatbot that answers one question and forgets everything. An agent can:

- Remember what you told it earlier in the conversation (and sometimes across conversations).
- Break a big goal into smaller steps and work through them one by one.
- Use tools — your calendar, your email, a folder of documents, a website — to get things done.
- Notice when something went wrong and try a different approach.

In short: a chatbot *talks*. An agent *acts*.

---

## A realistic example

Meet Jamie. Jamie is a registered nurse who works three 12-hour shifts a week. Between charting, patient education, and shift handoffs, Jamie spends a lot of afternoons typing the same discharge instructions over and over: wound care, medication timing, when to call the doctor.

Jamie could paste the same prompt into an AI chatbot every afternoon: *"Write discharge instructions for a patient with a healing leg wound."* That works, but Jamie still has to copy the result, open the patient portal, find the right patient, and paste it in. Jamie also has to remember which instructions went to which patient, and there is no memory from one afternoon to the next.

An AI agent could do more. With Jamie's permission, the agent could:

1. Open the day's assignment list.
2. For each patient being discharged, pull the relevant diagnosis and care plan.
3. Draft personalized discharge instructions.
4. Save each draft to the right patient's folder.
5. Flag anything unusual (for example, a medication that needs a pharmacist review) for Jamie to check.

The agent still does not make clinical decisions. Jamie reviews everything before it goes to a patient. But the agent handles the repetitive drafting and filing so Jamie can focus on patient care.

That is the difference: the chatbot answers a question. The agent helps get the work done.

---

## Agents are not magic, and they are not doctors

It is important to say this clearly, especially for healthcare workers:

- **AI agents are not medical advice.** An agent can draft, organize, and summarize. It cannot diagnose, prescribe, or make treatment decisions. A qualified clinician always reviews agent output before it reaches a patient.
- **Agents make mistakes.** They can misread a document, forget a step, or invent a detail. That is why every agent workflow in this guide keeps a human in the loop.
- **Agents are not conscious.** They do not "understand" care the way a nurse does. They are very good at pattern matching and following instructions, and very bad at knowing when they are out of their depth.

If you take one thing from this guide, let it be this: agents are tools, like a stethoscope or a medication cart. They extend what you can do. They never replace your judgment.

---

## How agents differ from regular AI chat

Most people have used an AI chatbot: you type a question, you get an answer, the conversation ends. That is *single-turn* interaction. It is useful, but it is limited.

| | AI chatbot | AI agent |
|---|---|---|
| Memory | Forgets after the chat window closes | Can remember across steps and sessions |
| Action | Answers with text | Can use tools to do things in other apps |
| Planning | Responds to one prompt | Can break a goal into steps |
| Initiative | Waits for you to ask | Can suggest next steps (with your permission) |
| Best for | Quick facts, drafting, brainstorming | Repetitive workflows, multi-step tasks |

You do not have to choose one forever. Many people start with chat and graduate to agents as they get comfortable.

---

## What an agent needs to work

An agent needs three things:

1. **A model.** This is the AI "brain" — the part that reads, writes, and reasons. It could run on your own computer or in the cloud.
2. **Tools.** These are the things the agent is allowed to touch: a folder on your computer, your calendar, your email, a website, a spreadsheet. Each tool has a door, and the agent only walks through doors you unlock.
3. **Instructions.** You tell the agent what its job is, what it is allowed to do, and when to stop and ask you first.

The instructions matter most. A smart agent with vague instructions will make a mess. A simple agent with clear, careful instructions can be genuinely helpful.

---

## Simple tasks agents are good for (beginner level)

If you are new to agents, start small. Good first jobs:

- Drafting routine emails or messages from templates you approve.
- Summarizing long documents into short, plain-language bullet points.
- Moving information from one place to another (for example, from an email into a spreadsheet).
- Keeping a running list of "things to follow up on" from your notes.
- Creating patient-education handouts at a sixth-grade reading level (always reviewed by a clinician).

Bad first jobs — things to avoid until you are experienced:

- Making medical or legal decisions.
- Handling money, passwords, or private identification numbers.
- Contacting patients or customers without your review.
- Any task where a mistake could hurt someone.

Start with tasks where you are the safety net, not the person being saved by the agent.

---

## Local-first: keeping your data close

This guide is **local-first**. That means we prefer tools that run on your own computer or that keep your data on your devices, rather than uploading everything to the cloud.

Why this matters:

- **Privacy.** Patient notes, financial records, and personal writing belong to you. Local-first tools reduce how many copies of your data exist on someone else's server.
- **Control.** If your internet goes down, a local agent can still work. You are not locked out because a subscription lapsed.
- **Speed.** Talking to a model on your own machine can be faster than waiting for a round trip to a cloud server.

Local-first does not mean "never use the cloud." It means you choose when data leaves your computer, and you keep a copy at home.

---

## What comes next

In the rest of this manual you will learn:

- What the Model Context Protocol (MCP) is and why it is the "USB port for AI tools."
- How to connect an agent to tools without writing code.
- Starter skills you can try this afternoon, including a printable worksheet to track your progress.

Take it one step at a time. You do not need to be a programmer. You just need to be curious, careful, and willing to try.

---

*Written for the beginner-friendly AI education line from Asdale Dynamics, LLC. Plain English, step by step, never condescending.*
