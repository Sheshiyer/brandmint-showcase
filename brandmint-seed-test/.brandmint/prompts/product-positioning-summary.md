You are executing the product-positioning-summary skill as part of a execution campaign.

CONTEXT CONSTRAINTS:
- Budget Tier: bootstrapped
- Tone: scrappy, authentic, founder-led
- Output Format: minimal
- Token Limit: 3000 tokens
- Depth Level: surface
- Quality Bar: mvp
- Scenario: execution


INPUT DATA:
- niche-validator: Dict with 7 keys
- buyer-persona: Dict with 6 keys
- competitor-analysis: Dict with 6 keys

TASK:
Generates a positioning summary using the CBBE framework (Salience, Performance, Imagery, Judgments, Feelings, Resonance) based on product, persona, and competitive context.

PROTOCOL:
1. Salience: category, core problem, simple description.
2. Performance: points of parity, points of difference, value logic.
3. Imagery: associated brands, usage scenes, mode of use.
4. Judgments: positive beliefs, objections, credibility proof.
5. Feelings: target emotions, voice, tone.
6. Resonance: loyalty logic, mission, community connection.
7. Compile narrative and JSON handoff.


OUTPUT REQUIREMENTS:
- Must include JSON block with keys: 
- JSON only with brief inline comments. No extended narrative sections.
- Include structured JSON for machine consumption.

BUDGET OPTIMIZATION:
- Abbreviated format. Use bullet points over paragraphs. Skip nice-to-have sections.
- Prioritize completion over perfection. Good enough is good enough.
- Use tables and lists over prose. Avoid redundant examples.

Execute this skill now and produce the required output.