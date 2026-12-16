// Scene catalogue for Lantern Lane: four hand-drawn places, seven plainly
// visible differences in each. Coordinates are in the 640x480 picture space
// both panels share; x/y is the centre of the changed element and r is how
// far a click may land from that centre and still count.

export const PICTURE_W = 640;
export const PICTURE_H = 480;

export const SCENES = [
  {
    id: 'bakery',
    name: 'Bakery Morning',
    blurb: 'Warm bread, a sleepy cat, and seven things out of place.',
    seconds: 180,
    differences: [
      { id: 'awning', x: 150, y: 92, r: 68, label: 'the awning changed colour' },
      { id: 'lamp', x: 330, y: 66, r: 58, label: 'the middle lamp shade changed colour' },
      { id: 'jar', x: 252, y: 186, r: 56, label: 'a shelf jar changed colour' },
      { id: 'board', x: 505, y: 148, r: 60, label: 'a heart appeared on the menu board' },
      { id: 'cake', x: 385, y: 302, r: 62, label: 'the cake frosting changed colour' },
      { id: 'plant', x: 82, y: 392, r: 58, label: 'the plant pot changed colour' },
      { id: 'cat', x: 522, y: 402, r: 64, label: 'the cat changed colour' },
    ],
  },
  {
    id: 'lakeside',
    name: 'Lakeside Cabin',
    blurb: 'Still water, pine trees, and a boat that will not sit still.',
    seconds: 170,
    differences: [
      { id: 'sun', x: 112, y: 88, r: 68, label: 'the sun grew and turned orange' },
      { id: 'cloud', x: 478, y: 78, r: 62, label: 'a cloud turned pink' },
      { id: 'roof', x: 500, y: 200, r: 68, label: 'the cabin roof changed colour' },
      { id: 'door', x: 532, y: 308, r: 58, label: 'the cabin door changed colour' },
      { id: 'star', x: 72, y: 198, r: 56, label: 'a star appeared on the pine tree' },
      { id: 'sail', x: 236, y: 356, r: 62, label: 'the sail changed colour' },
      { id: 'duck', x: 302, y: 446, r: 56, label: 'a duck swam away' },
    ],
  },
  {
    id: 'rooftop',
    name: 'Rooftop Garden',
    blurb: 'Dusk over the city, string lights, and sunflowers.',
    seconds: 160,
    differences: [
      { id: 'tower', x: 82, y: 112, r: 56, label: 'the tower window went dark' },
      { id: 'moon', x: 558, y: 82, r: 62, label: 'the crescent moon became full' },
      { id: 'lantern', x: 322, y: 122, r: 60, label: 'the big lantern changed colour' },
      { id: 'umbrella', x: 186, y: 208, r: 70, label: 'the umbrella changed colour' },
      { id: 'birdhouse', x: 472, y: 262, r: 58, label: 'the birdhouse changed colour' },
      { id: 'sunflower', x: 94, y: 338, r: 60, label: 'a sunflower changed colour' },
      { id: 'can', x: 308, y: 404, r: 58, label: 'the watering can changed colour' },
    ],
  },
  {
    id: 'reef',
    name: 'Coral Reef',
    blurb: 'A turtle, a treasure chest, and bubbles everywhere.',
    seconds: 150,
    differences: [
      { id: 'jelly', x: 122, y: 122, r: 62, label: 'the jellyfish changed colour' },
      { id: 'seahorse', x: 352, y: 112, r: 56, label: 'a seahorse appeared' },
      { id: 'turtle', x: 462, y: 196, r: 68, label: 'the turtle shell changed colour' },
      { id: 'fish', x: 248, y: 228, r: 62, label: 'the big fish changed colour' },
      { id: 'chest', x: 142, y: 398, r: 64, label: 'the treasure chest opened' },
      { id: 'starfish', x: 336, y: 428, r: 56, label: 'the starfish changed colour' },
      { id: 'coral', x: 556, y: 378, r: 64, label: 'the coral changed colour' },
    ],
  },
];
