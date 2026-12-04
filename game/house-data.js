// The house, in pixels of house.jpg (1672 x 941).
//   floor: where the cat can walk in that room. door: openings between rooms.
//   block: furniture the cat walks around. frame: what the camera shows for the room.
window.HOUSE = {
  rooms: {
    living:   {name: 'Living Room', card: 'card-living.jpg', frame: [395, 25, 910, 470],
               floor: [[408, 168, 905, 458]]},
    kitchen:  {name: 'Kitchen & Dining', card: 'card-kitchen.jpg', frame: [885, 25, 1365, 360],
               floor: [[905, 168, 1342, 336]]},
    hallway:  {name: 'Hallway', card: 'card-hallway.jpg', frame: [745, 330, 1000, 915],
               floor: [[808, 458, 968, 812], [760, 458, 808, 540], [905, 336, 965, 458]]},
    study:    {name: 'Study', card: 'card-study.jpg', frame: [930, 335, 1385, 585],
               floor: [[988, 398, 1345, 556]]},
    bathroom: {name: 'Bathroom', card: 'card-bathroom.jpg', frame: [600, 560, 840, 815],
               floor: [[668, 650, 772, 790]]},
    master:   {name: 'Master Bedroom', card: 'card-master.jpg', frame: [205, 395, 640, 800],
               floor: [[245, 495, 380, 768], [380, 535, 598, 768]]},
    second:   {name: 'Second Bedroom', card: null, frame: [960, 555, 1430, 830],
               floor: [[1043, 648, 1386, 772], [1030, 648, 1043, 680]]},
  },
  doors: [
    [572, 452, 625, 540],    // living room - master bedroom
    [955, 500, 992, 556],    // hallway - study
    [768, 622, 812, 668],    // hallway - bathroom
    [962, 640, 1045, 700],   // hallway - second bedroom
    [1086, 548, 1130, 655],  // study - second bedroom
  ],
  block: [
    // living room
    [418, 210, 505, 432], [545, 125, 625, 222], [625, 198, 670, 236], [680, 168, 786, 402],
    [590, 248, 666, 377], [455, 135, 510, 216], [400, 350, 455, 406], [460, 382, 515, 462],
    [705, 366, 760, 442], [835, 130, 880, 186], [878, 188, 902, 226], [894, 140, 912, 194],
    // kitchen & dining
    [912, 61, 962, 174], [976, 108, 1019, 170], [1019, 58, 1066, 162], [1044, 140, 1062, 180],
    [1076, 108, 1269, 238], [1269, 108, 1330, 256], [940, 222, 1056, 312], [1169, 300, 1269, 340],
    [1269, 240, 1337, 340],
    // hallway
    [808, 750, 848, 802], [775, 560, 815, 618], [917, 405, 955, 460],
    // study
    [990, 383, 1030, 488], [980, 453, 1017, 512], [1030, 390, 1207, 482], [1113, 455, 1163, 528],
    [1209, 410, 1243, 476], [1250, 353, 1320, 492], [1213, 490, 1277, 560], [1193, 510, 1217, 556],
    [1303, 483, 1357, 556],
    // bathroom
    [672, 662, 722, 694], [728, 708, 772, 768],
    // master bedroom
    [280, 572, 492, 744], [240, 505, 282, 670], [385, 507, 428, 555], [295, 520, 342, 566], [230, 684, 276, 746],
    [540, 668, 598, 762], [568, 668, 598, 712],
    // second bedroom
    [1211, 646, 1362, 772], [1330, 712, 1386, 752], [1042, 727, 1084, 772], [1149, 600, 1186, 660],
  ],
};
