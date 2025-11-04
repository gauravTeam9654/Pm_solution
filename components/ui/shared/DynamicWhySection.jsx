const DynamicWhySection = ({
  data,
  imagePosition = "left",
  className = "",
}) => {
  const {
    image,
    title,
    description,
    features = [],
    whyChooseUs,
    ctaButton,
  } = data;

  const ImageComponent = () => (
    <div className="w-full h-[300px] lg:h-auto lg:max-h-[800px] xl:max-h-[800px] overflow-hidden">
      <img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover object-center"
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        width={image.width || "1280"}
        height={image.height || "800"}
        srcSet={image.srcSet || undefined}
      />
    </div>
  );

  const ContentComponent = () => (
    <div className="w-full px-4 lg:px-12 py-8 lg:py-12 flex flex-col justify-center">
      {/* Title - Visible on mobile, hidden on desktop */}
      <h2 className="block md:hidden text-3xl font-extrabold text-body mb-6 leading-tight">
        {title}
      </h2>

      {/* Image - Visible on mobile only */}
      <div className="block md:hidden mb-8">
        <ImageComponent />
      </div>

      {/* Title - Hidden on mobile, visible on desktop */}
      <h2 className="hidden md:block text-3xl md:text-4xl lg:text-5xl font-extrabold text-body mb-6 leading-tight">
        {title}
      </h2>

      <p className="text-lg text-muted mb-8">{description}</p>

      {features.length > 0 && (
        <div className="space-y-6 mb-8">
          {features.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4">
              <svg
                className="w-6 h-6 text-accent mt-1 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
              <div>
                <h3 className="text-xl font-semibold text-body">
                  {item.title}
                </h3>
                <p className="text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {ctaButton && (
        <a
          href={ctaButton.href}
          className="bg-accent text-white px-8 py-3 rounded-full transition-all duration-300 self-start hover:bg-accent/90"
        >
          {ctaButton.text}
        </a>
      )}
    </div>
  );

  return (
    <section className={`bg-subtle flex flex-col lg:flex-row ${className}`}>
      {/* Desktop Layout */}
      {imagePosition === "left" ? (
        <>
          {/* Image Side - Hidden on mobile, visible on desktop */}
          <div className="hidden md:block lg:w-1/2">
            <ImageComponent />
          </div>
          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <ContentComponent />
          </div>
        </>
      ) : (
        <>
          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <ContentComponent />
          </div>
          {/* Image Side - Hidden on mobile, visible on desktop */}
          <div className="hidden md:block lg:w-1/2">
            <ImageComponent />
          </div>
        </>
      )}
    </section>
  );
};

export default DynamicWhySection;
