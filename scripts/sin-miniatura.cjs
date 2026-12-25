/* Loader de webpack (lo enchufa next.config.js). Next guarda en el JS, junto a cada imagen importada, una miniatura
   borrosa en base64 (blurDataURL) para placeholder="blur". Casi ninguna la usa y viajaban todas: entre 3 y 7 KB con
   gzip por página. */
module.exports = function (source) {
  const code = source.toString("utf8");
  // Solo toca el módulo que arma next-image-loader; cualquier otra cosa pasa sin cambios
  if (!code.startsWith('export default {"src":')) return source;
  const image = JSON.parse(code.replace(/^export default /, "").replace(/;\s*$/, ""));
  delete image.blurDataURL;
  delete image.blurWidth;
  delete image.blurHeight;
  return `export default ${JSON.stringify(image)};`;
};
module.exports.raw = true;
