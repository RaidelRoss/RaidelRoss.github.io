// Each ID already has a short MP4 and a poster in media/clips/.
// Set a versioned filename in media/full/ when the longer edit is ready.
// A null entry keeps the short preview in the detail view.
const fullVideos = {
  'gelatin-lab': 'gelatin-v1.mp4',
  blender: 'blender-v1.mp4',
  arroyo: 'arroyo-v1.mp4',
  fravity: 'fravity-v2.mp4',
  soldier: 'soldier-v2.mp4',
  'stumble-cars': 'stumble-cars-v1.mp4',
  'rumble-racers': 'rumble-racers-v1.mp4',
  'rumble-city': 'rumble-city-v1.mp4',
  'arrow-path': 'arrow-path-v1.mp4',
  'rock-block-saga': 'rock-block-saga-v1.mp4',
  'mahjong-triple-zen': 'mahjong-triple-zen-v1.mp4',
  'word-quest': 'word-quest-v1.mp4',
  'fruit-match-fusion': 'fruit-match-fusion-v1.mp4',
  'triple-solitaire-fusion': 'triple-solitaire-fusion-v1.mp4',
  'relax-tap-puzzle': 'relax-tap-puzzle-v1.mp4',
  'word-search': 'word-search-v1.mp4',
  'rolling-level': 'rolling-level-v1.mp4',
  'rolling-adventure': 'rolling-adventure-v1.mp4',
  avance: null, // The 15-second preview already contains the entire video.
  'coliseum-spot': 'coliseum-spot-v1.mp4',
  'coliseum-android': 'coliseum-android-v1.mp4',
  'motor-blaze': 'motor-blaze-v1.mp4',
  'numeric-chaos': 'numeric-chaos-v1.mp4',
  'just-move-it': 'just-move-it-v1.mp4'
};

// Keep source URLs in the catalog, but only link to extra footage in the UI.
const localTrailers = new Set([
  'RviYn4ivfS0', '6Xu-N3c_yno', 'GweXDDb3hQA', 'JShsUqiHeaQ', 'rIVnF7QhDDQ', 'rZW8DlqxOGE',
  'UQPv1Tkr8nA', 'V40C1Sq6vJQ', 'DvfY0IKZ5zE', 'pOLQd-UN_QE', 'KtUwF-gCHNM', 'tYo9YbJoiQ8',
  'UAnlwJIpgco', 'VCCDd5rd0e4'
]);
