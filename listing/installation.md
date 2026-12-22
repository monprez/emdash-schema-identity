Requires EmDash 1.2.0 or later. Tested on 1.2.0 and 1.8.0. English admin, designed for single-language sites.

1. In the EmDash registry, install **@monprez.se/schema-identity**. Review byline access and the public read-only people route. Use one primary schema provider.
2. Open **Identity**. Enter the person or organisation behind the site and choose a time zone. If the owner writes on the site, link their byline.
3. Pick one published article. Under **People**, add the author’s job title and one qualification you already show readers. For a linked owner or the organisation, use **Credentials**. Site-level credentials appear across the site.
4. Under **Byline roles**, map labels such as “Reviewed by”. A credit without a label is an author.
5. Check the article’s source for `application/ld+json`. Follow the article’s `author` to the right person. Check the whole graph in the [Schema.org validator](https://validator.schema.org/) and eligible features in [Google’s Rich Results Test](https://search.google.com/test/rich-results).

**Showing credentials on a page** requires theme integration. Ask your theme developer to use the [Astro author box](https://github.com/monprez/emdash-schema-identity#show-what-you-publish). The theme must render `EmDashHead` with the entry’s collection and database ID for byline lookup. Compare the page readers see with the markup before adding more credentials.
