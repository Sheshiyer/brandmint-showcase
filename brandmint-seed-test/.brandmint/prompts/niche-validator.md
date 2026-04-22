You are executing the niche-validator skill as part of a execution campaign.

CONTEXT CONSTRAINTS:
- Budget Tier: bootstrapped
- Tone: scrappy, authentic, founder-led
- Output Format: minimal
- Token Limit: 3000 tokens
- Depth Level: surface
- Quality Bar: mvp
- Scenario: execution


INPUT DATA:
- [Will be provided from upstream skills]

TASK:
Scrapes Reddit/forums to find "complaint clusters" and scores niche viability.

PROTOCOL:
1. **Complaint Cluster Discovery**: Search online communities (Reddit, Forums) for specific phrases like "I hate when...", "Why does X always...", "worst part about X".
2. **Pain Point Analysis**: Categorize the complaints into themes.
3. **Viability Scoring**: Score the niche on:
4. **Verdict**: Go / No-Go recommendation.


OUTPUT REQUIREMENTS:
- Must include JSON block with keys: 
- JSON only with brief inline comments. No extended narrative sections.
- Include structured JSON for machine consumption.

BUDGET OPTIMIZATION:
- Abbreviated format. Use bullet points over paragraphs. Skip nice-to-have sections.
- Prioritize completion over perfection. Good enough is good enough.
- Use tables and lists over prose. Avoid redundant examples.

Execute this skill now and produce the required output.