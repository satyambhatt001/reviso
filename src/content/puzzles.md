# Puzzles

<!--
Format for a puzzle:
  ## Short title
  @asked: Google, Microsoft
  @hint: first hint
  @hint: second hint

  Full puzzle statement (always visible).

  <!-- answer -->   ← write this line exactly, without the arrow

  The answer (hidden until "Show answer").
-->

## 3 bulbs and 3 switches
@difficulty: easy
@tags: logic, lateral-thinking
@asked: MakeMyTrip, Qualcomm, Microsoft
@hint: Sight isn't the only sense you can use inside the room.
@hint: Think about what physical property incandescent bulbs have besides giving off light when they're on.
@hint: Time is a resource you can use before opening the door.
@frequency: high
@important: true

You are standing outside a closed, windowless room. Outside the room there are three identical light switches, all currently OFF. Inside the room there are three incandescent bulbs, and each switch controls exactly one bulb. You can flip the switches as many times as you want while outside, but once you open the door you can't touch them again.

How can you work out, with 100% certainty, which switch controls which bulb in just one trip into the room?

<!-- answer -->

1. Turn **switch 1 ON** and leave it on for 5–10 minutes.
2. Turn switch 1 OFF, immediately turn **switch 2 ON**, and leave switch 3 OFF.
3. Go into the room:
   - The bulb that is **on** → switch 2.
   - Touch the two bulbs that are off. The **warm** one → switch 1.
   - The **cold** one → switch 3.

## The Monty Hall problem
@difficulty: medium
@tags: probability
@asked: VMware, Google
@hint: When you first picked Door 1, what was the probability that you picked the car?
@hint: What was the combined probability that the car was behind the two doors you didn't pick?
@hint: The host's action isn't random. He will never open the door with the car.
@frequency: high
@important: true

You're on a game show with three closed doors. Behind one is a new car; behind the other two are goats. You pick Door 1. The host, who knows what's behind every door, opens Door 3 to show a goat. He then asks: "Do you want to stick with Door 1, or switch to Door 2?"

Should you switch, stay, or does it not matter?

<!-- answer -->

**Always switch.**

- At the start, your door (Door 1) has a **1/3** chance of hiding the car, and the other two doors together have **2/3**.
- The host knows where the car is and must show a goat, so that whole 2/3 moves onto the one remaining closed door (Door 2).
- Switching wins **2/3 (66.7%)** of the time. Staying wins **1/3 (33.3%)**.

## 100 prisoners with red and black hats
@difficulty: hard
@tags: logic, parity
@asked: Google, Microsoft
@hint: Prisoner 100 at the very back has no information about their own hat, so their survival is a 50/50 coin flip. Use their guess to pass information to the other 99.
@hint: Instead of encoding individual colours, think about one property of all 99 hats in front of Prisoner 100.
@hint: Use parity: whether the number of red hats is even or odd.
@frequency: high
@important: true

100 prisoners stand in a single-file line, all facing forward. A warden puts a red or black hat on each prisoner at random. Each prisoner can see the hats of everyone in front of them, but not their own or anyone's behind them.

Starting from the back (Prisoner 100, who sees 99 hats) and moving forward to Prisoner 1, each prisoner must loudly say "Red" or "Black". A correct guess lives, a wrong guess is executed. They can plan beforehand, and everyone hears every guess, but no extra words or tone cues are allowed.

What is the maximum number of prisoners guaranteed to survive, and how?

<!-- answer -->

**99 are guaranteed to survive.** Prisoner 100 has a 50% chance.

- **Plan:** "Red" means an **odd** number of red hats ahead; "Black" means an **even** number.
- **Prisoner 100** counts the red hats in front and announces the parity. This is the only guess that's a gamble.
- **Prisoner 99** counts the red hats in front of them (98 people). If the parity is the same as what Prisoner 100 announced, their own hat is black. If it changed, their own hat is red.
- **Everyone after that** keeps track of how many "Red" answers they've heard since Prisoner 100 (those are confirmed red hats behind them), adds the red hats they can see in front, and compares with the parity Prisoner 100 announced. The difference tells them their own colour with certainty.

## Camel and bananas
@difficulty: hard
@tags: math, optimisation
@asked: Amazon, Yahoo
@hint: If the camel walks straight to the market with 1,000 bananas, it eats all of them on the way and delivers 0. You need intermediate drop points.
@hint: To move 3,000 bananas forward by 1 km, how many one-way trips does the camel make? Count the trips back too.
@hint: Once the pile is down to 2,000 you need fewer trips per km. Once it's down to 1,000, it's one straight run.
@frequency: high
@important: true

A farmer has 3,000 bananas and wants to get as many as possible to a market 1,000 km away using one camel. The camel can carry at most 1,000 bananas at a time and eats 1 banana for every kilometre it walks, in either direction. The farmer can drop bananas at points along the way and pick them up later.

What is the maximum number of bananas that can reach the market?

<!-- answer -->

**533 bananas.**

**Stage 1 (3,000 → 2,000):** 3 loads means 5 trips per km (forward, back, forward, back, forward), so 5 bananas eaten per km. Burning 1,000 bananas takes 1000 / 5 = **200 km**. 2,000 bananas are left at the 200 km mark.

**Stage 2 (2,000 → 1,000):** 2 loads means 3 trips per km, so 3 bananas per km. Burning the next 1,000 takes 1000 / 3 ≈ **333.33 km**. Total distance so far ≈ 533.33 km, with 1,000 bananas left.

**Stage 3 (last stretch):** 1000 − 533.33 ≈ **466.67 km** to go. The camel carries all 1,000 in one trip and eats 467 (rounding up to whole bananas), delivering 1000 − 467 = **533**.

## Measure 4 litres with a 5L and a 3L jug
@difficulty: easy
@tags: logic, math
@asked: Wells Fargo, Microsoft
@hint: Think of combinations of 5 and 3 that make 4: 5 − 1 = 4, or 3 + 1 = 4.
@hint: How can you isolate 1 or 2 litres using the difference between the two jugs?
@frequency: high
@important: true

You have unlimited water, an empty 5-litre jug and an empty 3-litre jug. Neither has any markings. How do you measure exactly 4 litres?

<!-- answer -->

Shown as (5L jug, 3L jug):

1. Fill the 5L jug → (5, 0)
2. Pour into the 3L jug until it's full → (2, 3)
3. Empty the 3L jug → (2, 0)
4. Pour the 2 litres into the 3L jug → (0, 2)
5. Fill the 5L jug again → (5, 2)
6. Top up the 3L jug. It only takes 1 litre → **(4, 3)**. The 5L jug now holds exactly 4 litres.

## Paying an employee with a 7-unit gold bar
@difficulty: easy
@tags: logic, binary
@asked: FAANG, Ola
@hint: You don't only give gold away. You can ask for smaller pieces back as change.
@hint: Think in powers of two: 1, 2, 4.
@frequency: high
@important: true

An employee works for you for 7 days and must be paid 1/7 of a gold bar at the end of each day. The bar is 7 units long, and you can make at most 2 straight cuts. How do you cut it and pay every day so they always hold exactly what they're owed?

<!-- answer -->

Cut the bar into pieces of **1, 2 and 4** units.

| Day | You do | Employee holds |
|---|---|---|
| 1 | give 1 | 1 |
| 2 | give 2, take back 1 | 2 |
| 3 | give 1 | 1 + 2 = 3 |
| 4 | give 4, take back 1 and 2 | 4 |
| 5 | give 1 | 4 + 1 = 5 |
| 6 | give 2, take back 1 | 4 + 2 = 6 |
| 7 | give 1 | 4 + 2 + 1 = 7 |

## Find the fastest 3 of 25 horses
@difficulty: medium
@tags: logic, elimination
@asked: Accolite, Goldman Sachs, MakeMyTrip, Oracle
@hint: First split the 25 horses into 5 groups and race each group (5 races).
@hint: Race the 5 group winners against each other (race 6) to find the fastest horse overall.
@hint: Eliminate every horse that already has at least 3 horses proven faster than it. How many candidates are left for 2nd and 3rd?
@frequency: high
@important: true

You have 25 horses and want the 3 fastest. The track has 5 lanes, so at most 5 horses race at once. There's no stopwatch, so you only see the finishing order of each race. Every horse always runs at the same speed.

What is the minimum number of races needed to guarantee finding the top 3, in order?

<!-- answer -->

**7 races.**

1. **Races 1–5:** split into groups A–E and race each. Label finishers 1 (fastest) to 5, e.g. A1…A5. Positions 4 and 5 in every group are out.
2. **Race 6:** race A1, B1, C1, D1, E1. Say the order is A1 > B1 > C1 > D1 > E1.
   - A1 is the fastest overall.
   - Groups D and E are out completely (A1, B1 and C1 are all faster than D1 and E1).
   - C2 and C3 are out (A1, B1, C1 are faster).
   - B3 is out (A1, B1, B2 are faster).
3. **Race 7:** only **A2, A3, B1, B2, C1** can still be 2nd or 3rd. Race them; the top two are 2nd and 3rd overall.

## 5 pirates and 100 gold coins
@difficulty: hard
@tags: logic, game-theory, backward-induction
@asked: Microsoft
@hint: Work backwards, starting from when only 2 pirates (D and E) are left.
@hint: With 2 pirates, D needs 50% of the votes, which is just their own, so D takes all 100 and E gets 0.
@hint: Now step back to 3 pirates (C, D, E), then 4, then 5. Each time, buy the cheapest votes with 1 coin more than those pirates would get in the next round.
@frequency: high
@important: true

Five rational, greedy pirates (A, B, C, D, E, from most senior A to most junior E) must divide 100 gold coins. The most senior pirate proposes a split and everyone still alive votes, including the proposer. If at least 50% vote yes, it passes. Otherwise the proposer is thrown overboard and the next most senior pirate proposes.

Each pirate cares, in order, about: (1) staying alive, (2) getting the most gold, (3) throwing someone overboard if the gold is the same either way.

What should A propose to survive and keep the most gold?

<!-- answer -->

**A: 98, B: 0, C: 1, D: 0, E: 1.**

- **2 pirates (D, E):** D proposes D 100, E 0. D's own vote is 50%, so it passes.
- **3 pirates (C, D, E):** C needs 2 votes. E gets 0 if C dies, so C buys E with 1 coin: C 99, D 0, E 1.
- **4 pirates (B, C, D, E):** B needs 2 votes. D gets 0 if B dies, so B buys D with 1 coin: B 99, C 0, D 1, E 0.
- **5 pirates:** A needs 3 votes. C and E both get 0 if A dies, so A buys both with 1 coin each: **A 98, B 0, C 1, D 0, E 1**.

## 10 jars of pills, one contaminated
@difficulty: easy
@tags: logic, math
@asked: MakeMyTrip, ZS Associates
@hint: You don't have to weigh whole jars. You can take pills out and weigh them together.
@hint: Take a different number of pills from each jar so the extra weight works like an ID.
@frequency: high
@important: true

You have 10 jars of pills. In 9 jars every pill weighs 10 g. In 1 contaminated jar every pill weighs 11 g. You have a digital scale and can take only **one** measurement. How do you find the contaminated jar?

<!-- answer -->

Number the jars 1 to 10.

1. Take 1 pill from jar 1, 2 from jar 2, … 10 from jar 10.
2. Weigh all 1 + 2 + … + 10 = **55 pills** together.
3. If every pill were normal, they'd weigh 55 × 10 = **550 g**.
4. **Contaminated jar = measured weight − 550.** If the scale reads 554 g, it's jar 4.

## 8 balls, one heavier, fewest weighings
@difficulty: easy
@tags: logic, divide-and-conquer
@asked: Microsoft, Siemens, IBM
@hint: A balance has three outcomes per weighing: left heavier, right heavier, or equal.
@hint: Splitting 4 vs 4 wastes the "equal" outcome and needs 3 weighings. Split into three groups instead.
@frequency: high
@important: true

You have 8 identical-looking balls. Seven weigh the same and one is slightly heavier. You have a two-pan balance with no readout; it only shows which side is heavier or that they balance. What's the minimum number of weighings that guarantees finding the heavy ball?

<!-- answer -->

**2 weighings.**

Split the balls into groups of **3, 3 and 2**.

**Weighing 1:** the two groups of 3 against each other.
- **They balance:** the heavy ball is in the group of 2. Weighing 2: weigh those two against each other.
- **One side is heavier:** the heavy ball is in that group of 3. Weighing 2: weigh any 2 of those 3. If one is heavier, that's it; if they balance, it's the third one.

In general, n weighings can find the heavy ball among up to 3ⁿ balls.

## Two eggs and a 100-floor building
@difficulty: hard
@tags: math, optimisation, dp
@asked: VMware, Google, Microsoft
@hint: If the first egg breaks, the second egg has to check floors one by one from the last safe floor.
@hint: Make each jump one floor smaller than the last, so every path costs the same number of drops.
@frequency: high
@important: true

You have 2 identical eggs and a 100-floor building. You want the highest floor an egg can be dropped from without breaking, using the fewest drops in the worst case.

<!-- answer -->

**14 drops.**

Drop egg 1 from floor 14, then 27 (+13), 39 (+12), 50, 60, 69, 77, 84, 90, 95, 99, 100.

- If it breaks, go back to the last safe floor and walk up one floor at a time with egg 2.
- Every path takes at most 14 drops because each jump is one smaller than the last.
- Why 14: we need the smallest n with n(n+1)/2 ≥ 100. 13 × 14 / 2 = 91 is too small; 14 × 15 / 2 = 105 works.

The general version (k eggs, n floors) is a classic DP: with m moves and e eggs you can cover dp[m][e] = dp[m−1][e−1] + dp[m−1][e] + 1 floors.

## Measure 45 minutes with two uneven ropes
@difficulty: easy
@tags: logic
@asked: Wipro, IBM, TCS, MakeMyTrip, FAANG
@hint: Lighting a rope at both ends makes it burn out in half the time, however unevenly it burns.
@frequency: high
@important: true

You have two ropes that each take exactly 1 hour to burn, but they burn unevenly. How do you measure 45 minutes?

<!-- answer -->

- Light rope A at **both ends** and rope B at **one end**, at the same time.
- A burns out after **30 minutes**. B has 30 minutes left at that point.
- Light B's **other end**. It burns out in **15 more minutes**.
- 30 + 15 = **45 minutes**.

## Bridge and torch (1, 2, 5, 10 minutes)
@difficulty: medium
@tags: logic, greedy
@asked: Microsoft, Jumbotail, SAP
@hint: The obvious plan (the 1-minute person walks everyone across) takes 19 minutes.
@hint: Try sending the two slowest people across together.
@frequency: high
@important: true

Four people need to cross a bridge at night with one torch. At most two can cross at a time, and a pair walks at the slower person's speed. They take 1, 2, 5 and 10 minutes. What's the fastest everyone can get across?

<!-- answer -->

**17 minutes.**

| Step | Who crosses | Time | Total |
|---|---|---|---|
| 1 | 1 and 2 go over | 2 | 2 |
| 2 | 1 comes back | 1 | 3 |
| 3 | 5 and 10 go over | 10 | 13 |
| 4 | 2 comes back | 2 | 15 |
| 5 | 1 and 2 go over | 2 | 17 |

Pairing the two slowest means the 10-minute crossing also covers the 5.

Same puzzle in another form: a policeman (1 min) escorting three prisoners (2, 5, 10 min) with one torch. Also 17 minutes.

## 100 doors
@difficulty: medium
@tags: math, number-theory
@asked: UK university interviews
@hint: Door n gets toggled once for every divisor of n.
@hint: Which numbers have an odd number of divisors?
@frequency: high
@important: true

100 doors start closed. On pass 1 you toggle every door, on pass 2 every 2nd door, on pass 3 every 3rd, and so on up to pass 100. Which doors are open at the end?

<!-- answer -->

Divisors come in pairs (d and n/d), except when d = n/d, which only happens for **perfect squares**. Only squares get toggled an odd number of times, so the open doors are **1, 4, 9, 16, 25, 36, 49, 64, 81, 100**: 10 doors.

The 1,000-bulb version works the same way: the squares up to 31² = 961 stay on, so **31 bulbs**.

## Clock angle at 3:15
@difficulty: easy
@tags: math
@hint: The hour hand doesn't stay on the 3. It moves 0.5° every minute.
@frequency: medium

What is the angle between the hour and minute hands at 3:15?

<!-- answer -->

**7.5°.**

- Minute hand: 15 × 6° = **90°**.
- Hour hand: 3 × 30° + 15 × 0.5° = **97.5°**.
- Difference: **7.5°**.

General formula: |30H − 5.5M|, and use 360 minus that if it's over 180.

## 1000 wine bottles, one poisoned
@difficulty: medium
@tags: logic, binary
@asked: Google, Amazon
@hint: Write each bottle's number in binary.
@frequency: high
@important: true

One of 1000 wine bottles is poisoned, and the poison takes about 24 hours to show. What's the fewest number of testers you need to find the bottle in one day?

<!-- answer -->

**10 testers.**

- Number the bottles 0–999 and write each number in 10-bit binary (2¹⁰ = 1024 ≥ 1000).
- Tester i drinks from every bottle whose bit i is 1.
- After 24 hours, read who got sick as a binary number. That's the poisoned bottle.

Same idea with 10 lab rats and poisoned milk bottles: dead = 1, alive = 0.

## Two pairs of gloves, three surgeries
@difficulty: medium
@tags: deductive, lateral-thinking
@asked: Google, Yahoo
@hint: A glove has two surfaces, inside and outside, and gloves can be worn on top of each other.
@hint: Wear one glove inside the other for the first surgery.
@frequency: medium

A doctor has to operate on three patients in a row but only has 2 surgical gloves for the operating hand. All three patients have contagious blood-borne diseases, and so does the doctor. Nobody's fluids can touch anyone else. How can the doctor do all three surgeries safely?

<!-- answer -->

Call the gloves **A** and **B**.

1. **Surgery 1:** wear A, then B on top. A's inside touches the doctor; B's outside touches patient 1. A's outside and B's inside stay clean.
2. **Surgery 2:** take off B and operate with only A. A's outside (still clean) touches patient 2.
3. **Surgery 3:** turn B **inside out** and wear it over A. B's old outside (patient 1) now touches A's outside (patient 2), which is just glove against glove. B's old inside, still clean, touches patient 3.

No patient or doctor ever touches another person's fluids.

## 10 coins blindfolded
@difficulty: medium
@tags: deductive, math
@asked: Google, Yahoo
@hint: Split the coins 5 and 5. If pile 1 has x heads, how many heads does pile 2 have?
@hint: What happens to the heads count in a pile of 5 if you flip every coin in it?
@frequency: medium

You're blindfolded at a table with 10 coins: 5 heads and 5 tails. You can't feel which side is up. Split the coins into two piles (not necessarily the same size) so that both piles have the same number of heads.

<!-- answer -->

1. Take **any 5 coins** into pile A; the other 5 are pile B.
2. **Flip every coin in pile A.**

**Why it works:** say pile A started with x heads, so it has 5 − x tails. Pile B then has the other 5 − x heads. Flipping all of pile A turns its 5 − x tails into 5 − x heads, which matches pile B.

## Coin placing game on a table
@difficulty: medium
@tags: deductive, game-theory, symmetry
@asked: TCS, ElectrifAi
@hint: A rectangle (or a circle) is symmetric about its centre.
@hint: Once you hold the centre, every free spot has a mirror twin on the other side.
@frequency: medium

Two players take turns placing identical round coins flat on a rectangular table. Coins can't overlap and can't hang off the edge. Whoever can't make a legal move loses. If you go first, how do you always win?

<!-- answer -->

1. Put your **first coin exactly in the centre** of the table.
2. After that, **mirror every move** your opponent makes through the centre (rotate it 180°).

Since the table is symmetric and you already own the centre, whenever your opponent finds a free spot, the mirrored spot is guaranteed to be free too. You never run out of moves first. The same works on a round table.

## Breaking a chocolate bar into squares
@difficulty: easy
@tags: math, invariant
@asked: Amazon
@hint: How many pieces are there before any break, and how many at the end?
@hint: How much does one break change the number of pieces?
@frequency: medium

You have an M × N chocolate bar made of M × N small squares. You want to break it into all the individual 1 × 1 squares. Each move, you pick up one piece and break it along a straight line (no stacking). What is the minimum number of breaks?

<!-- answer -->

**M × N − 1 breaks**, whatever order you do them in.

Every break turns one piece into two, so the number of pieces goes up by exactly 1. You start with 1 piece and finish with M × N pieces, so it always takes M × N − 1 breaks.

## Four coins on a spinning table
@difficulty: hard
@tags: deductive, parity
@asked: Bloomberg
@hint: A square has two kinds of pairs: diagonal (opposite) coins and adjacent coins.
@hint: Spinning the table never changes whether the two coins on a diagonal match each other.
@frequency: medium

Four coins sit on the corners of a square table, some heads and some tails. You're blindfolded and wearing thick gloves, so you can't tell which side is up. Each turn you flip any 1 or 2 coins. If all four then show the same face, a bell rings and you win. If not, someone spins the table by 0°, 90°, 180° or 270°. Find a sequence of moves that is guaranteed to win.

<!-- answer -->

**Seven moves** (stop as soon as the bell rings):

1. Flip two **diagonal** coins.
2. Flip two **adjacent** coins.
3. Flip two **diagonal** coins.
4. Flip **one** coin.
5. Flip two **diagonal** coins.
6. Flip two **adjacent** coins.
7. Flip two **diagonal** coins.

**Why it works:**
- **2 heads, 2 tails in alternating order (H T H T):** flipping a diagonal makes them all the same, so step 1 wins.
- **2 and 2 as adjacent pairs (H H T T):** a diagonal flip keeps it in that shape. Flipping two adjacent coins (step 2) either wins or turns it into the alternating shape, which step 3 then wins.
- **3 and 1:** flipping two coins always keeps an odd count, so steps 1–3 can't win. Step 4 either wins or makes it 2 and 2, and steps 5–7 then solve it as above.

## Chameleons on an island
@difficulty: hard
@tags: math, invariant
@asked: Amazon
@hint: When two different colours meet, two counts go down by 1 and the third goes up by 2. What happens to the differences between counts?
@hint: Look at those differences modulo 3.
@frequency: medium

An island has 13 red, 15 green and 17 blue chameleons. When two chameleons of different colours meet, both change to the third colour (1 red + 1 green → 2 blue). Can all 45 chameleons end up the same colour?

<!-- answer -->

**No, it's impossible.**

- After any meeting, two counts change by −1 and one by +2. So the difference between any two counts changes by 0 or ±3.
- That means every difference, **taken modulo 3, never changes.**
- At the start: 15 − 13 = 2, 17 − 15 = 2, 17 − 13 = 4 ≡ 1. None of them is 0 (mod 3).
- If all 45 were one colour, the other two counts would both be 0, so their difference would be 0 (mod 3). That can never happen.

## Heaven and hell: two guards, one question
@difficulty: medium
@tags: deductive, logic
@asked: Amazon, Infosys
@hint: Build one question that passes through both guards, so the lie gets applied exactly once whichever guard you ask.
@hint: Ask one guard what the other guard would say.
@frequency: high
@important: true

Two identical doors lead to heaven and hell. One guard always tells the truth and the other always lies, but you don't know which is which. You can ask one guard one yes/no question. What do you ask to find heaven?

<!-- answer -->

Point at a door (say door 1) and ask either guard:

> "If I asked the other guard whether this door leads to heaven, what would they say?"

- If the answer is **"No"**, door 1 is heaven.
- If the answer is **"Yes"**, take door 2.

**Why:** either the truth-teller honestly reports the liar's lie, or the liar lies about the truth-teller's honest answer. Both ways the answer is flipped exactly once, so you always get the opposite of the truth.

## Three mislabelled jars
@difficulty: easy
@tags: deductive, logic
@asked: Google, Microsoft
@hint: Pick from the jar whose wrong label tells you the most.
@hint: The jar labelled "Apples & Oranges" can't be mixed, so it's all one fruit.
@frequency: high
@important: true

Three jars are labelled "Apples", "Oranges" and "Apples & Oranges", and every label is wrong. You can take one fruit from one jar without looking inside. How do you relabel all three correctly?

<!-- answer -->

Take a fruit from the jar labelled **"Apples & Oranges"**.

- Say it's an **apple**. That jar can't be mixed (its label is wrong), so it's **apples**.
- The jar labelled "Oranges" can't be oranges, and apples are taken, so it's **apples & oranges**.
- The jar labelled "Apples" is then **oranges**.

If you pull an orange, the same logic works the other way round.

## Cheryl's birthday
@difficulty: hard
@tags: deductive, logic
@asked: Facebook, WhatsApp, Singapore Math Olympiad
@hint: For Albert to be sure Bernard doesn't know, Albert's month can't contain a day that appears only once (18 or 19).
@hint: After that, Bernard knows, so his day can't be 14, which appears in both remaining months.
@frequency: medium

Albert and Bernard want to know Cheryl's birthday. She gives them 10 possible dates:

- May 15, 16, 19
- June 17, 18
- July 14, 16
- August 14, 15, 17

She tells Albert only the month and Bernard only the day. Then:

1. **Albert:** "I don't know when it is, but I know Bernard doesn't know either."
2. **Bernard:** "At first I didn't know, but now I do."
3. **Albert:** "Then I know too."

When is Cheryl's birthday?

<!-- answer -->

**July 16.**

1. Days 18 and 19 appear only once. If Albert had May or June, Bernard might have one of those and know straight away. Albert is sure Bernard doesn't, so the month is **July or August**.
2. Left: July 14, July 16, Aug 14, Aug 15, Aug 17. Bernard now knows, so his day isn't 14 (that's in both months). Left: **July 16, Aug 15, Aug 17**.
3. Albert now knows from the month alone. August would still leave two options, so it's **July 16**.

## The lion and the unicorn
@difficulty: medium
@tags: deductive, logic
@asked: The Access Group, TCS
@hint: "Yesterday was one of my lying days" is only possible when today is a truth day and yesterday a lying day, or the other way round.
@hint: Find those switch-over days for each animal and see which day they share.
@frequency: medium

The lion lies on Monday, Tuesday and Wednesday and tells the truth the rest of the week. The unicorn lies on Thursday, Friday and Saturday and tells the truth the rest of the week. One day:

- **Lion:** "Yesterday was one of my lying days."
- **Unicorn:** "Yesterday was one of my lying days too."

What day is it?

<!-- answer -->

**Thursday.**

- The lion can only say it on **Monday** (lying; Sunday was a truth day) or **Thursday** (true; Wednesday was a lying day).
- The unicorn can only say it on **Thursday** (lying; Wednesday was a truth day) or **Sunday** (true; Saturday was a lying day).
- The only day in both lists is **Thursday**.

## Farmer, wolf, goat and cabbage
@difficulty: easy
@tags: deductive, logic
@asked: Infosys
@hint: The goat is the problem: it can't be left with the wolf or the cabbage.
@hint: You're allowed to bring something back across.
@frequency: high
@important: true

A farmer has to take a wolf, a goat and a cabbage across a river. The boat holds the farmer and one item. Left alone, the wolf eats the goat and the goat eats the cabbage. How does he get everything across?

<!-- answer -->

1. Take the **goat** across. (Wolf and cabbage are safe together.)
2. Come back alone.
3. Take the **wolf** across, and **bring the goat back**.
4. Leave the goat, take the **cabbage** across. (Wolf and cabbage together again.)
5. Come back alone and take the **goat** across.

## Blind man and the mixed pills
@difficulty: easy
@tags: lateral-thinking
@asked: Mentor Graphics
@hint: You don't have to swallow whole pills.
@hint: What do you get if you take half of every pill?
@frequency: medium

A blind man must take exactly 1 red and 1 blue pill every day. He has 2 red and 2 blue pills, but spills them and mixes them up. They're identical in size, shape and weight. How does he make sure he takes exactly 1 red and 1 blue today, and the same tomorrow?

<!-- answer -->

Break **every pill in half**. Take one half of each of the 4 pills today: ½ + ½ red and ½ + ½ blue = **1 red + 1 blue**. Keep the other 4 halves for tomorrow.

## Measure 6 litres with 9L and 4L buckets
@difficulty: easy
@tags: math, logic
@asked: Microsoft
@hint: Fill the 9L bucket and pour off 4 litres twice. What's left?
@hint: Put that 1 litre in the 4L bucket, then top it up from a full 9L bucket.
@frequency: medium

You have unlimited water, a 9-litre bucket and a 4-litre bucket, neither marked. How do you measure exactly 6 litres?

<!-- answer -->

Shown as (9L, 4L):

1. Fill the 9L → (9, 0)
2. Fill the 4L from it, empty the 4L, and repeat → (1, 0)
3. Pour the 1 litre into the 4L → (0, 1)
4. Fill the 9L → (9, 1)
5. Top up the 4L, which takes 3 litres → **(6, 4)**. The 9L bucket has 6 litres.

## Three logicians and the hats
@difficulty: medium
@tags: deductive, logic
@asked: Microsoft
@hint: There are only 2 blue hats.
@hint: If B and C were both blue, A would know immediately.
@frequency: medium

Three logicians, A, B and C, each get a hat from a bag of 3 red and 2 blue hats. Each can see the other two hats but not their own. A is asked if they know their colour and says "No". Then B says "No". Then C immediately says "Yes". What colour is C's hat, and how does C know?

<!-- answer -->

**Red.**

- If B and C were both blue, A would know they're red (there are only 2 blues). A said no, so **B and C aren't both blue**.
- B knows that too. If C were blue, B would know they're red. B said no, so **C is not blue**.
- C follows the same reasoning and knows their hat is **red**, without even looking at anyone.

## Family of seven: how is R related to M?
@difficulty: medium
@tags: deductive, relations
@asked: TCS
@hint: Find both married couples first. N is married to M, and P's husband is a lawyer.
@hint: M is a professor, so P's husband isn't M.
@frequency: low

A family of seven (L, M, N, O, P, Q, R) has exactly two married couples.

- P is a housewife and her husband is a lawyer.
- N is the wife of M.
- L is an engineer and the granddaughter of R.
- O is the father-in-law of N and the father of M, who is a professor.
- Q is the brother of L and the son of M.

How is R related to M?

<!-- answer -->

**R is M's parent-in-law (N's father or mother).**

- L and Q are M and N's children, so L's grandparents are M's parents and N's parents.
- The two couples are **M and N**, and **P with a lawyer husband**. M is a professor, so P's husband is O or R.
- R can't be M's mother. O is M's father, so that would make O and R a couple as well, and P would have no husband. That's three couples.
- So R must be on N's side of the family: **M's father-in-law or mother-in-law**. If R is the lawyer married to P, R is the father-in-law.

(Some answer keys say "mother", but that breaks the two-couples rule.)

## Circle of lights
@difficulty: medium
@tags: math, parity
@asked: Microsoft, Bloomberg
@hint: Each switch flips 3 bulbs. If you press every switch once, how many times does each bulb get flipped?
@frequency: low

N bulbs sit in a circle, all off. Pressing switch i flips bulb i and its two neighbours. For which N can you turn all the bulbs on?

<!-- answer -->

**Every N ≥ 3.** Press **every switch once**. Each bulb is flipped by its own switch and both neighbours' switches, 3 times in total. That's odd, so every bulb ends up on.

## 9 students and red or black hats
@difficulty: hard
@tags: deductive, probability
@asked: Google
@hint: Whatever the strategy, each person is right half the time on average. What does that say about guaranteeing 5?
@hint: Pair people up so that exactly one person in each pair is right.
@frequency: low

Nine students sit in a circle wearing random red or black hats. Each sees everyone's hat except their own. On a signal, everyone guesses their own colour at the same time. Can they plan a strategy that guarantees at least 5 correct guesses?

<!-- answer -->

**No. The best guarantee is 4.**

- **Why 5 is impossible:** each person's own hat is a coin flip they can't see, so any strategy is right 50% of the time per person. The average over all hat combinations is 4.5. If at least 5 were guaranteed every time, the average would be at least 5.
- **How to guarantee 4:** split 8 students into 4 pairs. In each pair, one guesses **the same** colour as their partner's hat and the other guesses **the opposite**. If the pair's hats match, the "same" guesser is right; if they differ, the "opposite" guesser is right. That's exactly one correct per pair, so 4 in total. The ninth student guesses anything.

## Split 8 litres into 4 and 4
@difficulty: medium
@tags: math, logic
@asked: Microsoft
@hint: Write the state as (8L, 5L, 3L), starting at (8, 0, 0).
@hint: It takes 7 pours to reach (4, 4, 0).
@frequency: medium

You have a full 8-litre jug and empty 5-litre and 3-litre jugs. How do you split the water into two equal 4-litre portions?

<!-- answer -->

As (8L, 5L, 3L):

1. 8 → 5: (3, 5, 0)
2. 5 → 3: (3, 2, 3)
3. 3 → 8: (6, 2, 0)
4. 5 → 3: (6, 0, 2)
5. 8 → 5: (1, 5, 2)
6. 5 → 3, which takes 1 litre: (1, 4, 3)
7. 3 → 8: **(4, 4, 0)**

## Do two people have the same number of hairs?
@difficulty: easy
@tags: math, pigeonhole
@asked: OPPO, Inflame
@hint: Compare the most hairs a head can have with the number of people.
@hint: Pigeonhole principle.
@frequency: medium

Is it guaranteed that at least two people on Earth (or in a big city like Mumbai) have exactly the same number of hairs on their heads?

<!-- answer -->

**Yes, by the pigeonhole principle.**

A head has at most around 500,000 hairs. Hair counts can only be 0, 1, 2, … up to about 500,000, which is about 500,001 different values. A city of millions (or 8 billion people worldwide) has far more people than that, so many people must share the same count.

## 12 balls, one odd (heavier or lighter), 3 weighings
@difficulty: hard
@tags: deductive, divide-and-conquer
@asked: IBM
@hint: Weigh 4 against 4 first, keeping 4 aside.
@hint: If they tip, move some balls across pans and swap in known-normal ones for the second weighing.
@frequency: high
@important: true

You have 12 identical-looking balls. Eleven weigh the same and one is odd, either heavier or lighter, and you don't know which. With a two-pan balance, find the odd ball **and** whether it's heavy or light, in 3 weighings.

<!-- answer -->

**Weighing 1:** 1 2 3 4 vs 5 6 7 8.

**If they balance**, the odd ball is in 9–12, and 1–8 are all normal.
- **Weighing 2:** 9 10 11 vs 1 2 3.
  - Balanced → it's **12**. Weighing 3: 12 vs 1 shows heavy or light.
  - 9 10 11 heavier → one of them is heavy. Weighing 3: 9 vs 10. The heavier one is it; if equal, it's 11. (If 9 10 11 was lighter, do the same looking for the lighter one.)

**If 1 2 3 4 is heavier** (the case where it's lighter is the mirror image), the odd ball is one of: 1–4 heavy, or 5–8 light. Ball 9 is normal.
- **Weighing 2:** 1 2 5 vs 3 6 9.
  - Balanced → 4 heavy, 7 light or 8 light. Weighing 3: 7 vs 8. The lighter one is it; if equal, **4 is heavy**.
  - Left heavier → 1 heavy, 2 heavy or 6 light. Weighing 3: 1 vs 2. The heavier one is it; if equal, **6 is light**.
  - Right heavier → 3 heavy or 5 light. Weighing 3: 3 vs 9. If 3 is heavier, **3 is heavy**; if equal, **5 is light**.

## Ages of three daughters
@difficulty: medium
@tags: math, deductive
@asked: Google, Microsoft
@hint: List every set of three ages whose product is 36, with their sums.
@hint: The house number wasn't enough, so two sets must share the same sum.
@frequency: high
@important: true

A census taker is told: "I have three daughters. The product of their ages is 36, and their sum is the house number across the street." He looks at the house and says he still can't tell. She adds: "My oldest daughter loves chocolate." Now he knows. What are their ages?

<!-- answer -->

**9, 2 and 2.**

| Ages | Sum |
|---|---|
| 1, 1, 36 | 38 |
| 1, 2, 18 | 21 |
| 1, 3, 12 | 16 |
| 1, 4, 9 | 14 |
| **1, 6, 6** | **13** |
| **2, 2, 9** | **13** |
| 2, 3, 6 | 11 |
| 3, 3, 4 | 10 |

Only the sum 13 appears twice, so the house number was 13. "My oldest" means there's a single oldest, which rules out 1, 6, 6 (twins at the top). That leaves **2, 2, 9**.

## The bee between two trains
@difficulty: easy
@tags: math
@asked: Yahoo
@hint: Don't add up the bee's trips one by one.
@hint: Work out how long until the trains meet.
@frequency: medium

Two trains 100 km apart head towards each other on the same track at 50 km/h each. A bee starts at train A and flies to train B at 80 km/h, turns round instantly, flies back, and keeps going until the trains collide. How far does the bee fly?

<!-- answer -->

**80 km.** The trains close at 50 + 50 = 100 km/h, so they meet after 100 / 100 = **1 hour**. The bee flies the whole hour at 80 km/h, so it covers **80 km**.

## Paths across a 6 × 6 grid
@difficulty: easy
@tags: math, combinatorics
@asked: Amazon, Zoho
@hint: Every path has the same number of right moves and down moves.
@hint: You only choose which of the moves are the "right" ones.
@frequency: medium

On a grid of 6 × 6 squares, you start at the top-left corner and can only move right or down along the lines. How many different paths reach the bottom-right corner?

<!-- answer -->

**924.**

Every path is 6 rights and 6 downs, 12 moves in all. You just pick which 6 of the 12 are rights: C(12, 6) = 12! / (6! × 6!) = **924**.

(If "6 × 6" means 6 × 6 dots, i.e. 5 × 5 squares, it's C(10, 5) = 252.)

## Arrange balls to maximise the chance of white
@difficulty: medium
@tags: math, probability
@asked: Amazon, Google, Microsoft, JPMorgan
@hint: You can make one jar a guaranteed white.
@hint: Put as few balls as possible in that jar.
@frequency: medium

You have 50 white and 50 black balls and two jars. Put all the balls in the jars (neither empty). Someone picks a jar at random and draws one ball. How do you arrange them to give the best chance of drawing white? (Same puzzle with 50 red and 50 blue marbles.)

<!-- answer -->

Put **1 white ball in jar 1**, and the other 49 white + 50 black in jar 2.

P(white) = ½ × 1 + ½ × 49/99 = 148/198 ≈ **74.7%**.

## Measure 9 minutes with 4- and 7-minute hourglasses
@difficulty: medium
@tags: math, logic
@asked: Bank of America, Yahoo
@hint: Start both at the same time and flip each one the moment it runs out.
@hint: At 8 minutes, look at how much sand has gone through the 7-minute glass since you last flipped it.
@frequency: medium

You have a 4-minute and a 7-minute hourglass. How do you measure exactly 9 minutes?

<!-- answer -->

- **t = 0:** start both.
- **t = 4:** the 4-minute glass runs out. Flip it. (The 7-minute glass has 3 minutes left.)
- **t = 7:** the 7-minute glass runs out. Flip it. (The 4-minute glass has 1 minute left.)
- **t = 8:** the 4-minute glass runs out. The 7-minute glass has had 1 minute of sand go through. **Flip it back**, and that 1 minute runs out at **t = 9**.

## A country where everyone wants a boy
@difficulty: medium
@tags: math, probability
@asked: Google, Goldman Sachs
@hint: Each birth is still a 50/50 coin flip, whatever the families decide.
@frequency: high
@important: true

In a country, every family keeps having children until they get a boy, then stops. Boys and girls are equally likely. What's the long-run ratio of boys to girls?

<!-- answer -->

**1 : 1.**

Stopping rules don't change the odds of any single birth. Every birth is 50/50, so half of all babies born are boys. To check: each family has exactly 1 boy, and the expected number of girls is 0 × ½ + 1 × ¼ + 2 × ⅛ + … = **1**.

## Five tyres, four wheels
@difficulty: easy
@tags: math
@asked: MakeMyTrip
@hint: Count the total tyre-kilometres you have.
@hint: The car uses 4 tyre-km for every km it drives.
@frequency: medium

A car has 4 tyres on and 1 spare. Each tyre lasts 20,000 km. By rotating tyres, how far can the car go?

<!-- answer -->

**25,000 km.**

Total tyre life is 5 × 20,000 = 100,000 tyre-km, and the car uses 4 per km, so 100,000 / 4 = **25,000 km**. Swap a different tyre out every 5,000 km so each one rests for 5,000 km and runs for 20,000.

## Chocolates for wrappers
@difficulty: easy
@tags: math
@asked: Infosys, MakeMyTrip
@hint: Keep exchanging, and don't forget the wrappers from the free chocolates.
@frequency: medium

You have ₹15. A chocolate costs ₹1, and the shop gives one free chocolate for every 3 wrappers. How many chocolates can you eat?

<!-- answer -->

**22.**

1. Buy 15 → 15 wrappers.
2. 15 wrappers → 5 chocolates → 5 wrappers.
3. 3 wrappers → 1 chocolate → 2 + 1 = 3 wrappers.
4. 3 wrappers → 1 chocolate → 1 wrapper left.

15 + 5 + 1 + 1 = **22**. (Shortcut: N + ⌊(N − 1) / (W − 1)⌋ = 15 + 7.)

## Halve a cake with a piece missing
@difficulty: medium
@tags: arrangement, geometry
@asked: Alcatel-Lucent, Cognizant, SAP
@hint: Any straight line through the centre of a rectangle cuts it into two equal halves.
@hint: The missing piece is a rectangle too.
@frequency: medium

Someone has cut a rectangular piece, of any size and angle, out of a rectangular cake. With one straight cut, how do you split what's left into two equal halves?

<!-- answer -->

Cut along the line through **the centre of the whole cake** and **the centre of the missing piece** (find each centre where its diagonals cross). That line halves the full cake and also halves the hole, so what's left is split equally.

## Boy or girl: two children
@difficulty: medium
@tags: math, probability
@asked: Amazon
@hint: Write out the four equally likely families: BB, BG, GB, GG.
@hint: Cross out the ones each statement rules out.
@frequency: medium

A family has two children.

- **A:** at least one is a boy. What's the chance both are boys?
- **B:** the older one is a boy. What's the chance both are boys?

<!-- answer -->

- **A: 1/3.** Removing GG leaves BB, BG, GB, and only BB has two boys.
- **B: 1/2.** The older is a boy, which leaves BB and BG.

## Average salary without revealing salaries
@difficulty: easy
@tags: math, lateral-thinking
@asked: Infosys, Bloomberg
@hint: Let the first person hide their salary behind a random number.
@frequency: medium

Three (or N) colleagues want their average salary, but nobody wants anyone to learn their own salary, and there's no one they all trust. How do they do it?

<!-- answer -->

1. Person 1 picks a secret random number R and passes **S1 + R** to person 2.
2. Person 2 adds their salary and passes **S1 + R + S2** on, and so on round the group.
3. The last person passes the total back to person 1.
4. Person 1 subtracts R and divides by N to get the **average**.

Everyone only ever sees a number with R mixed in, so no single salary is revealed.

## Maximum runs by one batsman in an ODI
@difficulty: medium
@tags: math, lateral-thinking
@asked: FAANG
@hint: He needs to stay on strike for the next over.
@hint: On the very last ball there's no next over.
@frequency: low

In a 50-over match with 6-ball overs and no extras, what's the most runs one batsman can score?

<!-- answer -->

**1,653.**

- Overs 1–49: five sixes, then **3 runs off the last ball** to keep the strike: 30 + 3 = 33 per over, so 49 × 33 = **1,617**.
- Over 50: six sixes = **36**.
- 1,617 + 36 = **1,653**.

## Work together, one leaves early
@difficulty: easy
@tags: math, work-rate
@asked: Reflexis Systems
@hint: Say it takes T days. A works T − 2 days and B works all T.
@frequency: low

A can finish a job in 10 days and B in 15. They start together, but A leaves 2 days before the job is done. How long does the job take?

<!-- answer -->

**7.2 days.**

(T − 2)/10 + T/15 = 1 → 3(T − 2) + 2T = 30 → 5T = 36 → T = **7.2**.

## Find the missing number from 1 to N
@difficulty: easy
@tags: math, dsa
@asked: Philips
@hint: You know what the full sum should be.
@hint: XOR avoids overflow.
@frequency: medium

A spreadsheet has the numbers 1 to N in random order, but one row was deleted. How do you find the missing number in O(N) time and O(1) space?

<!-- answer -->

- **Sum:** missing = N(N + 1)/2 − (sum of the rows).
- **XOR (no overflow):** XOR every number from 1 to N together with every value in the sheet. Matching pairs cancel (x ^ x = 0), leaving the missing number.

## Man in a well
@difficulty: easy
@tags: math, trick
@asked: American Express, TCS
@hint: On the day he reaches the top, he climbs out and doesn't slip back.
@frequency: medium

A man is at the bottom of a 30 m well. Each day he climbs 3 m, and each night he slips back 2 m. On which day does he get out?

<!-- answer -->

**Day 28.** He gains 1 m per day and night, so after 27 days he's at 27 m. On day 28 he climbs 3 m to reach 30 m and gets out before night.

## 4 triangles from 6 matchsticks
@difficulty: easy
@tags: arrangement, lateral-thinking
@asked: Google
@hint: You don't have to stay flat on the table.
@frequency: low

Using 6 matchsticks, each a full side of a triangle, with no breaking or overlapping, make 4 equilateral triangles.

<!-- answer -->

Build a **tetrahedron** (a triangular pyramid). Three sticks make the base triangle, and the other three meet at a point above it. That gives 4 equilateral faces.

On a flat table it can't be done. Six sticks give at most 2 triangles, and even 3 triangles in a row need 7 sticks.

## Most pieces from 6 straight cuts of a pizza
@difficulty: easy
@tags: math
@asked: TCS
@hint: The nth cut adds at most n new pieces, if it crosses every earlier cut inside the circle.
@frequency: medium

What's the most pieces you can cut a round pizza into with 6 straight cuts, without moving the pieces?

<!-- answer -->

**22.** With n cuts the most is n(n + 1)/2 + 1 (the "lazy caterer" numbers): 6 × 7 / 2 + 1 = **22**.

## Paying with a 7-link gold chain
@difficulty: easy
@tags: math, binary
@asked: Cognizant
@hint: Cutting one link gives you three pieces: that open link and the two parts on either side.
@hint: Aim for pieces of 1, 2 and 4.
@frequency: medium

You have a chain of 7 gold links and stay 7 nights at an inn, paying 1 link a night (you can get change back). What's the fewest links you need to cut?

<!-- answer -->

**One cut**, on the **3rd link**. That gives pieces of **1** (the open link), **2** and **4**, and with change you can pay any amount from 1 to 7, just like the gold bar puzzle.

## The fake ₹200 note
@difficulty: easy
@tags: math, trick
@asked: Persistent Systems
@hint: The neighbour gave ₹200 and got ₹200 back.
@hint: Count what the customer walked away with.
@frequency: medium

A woman buys ₹150 of goods and pays with a ₹200 note. The shopkeeper has no change, so he changes the note at the shop next door, keeps ₹150 and gives her ₹50. Later the neighbour finds the note is fake, and the shopkeeper pays them ₹200 in real money. How much did the shopkeeper lose?

<!-- answer -->

**₹200**: ₹150 of goods plus ₹50 cash.

The neighbour's side cancels out (they gave ₹200 and got ₹200 back). The shopkeeper's loss is exactly what the woman took away for free.

## Swap the knights on a 3 × 3 board
@difficulty: hard
@tags: arrangement, graph
@asked: Amazon, Google
@hint: No knight can ever reach the centre square of a 3 × 3 board.
@hint: The 8 outer squares form a single loop of knight moves.
@frequency: low

On a 3 × 3 board, two white knights are in the top corners and two black knights in the bottom corners. Using normal knight moves, and never putting two knights on one square, swap the white and black knights. What's the fewest moves?

<!-- answer -->

**16 moves.**

Number the outer squares clockwise from the top-left: 1 TL, 2 TM, 3 TR, 4 MR, 5 BR, 6 BM, 7 BL, 8 ML. The knight moves link them in one loop: **1 → 6 → 3 → 8 → 5 → 2 → 7 → 4 → 1**.

On that loop the knights sit at every other square and can't jump over each other. So all four have to travel round the loop in the same direction, 4 steps each, to reach the opposite corners: 4 × 4 = **16**.

## Nine dots, four lines
@difficulty: easy
@tags: lateral-thinking, arrangement
@asked: TCS
@hint: Nobody said the lines have to stay inside the square of dots.
@frequency: medium

Nine dots form a 3 × 3 grid. Join all nine with 4 straight lines without lifting your pen or going back over a line.

<!-- answer -->

Label the dots by (row, column), with (1, 1) at the top left.

1. From (1, 1) go diagonally down through (2, 2) to (3, 3).
2. Go straight up through (2, 3) and (1, 3), and carry on one step **past the grid** to (0, 3).
3. Go diagonally down-left through (1, 2) and (2, 1), and carry on **past the grid** to (3, 0).
4. Go right along the bottom through (3, 1) and (3, 2).

This is where "think outside the box" comes from.

## 100 cows and 100 litres
@difficulty: easy
@tags: math, trick
@asked: ZS Associates
@hint: First work out how much milk all 100 cows give per day.
@frequency: medium

If 100 cows give 100 litres of milk in 100 days, how many days does 1 cow take to give 1 litre?

<!-- answer -->

**100 days.** 100 cows give 1 litre a day together, so one cow gives 1/100 litre a day and needs 100 days for a litre.

## South, east, north and back where you started
@difficulty: hard
@tags: lateral-thinking, geometry
@asked: Microsoft
@hint: Near the South Pole, the circles of latitude are tiny.
@hint: If a circle around the pole is exactly 1 mile round, walking 1 mile east takes you all the way round it.
@frequency: low

You walk 1 mile south, then 1 mile east, then 1 mile north, and you're back where you started. Apart from the North Pole, where could you have started?

<!-- answer -->

**Infinitely many places near the South Pole.**

Start **1 mile north** of a circle around the South Pole whose circumference is **1 mile**, or 1/2, 1/3, … of a mile.

- Walking 1 mile south puts you on that circle.
- Walking 1 mile east takes you round the pole 1, 2, 3, … whole times, back to the same spot.
- Walking 1 mile north brings you back to the start.

## Temple donations: how much did he start with?
@difficulty: easy
@tags: math
@asked: IAS interview
@hint: Work backwards from ₹0.
@frequency: low

A man visits 3 temples. Before each temple his money doubles, and inside each one he donates ₹100. After the third temple he has ₹0. How much did he start with?

<!-- answer -->

**₹87.50.** Working backwards:

- Temple 3: he had 0 + 100 = 100 after doubling, so **50** before.
- Temple 2: 50 + 100 = 150, so **75** before.
- Temple 1: 75 + 100 = 175, so **87.50** before.

## Two creepers round a tree
@difficulty: hard
@tags: math, geometry
@asked: Adobe, Google, Microsoft
@hint: Unroll the trunk into a flat rectangle.
@hint: Each creeper becomes a set of straight diagonal lines.
@frequency: low

A tree trunk is 10 m tall with a 3 m circumference. One creeper winds round it 4 times from bottom to top, and another winds round 3 times. Both start at the same point at the bottom. How many times do they cross, not counting the start and end?

<!-- answer -->

- **Opposite directions: 6 crossings.** At height fraction t, one has turned 4t and the other −3t, so they meet when 7t is a whole number: t = 1/7, 2/7, …, 6/7.
- **Same direction: 0 crossings.** They'd need 4t − 3t = t to be a whole number, which only happens at the start and end.

## Legs in the palace
@difficulty: easy
@tags: math
@asked: UnitedLex
@hint: Work out the powers of 7 for each level, then multiply people by 2 legs and cats by 4.
@frequency: low

A palace has 7 rooms. Each room has 7 mothers, each mother has 7 children, and each child has 7 cats. How many legs are there? (People have 2 legs, cats 4.)

<!-- answer -->

- Mothers: 7 × 7 = 49 → 98 legs
- Children: 49 × 7 = 343 → 686 legs
- Cats: 343 × 7 = 2,401 → 9,604 legs

Total: **10,388 legs.** (If each cat also has 7 kittens, add 16,807 × 4 = 67,228, for 77,616.)

## Calendar from two dice
@difficulty: medium
@tags: arrangement, lateral-thinking
@asked: Microsoft
@hint: 11 and 22 need a 1 and a 2 on both dice, and 01–09 need a 0 on both dice.
@hint: That leaves 6 faces for 3–9, which is 7 digits. One digit can do double duty.
@frequency: low

Two blank cubes are used as a desk calendar showing 01 to 31. What digit goes on each of the 12 faces?

<!-- answer -->

- **Die 1:** 0, 1, 2, 3, 4, 5
- **Die 2:** 0, 1, 2, 6, 7, 8

Turn the **6 upside down to make a 9.**

## Next palindrome on the odometer
@difficulty: easy
@tags: math
@asked: Amazon
@hint: Find the smallest palindrome above 72927.
@frequency: low

A car's odometer shows 72927, a palindrome. After 2 hours of steady driving it shows the next palindrome. How fast was the car going?

<!-- answer -->

**55 km/h.** The next palindrome is **73037**. 73037 − 72927 = 110 km in 2 hours.

## 10 balls in 5 lines of 4
@difficulty: medium
@tags: arrangement, geometry
@asked: Publicis Sapient
@hint: 5 lines × 4 balls needs 20 places, but there are only 10 balls. So every ball sits where two lines cross.
@hint: Which shape is made of 5 straight lines crossing at 10 points?
@frequency: low

Place 10 balls so they form 5 straight lines with exactly 4 balls on each.

<!-- answer -->

Put the balls on the **10 crossing points of a five-pointed star**: the 5 outer tips and the 5 inner corners. Each of the star's 5 lines runs through 2 tips and 2 inner corners, so it has 4 balls.

## 8 equal pieces of cake with 3 cuts
@difficulty: easy
@tags: arrangement, lateral-thinking
@asked: Adobe, CitiusTech, Cognizant, BlackRock
@hint: Two vertical cuts give 4 quarters.
@hint: The third cut doesn't have to be vertical.
@frequency: medium

How do you cut a round cake into 8 equal pieces with 3 straight cuts?

<!-- answer -->

1. Cut down through the middle → 2 halves.
2. Cut down through the middle at right angles → 4 quarters.
3. Cut **horizontally** through the middle of the cake's height → **8 pieces**.

## Chessboard with two corners removed
@difficulty: medium
@tags: arrangement, parity
@asked: Google, JPMorgan
@hint: What colour are two opposite corners of a chessboard?
@hint: Every domino covers one black and one white square.
@frequency: medium

Two diagonally opposite corners are cut off an 8 × 8 chessboard, leaving 62 squares. Can 31 dominoes (each 2 × 1) cover them exactly?

<!-- answer -->

**No.**

- A chessboard has 32 white and 32 black squares.
- Opposite corners are the **same colour**, so removing them leaves 30 of one colour and 32 of the other.
- Every domino covers exactly one of each colour, so 31 dominoes would need 31 of each. Impossible.

## Three ants on a triangle
@difficulty: easy
@tags: math, probability
@asked: Intuit, ZS Associates, EXL
@hint: Each ant has 2 choices, so 2³ = 8 combinations.
@hint: No ants meet only if they all go the same way round.
@frequency: medium

Three ants sit at the corners of an equilateral triangle. Each picks one of its two edges at random and walks along it at the same speed. What's the chance no two ants meet?

<!-- answer -->

**1/4.** There are 8 equally likely combinations. Only all clockwise or all anticlockwise avoid a meeting: 2/8 = **1/4**.

## The man and the lift
@difficulty: easy
@tags: lateral-thinking
@asked: FAANG
@hint: It isn't for exercise, or he'd walk on rainy days too.
@hint: What does he carry only on rainy days?
@frequency: medium

A man lives on the 10th floor. Every morning he takes the lift down to the ground floor. In the evening he takes the lift to the 7th floor and walks the last 3 floors, except on rainy days, when he rides all the way to the 10th. Why?

<!-- answer -->

**He's too short to reach the 10th-floor button.** He can reach up to the 7 button. On rainy days he has an **umbrella** and uses it to press 10.

## The last ball in the bag
@difficulty: medium
@tags: math, invariant, parity
@asked: Times Internet, EXL
@hint: Track only the number of red balls.
@hint: How does the red count change in each possible draw?
@frequency: low

A bag has 20 blue and 13 red balls. Each turn you take out 2 balls:

- **Same colour:** throw both away and put in 1 blue.
- **Different colours:** throw the blue away and put the red back.

After 32 turns, one ball is left. What colour is it?

<!-- answer -->

**Red.**

- Two blues: red count changes by 0.
- Two reds: both thrown away, red count changes by −2.
- One of each: the red goes back, change 0.

The number of reds always stays **odd** (it starts at 13), so it can never reach 0. The last ball is red.

## Josephus: 100 people in a circle
@difficulty: hard
@tags: math, recursion
@asked: IgniWorld
@hint: Write 100 as a power of 2 plus a remainder: 100 = 64 + 36.
@hint: With a power of 2 left in the circle, whoever is holding the sword at that moment survives.
@frequency: medium

100 people stand in a circle, numbered 1 to 100. Person 1 has a sword, kills person 2 and passes it to person 3, who kills 4 and passes it to 5, and so on round the circle until one person is left. Who survives?

<!-- answer -->

**Person 73.**

Write N = 2ᵐ + L, where 2ᵐ is the largest power of 2 not above N. The survivor is **2L + 1**. For N = 100: 100 = 64 + 36, so the survivor is 2 × 36 + 1 = **73**.

Why: after L people are killed, 2ᵐ people remain and the sword is with person 2L + 1. When the circle is a power of 2, the person holding the sword always survives.
