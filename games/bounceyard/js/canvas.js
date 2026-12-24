// Minimal 2D backend for the game's orthographic, unrotated planes.
// Reuse the scene, sprite sheets and particle pool so both paths share physics.
export function canvasRenderer(width, height, paintParticles) {
  const domElement = document.createElement('canvas');
  domElement.width = width;
  domElement.height = height;
  const ctx = domElement.getContext('2d', { alpha: false });
  ctx.imageSmoothingEnabled = false;
  const scratch = document.createElement('canvas');
  const fx = scratch.getContext('2d');
  const meshes = [];
  function draw(m) {
    if (m.isInstancedMesh) { paintParticles(ctx); return; }
    const mat = m.material, u = mat.uniforms;
    const alpha = u ? u.opacity.value : mat.opacity;
    if (alpha <= 0) return;
    const geom = m.geometry.parameters;
    const w = Math.round(Math.abs(m.scale.x) * geom.width);
    const h = Math.round(m.scale.y * geom.height);
    if (!w || !h) return;
    const x = Math.round(m.position.x - w / 2), y = Math.round(-m.position.y - h / 2);
    const map = u ? u.map.value : mat.map;
    ctx.globalAlpha = alpha;
    if (!map) {
      ctx.fillStyle = mat.color.getStyle();
      ctx.fillRect(x, y, w, h);
    } else {
      let im = map.image;
      if (!im || !im.width || im.complete === false) return;
      let sx = u ? Math.round(u.off.value.x * im.width) : 0;
      const sw = u ? Math.round(u.rep.value.x * im.width) : im.width;
      const sh = im.height;
      if (u && (u.flash.value > 0 || u.tint.value.getHex() !== 0xffffff)) {
        if (scratch.width !== sw || scratch.height !== sh) { scratch.width = sw; scratch.height = sh; }
        fx.globalCompositeOperation = 'copy';
        fx.drawImage(im, sx, 0, sw, sh, 0, 0, sw, sh);
        fx.globalCompositeOperation = 'source-atop';
        fx.globalAlpha = u.flash.value || 0.35;
        fx.fillStyle = (u.flash.value ? u.flashCol : u.tint).value.getStyle();
        fx.fillRect(0, 0, sw, sh);
        fx.globalAlpha = 1;
        im = scratch; sx = 0;
      }
      const flip = m.scale.x < 0;
      if (flip) { ctx.save(); ctx.translate(x + w, 0); ctx.scale(-1, 1); }
      ctx.drawImage(im, sx, 0, sw, sh, flip ? 0 : x, y, w, h);
      if (flip) ctx.restore();
    }
  }
  function render(scene, camera) {
    ctx.save();
    ctx.fillStyle = '#2b1d3a';
    ctx.fillRect(0, 0, width, height);
    ctx.translate(-camera.position.x, camera.position.y);
    meshes.length = 0;
    scene.traverseVisible(m => { if (m.isMesh) meshes.push(m); });
    meshes.sort((a, b) => a.renderOrder - b.renderOrder || a.id - b.id);
    for (const m of meshes) draw(m);
    ctx.restore();
  }
  return { domElement, render, isCanvas2D: true };
}
