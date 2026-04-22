You are executing the competitor-analysis skill as part of a execution campaign.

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

TASK:
Executes a deep-dive market intelligence protocol. Uses search tools to scrape competitor data (Specs, Price, Materials), analyzes customer sentiment (Reviews, FAQs), and synthesizes a product knowledge base.

PROTOCOL:
1. **Be Specific:** Do not say "Durable material." Say "500D Ripstop Nylon."
2. **Trace the Source:** If a spec varies (e.g., Amazon says one thing, Website says another), note the discrepancy.
3. **Quote the Hate:** When listing weaknesses, use the exact words of the angry customer (e.g., "Straps ripped after 2 weeks").


OUTPUT REQUIREMENTS:
- Must include JSON block with keys: 
- JSON only with brief inline comments. No extended narrative sections.
- Include structured JSON for machine consumption.

BUDGET OPTIMIZATION:
- Abbreviated format. Use bullet points over paragraphs. Skip nice-to-have sections.
- Prioritize completion over perfection. Good enough is good enough.
- Use tables and lists over prose. Avoid redundant examples.

Execute this skill now and produce the required output.