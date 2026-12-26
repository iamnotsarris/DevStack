function SectionHeading({ title, children, className = "" }) {
  return (
    <div className={`reveal mb-10 md:mb-14 ${className}`}>
      <h2 className="text-3xl leading-[1.1] font-bold sm:text-4xl md:text-5xl">
        <span className="text-plasma">&lt;</span>
        {title}
        <span className="text-volt">/&gt;</span>
      </h2>
      {children && (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
          {children}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
