You are executing the voice-and-tone skill as part of a execution campaign.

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
- mds-messaging-direction-summary: Dict with 12 keys

TASK:
Defines brand voice persona and tone calibration using persona and positioning data to produce a reusable meta-prompt for copywriting.

PROTOCOL:
1. Select three tone descriptors.
2. Define Voice Persona (peer identity).
3. Specify culture references and lingo.
4. Set empathy statements addressing unique challenges.
5. Select four target emotions.
6. Compose the meta-prompt in exact template form.


OUTPUT REQUIREMENTS:
- Must include JSON block with keys: 
- JSON only with brief inline comments. No extended narrative sections.
- Include structured JSON for machine consumption.

BUDGET OPTIMIZATION:
- Abbreviated format. Use bullet points over paragraphs. Skip nice-to-have sections.
- Prioritize completion over perfection. Good enough is good enough.
- Use tables and lists over prose. Avoid redundant examples.

Execute this skill now and produce the required output.