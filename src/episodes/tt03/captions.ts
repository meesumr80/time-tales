import type { Cue } from "../../lib/timeline";

/**
 * Full verbatim sentence-level cues from episodes/03-sleep-in-medieval-castles/voiceover.txt (~150 wpm, ~9:25 total).
 * Replace startMs/endMs from 3.srt after recording, keeping cue order identical.
 */
export const CUES: Cue[] = [
  // 1. Hook (0 - 6)
  { startMs: 0, endMs: 5600, text: "Tonight, you'll pull a blanket over yourself, and the heating will hum all night." },
  { startMs: 5600, endMs: 10000, text: "Now put yourself in a stone castle in January 1300." },
  { startMs: 10000, endMs: 15600, text: "The wind is coming through the window, and there's no glass in it." },
  { startMs: 15600, endMs: 21200, text: "A thin skin of ice has formed on the water pitcher beside your bed." },
  { startMs: 21200, endMs: 26400, text: "Your breath hangs in the dark air like chimney smoke." },
  { startMs: 26400, endMs: 33600, text: "Outside, snow is piling against the battlements, and inside, the walls are two metres of solid, freezing limestone." },
  { startMs: 33600, endMs: 37200, text: "You have to make it to sunrise." },

  // 2. Myth + Question (7 - 12)
  { startMs: 37200, endMs: 44400, text: "Most movies show medieval castles as cosy, candlelit palaces where kings and queens lived in warm luxury." },
  { startMs: 44400, endMs: 50000, text: "Even when it's snowing outside, the great hall looks like a ski lodge." },
  { startMs: 50000, endMs: 53600, text: "That picture is almost completely backwards." },
  { startMs: 53600, endMs: 63200, text: "As English Heritage notes, thick stone walls, tiny unglazed windows, and inefficient open fires made the classic castle a serious challenge to keep warm." },
  { startMs: 63200, endMs: 70800, text: "Stone doesn't hold heat the way wood or modern insulation does—it drinks heat right out of the room." },
  { startMs: 70800, endMs: 76800, text: "So how did anyone in a castle sleep through a winter night without freezing?" },

  // 3. Open Loop (13 - 14)
  { startMs: 76800, endMs: 81600, text: "The cleverest trick they had wasn't a fire or a blanket." },
  { startMs: 81600, endMs: 87200, text: "It was something they did at two in the morning—and we'll get to it." },

  // 4. Section 1: The Building Is Against You (15 - 33)
  { startMs: 87200, endMs: 93200, text: "First, you have to understand why the building itself was working against you." },
  { startMs: 93200, endMs: 100400, text: "Walk up to a window in an ordinary medieval castle, and you won't find clear panes of glass." },
  { startMs: 100400, endMs: 104400, text: "Most medieval windows had no glass at all." },
  { startMs: 104400, endMs: 112000, text: "Instead, heavy wooden shutters were what kept out the wind, the rain, the insects, and the birds." },
  { startMs: 112000, endMs: 117200, text: "Other openings were covered with wooden panels or stretched parchment." },
  { startMs: 117200, endMs: 122800, text: "Clear glass did exist, of course, but it was an eye-watering luxury." },
  { startMs: 122800, endMs: 127200, text: "Glazed windows were a sign of immense royal wealth." },
  { startMs: 127200, endMs: 134400, text: "Most castles had to settle for linen cloth dipped in resin or tallow, or tight lattices of woven willow." },
  { startMs: 134400, endMs: 142800, text: "Those let a dull, milky daylight trickle into the room—while blocking the view and letting the winter chill seep straight through." },
  { startMs: 142800, endMs: 149200, text: "In fact, we know just how rare real glass was from the king's own accounting books." },
  { startMs: 149200, endMs: 158800, text: "Royal records show that in 1245, the Queen's Chamber at Guildford Castle was fitted with glazed windows, complete with opening casements and internal shutters." },
  { startMs: 158800, endMs: 166000, text: "Having real glass in a bedroom was such an extraordinary luxury that the clerks wrote it straight into the royal accounts." },
  { startMs: 166000, endMs: 170800, text: "And if the windows were bad, the heating wasn't much better." },
  { startMs: 170800, endMs: 178400, text: "Early castles often relied on a central fire pit right in the middle of the main hall's stone floor." },
  { startMs: 178400, endMs: 185200, text: "It gave off warmth and light, yes—but the smoke had to find its own way up to a hole in the roof." },
  { startMs: 185200, endMs: 192400, text: "That left the side chambers freezing cold, and the main hall thick with eye-watering woodsmoke." },
  { startMs: 192400, endMs: 201200, text: "Later builders moved the hearth up against a stone wall and added a broad stone hood to catch the smoke and funnel it up a chimney." },
  { startMs: 201200, endMs: 208000, text: "It cleared the air, though a fireplace still wasted most of its heat straight up the flue." },
  { startMs: 208000, endMs: 215200, text: "Today, you notice when a window is a little draughty. They had windows made of greasy cloth." },

  // 5. Section 2: Where You Slept Depended on Who You Were (34 - 56)
  { startMs: 215200, endMs: 222400, text: "So if the building couldn't keep you warm, where you slept depended entirely on who you were." },
  { startMs: 222400, endMs: 227200, text: "In early medieval great halls, privacy didn't really exist." },
  { startMs: 227200, endMs: 234800, text: "Everyone in the castle ate in the hall, worked in the hall, and—when night fell—slept in the hall." },
  { startMs: 234800, endMs: 243200, text: "Even the castle lord and lady slept right there at one end, separated from the rest of the room by nothing more than a hanging curtain." },
  { startMs: 243200, endMs: 248800, text: "For the servants, soldiers, and kitchen staff, bedtime was a nightly scramble." },
  { startMs: 248800, endMs: 257600, text: "They jostled for space on shared straw mattresses, or curled up directly in the straw and dried rushes spread across the stone floor." },
  { startMs: 257600, endMs: 265200, text: "In January, a spot near the dying embers in the great hall was the most valuable real estate in the building." },
  { startMs: 265200, endMs: 271600, text: "Now, take a guess: how many people do you think shared a single bed in the Middle Ages?" },
  { startMs: 271600, endMs: 274800, text: "Two? Three?" },
  { startMs: 274800, endMs: 283600, text: "In reality, family members, servants, and even passing travellers regularly slept together—sometimes with several people packed side by side into one bed." },
  { startMs: 283600, endMs: 290400, text: "It wasn't awkward or unusual. In a freezing building, another human body was a free radiator." },
  { startMs: 290400, endMs: 294400, text: "The rich, naturally, had a much better setup." },
  { startMs: 294400, endMs: 302000, text: "As castles evolved, lords and ladies moved into private upstairs chambers—and inside those chambers, they built a bed inside a room." },
  { startMs: 302000, endMs: 310400, text: "A wealthy medieval bed had a sturdy wooden frame, a roof overhead, and thick woollen or velvet curtains hanging on all four sides." },
  { startMs: 310400, endMs: 316800, text: "Pull those curtains shut, and you trapped a tiny pocket of air around your feather mattress." },
  { startMs: 316800, endMs: 324800, text: "Within minutes, your own body heat warmed that fabric cabin by several degrees, blocking every draught from the shutters." },
  { startMs: 324800, endMs: 334000, text: "Rooms without fireplaces were warmed with moveable metal fire stands—braziers filled with glowing charcoal—though you had to be careful with the fumes." },
  { startMs: 334000, endMs: 341600, text: "And here's a detail most people miss about those gorgeous castle tapestries you see in museums today." },
  { startMs: 341600, endMs: 346800, text: "They weren't just there to show off hunting scenes or family crests." },
  { startMs: 346800, endMs: 356000, text: "Thick woven woollen tapestries hung a few inches out from the bare stone walls added desperately needed insulation, stopping the freezing masonry from sucking warmth out of the room." },
  { startMs: 356000, endMs: 362800, text: "In fact, tapestries were so essential that medieval nobles didn't leave them behind when they travelled." },
  { startMs: 362800, endMs: 373200, text: "When a lord moved from one castle to another, the entire household packed up the beds, the linen, the tapestries, the tableware, the candlesticks, and the chests, loaded them onto wagons, and hauled them down the road." },
  { startMs: 373200, endMs: 382400, text: "Imagine your blankets, curtains, and wallpaper all going in the car every time you travel—just because the next house waiting for you is bare, freezing stone." },

  // 6. Section 3: The Twist — 2 A.M. Secret (57 - 73)
  { startMs: 382400, endMs: 390400, text: "Still, even with greased cloth at the windows, tapestries on the walls, and curtains around the bed, there was one massive problem left." },
  { startMs: 390400, endMs: 398000, text: "No matter how big a fire you built at nine o'clock at night, by two in the morning, the logs had burned down to grey ash." },
  { startMs: 398000, endMs: 403200, text: "And when the fire died, the stone castle started winning again." },
  { startMs: 403200, endMs: 410000, text: "That brings us to the 2 a.m. secret—and it turns out, medieval people didn't sleep the way we do at all." },
  { startMs: 410000, endMs: 419600, text: "For years, historian Roger Ekirch at Virginia Tech combed through thousands of pages of early literature, court records, personal diaries, and old medical books." },
  { startMs: 419600, endMs: 426800, text: "And across all of them, he kept stumbling over the same strange phrase: 'first sleep' and 'second sleep.'" },
  { startMs: 426800, endMs: 434000, text: "He found more than five hundred references to it, stretching all the way back to Homer's Odyssey." },
  { startMs: 434000, endMs: 440800, text: "Before electric lights and modern alarm clocks, people didn't usually sleep in one solid eight-hour block." },
  { startMs: 440800, endMs: 446400, text: "They went to bed shortly after dark for a 'first sleep' lasting a few hours." },
  { startMs: 446400, endMs: 455200, text: "Then, around midnight or two in the morning, they woke up for an hour or two of quiet wakefulness—before drifting back off into a 'second sleep' until dawn." },
  { startMs: 455200, endMs: 462000, text: "And in a freezing medieval castle, that middle-of-the-night waking hour wasn't a nuisance. It was survival." },
  { startMs: 462000, endMs: 468800, text: "Picture a dark great hall at two in the morning. The wind is rattling the wooden shutters. The fire has sunk low." },
  { startMs: 468800, endMs: 478400, text: "Quietly, a servant—or whoever was on watch—stirs awake in the straw, walks over to the hearth, pokes the glowing embers back to life, and lays a fresh log across the coals." },
  { startMs: 478400, endMs: 486800, text: "Across the hall, the sleeping bodies curled near the hearth shift, pull their cloaks tighter, and settle back down as fresh warmth radiates across the rushes." },
  { startMs: 486800, endMs: 493200, text: "In a world without thermostats, the fire that kept everyone alive had to be fed by hand in the dark." },
  { startMs: 493200, endMs: 503200, text: "To be completely honest, historians still debate the details. As Medievalists.net points out, whether segmented 'two-shift' sleep was the universal rule for everyone across medieval society is still an open argument among scholars." },
  { startMs: 503200, endMs: 508800, text: "Not every castle, peasant cottage, or monastery kept the exact same schedule." },
  { startMs: 508800, endMs: 516000, text: "But whether you woke up on purpose or because your toes were turning to ice, someone had to keep those embers alive until sunrise." },

  // 7. Bring It Home (74 - 77)
  { startMs: 516000, endMs: 521200, text: "Think about how much has changed between that hall and your bedroom tonight." },
  { startMs: 521200, endMs: 528800, text: "Today, a silent thermostat on your wall does all night what a shivering servant once had to do by hand at two in the morning." },
  { startMs: 528800, endMs: 538400, text: "You probably sleep alone—or with one partner—under lightweight synthetic duvets, instead of piling into a shared straw mattress because warm bodies were the best heaters in the room." },
  { startMs: 538400, endMs: 549200, text: "And if you ever find yourself wide awake at two in the morning staring at the ceiling, at least one sleep psychologist has suggested that waking up briefly in the middle of the night may simply be part of normal human physiology—a quiet echo of the way people rested for thousands of years." },

  // 8. Ending (78 - 80)
  { startMs: 549200, endMs: 554800, text: "Tonight, you'll pull a blanket over yourself and won't think about it once." },
  { startMs: 554800, endMs: 564000, text: "Seven hundred years ago, staying warm until morning took stone, cloth, shared beds, and someone willing to get up in the dark to keep the fire alive." },
  { startMs: 564000, endMs: 572000, text: "So here's a question for the comments: would you rather share a warm bed with four strangers—or sleep alone on a freezing castle floor?" },
];
