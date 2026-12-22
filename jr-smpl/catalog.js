const editions = [
  {
    "key": "kit00",
    "name": "Lobby Wax",
    "subtitle": "Breakbeat starter kit · 92 BPM",
    "genres": [
      "HIP HOP",
      "BREAKBEAT STARTER KIT"
    ],
    "patterns": 16,
    "kits": 1,
    "description": "A compact set of breakbeat drums for the first ten minutes of a session. The kick lands low and short, the snare has a dry edge, and the hats leave room for a chopped piano or a voice. Listen for the deep, rounded kick under the short, soft hat. Both demo sounds are included as alternatives to the original kit."
  },
  {
    "key": "kit01",
    "name": "Curb Cut Vol. 1",
    "subtitle": "Boom bap · 70–92 BPM",
    "genres": [
      "HIP HOP",
      "BOOM BAP"
    ],
    "patterns": 32,
    "kits": 9,
    "description": "A deep kick, a snare with a dry crack and just enough loose metal on top. This is the widest set in the series, from the open space of a slow rap verse to the drive of a 92 BPM head nod. Brownstone opens with a tight backbeat. Iron Gate follows with a heavier downbeat before Alley Rim and Knuckle take over."
  },
  {
    "key": "kit02",
    "name": "Curb Cut Vol. 2",
    "subtitle": "Golden era hip-hop · 92 BPM",
    "genres": [
      "HIP HOP",
      "GOLDEN ERA HIP-HOP"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Tight hats and a woody crack sit over kicks that land in pairs. The little replies between the loud hits give a looping sample movement without asking you to change the chop. Corner Shop Reply puts a small drum answer in the gap after the snare. The second bar turns the beat around."
  },
  {
    "key": "kit03",
    "name": "Curb Cut Vol. 3",
    "subtitle": "Hard boom bap · 94 BPM",
    "genres": [
      "HIP HOP",
      "HARD BOOM BAP"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "The kick comes right up to the front of the beat. A short snare and clipped hat keep the center clear for a bass line, a rap vocal or a single sour piano note. Brick Reply pairs a firm downbeat with a quick double. Short Fuse follows with more air between the hits."
  },
  {
    "key": "kit04",
    "name": "Curb Cut Vol. 4",
    "subtitle": "Dark boom bap · 76 BPM",
    "genres": [
      "HIP HOP",
      "DARK BOOM BAP"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Slow drums with a low center of gravity. A bright tick cuts across the kick, then the snare hangs in a wide pocket. A good place to start a stripped-back beat for a long verse. Hollow Reply opens with a high accent over the low drum. Hear how long the pocket stays open before the next pair of kicks."
  },
  {
    "key": "kit05",
    "name": "Curb Cut Vol. 5",
    "subtitle": "Funk breaks · 98 BPM",
    "genres": [
      "FUNK",
      "HIP HOP",
      "R&B",
      "FUNK BREAKS"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Quick doubles, loose metal and snare chatter push these funk breaks forward. There is enough movement in the top line to carry a bass riff for eight bars. Floor Show Turn opens with a rolling exchange between the snare and percussion. Dry Booth strips that exchange back to the pulse."
  },
  {
    "key": "kit06",
    "name": "Curb Cut Vol. 6",
    "subtitle": "Cut-up hip-hop · 88 BPM",
    "genres": [
      "HIP HOP",
      "CUT-UP HIP-HOP"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "A lopsided pocket for producers who like their samples in small pieces. Short drum answers and open gaps give you several places to start a new phrase inside one bar. Hard Left Break leads with doubled hits and a sharp backbeat. Listen for the spaces between the clusters."
  },
  {
    "key": "kit07",
    "name": "Suede AM Vol. 1",
    "subtitle": "Soul and R&B · 84 BPM",
    "genres": [
      "HIP HOP",
      "R&B",
      "SOUL AND R&B"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Soft edges on the hats, weight under the kick and a backbeat that leaves the end of a line open. These drums sit comfortably under electric piano, close vocals and a moving bass part. Slow Hand Turn starts with a loose shuffle. Off Centre Reply pulls the percussion back and gives the vocal more space."
  },
  {
    "key": "kit08",
    "name": "Suede AM Vol. 2",
    "subtitle": "Jazz rap and R&B · 78 BPM",
    "genres": [
      "HIP HOP",
      "R&B",
      "JAZZ RAP AND R&B"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "A slower, jazz-leaning pocket with little changes of weight across the snare and hats. The beat keeps moving even when the harmony stays on one chord. Maple Rim Break places a bright tap against the softer hat line. Listen to the short reply in bar two."
  },
  {
    "key": "kit09",
    "name": "Last Bus",
    "subtitle": "UK garage · 132 BPM",
    "genres": [
      "UKG",
      "UK GARAGE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Skipping kicks, clipped snares and small springy accents for UK garage. A straight bass note against the shuffled top line makes the gaps in the beat feel wider. Dub Plate Break opens with a push and pull between short, bright hits and a much lower kick."
  },
  {
    "key": "kit10",
    "name": "Westbound",
    "subtitle": "Ragga jungle · 164 BPM",
    "genres": [
      "JUNGLE",
      "RAGGA JUNGLE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Tumbling snare figures, chopped hats and sudden stops for ragga jungle. The effects give you a way to call the next section before the break comes back. Chase Break rolls across the bar line. Rush brings the kick and snare back into sharp focus."
  },
  {
    "key": "kit11",
    "name": "Night Run",
    "subtitle": "Drum and bass · 170 BPM",
    "genres": [
      "JUNGLE",
      "DRUM AND BASS"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "A compact kick and a hard snare hold the line while the high end changes direction. The short metallic effects work as punctuation between bass phrases. Half Light Turn puts a fast roll at the end of a tight two-bar phrase. Ghost follows with a lighter set of accents."
  },
  {
    "key": "kit12",
    "name": "Soft Rain",
    "subtitle": "Atmospheric jungle · 160 BPM",
    "genres": [
      "JUNGLE",
      "ATMOSPHERIC JUNGLE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Airy hats, quick little snare turns and long, glassy effects for atmospheric jungle. The drums move at full speed while the chords can take their time. Open Room Break keeps the kick clear under a restless top line. Ride Out shifts the emphasis back to the snare."
  },
  {
    "key": "kit13",
    "name": "Lake Street",
    "subtitle": "Chicago house · 123 BPM",
    "genres": [
      "HOUSE",
      "CHICAGO HOUSE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "A steady floor under open hats and small rolling accents. These Chicago house grooves give a piano stab or a one-note bass line plenty to play against. Piano Bar Reply puts the bright hat between the kicks. Hear how the top line changes while the bottom stays put."
  },
  {
    "key": "kit14",
    "name": "Low Season",
    "subtitle": "Deep house · 119 BPM",
    "genres": [
      "HOUSE",
      "DEEP HOUSE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "Warm low drums hold a steady pulse under metallic taps and a short backbeat. A small change in the percussion is enough to turn a deep house groove around. Low Light Reply opens with a round pulse and a clipped answer between kicks. Listen for the space left for a chord."
  },
  {
    "key": "kit15",
    "name": "Open Late",
    "subtitle": "Disco house · 122 BPM",
    "genres": [
      "HOUSE",
      "DISCO HOUSE"
    ],
    "patterns": 16,
    "kits": 4,
    "description": "The kick stays steady while bright hats and syncopated accents pull the groove forward. A natural fit for chopped strings, octave bass and short guitar chords. Hand Line Break puts the percussion in front. Mirror Ball Reply trades that busy top line for a cleaner backbeat."
  },
  {
    "key": "kit16",
    "name": "Phase Two",
    "subtitle": "Techno · 136 BPM",
    "genres": [
      "TECHNO"
    ],
    "patterns": 28,
    "kits": 4,
    "description": "A hard floor kick under an open hat, a bright ride and a dry clap. Push the last bar with a steel roll, trade hits between two toms or cut the ride short before the drop. Acid Room Ride opens with bright metal over the kick. Listen for the space it leaves when Piano Bar Shift takes over."
  },
  {
    "key": "kit17",
    "name": "Still Water",
    "subtitle": "Dub techno · 128 BPM",
    "genres": [
      "TECHNO",
      "DUB TECHNO"
    ],
    "patterns": 28,
    "kits": 4,
    "description": "Round kicks leave space for brushed snares, filtered hats and small taps with dark echoes. Carry a chord across the bar line or drop the kick and leave just the rim repeating. Dawn Shift leaves a trail of percussion between the kicks. Silk Floor Shift moves the emphasis to the offbeat."
  }
];
