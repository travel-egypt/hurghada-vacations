(() => {
  const details = document.querySelector('#atlantis-website-tour details');
  if (!details) return;
  const video = details.querySelector('video');
  if (!video) return;
  const library = new URL('atlantis-hls-1.7.4.min.js', document.currentScript.src);
  let initialized = false;
  let player;
  const load = () => {
    const src = new URL(video.dataset.src, document.baseURI).href;
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      return;
    }
    const script = document.createElement('script');
    script.src = library.href;
    script.onload = () => {
      if (!window.Hls || !window.Hls.isSupported()) return;
      player = new window.Hls({ enableWorker: false, maxBufferLength: 15 });
      player.on(window.Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) player.destroy();
      });
      player.loadSource(src);
      player.attachMedia(video);
      if (!details.open) player.stopLoad();
    };
    document.head.append(script);
  };
  details.addEventListener('toggle', () => {
    if (details.open) {
      if (!initialized) {
        initialized = true;
        load();
      } else if (player) player.startLoad();
    } else {
      video.pause();
      if (player) player.stopLoad();
    }
  });
})();
