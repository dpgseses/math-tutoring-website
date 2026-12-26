# Math Learning · V3

Made by Sophia · // iykyk

The original filenames and local progress key are retained for compatibility. Keep the same location and browser profile when updating. The daily challenge uses the same five stretch problems for everyone each day. Its set rotates over 84 days. The flower duck celebrates correct answers, gives gentle encouragement after misses and dances at the end of the daily challenge. Reduce motion in settings to keep expressions without bouncing.

In practice, use the bottom-right Cheat sheet arrow for a quick explanation and example. Opening it counts as help. Ink, Blue, Red and Erase apply to your next stroke. Erase works on drawings and leaves the grid intact.
Open MathCove.html in a modern browser. The offline version needs no account, installation or network. Progress is kept in local browser storage for this page. Keep the file in the same location. Private browsing, moving the file or clearing browser data can lose progress. Use a separate browser profile per learner. Local server and offline progress are separate.

## Dress-up
Tap, click or stroke the corner duck. Dress-up lets you choose a nickname, change the flower for free and preview nine items. Wear one accessory, hat and pair of boots at a time. Tap the balance to return to the shop. Resume returns to a paused question.

The first correct answer earns 5 points. Each additional consecutive correct answer earns 10. A wrong answer or giving up resets the streak without subtracting points. Retrying successfully earns 5. Invalid input has no effect. Purchases are the only deductions. Points, equipment and streak persist across sessions. Earlier versions used participation stars, which are kept separate from the new balance. Points start at zero. No real money, accounts or online services are involved.

The original painting is embedded from flower-duck.png. wardrobe.js contains the inline SVG accessories, reactions and shop. Test with node test.cjs after rebuilding.

## Python
Run python3 build.py in this directory to regenerate the standalone page. Python 3.9+ with UTF-8 and the standard library is sufficient. The Python generator builds three pools per topic. app.js handles interaction, marking and scheduling on the device. Run node test.cjs with Node 20+ to exercise the generated script with an in-memory DOM stub. This does not test visual layout, audio, pointer handling or external services.

Optional: python3 serve.py serves the generated page on http://127.0.0.1:8765/ only.

## Learning
Choose Grade 4 or 5 and check topics. Progressive promotes after three unassisted first tries, holds after a second-try success and steps down after a miss. Some topics have limited variations. Placement estimates a starting level using one item per selected skill. First-try accuracy includes hints, but mastery requires at least six first-try successes, 80% accuracy and independent successes across two sessions. Review due skills in My progress. A missed item clears after three unassisted successes in its topic. Test mode saves explanations for results. The dashboard retains the most recent 3000 question logs and 150 mistakes.

Keyboard shortcuts in practice include ? for a hint, P for scratchpad, right arrow to advance after feedback and Enter to submit a short answer. The spacing option uses Verdana with expanded spacing.

## Scope
Selected skills based on Ontario Mathematics (2020), grades 4 and 5. The short codes on cards identify broad expectation groups, not individual expectations or Ministry approval. Includes prerequisite practice. B1 number sense, B2 operations, C1 patterns, C2 equations, C3 coding, C4 modelling, D1 data, D2 probability, E1 geometry, E2 measurement and F1 money. Confidence prompts and retry encouragement support reflection. This is supplementary practice, not full curriculum coverage. Some topics share exercises between grades.
https://www.ontario.ca/page/math-curriculum-grades-1-8
https://www.dcp.edu.gov.on.ca/en/curriculum/elementary-mathematics
