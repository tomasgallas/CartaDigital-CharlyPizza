import React from 'react';

const ProductCard = ({ item, base }) => {
  // Construcción robusta de la ruta de la imagen
  const baseUrl = base ? base.replace(/\/$/, '') : '';
  const imagePath = item.imagen ? item.imagen.replace(/^\//, '') : '';
  const imageUrl = item.imagen ? `${baseUrl}/${imagePath}` : null;

  return (
    <div className="border border-white/5 p-5 mb-5 rounded-2xl bg-gray-900/40 shadow-lg backdrop-blur-sm transition-all hover:bg-gray-800/60 hover:border-charly-accent/20">
      <div className="flex flex-col sm:flex-row gap-5">
        {imageUrl && (
          <div className="w-full sm:w-28 sm:h-28 flex-shrink-0">
            <img 
              src={imageUrl} 
              alt={item.nombre} 
              className="w-full h-48 sm:h-full object-cover rounded-xl border border-white/10 shadow-md" 
            />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-charly-yellow mb-1 tracking-tight">{item.nombre}</h3>
          {item.descripcion && <p className="text-sm text-gray-400 mb-4 leading-relaxed">{item.descripcion}</p>}
          <div className="flex flex-wrap gap-2">
            {Object.entries(item.precios).map(([key, value]) => (
              <div key={key} className="flex flex-col items-center bg-black/30 border border-charly-accent/20 px-4 py-1.5 rounded-lg">
                <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">{key}</span>
                <span className="font-bold text-charly-accent text-sm">${value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

