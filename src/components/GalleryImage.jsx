export const GalleryImage = ({ src, alt, className = "", overlay = null }) => {
  return (
    <div className={`${className} relative group overflow-hidden rounded-2xl`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {overlay && (
        <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-6 left-6 text-white">
            <p className="text-xs font-medium uppercase tracking-wider mb-1 opacity-80">
              {overlay.category}
            </p>
            <h4 className="text-lg font-medium">{overlay.title}</h4>
          </div>
        </div>
      )}
    </div>
  );
};
