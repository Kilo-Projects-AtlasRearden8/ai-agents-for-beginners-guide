# Starter Skills: Your First AI Agent Projects

Small, concrete tasks to try this afternoon.  
Part of the *Beginner AI Manual* series from **Asdale Dynamics, LLC**.  
Credit: Asdale Dynamics, LLC — beginner-friendly AI education, books, and guides.

---

## How to use this chapter

Pick one skill. Do it once. Check the result. Then decide whether to try it again or move on. Each skill should take 15 to 30 minutes the first time. None of them require coding. None of them involve real patient data, real money, or real passwords.

Print the worksheet at the end of this chapter and use it to record what you try, what worked, and what you would change next time.

---

## Skill 1: Summarize a practice document

**Goal:** Teach your agent to read a file and write a short, plain-language summary.

**What you need:** Your Practice Folder from the connecting-tools chapter, with one document in it (about 200 to 400 words). Make it something harmless, like a recipe, a short article you wrote, or a made-up set of after-visit instructions.

**Steps:**

1. Make sure your Practice Folder MCP server is connected and set to read-only.
2. Open a new chat in your AI app.
3. Paste this prompt:

   > You are connected to my Practice Folder. Read "practice-document.txt" and write a plain-language summary in 5 bullet points or fewer. Use short words. Explain it like you are talking to a friend. Do not change or delete the original file.

4. Read the summary. Compare it to the original. Did the AI leave anything important out? Did it add anything that was not in the original?
5. If the summary is good, save it to a new file called "practice-document-summary.txt" in your output folder (only if your app lets you review before saving).

**What success looks like:** The summary is shorter than the original, captures the main points, and uses simple language.

**What to watch for:** The AI might skip a detail you care about, or it might use a word that is too complicated. If so, revise your prompt — for example, "Include the temperature and cooking time" or "Use words a sixth-grader would understand."

---

## Skill 2: Draft a follow-up message

**Goal:** Teach your agent to turn rough notes into a polite message you can review and send.

**What you need:** A text file with rough notes. Example: "Call Mrs. Alvarez tomorrow about wound care, she has questions about the dressing change, phone 555-0100 (fake number)." Use fake names and fake phone numbers only.

**Steps:**

1. Put the notes file in your Practice Folder.
2. Prompt your AI:

   > Read "follow-up-notes.txt" from my Practice Folder. Turn the notes into a short, polite voicemail script or email draft. Keep it friendly and plain. Use a made-up phone number, not a real one. Show me the draft before saving anything.

3. Read the draft out loud. Does it sound like you? Is it respectful? Is any real personal information in it?
4. If you like it, copy it into your actual phone or email manually. Do not let the AI send it for you.

**What success looks like:** A polite, short draft you would feel comfortable sending, with no real private data.

**What to watch for:** The AI might invent details (a wrong day, a wrong phone number). Always check names, dates, and numbers against your original notes.

---

## Skill 3: Build a running follow-up list

**Goal:** Teach your agent to scan several files and make one list of things to follow up on.

**What you need:** Three or four short text files in your Practice Folder, each containing a few "to do" items or questions.

**Steps:**

1. Prompt your AI:

   > You are connected to my Practice Folder. Read all .txt files in the folder. Find every item that sounds like a follow-up task or an unanswered question. Make one numbered list. For each item, say which file it came from. Do not change or delete any files.

2. Review the list. Open each source file to confirm the AI did not miss anything or invent anything.
3. Save the list to "follow-up-list.txt" in your output folder after you review it.

**What success looks like:** A single list that matches the items across your files, with each item traced back to its source.

**What to watch for:** The AI might merge two separate items into one, or miss an item buried in a long paragraph. Spot-check by reading each source file yourself.

---

## Skill 4: Rewrite for a lower reading level

**Goal:** Make health or instruction text easier to read — useful for patient education, always reviewed by a clinician.

**What you need:** A short piece of instructional text, such as made-up discharge instructions (no real patient data).

**Steps:**

1. Put the text in your Practice Folder.
2. Prompt your AI:

   > Read "discharge-draft.txt" from my Practice Folder. Rewrite it at a sixth-grade reading level. Use short sentences. Avoid medical jargon, or explain any medical word you must use in plain language. Show me the rewrite before saving. This is for education only, not medical advice.

3. Read the rewrite. If you are a clinician or work with patients, have a qualified colleague review it too.
4. Save only after review.

**What success looks like:** The same instructions, but shorter, simpler, and easier to act on.

**What to watch for:** Simplifying can accidentally remove an important warning. Keep safety warnings intact, even if the words are longer.

---

## A printable skill worksheet

Print the worksheet below (or copy it into a notebook). Fill in one row each time you try a skill. This helps you see your progress and remember what to try next.

```
================================================================================
AI AGENT STARTER SKILLS WORKSHEET
From the Beginner AI Manual, Asdale Dynamics, LLC
================================================================================

Date: _______________        Skill tried: __________________________________

Which tool did I connect? (folder, notes, etc.)
   ________________________________________________________________

Permission level:  [ ] Read-only   [ ] Read and write   [ ] Not sure

What did I ask the AI to do?
   ________________________________________________________________
   ________________________________________________________________

Did I review the output before saving or using it?   [ ] Yes   [ ] No

What worked well?
   ________________________________________________________________
   ________________________________________________________________

What did the AI get wrong or miss?
   ________________________________________________________________
   ________________________________________________________________

Would I try this again?   [ ] Yes   [ ] No   [ ] Maybe, with changes

One thing I want to try next time:
   ________________________________________________________________

================================================================================
SKILL LOG (fill one row per session)

| Date | Skill | Tool used | Reviewed? (Y/N) | Went well? | Next step |
|------|-------|-----------|-----------------|------------|-----------|
|      |       |           |                 |            |           |
|      |       |           |                 |            |           |
|      |       |           |                 |            |           |
|      |       |           |                 |            |           |
|      |       |           |                 |            |           |

================================================================================
Remember: Agents draft. You decide. Never let an agent send email, write to a
patient record, or handle money without your review. This guide is educational
only and is not medical, legal, or financial advice.
================================================================================
```

---

## Your first week: a suggested plan

- **Day 1:** Set up your Practice Folder and connect it (read-only).
- **Day 2:** Try Skill 1 (summarize a document).
- **Day 3:** Try Skill 2 (draft a follow-up message).
- **Day 4:** Try Skill 3 (build a follow-up list).
- **Day 5:** Try Skill 4 (rewrite for lower reading level).
- **Weekend:** Rest. Review your worksheet. Decide which skill felt most useful.

If you miss a day, no problem. Pick up where you left off. The goal is not speed; it is confidence.

---

## Where to go from here

Once these skills feel comfortable, you can:

- Connect a second folder for a different project.
- Try a calendar MCP server (read-only) to see your day's appointments.
- Build your own simple instructions for the AI: "You are my drafting assistant. You write plain-language summaries. You never send anything without asking me first."
- Read the other chapters in this manual: what AI agents are, what MCP is, and how to connect tools.

Keep going one step at a time. You are building a skill, not just running software.

---

*Written for the beginner-friendly AI education line from Asdale Dynamics, LLC. Plain English, step by step, never condescending.*
