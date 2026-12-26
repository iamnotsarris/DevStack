/** Imagem responsiva a partir de um import "?as=srcset". */
export default function Picture({
  srcSet,
  sizes,
  alt,
  width,
  height,
  priority = false,
  className = "",
}) {
  return (
    <img
      sizes={sizes}
      srcSet={srcSet}
      src={srcSet.split(" ")[0]}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
