
import Link from "next/link";

interface CardProps {
  title: string;
  excerpt: string;
  date?: Date;
  imageUrl: string;
  slug:string
}

export function BlogCard({
  title,
  excerpt,
  date,
  imageUrl,
  slug
}: CardProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex w-full max-w-3xl items-center justify-center gap-2 rounded-xl p-6">
        
        {/* TEXT CONTENT */}
        <div className="flex flex-1 flex-col">
            <Link href={`/blog/${slug}`}>
            <div className="pt-4 text-2xl font-bold leading-tight text-black">
                {title}
            </div>
          </Link>

          <div className="max-w-lg pt-2 text-md font-semibold text-neutral-400 selection:bg-pink-200 selection:text-white">
            {excerpt}
          </div>

          {date && (
            <div className="mt-4 flex items-center gap-4 text-xs text-neutral-500">
              <span>{date.toDateString()}</span>
            </div>
          )}
        </div>

        {/* IMAGE */}
        <div className="h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-neutral-800">
          <img
            src={imageUrl}
            className="h-full w-full object-cover"
            alt={title}
          />
        </div>
      </div>
    </div>
  );
}
