# What Is MCP?

The Model Context Protocol, explained for beginners.  
Part of the *Beginner AI Manual* series from **Asdale Dynamics, LLC**.  
Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and guides.

---

## The problem MCP solves

Imagine you bought a great new power drill. It is powerful, well-made, and ready to work. But there is one problem: every company makes its own battery, its own charger, and its own drill bit size. To use the drill with your older tools, you need a pile of adapters, and half the time nothing fits.

That is where AI was before MCP.

AI models are powerful. They can write, summarize, and reason. But connecting an AI to your own tools — your calendar, your documents, your spreadsheet — used to mean writing custom code for every single connection. If you wanted your AI to read your Google Calendar, you wrote a Google Calendar connector. If you wanted it to read your Dropbox folder, you wrote a Dropbox connector. Every tool needed its own custom bridge, and the bridges rarely worked together.

**MCP (Model Context Protocol)** is the standard adapter. Think of it like USB. Before USB, every printer, keyboard, and mouse needed its own special port. USB created one plug that works everywhere. MCP does the same thing for AI: one standard way for an AI model to connect to tools, so you build the connection once and it works with many different AI programs.

MCP stands for **Model Context Protocol**:

- **Model** — the AI (the "brain").
- **Context** — the information the AI needs to do its job (your files, your calendar, your notes).
- **Protocol** — the shared language both sides speak so they understand each other.

---

## A realistic example

Back to Jamie, the registered nurse. Jamie wants an AI assistant that can read the day's patient assignment and draft discharge instructions. Without MCP, Jamie's AI would need a custom plugin for the scheduling app, another custom plugin for the patient education library, and another for the notes folder. Each plugin is written by a different person, updates on a different schedule, and breaks in a different way.

With MCP, the story changes:

1. The scheduling app provides an **MCP server** — a small program that speaks MCP and knows how to read today's assignments.
2. The patient education library provides another **MCP server** that knows how to find and format handouts.
3. Jamie's AI program (the **MCP client**) connects to both servers using the same MCP language.
4. The AI asks the scheduling server, "Who is being discharged today?" Then it asks the education server, "Give me wound-care handouts in plain language." Then it drafts the instructions.

None of the three pieces needed custom code to talk to each other. They all speak MCP, so they just work.

---

## The three pieces of MCP

To understand MCP, you only need to know three roles:

| Role | What it is | Real-world analogy |
|---|---|---|
| MCP Client | The AI program you use (for example, an AI desktop app or a code editor with AI built in) | The laptop |
| MCP Server | A small program that exposes one tool or data source to the AI | The printer or hard drive |
| MCP Protocol | The shared language they use to talk | The USB cable and port |

The client asks questions. The server answers them. The protocol makes sure they understand each other.

---

## What an MCP server actually does

An MCP server does not need to be complicated. At its simplest, an MCP server is a small program that says, "Here are the things I can do," and then does them when the AI asks.

An MCP server can offer three kinds of things:

1. **Resources** — data the AI can read, like a file, a database row, or a webpage. Example: "Here is the contents of today's shift schedule."
2. **Tools** — actions the AI can take, like sending an email or saving a document. Example: "Save this draft to the patient-education folder."
3. **Prompts** — ready-made templates the AI can use. Example: "Here is a template for writing discharge instructions in plain language."

The AI discovers what a server offers by asking it. The server replies with a list. The AI then uses only the things you have given it permission to use.

---

## You do not need to code to use MCP

This is the part that surprises people. MCP was created by engineers, and a lot of the documentation is written for engineers. But **using MCP does not require you to write code.**

There are already AI desktop applications with built-in MCP support. You install the app, choose a server from a list (or paste in a server address), and toggle it on. The app handles the connection. You never see a configuration file unless you want to.

Think of it like adding a new printer to your computer. Ten years ago you might have hunted for a driver disc. Today you click "Add Printer," and the computer finds it. MCP is heading in that direction for AI tools.

---

## Local-first and MCP

MCP fits naturally with a local-first approach:

- An MCP server can run on your own computer, reading only your local files.
- Your data does not have to leave your machine for the AI to use it.
- You control which servers are connected, and you can disconnect any server at any time.

If you are working with sensitive information — patient notes, financial records, unpublished manuscripts — you can run MCP servers locally and keep everything on your own hardware.

---

## Safety and boundaries

MCP makes it easy for an AI to reach into your tools. That is powerful, and it means you should be deliberate:

- **Connect only what you need.** If an agent only needs to read one folder, do not give it access to your whole computer.
- **Review before acting.** Let the agent draft, but you click "send" or "save."
- **Keep secrets out.** Never give an MCP server access to passwords, API keys, or identification numbers unless you fully trust it and understand what it does with them.
- **Healthcare data.** If you are handling patient information, follow your employer's policies and applicable laws (such as HIPAA in the United States). This guide is educational only and is not legal or compliance advice.

---

## What comes next

Now that you know what MCP is, the next step is seeing how to connect tools in practice. The following pages walk through connecting an agent to tools step by step, without writing code, and then offer starter skills you can try this afternoon.

---

*Written for the beginner-friendly AI education line from Asdale Dynamics, LLC. Plain English, step by step, never condescending.*
