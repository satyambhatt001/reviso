<!--
Prompt engineering notes, from my Prompt Engineering Crash Course slides (1 to 24).
-->

# Foundations

## What is Prompt Engineering?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

Prompt engineering is the skill of writing the right instructions or questions so an AI model gives the best possible answer.

**Analogy:** a super-smart genie. The better you phrase the wish, the better it understands what you want.

**Example:**

- Weak: "Write something about dogs."
- Strong: "Write a fun 3-sentence story about a puppy learning to fetch for the first time, in simple words for kids aged 6 to 8."

The second prompt gets a far more targeted result.

## Why does prompt engineering matter?
@difficulty: easy
@tags: basics
@frequency: high
@important: true

The quality of the prompt decides the quality of the answer. Better prompts give more accurate, useful and relevant output, and save time on re-asking and fixing.

**Analogy:** ordering pizza. "Give me food" could get you anything; "medium pepperoni, extra cheese, thin crust, in 30 minutes" gets exactly what you want.

**Example:** "List medication side effects" gives a vague, generic list. "List the 5 most common side effects of ibuprofen for a patient over 65 with kidney issues" gives a targeted, clinically useful answer. Same AI, very different value.

## What are the types of prompts?
@difficulty: easy
@tags: basics
@frequency: medium

| Type | Used for | Example |
|---|---|---|
| Instructional | A direct task | "Translate this paragraph to French." |
| Conversational | Back-and-forth discussion | "Let's discuss black holes!" |
| Creative | Stories, poems, ideas | "Write a poem about the ocean." |
| Analytical | Comparing, evaluating, reasoning | "Compare iPhone vs Android for a business user." |
| Code | Writing or explaining code | "Write a Python function to sort a list of names." |

**Analogy:** school questions come in types too (maths problems, essays, drawing projects), each built for a different kind of job.

## What is the basic structure of a prompt?
@difficulty: easy
@tags: basics, structure
@frequency: high
@important: true

Four parts:

1. **Task:** what to do
2. **Context:** background information
3. **Input:** the material to work on
4. **Output format:** how to present the answer

```text
[TASK]           Summarize the following news article.
[CONTEXT]        For a 10-year-old with no science background.
[INPUT]          <paste article text here>
[OUTPUT FORMAT]  Exactly 3 bullet points, each under 20 words.
```

**Analogy:** directions to your home: where to go (task), which area (context), the exact address (input), and whether to drive or take the bus (format).

## What are the components of an effective prompt?
@difficulty: easy
@tags: basics, structure
@frequency: high
@important: true

1. **Clarity:** a clear goal
2. **Specificity:** detailed instructions
3. **Constraints:** rules and limits
4. **Tone guidance:** the style of the response
5. **Examples:** to show the pattern you want

**Example (each part labelled):**

"Act as a friendly teacher **[tone]**. Write exactly 5 study tips **[constraint]** for staying focused **[clarity]** that are practical and specific **[specificity]**. Example tip: 'Use the Pomodoro technique: study 25 minutes, rest 5.' **[example]**"

**Analogy:** a sandwich. Bread is clarity (holds it together), filling is the specifics, sauce is the tone, veggies are the constraints.

# Core prompt design techniques

## What is instruction-based prompting?
@difficulty: easy
@tags: techniques
@frequency: medium

Giving the AI a direct, explicit command about exactly what to do, with no room for guessing.

**Analogy:** managing a robot helper: "First clean the table, then stack the books by size, then water the plants." It follows each instruction in order.

**Example:**

"Write a professional email politely declining a job offer. Requirements: under 100 words, express genuine gratitude, warm but firm, start with 'Dear Hiring Team', end with 'Warm regards'."

## What is context-based prompting?
@difficulty: easy
@tags: techniques, context
@frequency: high
@important: true

Giving the AI the relevant background about your situation before the question, so it tailors the answer.

**Analogy:** if a friend asks "What should I wear?", you first ask why: a birthday party, a rainy school day, a job interview? Context changes the answer.

**Example:**

- Without context: "Give me project advice."
- With context: "I'm a 14-year-old building a baking soda volcano for a science fair next Friday. My budget is 800 rupees and judging rewards creativity and visual impact. Give me 3 specific tips to make it stand out."

## What is role-based prompting?
@difficulty: easy
@tags: techniques, role
@frequency: high
@important: true

Asking the AI to take on the persona, mindset and expertise of a specific expert or character. It changes both what it focuses on and how it speaks.

**Analogy:** dress-up. Say "you're a pirate captain" and it talks like one; it can be a chef, doctor, scientist or friendly teacher, whatever fits the job.

**Example:**

"You are a nutritionist with 20 years of clinical experience in diabetes management. Your patient is a 35-year-old with Type 2 diabetes who loves Indian food. Design a one-day meal plan that keeps blood sugar stable and is genuinely tasty."

## What is task decomposition prompting?
@difficulty: medium
@tags: techniques
@frequency: medium

Breaking one big, complex task into smaller, clearly defined sub-tasks so the AI can handle each one precisely.

**Analogy:** cleaning a very messy room feels impossible, but it's easy as steps: pick up toys, make the bed, dust, vacuum.

**Example:** instead of "Build me a complete website":

1. "List all the pages this website needs."
2. "Write the homepage headline and intro text."
3. "Suggest a colour scheme and font pairing."
4. "Write the Contact Us form labels."

## What is step-by-step prompting?
@difficulty: easy
@tags: techniques, reasoning
@frequency: medium

Asking the AI to work through a task in a logical order, finishing each numbered step before the next.

**Analogy:** a recipe doesn't say "make a cake". It says mix the dry ingredients, beat the eggs and butter, combine, bake at 180 °C for 30 minutes.

**Example:** "Solve step by step, showing your working: a train travels at 60 mph for 2.5 hours, then 80 mph for 1 hour. What is the total distance?"

- Step 1: 60 × 2.5 = 150 miles
- Step 2: 80 × 1 = 80 miles
- Step 3: 150 + 80 = **230 miles**

# Advanced prompting strategies

## What is zero-shot prompting?
@difficulty: easy
@tags: advanced, shots
@frequency: high
@important: true

Asking the AI to do a task with **no examples**, relying only on what it learned in pre-training.

**Analogy:** asking a smart friend something they've never practised but learned about; no hints, they work it out.

**Example:** "Classify the sentiment of this review as Positive, Negative or Neutral: 'The product looked nice in photos but arrived scratched and the battery died within 2 hours.'" The model answers **Negative** without any examples.

## What is few-shot prompting?
@difficulty: easy
@tags: advanced, shots
@frequency: high
@important: true

Giving the AI **2 to 5 worked examples** of the task before the real one, so it picks up the pattern and the exact output format.

**Analogy:** showing a child how to colour inside the lines three times before they try alone.

**Example:**

```text
Translate feelings to emoji:
Happy  = smiling face
Sad    = crying face
Angry  = angry face
Now translate: Excited = ?
```

Zero-shot vs few-shot: zero-shot gives no examples; few-shot gives a handful, which helps most when the format or style is unusual.

## What is chain-of-thought prompting?
@difficulty: medium
@tags: advanced, reasoning
@frequency: high
@important: true

Getting the AI to show its reasoning step by step before giving the final answer, for example by adding "think through this step by step". Reasoning out loud makes it more accurate on maths and logic.

**Analogy:** a friend solving a puzzle aloud: "5 balls, plus 2 cans of 3 is 6, so 11". You can follow along and catch mistakes.

**Example:** "Roger has 5 tennis balls. He buys 2 cans with 3 balls each. How many does he have now? Think through this step by step."
AI: "2 cans × 3 balls = 6 new balls. 5 + 6 = **11** balls."

## What is self-consistency prompting?
@difficulty: medium
@tags: advanced, reasoning
@frequency: medium

Generating **several independent reasoning paths** for the same question (for example with chain-of-thought), then picking the answer most of them agree on. It's more reliable than trusting one attempt.

**Analogy:** ask 5 students the same maths problem separately; if 4 say 42 and one says 40, trust 42.

**Example:** run the same problem 3 times with "think step by step": run 1 says 12, run 2 says 12, run 3 says 11. Final answer: **12** by majority vote.

Trade-off: it costs several model calls per question.

## What is prompt chaining?
@difficulty: medium
@tags: advanced, workflows
@frequency: high
@important: true

Linking prompts in a sequence where the **output of one becomes the input of the next**, to build complex multi-stage workflows.

**Analogy:** a factory line: cut, shape, paint, package. Each station feeds the next.

**Example:**

1. "Brainstorm 5 blog post ideas about AI for students."
2. "Take idea 3. Write a detailed outline with 5 sections."
3. "Write the full introduction using this outline."
4. "Write a punchy SEO title and meta description."

Result: a complete blog post. Each step is small, so each is easier to check and fix.

Chaining vs decomposition: decomposition is splitting the task; chaining is running the pieces in order with each output passed forward.

# Prompt optimization

## What is prompt iteration?
@difficulty: easy
@tags: optimization
@frequency: medium

Improving a prompt over repeated cycles: draft, test, look at the output, refine, until the result is what you want.

**Analogy:** writing a story takes several drafts, each fixing the weak parts.

**Example:**

- v1: "Explain AI." Too vague: a textbook wall of text.
- v2: "Explain AI in simple terms for beginners." Better, still long.
- v3: "Explain AI in exactly 5 bullet points for a 10-year-old, using only everyday analogies." Just right.

## What is prompt refinement?
@difficulty: easy
@tags: optimization
@frequency: low

Making an existing prompt more precise by removing vague words and adding specific, actionable details.

**Analogy:** sharpening a pencil: a blunt one makes messy lines, a sharp one makes clean ones.

**Example:**

- Rough: "Help me write a message to my boss."
- Refined: "Write a polite, professional Slack message to my manager asking for this Friday off as annual leave. Under 3 sentences. Mention I'll finish all my deliverables before then."

Iteration vs refinement: iteration is the repeated test-and-improve loop; refinement is the sharpening you do inside each loop.

## What are prompt testing strategies?
@difficulty: medium
@tags: optimization, testing
@frequency: medium

Running a prompt many times and in different variations to check that the answers are consistent, accurate and good **before** using it in a real product.

**Analogy:** scientists repeat an experiment to confirm the result; one lucky run proves nothing.

**Example:** three wordings of the same intent:

- A: "Summarise this article in 50 words."
- B: "Give me a 50-word summary of this."
- C: "In exactly 50 words, write a concise summary of the following."

Run each several times, compare, and keep the one that performs best consistently.

## What is prompt debugging?
@difficulty: medium
@tags: optimization, debugging
@frequency: medium

Finding the **specific part** of a prompt that causes a bad or unexpected answer and fixing just that part.

**Analogy:** a Lego model doesn't match the picture; you find the one wrong brick instead of rebuilding everything.

**Example:**

- Problem: the AI writes a 5-page essay when you wanted a short paragraph.
- Diagnosis: no length constraint.
- Fix: add "in exactly 1 paragraph of at most 3 sentences."
- Result: 3 sentences.

Change one thing at a time so you know what fixed it.

## How do you evaluate a prompt's output?
@difficulty: medium
@tags: optimization, evaluation
@frequency: high
@important: true

Score the response on measurable criteria, like a teacher's marking rubric:

| Metric | Question to ask | Example score |
|---|---|---|
| Relevance | Did it answer my actual question? | 9/10 |
| Accuracy | Are the facts correct? | 10/10 |
| Clarity | Is it easy to understand? | 8/10 |
| Completeness | Did it cover everything? | 9/10 |
| Tone | Is the style and voice right? | 9/10 |

Total in this example: 45/50. Scoring the same way across versions lets you compare prompts fairly.

# Prompt structuring methods

## What is template-based prompting?
@difficulty: easy
@tags: structuring, templates
@frequency: medium

A reusable prompt with labelled blanks that you fill in with different content, so you can make consistent, good prompts quickly and at scale.

**Analogy:** Mad Libs: "Once upon a time a [ANIMAL] went to [PLACE] and found a magical [OBJECT]." Same structure, a new story each time.

**Example:**

- Template: "Write a [LENGTH] [TONE] [FORMAT] about [TOPIC] for [AUDIENCE]."
- A: "Write a short, funny poem about homework for 8-year-old kids."
- B: "Write a long, formal research report about climate change for university students."

## What is constraint-based prompting?
@difficulty: easy
@tags: structuring, constraints
@frequency: high
@important: true

Adding explicit rules and limits to control what the AI can and can't include.

**Analogy:** game rules. In chess a pawn only moves forward; rules keep the game on track, and constraints keep the AI from rambling or adding things you don't want.

**Example:** "Explain photosynthesis with these rules:

- at most 60 words
- no scientific jargon or Latin terms
- exactly 1 analogy comparing it to cooking
- don't use the word 'chlorophyll'
- end with one surprising fun fact"

## What are output formatting prompts?
@difficulty: easy
@tags: structuring, format
@frequency: medium

Telling the AI exactly **how to lay out** the answer: bullet list, numbered steps, table, paragraph, code block and so on.

**Analogy:** a weekly schedule as a messy paragraph vs a clean timetable. Same information, much easier to use.

**Example:** "List the top 5 programming languages as a table with columns: Rank | Language | Best used for | Difficulty level."

## What is structured output prompting?
@difficulty: medium
@tags: structuring, json
@frequency: high
@important: true

Asking the AI to return data in a **machine-readable** format such as JSON, XML or CSV, so code can use it directly in an app, database or automated workflow.

**Analogy:** a librarian can give you a messy handwritten list or a proper digital catalogue with categories and codes. Structured output is the catalogue.

**Example:**

Prompt: "Return this as a valid JSON object: Person: Priya, Age: 28, City: Mumbai, Role: Designer"

```json
{ "name": "Priya", "age": 28, "city": "Mumbai", "role": "Designer" }
```

Output formatting vs structured output: formatting is for people to read (tables, bullets); structured output is for programs to parse. Many APIs have a JSON mode that forces valid JSON, which I used in Reviso for the resume questions.
