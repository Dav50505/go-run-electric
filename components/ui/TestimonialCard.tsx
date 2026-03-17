type TestimonialCardProps = {
  quote: string;
  author: string;
  rating?: number;
};

export default function TestimonialCard({
  quote,
  author,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[1.75rem] border border-brand-green/10 bg-white p-6 shadow-sm">
      <div
        aria-label={`${rating} out of 5 stars`}
        className="text-lg tracking-[0.2em] text-brand-lime"
      >
        {"★".repeat(rating)}
      </div>
      <p className="mt-5 flex-1 text-lg leading-8 text-brand-dark">“{quote}”</p>
      <p className="mt-4 text-sm uppercase tracking-[0.14em] text-brand-muted">
        {author}
      </p>
    </article>
  );
}
