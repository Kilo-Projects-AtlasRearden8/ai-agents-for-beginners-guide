# How to Connect Tools to an AI Agent

A step-by-step, no-code guide to MCP.  
Part of the *Beginner AI Manual* series from **Asdale Dynamics, LLC**.  
Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and guides.

---

## Before you begin: the mindset

You do not need to be a programmer to connect tools to an AI agent. You do need to be careful, patient, and willing to click through a few settings screens. Think of this like setting up a new app on your phone: there are permissions to review, accounts to connect, and a few toggles to flip.

The golden rule for this entire section: **start small.** Connect one tool, try one task, and check the result before you connect anything else.

---

## What you will need

- A computer (Windows, Mac, or Linux).
- An AI desktop application that supports MCP. There are several free and open-source options; this guide does not require any specific brand, but you should pick one that explicitly says "MCP" or "Model Context Protocol" in its settings.
- One tool to connect, to start with. A folder on your computer is the best choice for your first experiment because it is private, local, and easy to understand.
- About 20 minutes and a willingness to read each dialog box before clicking "Allow."

---

## Step 1: Pick your first tool

For your first MCP connection, choose a single folder on your computer. Put a few practice files in it — things that are not private and not important. Good examples:

- A few draft emails you have already sent.
- A short reading list.
- Some sample patient-education handouts (made-up patient names, no real data).

Why a folder? Because a folder is read-only by default in most MCP setups. The agent can look at your files, but it cannot delete your calendar events or send emails by accident. It is the safest place to learn.

Create the folder now, somewhere easy to find. For example:

```
Documents/AI-Practice/family-recipes
```

Put three or four text files inside. Each file can contain a recipe, a short note, or a practice draft. Do not put real patient names, real financial account numbers, or passwords in this folder.

---

## Step 2: Install an MCP-capable AI app

Download and install an AI desktop application that supports MCP. When you open it, look for a settings or preferences screen with a section labeled something like:

- "MCP Servers"
- "Model Context Protocol"
- "Tools"
- "Connectors"

If you cannot find an MCP section, the app may not support MCP yet. Look for an app that advertises MCP support explicitly. Many open-source AI desktop clients now include it.

You do not need to pay for anything to try this. Several capable MCP clients are free to download and use.

---

## Step 3: Add a local MCP server

An MCP server is the small program that bridges your AI app and your folder. For a local folder, you will typically add a "filesystem" MCP server and point it at your practice folder.

In your AI app's MCP settings:

1. Click **"Add server," "New server,"** or **"Connect tool."**
2. Choose **"Filesystem"** or **"Local folder"** as the server type.
3. Give it a name you will remember, like "Practice Folder."
4. Enter the path to your folder (for example, `/Users/you/Documents/AI-Practice/family-recipes` or `C:\Users\you\Documents\AI-Practice\family-recipes`).
5. Choose the permission level. For your first experiment, choose **Read-only** if the app offers it. This means the AI can read your files but cannot change or delete them.
6. Click **Add**, **Save**, or **Connect.**

The app may show a status light or a message like "Connected" or "Active." If it says "Error" or "Disconnected," double-check the folder path and make sure the folder exists.

---

## Step 4: Give the agent a job

Now that the tool is connected, tell the AI what to do with it. Open a new chat in your AI app and try a prompt like this:

> You are connected to my "Practice Folder" MCP server. Please read the files in that folder and tell me what recipes or notes are inside. Do not change or delete anything. Just list what you find.

Read the AI's response carefully. Did it list the right files? Did it summarize them accurately? Did it try to do anything you did not ask for?

If the answer looks good, you have successfully connected your first tool. If it looks wrong, or the AI says it cannot access the folder, check the server settings and try again.

---

## Step 5: Try one action (with your review)

Once the AI can read your folder, try one small action. For example:

> Please read "chocolate-chip-recipe.txt" from my Practice Folder and rewrite it in a friendly, short style. Show me the result before saving anything.

The AI should show you the rewritten recipe and ask if you want to save it. **Do not let it save automatically yet.** Read the result, make sure it is correct, and only then approve the save (if your app supports one-click saves).

This "draft first, you approve" pattern is the safest way to work with agents. Never let an agent send email, write to a patient record, or move files until you have reviewed its work several times.

---

## Step 6: Connect a second tool (optional)

When you are comfortable with one folder, you can add a second tool. Good second choices:

- Another local folder for a different project.
- A notes app that supports MCP.
- A calendar MCP server (read-only at first).

Add one tool at a time. Test it. Review the results. Then decide whether to add more.

---

## What a good setup looks like

Here is a simple, safe setup for a beginner:

| Tool | Permission | Purpose |
|---|---|---|
| Practice folder (local) | Read-only | AI reads and summarizes practice files |
| Output folder (local) | Write-only, one subfolder | AI saves drafts here for your review |
| Calendar | Read-only, view only | AI shows you today's appointments, does not edit them |

Notice what is **not** on this list: real patient records, banking, email sending, password managers, or anything public-facing. Add those only after you have months of comfortable experience, and only if your work truly requires it.

---

## Troubleshooting

| Problem | Likely cause | What to try |
|---|---|---|
| "Server not found" or "Connection failed" | Wrong folder path or server not running | Double-check the folder path; restart the AI app |
| AI says it cannot see any files | Permission set to "none" or wrong folder | Change permission to read-only and point at the correct folder |
| AI tries to edit or delete files | Write permission enabled by mistake | Switch the server to read-only |
| AI makes up file names | Hallucination; AI is guessing | Be more specific in your prompt; ask it to list files first |
| App crashes when connecting | Server incompatible with app version | Update the app; try a different MCP server |

If an error message mentions code, JSON, or a terminal command, you can usually ignore it and use the app's visual settings instead. You should not have to edit configuration files to get started.

---

## Safety checklist before you connect anything new

Before you connect any MCP server, answer these questions:

- [ ] Do I know what data this server can see?
- [ ] Is the data sensitive (patient names, account numbers, passwords)?
- [ ] Have I set the permission to the minimum I need (read-only is best to start)?
- [ ] Will I review the AI's work before it saves or sends anything?
- [ ] Do I know how to disconnect this server if I change my mind?

If you cannot answer "yes" to all five, pause and learn more before connecting.

---

## What comes next

You now know how to connect tools to an AI agent without writing code. The next step is to put that into practice with starter skills — small, concrete tasks you can try this afternoon. There is also a printable skill worksheet to help you track what you try and what you learn.

---

*Written for the beginner-friendly AI education line from Asdale Dynamics, LLC. Plain English, step by step, never condescending.*
