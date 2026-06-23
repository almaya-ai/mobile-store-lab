---
name: product-shortlist
description: Use when you have a customer intake summary and need to generate a shortlist of 2-3 matching products from the catalog before a salesperson writes the final customer response.
---

# Product Shortlist

## Overview

**Purpose:** Bridge between customer intake and final recommendation. Takes an intake summary and produces a **fact-based shortlist** of 2–3 products that match the customer's stated needs, budget, and constraints — without writing a customer-facing response.

**Core principle:** Separate product matching from sales messaging. This is data (which products fit) not communication (how to pitch them).

---

## When to Use

Use this skill when you have:
- A completed customer intake summary (from customer-intake skill or equivalent)
- Access to `data/catalog/products.json`
- Need for a salesperson or next agent to review matching products before drafting a response

**NOT for:**
- Initial customer analysis (use customer-intake first)
- Writing final customer responses (that's next step)
- Ranking products by preference (shortlist shows all viable options with tradeoffs)

---

## Required Inputs

1. **Intake summary** — customer's needs, budget, constraints (from customer-intake output)
2. **Product catalog** — `data/catalog/products.json` with SKU, price, stock, bestFor tags
3. **Context** — budget signals, must-have features, stock constraints from catalog

---

## Output Structure

Format your shortlist exactly as follows. Do NOT write final answers to the customer yet.

### Header
```
PRODUCT SHORTLIST FOR [CUSTOMER SITUATION — brief 1-liner]
```

### For Each Product (2–3 items)

**Product Name (SKU)**
- **Price:** $X | **Stock:** N units
- **Why this matches:** [1–2 sentences. Reference bestFor tags and catalog attributes only.]
- **Key benefit for this customer:** [1 sentence — specific to intake summary]

### Tradeoffs

**Between [Product A] and [Product B]:**
[1–2 sentences explaining the choice/constraint]

If 3 products: Explain why #3 is added (e.g., "covers a different need" or "backup if constraint changes")

### Constraint Flags

If budget is tight, stock is low, or catalog creates a hard limit:
- **⚠️ Budget:** List which products exceed it or total cost if bundled
- **⚠️ Stock:** Note low-stock items (e.g., "only 4 in stock")
- **⚠️ Catalog gap:** If customer need has no match in catalog, state that clearly

### What This Is NOT

- ❌ Not a final recommendation
- ❌ Not a customer-facing message
- ❌ Not a sales pitch
- ❌ Not budget approval or purchase decision

---

## Critical Rules

### 1. Only Use Catalog Products

- No invented products, SKUs, or price changes
- Reference product names and SKUs exactly as they appear in `data/catalog/products.json`
- If a customer need has no match, say so in Constraint Flags

### 2. Include Price and Stock

Always include price and stock numbers if they exist in the catalog:
- ✅ "Price: $3,290 | Stock: 8 units"
- ❌ "Affordable option"
- ❌ "Good availability"

### 3. Reference bestFor Tags

Explain product fit by naming the tags from the catalog:
- ✅ "Matches 'students', 'office', 'light-video-editing' tags"
- ❌ "This is a good general-purpose laptop"

### 4. NO Customer-Facing Language

Your output is for **internal review by a salesperson**, not the customer.

- ❌ "We recommend you buy..."
- ❌ "Would you be interested in...?"
- ❌ "Let me show you..."
- ❌ "Our store has great options..."

This skill produces data. Sales messaging comes next.

### 5. Separate Selection from Recommendation

Show **why** each product matches. Don't presume what the customer should do:

- ✅ "Matches light-video-editing tag; customer mentioned video work"
- ❌ "This is definitely the right choice for you"

---

## Common Mistakes

| Mistake | Fix |
|---------|-----|
| Inventing a product not in catalog | Check catalog SKU list. If it's missing, flag it in Constraint Flags. |
| Skipping price/stock numbers | Always include from catalog. Numbers are facts, not sales talk. |
| Writing a customer response | Stop. Your output is for salesperson review only. |
| Picking 1 product or 4+ products | 2–3 is the range. If only 1 fits, explain why. If 4+ fit, pick the 3 strongest and explain omissions. |
| Presuming the customer wants X | Explain the match. Let salesperson decide messaging. |
| Offering opinions ("I think you'd like...") | Reference catalog facts only: bestFor tags, price, stock. |
| Budgeting beyond the customer's stated amount | If products exceed budget, flag in Constraint Flags—don't ignore it. |

---

## Example

**Input:**
- Intake summary: "Small business owner, $8,000 budget, 2-person home office, one person does light video editing, customer emphasized good monitors"
- Catalog: (same products as above)

**Output:**

```
PRODUCT SHORTLIST FOR 2-Person Home Office Setup with Light Video Editing

1. Lenovo IdeaPad 15 Ryzen 7 16GB (SKU: LAP-LEN-15-R7-16)
   - Price: $3,790 | Stock: 4 units
   - Why this matches: Catalog tags: students, light-video-editing, home-office. Ryzen 7 handles customer's stated video editing work.
   - Key benefit: Stronger processor for video workload than HP model.

2. HP ProBook 14 i5 16GB (SKU: LAP-HP-14-I5-16)
   - Price: $3,290 | Stock: 8 units
   - Why this matches: Catalog tags: students, office, zoom, long-term-use. Suitable for second person's basic office work.
   - Key benefit: Lower cost, good availability; allows 2 independent workstations.

3. Dell 24 inch Business Monitor (SKU: MON-DELL-24)
   - Price: $690 | Stock: 10 units
   - Why this matches: Catalog tags: office, hybrid-work. Customer explicitly stated "good monitors" are important.
   - Key benefit: Professional-grade display for 2-person setup; 10 in stock.

Tradeoffs

Between Lenovo and HP: Customer's video editing is the deciding factor for Lenovo's higher price. HP is adequate for the other person's office-only work.

Monitor selection: Two 24" monitors would support independent work (total $1,380), or one larger monitor. Current shortlist assumes monitor quantity TBD by salesperson based on workspace layout.

Constraint Flags

⚠️ **Budget:** Lenovo ($3,790) + HP ($3,290) + Dell ($690) = $7,770 + any additional monitors. Leaves ~$230 for accessories or minor adjustments. Second monitor would push past $8,000.

⚠️ **Stock:** Lenovo has lower stock (4 units). Recommend confirming availability before customer commitment.

What This Is NOT

- Not a final recommendation
- Not a customer-facing message
- Not a purchase decision
```

---

## Validation Checklist

Before finalizing your shortlist output, verify:

- [ ] 2–3 products selected (no more, no fewer without explanation)
- [ ] Every product name and SKU matches catalog exactly
- [ ] Price and stock included for each
- [ ] Why-this-matches explanation references catalog bestFor tags
- [ ] Tradeoffs explained between alternatives
- [ ] No invented products or prices
- [ ] No customer-facing language (no "we recommend", "you should", "would you like")
- [ ] Constraint flags called out if budget/stock/catalog gaps exist
- [ ] Output marked clearly as "not a final recommendation"
