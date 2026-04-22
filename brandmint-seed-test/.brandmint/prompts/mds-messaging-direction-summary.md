You are executing the mds-messaging-direction-summary skill as part of a execution campaign.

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
- product-positioning-summary: Dict with 5 keys

TASK:
Produces the Messaging & Direction Summary covering product pitch, features/benefits, use cases, audiences, value props, objections, brand pitch, competitive notes, USP, desired emotions.

PROTOCOL:
1. Product Pitch: succinct hero description.
2. Features & Benefits: detailed list with why it matters.
3. Use Cases: specific scenes and contexts.
4. Target Audiences: demographics and interests.
5. Value Propositions: functional, emotional, self-expressive reasons.
6. Potential Objections: concerns and rebuttals.
7. Brand Pitch: mission and ethos.
8. Competitive Notes: similarities and differences.
9. USP: unique claim and supporting proof.
10. Desired Emotional Response: target feelings.


OUTPUT REQUIREMENTS:
- Must include JSON block with keys: 
- JSON only with brief inline comments. No extended narrative sections.
- Include structured JSON for machine consumption.

BUDGET OPTIMIZATION:
- Abbreviated format. Use bullet points over paragraphs. Skip nice-to-have sections.
- Prioritize completion over perfection. Good enough is good enough.
- Use tables and lists over prose. Avoid redundant examples.

Execute this skill now and produce the required output.