type PageHeadingProps = {
  title: string;
  subtitle?: string;
  description?: string;
}

export default function PageHeading({ title, subtitle, description }: PageHeadingProps) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline gap-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          {title}
        </h1>
        {subtitle && (
          <span className="text-lg sm:text-xl text-gray-600 font-semibold">
            {subtitle}
          </span>
        )}
      </div>
      {description && (
        <p className="text-gray-600 text-sm sm:text-base mt-2">
          {description}
        </p>
      )}
    </div>
  );
}
