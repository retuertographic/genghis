import { blogPath } from "@/components/sites/genghiskhan/blog/slugs";
import { getBlogContent } from "@/components/sites/genghiskhan/blog/content";
import { PUBLISHED_POSTS } from "@/components/sites/genghiskhan/blog/posts";

export const dynamic = "force-static";

/** Restaurant domain used in llms.txt (the site's final address). */
const DOMAIN = "https://genghiskhangrilltenerife.com";

const INTRO = `# Genghis Khan, Innovative Grill

> Grill restaurant in La Caleta (Costa Adeje, Tenerife, Canary Islands). Guests cook prime meats and fresh seafood themselves on a charcoal grill built into their table, in tables inspired by the time of Genghis Khan. Signature dish: Charcoal Grilled Lamb Shoulder, prepared in the Mongolian style. TripAdvisor Travellers' Choice Award 2025 (Best of the Best).

- Address: Centro Comercial San Sebastián, Calle la Enramada, Local 21, 38679 La Caleta, Santa Cruz de Tenerife, Spain
- Opening hours: Monday to Sunday, 13:30 – 23:00
- Phone: +34 922 692 798 · +34 688 151 137
- WhatsApp: +34 694 462 568
- Email: bookings@genghiskhangrilltenerife.com
- Bookings: online through the reservation widget on the Bookings page, by phone or by email. Larger groups and events: contact bookings@genghiskhangrilltenerife.com.
- Languages: the whole site is available in English (root), Spanish (/es/), German (/de/), French (/fr/), Italian (/it/) and Dutch (/nl/). Prices exclude IGIC (Canary Islands tax).
- Allergens: allergen information for every dish is available on request (EU Regulation 1169/2011).

## Pages

- [Home](https://genghiskhangrilltenerife.com/): Overview of the restaurant, the tabletop grill experience, award, guest reviews and Instagram.
- [Menu](https://genghiskhangrilltenerife.com/menu/): Full menu with prices (also at /es/menu/, /de/menu/, /fr/menu/, /it/menu/, /nl/menu/). Categories: Soups, Cold Starters, Hot Starters, Salads, Fire & Flavour, Chicken, Skewers, Lamb, Pork, T-Bone, Beef, Seafood Specialties, Side Dishes, Exquisite Sauces, Kids' Menu.
- [Bookings](https://genghiskhangrilltenerife.com/bookings/): Reserve a table online.
- [Lamb Shoulder](https://genghiskhangrilltenerife.com/lamb-shoulder/): The signature Charcoal Grilled Lamb Shoulder, from New Zealand lamb, marinated in a house blend of herbs and spices.
- [About](https://genghiskhangrilltenerife.com/about/): The story of cooking with fire and charcoal that inspires the restaurant.
- [Awards](https://genghiskhangrilltenerife.com/awards/): TripAdvisor Travellers' Choice Award 2025.
- [Contact](https://genghiskhangrilltenerife.com/contact/): Address, map, phones, email and frequently asked questions.
`;

const OPTIONAL = `## Optional

- [Terms and Conditions](https://genghiskhangrilltenerife.com/tc/): Dining terms and gift card request form.
- [Instagram](https://www.instagram.com/genghiskhan.grill/): Latest photos and reels.
- [Google reviews](https://maps.app.goo.gl/RC16CyGnFtKHBpEMA): Guest reviews on the Google listing.
- [TripAdvisor](https://www.tripadvisor.com/Restaurant_Review-g796999-d24156227-Reviews-Genghis_Khan_Grill-La_Caleta_Costa_Adeje_Adeje_Tenerife_Canary_Islands.html): Reviews and award.
`;

/**
 * /llms.txt (https://llmstxt.org): plain-text summary for language models. Rebuilt with the site, so the blog list
 * only contains articles that are already published.
 */
export function GET() {
  const content = getBlogContent("en");
  const url = (path: string) => DOMAIN + path;
  const posts = PUBLISHED_POSTS.map((p) => `- [${content.posts[p.id].title}](${url(blogPath.post("en", p.id))}): ${content.posts[p.id].excerpt}`);
  const blog = [
    "## Blog",
    "",
    `- [Blog](${DOMAIN}/blog/): Stories, tips and guides (also in /es/blog/, /de/blog/, /fr/blog/, /it/blog/, /nl/blog/).`,
    ...posts,
    "",
  ].join("\n");
  return new Response(`${INTRO}\n${blog}\n${OPTIONAL}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
