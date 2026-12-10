(() => {
  const floor = new URL('assets/office-map.jpg', document.baseURI).href;
  const spots = [
    [59, 68, '攝影棚', 7],
    [18, 33, '老闆辦公室', 10],
    [84.5, 33, '廚房', 6],
    [56, 33, '師傅的床', 11],
    [72.5, 33, '廁所', 1]
  ];
  const order = [1, 3, 4, 2, 0];
  const position = i => `left:${spots[i][0]}%;top:${spots[i][1]}%`;
  window.agogo = i => `<span class="agogo" style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 100 / 3}%" aria-hidden="true"></span>`;
  const illustrations = Object.fromEntries(['hide', 'hunt', 'patrol'].map(scene => [
    scene, new URL(`assets/agogo-${scene}.webp`, document.baseURI).href
  ]));
  // Keep these in the same order as the game's spot IDs.
  const caughtScenes = ['caught', 'caught-yoga', 'caught-kitchen', 'caught-bed', 'caught-gaming'];
  const caughtIllustration = spot => {
    const scene = caughtScenes[spot] ?? 'caught';
    return new URL(`assets/agogo-${scene}.webp`, document.baseURI).href;
  };
  window.OfficeMap = { floor, spots, order, position, illustrations, caughtIllustration };
})();

window.PartyReactions = {
  faces: [[8,'大笑'],[5,'嚇一跳'],[7,'愛心'],[10,'開心'],[3,'緊張'],[0,'認真']],
  cooldown: 3000,
  maxLength: 24,
  normalize: text => String(text).replace(/[\s\p{Cc}\p{Cf}]+/gu, ' ').trim()
};
