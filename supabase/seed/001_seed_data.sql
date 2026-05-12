-- Seed membership tiers
insert into public.membership_tiers (name, description, price_cents, items_per_week, active)
values
  (
    'Small Share',
    'Perfect for individuals or couples. Receive a curated selection of 5–7 seasonal items each week, handpicked from our market vendors.',
    10000,
    6,
    true
  ),
  (
    'Family Share',
    'Ideal for families of 3–5. A generous weekly box with 10–12 seasonal items including produce, eggs, and artisan goods.',
    18000,
    11,
    true
  )
on conflict do nothing;

-- Seed vendors
insert into public.vendors (name, slug, description, active)
values
  (
    'Sunset Ridge Farm',
    'sunset-ridge-farm',
    'Family-owned farm specializing in heirloom tomatoes, peppers, and seasonal greens grown without synthetic pesticides.',
    true
  ),
  (
    'Gulf Coast Honey Co.',
    'gulf-coast-honey',
    'Small-batch raw honey harvested from our hives nestled among the longleaf pines of the Florida panhandle.',
    true
  ),
  (
    'Bay Breeze Bakery',
    'bay-breeze-bakery',
    'Artisan sourdough breads, pastries, and seasonal fruit pies made with locally-milled flour and Florida cane sugar.',
    true
  ),
  (
    'Emerald Coast Eggs',
    'emerald-coast-eggs',
    'Pasture-raised eggs from heritage breed hens. Our girls roam 2+ acres of Florida scrub and coastal marsh grasses.',
    true
  ),
  (
    'The Herb Witch',
    'the-herb-witch',
    'Medicinal and culinary herbs, tinctures, and herbal teas grown biodynamically on our 3-acre homestead.',
    true
  ),
  (
    'Saltwater Seafood',
    'saltwater-seafood',
    'Fresh-caught Gulf shrimp, grouper, and seasonal fish delivered straight from the docks to your table.',
    true
  )
on conflict do nothing;

-- Seed blog posts
insert into public.blog_posts (slug, title, excerpt, content_md, published, published_at)
values
  (
    'welcome-to-our-new-website',
    'Welcome to Our New Website!',
    'We''re thrilled to launch our new online home for the Point Washington Farmers Market community.',
    '# Welcome to Our New Website!

We are so excited to welcome you to the brand-new Point Washington Farmers Market website. This has been a labor of love, and we hope it becomes your go-to resource for everything market-related.

## What You''ll Find Here

- **Vendor profiles** — Get to know the farmers, bakers, and artisans who make our market special
- **CSA Membership** — Sign up for weekly farm-fresh boxes delivered right to your door
- **Market blog** — Seasonal recipes, farm updates, and community news

## Come See Us

We''re at the market every Saturday from 8am to noon at 123 Cabbage Rose Ln, Santa Rosa Beach. Rain or shine, we''re here!

*— The PWFM Team*',
    true,
    now() - interval '7 days'
  ),
  (
    'whats-in-season-spring',
    'What''s In Season This Spring',
    'From sweet strawberries to snap peas, here''s a guide to the freshest produce at the market right now.',
    '# What''s In Season This Spring

Spring is an exciting time at the Point Washington Farmers Market. After a mild Florida winter, our local growers are bringing an abundance of fresh produce to market.

## This Week''s Highlights

### Strawberries
Local strawberry season is short and sweet — literally. Pick up a flat from Sunset Ridge Farm while you can.

### Sugar Snap Peas
Crisp and sweet right off the vine. These go fast, so arrive early!

### Herbs
The Herb Witch has a stunning selection of fresh basil, cilantro, and lemon thyme right now.

## Recipe Idea: Strawberry & Herb Salad

Combine sliced local strawberries with fresh mint, a drizzle of Gulf Coast honey, and a squeeze of lime. Simple, stunning, and entirely local.

*See you Saturday!*',
    true,
    now() - interval '3 days'
  ),
  (
    'meet-your-farmer-sunset-ridge',
    'Meet Your Farmer: Sunset Ridge Farm',
    'We sat down with Sarah and Tom Bradley to learn how they turned 10 acres of Florida scrubland into a thriving heirloom vegetable farm.',
    '# Meet Your Farmer: Sunset Ridge Farm

Every market day, Sarah and Tom Bradley arrive before dawn with their truck loaded with the most beautiful heirloom tomatoes you''ve ever seen. We sat down with them to learn their story.

## How It All Started

"We moved down from Atlanta in 2018," Sarah explains, brushing soil from her hands. "Tom had always wanted to farm. We found this 10-acre plot in Point Washington and just… jumped."

The first year was hard. Florida''s sandy soil, subtropical pests, and unpredictable rainfall tested their resolve. But they adapted.

## The Heirloom Difference

Tom is passionate about seed saving and heirloom varieties. "A Cherokee Purple tomato tastes nothing like anything from a grocery store. That''s the whole point."

Their current lineup includes over 20 tomato varieties, 15 pepper cultivars, and rotating seasonal greens.

## Find Them at the Market

Sunset Ridge Farm is at the market every Saturday. Follow them on Instagram for weekly harvest updates.',
    true,
    now() - interval '1 day'
  )
on conflict do nothing;
