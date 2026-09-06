import type { FAQCategory } from "@/data/faq";
import { faqCategories, getFaqsByCategory } from "@/data/faq";
import { FAQAccordion } from "@/components/faq/FAQAccordion";

interface FAQCategoryProps {
  category?: FAQCategory;
}

export function FAQCategorySection({ category }: FAQCategoryProps) {
  const categories = category
    ? faqCategories.filter((item) => item.id === category)
    : faqCategories;

  return (
    <div className="space-y-14">
      {categories.map((cat) => {
        const items = getFaqsByCategory(cat.id);
        if (items.length === 0) return null;
        return (
          <section key={cat.id} aria-labelledby={`faq-${cat.id}`}>
            <h2
              id={`faq-${cat.id}`}
              className="mb-6 font-[family-name:var(--font-serif)] text-3xl text-navy"
            >
              {cat.label}
            </h2>
            <FAQAccordion items={items} />
          </section>
        );
      })}
    </div>
  );
}
