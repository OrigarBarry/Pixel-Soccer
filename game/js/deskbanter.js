// ====================================================================
//  BALL TALK: the cast's personalities, their chirps, and Mr Anderson's post-game interviews.
//  Everyone on the show has a character of their own:
//   THE BONE (Barron Barracuda, 31): loud, vain about his suits, old-school, superstitious. Bald, and very shiny. Married:
//   his wife hates every suit he owns, laughs at them and at him, and loves him (and, secretly, the suits) all the same.
//   T (52): the deadpan straight man. Dry, a little dark, unimpressed, and the best at getting under Bone's skin. Bone and
//   Anderson (both 31) tease him about being dad-age.
//   The rotating co-hosts (Sterling, Deb, Skip, Todd, Brooke) are described with their lines further down.
//   MR ANDERSON: the Replay Centre. A former star power forward ("the Anderson Era") who never stopped training and
//   never stopped telling you about it. The flexing is him reliving the glory days. He eats, flexes and lives in the gym: more brawn
//   than brain, and the desk never lets him forget it.
//  The three chirp each other constantly; a show gets one or two exchanges, never the same one twice running.
// ====================================================================
const DESK_PERSONA = {
  t: 'deadpan', dana: 'stats', marcus: 'coach', priya: 'insider', gord: 'oldtimer', kenji: 'hype',
};

// ---------- the chirps: [speaker, text], speaker 0 = the co-host, 1 = The Bone. {suit} = today's suit, {host} = the co-host
const CHIRPS = {
  // Bone's suits (beyond "a suit nobody asked for")
  suit: [
    [[0, 'Bone, is that a suit or a cry for help?'], [1, 'It\'s the {suit}! It\'s a statement!'], [0, 'So is a fire alarm.']],
    [[0, 'I want everyone at home to know: we did ask him to change.'], [1, 'You can\'t change perfection, {host}.']],
    [[1, 'Notice anything today, {host}?'], [0, 'The colour-blind fans calling in to say thank you?'], [1, 'Jealousy is a terrible look on you.']],
    [[0, 'The {suit}. Bone, the curtains want their pattern back.'], [1, 'These curtains have won awards!'], [0, 'For what?']],
    [[0, 'Our cameras had to recalibrate for that suit.'], [1, 'Good. Raise the standard!']],
    [[1, 'This suit has a matching tie. On purpose. You know what that takes?'], [0, 'A lot of confidence and no mirrors.']],
    [[0, 'Somewhere a sofa from 1978 is missing its cover.'], [1, 'Vintage, {host}. The word is VINTAGE.']],
    [[1, 'My tailor says the {suit} is the boldest thing he\'s ever made.'], [0, 'Is your tailor okay?'], [1, 'He\'s resting.']],
  ],
  // Bone's head: shiny
  head: [
    [[0, 'Could we dim the studio lights? Bone\'s head is blinding the camera again.'], [1, 'That\'s called a healthy glow!']],
    [[0, 'Bone, I can see the scoreboard in your forehead.'], [1, 'Then you know we\'re WINNING.']],
    [[1, 'You know why I don\'t wear a hat?'], [0, 'Pilots use your head to land at night?'], [1, '...That\'s not why.']],
    [[0, 'The lighting crew says you count as a second key light.'], [1, 'Bill me for it. I\'m worth it.']],
    [[0, 'Bone polished his head for the show. I could do my makeup in it.'], [1, 'You\'re welcome to. Two dollars a minute.']],
    [[1, 'Mower guy says I give the best shine in the building.'], [0, 'He was talking about the pitch, Bone.']],
  ],
  // Mr Anderson's glory days, from the desk
  anderson: [
    [[0, 'Mr Anderson flexed in the parking lot again.'], [1, 'At who?'], [0, 'At his own car. He said it "remembers the Anderson Era."']],
    [[1, 'Anderson told me he once scored a goal with his shoulder. On purpose.'], [0, 'He tells that story every day.'], [1, 'And every day it gets better!']],
    [[0, 'Did Anderson really have his own cereal back in his playing days?'], [1, 'Had his own CEREAL. "Anderson-Os". Protein in every loop.']],
    [[1, 'Anderson still does a victory lap after he parks.'], [0, 'Glory days, Bone. Glory days.']],
    [[0, 'Anderson\'s gym bag has his old jersey in it. He wears it to bench press.'], [1, 'Number never retired, he says. "Retiring is for quitters."']],
    [[1, 'Every time Anderson flexes, he says "that one\'s for the fans of '+'\'03."'], [0, 'There were no fans in \'03, Bone. He played in an empty pitch once and never let it go.']],
  ],
  // the co-host's own character
  deadpan: [
    [[1, 'T, give me some energy! It\'s soccer night!'], [0, 'This is my energy, Bone.'], [1, 'Unbelievable.']],
    [[1, 'Did you see my power ranking? Bold!'], [0, 'I saw it. I\'m still recovering.']],
    [[1, 'T, I need you to be excited for once.'], [0, 'I\'m thrilled. Look at my face.'], [1, '...Same face as always!']],
  ],
  stats: [
    [[1, 'They just want it more, Dana!'], [0, 'Their expected goals say otherwise, Bone.'], [1, 'You can\'t measure HEART.'], [0, 'I can measure shots. Hearts don\'t score.']],
    [[0, 'Bone, your predictions are right forty-one percent of the time.'], [1, 'That\'s nearly HALF!']],
  ],
  coach: [
    [[0, 'It\'s about structure, Bone. Their neutral-zone gap is too wide.'], [1, 'It\'s about WANT, Marcus!'], [0, 'You can\'t draw "want" on a whiteboard.']],
    [[1, 'Marcus, you brought the whiteboard again?'], [0, 'Somebody on this panel has to explain the soccer.']],
  ],
  insider: [
    [[1, 'Priya, I have a source too!'], [0, 'Your source is your barber, Bone.'], [1, '...I don\'t have a barber.'], [0, 'Exactly.']],
    [[0, 'My sources say a trade is close.'], [1, 'My sources say I look GREAT today.'], [0, 'Your sources are mirrors.']],
  ],
  oldtimer: [
    [[0, 'Back in my day, we didn\'t have suits like that.'], [1, 'Back in your day you didn\'t have COLOUR, Gord.']],
    [[0, 'In \'74 I played a whole half with one run.'], [1, 'Was the other one in the shop?'], [0, 'It was in a snowbank in Moose Jaw. Long story.']],
  ],
  hype: [
    [[0, 'Bone, that suit is giving main character energy.'], [1, 'I don\'t know what that means but THANK you, Kenji.']],
    [[0, 'The chat is going off about your head, Bone.'], [1, 'What chat?! Who\'s chatting?!'], [0, 'Everyone, Bone. Everyone.']],
  ],
};

// ---------- MORE OF THE REAL CAST (Nov 23, from Barry): Bone's wife hates every suit he owns, laughs at them and at him, and
// loves him (and, secretly, the suits) all the same. T is 52: Bone and Anderson (both 31) tease him about being dad-age, and
// he answers deadpan and a little dark. Anderson eats, flexes and lives in the gym: more brawn than brain.
CHIRPS.wife = [
  [[0, "Does your wife know you left the house like that?"], [1, "She took a PICTURE!"], [0, "For evidence, Bone."]],
  [[0, "Your wife called the station. She said, and I quote, 'Please.'"], [1, "That's love, {host}."]],
  [[1, "My wife hates every suit I own. Every single one."], [0, "And yet she married you."], [1, "So who's really winning?"]],
  [[1, "My wife hid the {suit} in the garage."], [0, "And you found it."], [1, "Behind the snow tires! She was very proud of that spot."]],
  [[1, "My wife said if I wore this on TV she'd leave me."], [0, "And?"], [1, "She ironed it. That woman loves me."]],
  [[0, "Bone, how does your wife feel about the {suit}?"], [1, "She laughed for ten minutes. Then she fixed my tie."]],
  [[1, "My wife rates my suits out of ten."], [0, "What did this one get?"], [1, "She said 'Barron, no.' That's not a number, so I'm calling it a ten."]],
  [[0, "I hear your wife watches the show in sunglasses."], [1, "She says it's the head. It's the suit. It's BOTH."]],
  [[1, "My wife says I dress like a kid's birthday party."], [0, "She's being kind."], [1, "She IS kind. That's why she married me."]],
  [[0, "Bone, your wife sent a note for you."], [1, "Read it!"], [0, "'Love you. Please take the tie off before dinner.'"]],
  [[1, "My wife and I have a deal. I pick the suits, she picks the restaurant."], [0, "Where are you eating tonight?"], [1, "Somewhere dark. She was very specific."]],
  [[0, "Did your wife really try to donate that suit?"], [1, "Twice! The charity sent it back. With a note."], [0, "What did it say?"], [1, "'We have standards.' They're jealous."]],
  [[1, "You know what my wife said when she first saw the {suit}?"], [0, "'Who let you in?'"], [1, "'Oh no.' But she was SMILING."]],
  [[0, "Bone's wife is in the building tonight, folks. Let's all send her our sympathies."], [1, "She's waving! She's covering her face, but she's waving!"]],
  [[1, "My wife says I'm not allowed to wear this to her mom's."], [0, "Smart woman."], [1, "So I wore it HERE. Loophole!"]],
  [[0, "Bone, your wife has seen every suit you own. How is she still with you?"], [1, "She says I'm worth it. Mostly. On a good day."]],
  [[1, "My wife bought me a nice grey suit for my birthday."], [0, "Where is it?"], [1, "In the closet. Being grey. Somebody has to."]],
  [[0, "Has your wife ever picked a suit for you, Bone?"], [1, "Once. It was beige. Nobody recognized me."], [0, "Bliss."]],
  [[1, "Big news: my wife says this one is 'the least bad yet.'"], [0, "Congratulations."], [1, "I'm having it framed."]],
  [[0, "Your wife told our producer she secretly likes the suits."], [1, "I KNEW IT!"], [0, "She also said to deny it if you asked."]],
  [[1, "My wife laughs every time I get dressed."], [0, "Every time?"], [1, "Every time! Happy wife, happy life."], [0, "That's not why she's laughing, Bone."]],
  [[0, "How long does it take your wife to get ready?"], [1, "Ten minutes. Then forty-five to talk me out of the tie."]],
  [[1, "My wife says the {suit} makes me look like a lamp."], [0, "A lamp?"], [1, "A FANCY lamp. She was very clear on the fancy."]],
  [[0, "Bone, I think your wife deserves an award."], [1, "For what?"], [0, "Courage. Every single morning."]],
  [[1, "My wife packed my lunch today. There was a note in it."], [0, "Sweet. What did it say?"], [1, "'Don't spill on the suit. Actually, go ahead.'"]],
  [[0, "Bone, your wife just texted the show."], [1, "What did she say?!"], [0, "'He looks ridiculous. I love him. Don't tell him the first part.'"]],
  [[1, "My wife made me promise: one normal suit this year."], [0, "Which one is it?"], [1, "We're still negotiating. It's November."]],
  [[0, "Is it true your wife has a 'suit jar'? A dollar every time you wear plaid?"], [1, "She's saving for a vacation."], [0, "Where?"], [1, "Somewhere I can't pack the suits."]],
];
// T, 52: the dad-age jokes (speaker 0 is T)
CHIRPS.deadpan.push(
  [[1, "T, you're 52. That's not a co-host, that's a chaperone."], [0, "Somebody has to sign your permission slips."]],
  [[1, "T, did you watch the game or fall asleep at eight?"], [0, "Both. The game was better asleep."]],
  [[0, "Bone, you're 31 and you talk like a man who owns a lawn chair."], [1, "Old-school never goes out of style!"], [0, "Neither does denial."]],
  [[1, "T, my dad has the same shoes as you."], [0, "Your dad has taste."], [1, "He's SIXTY!"], [0, "And he still has taste. Unlike his son."]],
  [[1, "T, what was soccer like before colour TV?"], [0, "Quieter. Nobody could see your suits."]],
  [[1, "Anderson says you groan every time you sit down, T."], [0, "I groan every time Anderson talks. He's confused about the timing."]],
  [[1, "T, you've been watching soccer since before I was born!"], [0, "And I'll be watching after I'm gone. They promised me a seat on the halfway line."]],
  [[1, "Do you need a cushion, T? Anderson brought you a cushion."], [0, "Tell Anderson I'd like to be buried with it."]],
  [[1, "T, you know what they call a guy your age on a soccer team?"], [0, "The coach."], [1, "I was going to say 'grandpa.'"], [0, "The coach, Bone."]],
  [[1, "T, the kids online say you're giving 'dad energy' tonight."], [0, "I'm giving the energy I have left. Which is very little."]],
  [[1, "Big night, T! You staying up for the late game?"], [0, "I'll be asleep in my chair with the TV on, like a normal man."]],
  [[1, "T, when you were a kid, were the balls made of leather?"], [0, "Leather, laces and regret. Heading one was a medical event."]],
  [[1, "T, is it true your knees sound like the referee's whistle?"], [0, "Only when I stand up. So, rarely."]],
  [[1, "T, your reading glasses are on your head."], [0, "I know where they are, Bone. I'm 52, not dead."], [1, "Not YET!"], [0, "Thank you. That's the nicest thing you've said all week."]],
  [[1, "T, do you remember the old arena?"], [0, "I remember all of them. I plan to outlive this one too. It's my only goal."]],
  [[1, "T, how's the back?"], [0, "Still attached. Same as my disappointment in your suit."]],
  [[0, "When I was your age, Bone, I was already tired."], [1, "And now?"], [0, "Now I'm a professional."]],
  [[1, "T, my mom says hi. She says you two went to school together."], [0, "We did not."], [1, "She says you look like you did."]],
  [[1, "T, why do you hold your phone at arm's length like that?"], [0, "It's the only exercise I get. Anderson's very jealous."]],
  [[1, "T, the producer wants more energy!"], [0, "Tell him I'm saving it. For my retirement. And then my funeral. In that order."]],
  [[1, "Anderson's calling you 'Pops' again, T."], [0, "Let him. He's in my will. I left him a book. He'll never open it."]],
  [[1, "T, quick: name a song that came out this year."], [0, "No."], [1, "ANY song!"], [0, "The anthem. It's been out a while."]],
  [[0, "Bone, I've done a lot of these shows. This might be the one that finishes me."], [1, "It's the suit, isn't it?"], [0, "It's the suit."]],
  [[1, "T, you're the only man I know who reads the newspaper. On PAPER."], [0, "It's how I find out who died. Mostly I'm checking it isn't me."]],
  [[1, "T, you ever been to a concert?"], [0, "Once. In 1991. I'm still waiting for my ears to come back."]],
  [[1, "T, Anderson and I are going out after the show. Want to come?"], [0, "It starts after nine, Bone. That's illegal at my age."]],
  [[1, "T, I bet you can't name three players under twenty-five."], [0, "I can't name three people under twenty-five. I've made my peace with it."]],
  [[1, "T, you looked so peaceful during that last highlight."], [0, "I was praying, Bone. For it to end."]],
  [[1, "T, they named a seniors' discount after you!"], [0, "Good. The first thing in this building that's worth anything."]],
  [[1, "T! You took the stairs today! At YOUR age!"], [0, "The elevator was full of Anderson. Both of him."]],
);
// Mr Anderson: brawn over brain, from the desk
CHIRPS.anderson.push(
  [[0, "Anderson read a book once."], [1, "Which one?"], [0, "He's still on the cover."]],
  [[1, "Anderson asked me how to spell 'protein.'"], [0, "Did he get it?"], [1, "He got it right! It's the only word he's ever gotten right."]],
  [[0, "Anderson asked me what the 'ET' in extra time stands for."], [1, "What did you tell him?"], [0, "'Extra time.' He looked disappointed. He was hoping for the alien."]],
  [[1, "Anderson thinks a set piece is a workout."], [0, "To be fair, he does three sets in the car park after every game."]],
  [[0, "Anderson tried to bench the desk this morning."], [1, "Did he get it up?"], [0, "Twice. Then he asked where his coffee went. It was on the desk."]],
  [[1, "Anderson's idea of a hard question is 'chicken, or more chicken?'"], [0, "And he still needs a minute."]],
  [[0, "Anderson asked if 'analytics' is a kind of squat."], [1, "Is it?"], [0, "Bone."]],
  [[1, "I saw Anderson's grocery list. It says 'eggs' forty times."], [0, "Forty-one. The last one says 'eggs?' Like he wasn't sure."]],
  [[0, "Anderson went to the gym twice today."], [1, "Twice?"], [0, "He forgot he'd already been."]],
  [[1, "Anderson tried to read the standings."], [0, "And?"], [1, "He did curls with the clipboard. Called it a win."]],
  [[0, "Anderson asked our producer for 'the Wi-Fi number.'"], [1, "What's his password?"], [0, "'GUNS.' All caps. He flexed while he typed it."]],
  [[1, "Anderson eats six meals a day."], [0, "Seven. He doesn't count the one in the car."]],
  [[0, "Anderson brought a protein shake to trivia night."], [1, "How'd he do?"], [0, "Zero points. Best-hydrated team in the room, though."]],
  [[1, "Anderson ripped a shirt in the replay meeting."], [0, "Doing what?"], [1, "Pointing at the screen. Just pointing."]],
  [[0, "Anderson says he doesn't need a calculator. He has his hands."], [1, "Ten fingers!"], [0, "He did our goal difference. We're now minus forty."]],
  [[1, "Anderson calls his mirror 'the scout.' Says it never lies."], [0, "It's the only thing in that gym he reads."]],
  [[0, "Anderson asked how many halves are in a soccer game."], [1, "He PLAYED the sport!"], [0, "He says he mostly remembers the warm-ups."]],
  [[1, "Anderson can lift a car."], [0, "He can't FIND his car, Bone. Lot B. Every night. Security walks him."]],
  [[0, "Anderson made his own highlight reel."], [1, "Goals?"], [0, "Forty minutes of him lifting. One goal at the end. He cut it off halfway."]],
  [[1, "Anderson got a fitness watch to count his steps."], [0, "It counts his flexes now. It ran out of numbers."]],
  [[0, "We asked Anderson to explain the high press."], [1, "And?"], [0, "He described a bench press. For ten minutes. With demonstrations."]],
  [[1, "Anderson thinks a hat trick is a magic show."], [0, "He asked for three hats so he could 'do it right.'"]],
  [[0, "Anderson put 'carbs' on the whiteboard. Under 'game plan.'"], [1, "What else was on it?"], [0, "Nothing. Just carbs. Underlined."]],
  [[1, "Anderson asked if the sin bin is where you keep your cheat meals."], [0, "There's no sin bin in soccer, Bone."], [1, "He took it very hard."]],
  [[0, "Anderson's been trying to learn the rules."], [1, "How's that going?"], [0, "He learned 'nutmeg.' He thinks it's a supplement."]],
  [[1, "Anderson flexed at the vending machine today."], [0, "Did it work?"], [1, "It gave him two bars. He says it respects him."]],
);
// ('03 would make him about eight: his playing days are later than that)
for (const ex of CHIRPS.anderson) for (const ln of ex) ln[1] = ln[1].replace(/'03/g, '\'17');
// a couple more of the old favourites, so the openers don't run dry
CHIRPS.suit.push(
  [[0, "Bone, the {suit} just got its own fan club."], [1, "Finally! Recognition!"], [0, "It's a support group, Bone."]],
  [[1, "You know how many people stopped me on the way in tonight?"], [0, "Security?"], [1, "...Mostly security."]],
  [[0, "Our sound guy says the {suit} is too loud. He's not talking about the colour."], [1, "It's the sequins. They're cheering."]],
  [[1, "When I walk into a room in the {suit}, people go quiet."], [0, "It's called shock, Bone."]],
  [[0, "If the {suit} wins tonight, will you retire it?"], [1, "Retire it? I'm going to hang it from the rafters!"]],
  [[1, "Tailor said the {suit} took three weeks."], [0, "To make?"], [1, "To stop him crying."]],
  [[0, "Bone, is that the {suit}, or did a parade get lost?"], [1, "A parade would be LUCKY to look this good."]],
  [[1, "I wore the {suit} to the grocery store."], [0, "How'd that go?"], [1, "They asked me to do the announcements."]],
  [[0, "The {suit} has more stripes than the referees."], [1, "And it's never made a bad call."]],
  [[1, "Kids at the stadium asked for a picture with the {suit}."], [0, "With the suit?"], [1, "I was IN it! ...They cropped me out."]],
  [[0, "Bone, the {suit} is giving our graphics team a headache."], [1, "Tell them to rise to the occasion!"], [0, "They're lying down, Bone."]],
  [[1, "Guess how many pockets the {suit} has."], [0, "I don't want to."], [1, "NINE. One's just for gum."]],
  [[0, "Viewers at home, if you have a pet, please move it away from the screen."], [1, "Animals LOVE this suit!"], [0, "The dog at the station hid, Bone."]],
  [[1, "This suit's been to three weddings."], [0, "Invited?"], [1, "...It was invited. I came with it."]],
  [[0, "Is the {suit} machine washable?"], [1, "Nothing about this suit is safe for machines, {host}."]],
  [[1, "You think the {suit} is loud? You should hear the lining."], [0, "Please don't open the jacket."], [1, "Too late."]],
  [[0, "The fashion critics weighed in on the {suit}."], [1, "And?"], [0, "One of them just wrote 'why' forty times."]],
  [[1, "The {suit} is one of a kind."], [0, "We're all very grateful for that."]],
  [[0, "Bone, the guys in the truck have a bet on how long you keep the jacket on."], [1, "All night!"], [0, "The over-under was four minutes."]],
  [[1, "I've been offered money for this suit."], [0, "To buy it?"], [1, "To burn it. Nice people, though."]],
);
CHIRPS.head.push(
  [[1, "I moisturize this head every morning."], [0, "We can tell. The camera's sliding off it."]],
  [[0, "Bone, the groundsman wants to borrow your head to dry the penalty spot."], [1, "And? Did it work?"], [0, "It's bone dry, Bone. So's the spot."]],
  [[1, "Kids ask to rub my head for luck."], [0, "Does it work?"], [1, "Ask the kid who found twenty bucks."]],
  [[0, "The arena put a 'wet floor' sign next to Bone's chair."], [1, "Slander! This is a DRY shine."]],
  [[1, "Do you know what I spend on hair products?"], [0, "Nothing, Bone."], [1, "EXACTLY. I'm a genius."]],
  [[0, "A keeper in the league says he can see his reflection in your head."], [1, "Tell him to stop checking himself out!"]],
  [[1, "When it's sunny, I don't need sunscreen. I just reflect it."], [0, "That's not how that works."]],
  [[0, "We had to put anti-glare film on camera two."], [1, "For the head?"], [0, "For the head and the suit. Two layers."]],
  [[1, "My head has never had a bad hair day."], [0, "It's never had a hair day, Bone."]],
  [[0, "A fan sent in a sign: 'BONE'S HEAD IS MY NORTH STAR.'"], [1, "Beautiful! Frame it!"], [0, "He says he uses it to find his seat."]],
  [[1, "Wind tunnel tested. This head is built for speed."], [0, "You walked here, Bone."], [1, "QUICKLY."]],
  [[0, "Your head showed up in the satellite pictures."], [1, "Good! Let the world see!"]],
  [[1, "You know the best thing about a bald head?"], [0, "No."], [1, "No helmet hair. Never. Not once."], [0, "You don't wear a helmet."], [1, "STILL."]],
  [[0, "The lighting guy wants to know your secret."], [1, "Clean living."], [0, "He says it looks like car wax."]],
);

// ---------- deal the banter from a shuffled deck, kept in the save: a joke can't come round again until every other
// one in its pool has been told. A show keeps the same two exchanges however many times you replay it that day.
function deskDeal(save, key, n, rng) {
  const D = save.ptDeck || (save.ptDeck = {});
  let d = D[key];
  if (!d || d.n !== n || !Array.isArray(d.left) || !d.left.length) {
    const ord = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    const last = d && d.last != null ? d.last : null;
    if (n > 1 && ord[0] === last) [ord[0], ord[1]] = [ord[1], ord[0]];    // never the same one twice in a row across decks
    d = D[key] = { n, left: ord, last };
  }
  const i = d.left.shift(); d.last = i; return i;
}

// ---------- THE NEW CO-HOSTS (Nov 23, Barry's picks): each one plays Bone differently.
//   STERLING VANCE: poached from a rival network, immaculate in beige ("oatmeal"). Despises Bone's taste and scores every suit.
//   DEB KOWALCHUK: 23 years a youth-soccer mom. Louder than Bone, orange slices at the desk, mothers Anderson, sweet on T.
//   SKIP MERRIWEATHER: 41 years the head groundsman, out on the mower. Has seen everything, tells it slowly, and backs Bone on the saucers.
//   TODD PRUITT: won a "co-host for a day" contest three seasons ago and never left. Everything is rigged. Bone pretends to
//   take him completely seriously, and nobody can tell what Bone actually thinks.
//   BROOKE LINDQVIST: the 19-year-old teleprompter intern who keeps ending up on air. Unbothered, online, makes everyone feel old.
Object.assign(DESK_PERSONA, { sterling: 'critic', deb: 'soccermom', skip: 'groundsman', todd: 'truther', brooke: 'intern' });
CHIRPS.critic = [
  [[0, "The {suit}. Bold. Brave. Wrong. Two out of ten."], [1, "What's the two for?!"], [0, "The tie. I assume it was taken hostage."]],
  [[1, "Sterling, nice suit. Is it... beige?"], [0, "Oatmeal, Barron. Beige is for amateurs."], [1, "It's the colour of a WAITING ROOM."]],
  [[0, "I spent six years at a real network, Barron. We had standards."], [1, "And now you're here!"], [0, "Yes. The standards stayed there."]],
  [[0, "My tailor asked about you."], [1, "He's a fan?"], [0, "He wanted to know if you were alright."]],
  [[1, "Sterling, rate the stadium tonight."], [0, "The pitch, a nine. The crowd, a seven. You, Barron? We don't have a number that low."]],
  [[0, "I own eleven suits. All of them the same colour."], [1, "That's SAD, Sterling."], [0, "It's called taste. You'd recognize it if it hit you. It won't."]],
  [[1, "Sterling's never had a hair out of place in his life."], [0, "I've had one. 2011. We don't speak of it."]],
  [[0, "A viewer wrote in to ask whether your suit is a cry for help."], [1, "T asks me that every week!"], [0, "Then it's unanimous."]],
  [[1, "Sterling, what do you do for fun?"], [0, "I iron. Then I look at what I ironed."], [1, "And I'M the weird one?"]],
  [[0, "I'd like to formally apologize to our viewers for the {suit}."], [1, "You didn't even wear it!"], [0, "I sit next to it. That makes me an accomplice."]],
  [[1, "Sterling, my wife LOVES you."], [0, "Of course she does. I'm everything you're not: dressed."]],
  [[0, "Anderson asked me for fashion advice."], [1, "What did you tell him?"], [0, "Buy shirts with sleeves. He said he'd 'look into it.' He won't."]],
  [[1, "Sterling, try on the {suit}. Just the jacket!"], [0, "I would rather be traded to a Sunday league."]],
  [[0, "I've judged fashion week in three countries."], [1, "And?"], [0, "I've never been as frightened as I am right now."]],
  [[1, "Admit it, Sterling. You're jealous."], [0, "Of what?"], [1, "Of the COURAGE."], [0, "Courage is not the word the lawyers used."]],
  [[0, "T told me he likes my suit."], [1, "T said that?"], [0, "He nodded. From T, that's a parade."]],
  [[1, "Sterling, you're the most boring dresser in soccer."], [0, "Thank you, Barron. That's the nicest thing a man in plaid has ever said to me."]],
  [[0, "Football is about elegance. Shape. Precision."], [1, "It's about TACKLING, Sterling!"], [0, "Says the man who dresses like he lost a fight with a carpet store."]],
  [[0, "Before the show I steamed my pocket square for twenty minutes."], [1, "I don't even know where mine is."], [0, "It's your head, Barron. It's reflecting mine."]],
  [[1, "Sterling, what would you change about my suit?"], [0, "Everything but the buttons."], [1, "The buttons are the best part!"], [0, "That's why I'm keeping them. For evidence."]],
  [[0, "Your wife and I had lunch, Barron."], [1, "You WHAT?"], [0, "We started a support group. It meets Tuesdays. You're the topic."]],
  [[1, "Sterling, did you even play soccer?"], [0, "I played once. I was asked to leave for straightening the corner flags."]],
];
CHIRPS.soccermom = [
  [[0, "BONE. Sit up straight. Is that a suit or did you lose a bet?"], [1, "Yes, Deb. Sorry, Deb."]],
  [[0, "I brought orange slices for the desk."], [1, "Deb, it's a TV show."], [0, "And you're dehydrated. Eat a slice."]],
  [[1, "Deb coached youth soccer for twenty-two years."], [0, "Twenty-THREE. And I've seen better outfits in a lost-and-found bin."]],
  [[0, "Did that referee get his eyes checked? Because I've got a number for him!"], [1, "Deb, we're live!"], [0, "GOOD. Let him hear it!"]],
  [[0, "I've been yelled off eleven touchlines, Bone."], [1, "Eleven?"], [0, "The twelfth one let me stay. They were scared."]],
  [[1, "Deb, Anderson says hi."], [0, "Is that boy eating? He looks THIN."], [1, "He's the biggest man in the building!"], [0, "Skin and bones. I'm packing him a lunch."]],
  [[0, "Barron, I will call your mother."], [1, "Deb, please."], [0, "I have her number. We talk Thursdays."]],
  [[0, "Is T single? Asking for a friend."], [1, "What friend?"], [0, "Me, Bone. Keep up."]],
  [[1, "Deb, inside voice, please."], [0, "THIS IS MY INSIDE VOICE. You should hear me at an under-twelves game."]],
  [[0, "I drove a minivan full of keepers to Moose Jaw in a rainstorm."], [1, "Why Moose Jaw?"], [0, "Tournament. We won. Two kids threw up. Best weekend of my life."]],
  [[1, "Deb, what do you think of the {suit}?"], [0, "I think your wife's a saint, and I'm sending her a casserole."]],
  [[0, "Every kid I ever coached says I'm the reason they're tough."], [1, "That's beautiful, Deb."], [0, "Half of them are still scared of me. Also beautiful."]],
  [[1, "You ever think about coaching in the pros, Deb?"], [0, "Honey, the pros couldn't handle me. Have you met their parents?"]],
  [[0, "Bone, tuck in your shirt."], [1, "It's tucked!"], [0, "Then tuck it MORE."]],
  [[0, "My son's in his forties and I still cut up his oranges."], [1, "Does he like that?"], [0, "He doesn't get a vote."]],
  [[1, "Deb, did you really get banned from a soccer park?"], [0, "Banned is a strong word. I'm 'not encouraged.'"]],
  [[0, "Who taught these players to track back? Because I'd like a WORD."], [1, "Deb, they're professionals!"], [0, "So was my ex-husband. Look how that went."]],
  [[1, "Deb has a cowbell in her purse."], [0, "Two. One's for emergencies."]],
  [[0, "Bone, eat your vegetables."], [1, "I'm working, Deb!"], [0, "Then eat them while you work. I brought a tray."]],
  [[0, "T's very handsome for an old man."], [1, "He's 52!"], [0, "Like I said."]],
  [[0, "I made Anderson a sandwich. He ate it in one bite."], [1, "One bite?"], [0, "And then he flexed at me. I told him to say thank you. He flexed again. I'll take it."]],
  [[1, "Deb, is it true you once benched your own son?"], [0, "For a whole season. He said I was the worst. I said I'm the coach. Then I'm the mom. In that order."]],
];
CHIRPS.groundsman = [
  [[0, "I saw those saucers, Bone. Did a nicer job on the pitch than me."], [1, "THANK you, Skip!"], [0, "Took it personal."]],
  [[0, "Forty-one years on the mower. I've seen everything."], [1, "Everything?"], [0, "Twice. Some of it three times. The third time I looked away."]],
  [[1, "Skip, what's the craziest thing you've seen in this building?"], [0, "Your suit, Bone. And I was here for the flood of '96."]],
  [[0, "I knew Anderson when he was a little fella."], [1, "He was LITTLE?"], [0, "No. He was always big. I just knew him."]],
  [[0, "I've mowed over a lot of things on that pitch, Bone."], [1, "Like what?"], [0, "Scarves. A garden gnome. A wedding ring. Gave the ring back. Kept the gnome."]],
  [[1, "Skip, do you ever get tired of mowing in straight lines?"], [0, "Do you ever get tired of talking, Bone?"], [1, "Never!"], [0, "Same answer."]],
  [[0, "T and I go way back."], [1, "How far?"], [0, "Before the scoreboard had colours. He was grumpy then too. I liked him."]],
  [[0, "There's a goal post in this building that's been here longer than me."], [1, "Wow."], [0, "It still won't tell me anything."]],
  [[1, "Skip, you've never missed a game."], [0, "Missed one. My wedding. She still brings it up."]],
  [[0, "Back in '88, the lights went out for an hour."], [1, "What happened?"], [0, "Nobody knows. But the grass was perfect after. I've been suspicious ever since."]],
  [[1, "Skip, what's under the pitch?"], [0, "Sand. Drains. Couple of secrets. Mostly sand."]],
  [[0, "Your head's nearly as shiny as my fresh-cut stripes, Bone."], [1, "NEARLY?!"], [0, "I've had forty years of practice."]],
  [[0, "Seen a lot of players come and go."], [1, "Who was the best?"], [0, "Fella in '79. Never got his name. He held the door for me. Best player I ever saw."]],
  [[1, "Skip, do you have a favourite team?"], [0, "I've got a favourite patch of grass. Doesn't matter who's on it."]],
  [[0, "I've cleaned up after three pitch invaders, two proposals and a goat."], [1, "A GOAT?"], [0, "Season-ticket holder. Lovely animal."]],
  [[1, "Skip, any advice for the young guys?"], [0, "Don't step on wet grass in dress shoes. Took me forty years to learn that."]],
  [[0, "Every night I do one last lap after everybody's gone."], [1, "That's beautiful, Skip."], [0, "It's also when I eat the leftover hot dogs."]],
  [[0, "I don't think those saucers were the first time, Bone."], [1, "I KNEW it!"], [0, "Grass was too good in '02. Nobody's that good."]],
  [[1, "Skip, how fast does the mower go?"], [0, "Nine kilometres an hour. Faster than your back line."]],
  [[0, "I've been offered retirement four times."], [1, "Why stay?"], [0, "Who else is going to tell you the truth about your suit? T's too polite."]],
  [[1, "Skip, Todd says the mower stripes are hypnotizing people."], [0, "Only on Sundays."], [1, "...Skip?"], [0, "I'm kidding, Bone. Mostly."]],
  // (Barry: Skip and Bone share the bald jokes, and Skip lords his last few hairs over him)
  [[1, "Skip, welcome to the bald club!"], [0, "I'm not in your club, Bone. I've got hair."], [1, "Where?"], [0, "On the sides. Both of them. Count 'em."]],
  [[0, "Two bald men on one desk. The lighting guy quit."], [1, "You're not bald, Skip, you're 'thinning.'"], [0, "Thank you, Bone. That's all I ask."]],
  [[1, "Skip, how do you get your head this shiny?"], [0, "Same as the pitch. Roll it every night, and keep everybody off it."]],
  [[0, "You know the difference between us, Bone?"], [1, "Forty years?"], [0, "Eleven hairs. I counted this morning."]],
  [[1, "Skip, did you comb your hair today?"], [0, "Both of them. Took twenty minutes. I was gentle."]],
  [[0, "The kids call us 'the headlights.'"], [1, "Which one's high beams?"], [0, "You, Bone. I'm more of a fog light. I've got the tufts."]],
  [[1, "Skip, be honest, is my head shinier than yours?"], [0, "Yours is shinier. Mine's wiser. It's seen more."]],
  [[0, "Back in '79 I had hair like a lion, Bone."], [1, "What happened?"], [0, "The lion took it back."]],
  [[1, "When I go bald, Skip, I go ALL the way. No half measures."], [0, "That's commitment. I'm keeping the sides. In case I need them."]],
  [[0, "The groundsman before me was bald too."], [1, "It's the sun, isn't it?"], [0, "It's the job, Bone. It takes things. Hair, knees, a wedding ring."]],
  [[1, "Skip, should we start a hair-care line?"], [0, "For who?"], [1, "Men like US."], [0, "You'd sell polish. I'd sell a very small comb."]],
  [[0, "The camera guy asked if we could stand apart tonight."], [1, "Why?"], [0, "Two domes side by side. It's blowing out the picture."]],
  [[0, "Brooke asked if I was here when they built the place."], [1, "Were you?"], [0, "I laid the first turf. She asked if it was dinosaurs. I said no. It was close."]],
];
CHIRPS.truther = [
  [[0, "Why's added time always a surprise, Bone? WHO decides that?"], [1, "Interesting question, Todd."], [0, "Follow the money."], [1, "I'm following it. I'm following it right now."]],
  [[0, "The refs wear stripes, Bone. Like PRISONERS. What are they hiding?"], [1, "I've always wondered that, Todd."], [0, "You have?"], [1, "Every single day."]],
  [[0, "Anderson isn't natural, Bone. Nobody's arms do that. Government lab."], [1, "I've never seen his birth certificate."], [0, "EXACTLY."], [1, "I've never asked. But EXACTLY."]],
  [[1, "Todd won a contest to co-host one show."], [0, "Three seasons ago."], [1, "And he's still here."], [0, "Because they can't make me leave, Bone. I KNOW things."]],
  [[0, "The ball has all those panels so you can't read the message."], [1, "What message, Todd?"], [0, "That's what I'm saying."], [1, "...I'll be checking."]],
  [[0, "The schedule's rigged. We play every team twice. TWICE, Bone."], [1, "Hm."], [0, "That's not a coincidence."], [1, "I didn't say it was."]],
  [[0, "Those saucers came for the grass, Bone. But they STAYED for the hot dogs."], [1, "Todd, I have said that from day one."], [0, "Nobody listens to us."], [1, "Nobody, Todd."]],
  [[0, "Why does T never blink on camera?"], [1, "He blinks."], [0, "Have you SEEN him blink?"], [1, "...Now I'm not sure."]],
  [[0, "The mower goes in stripes. Why stripes, Bone?"], [1, "You tell me, Todd."], [0, "Hypnosis."], [1, "That would explain a lot about Skip."]],
  [[0, "I've got a corkboard at home with string on it."], [1, "Red string?"], [0, "Is there another kind?"], [1, "Not for serious work, Todd."]],
  [[0, "Your suits, Bone. They're signals. Who are you signalling?"], [1, "I can't say on air, Todd."], [0, "I KNEW it."]],
  [[0, "Why is it called a hat trick if nobody's wearing hats?"], [1, "That's above my pay grade, Todd."], [0, "It's above EVERYBODY'S pay grade. That's how they get you."]],
  [[0, "The standings are fake, Bone."], [1, "All of them?"], [0, "Every number."], [1, "Even the ones where we're winning?"], [0, "...Those are real."]],
  [[1, "Todd, where do you get your information?"], [0, "I can't reveal my sources."], [1, "Smart man."], [0, "It's a guy at the bus stop."]],
  [[0, "Grass is just a lawn with ambition, Bone."], [1, "...Somebody write that down."]],
  [[0, "The ref's whistle plays a secret message backwards."], [1, "What does it say?"], [0, "'TWEET.'"], [1, "Chilling, Todd."]],
  [[0, "Bone, do you believe me?"], [1, "Todd, I believe that you believe."], [0, "That's not a yes."], [1, "It's not a no either. Next segment!"]],
  [[0, "Why does Anderson's replay room have no windows?"], [1, "Fire code?"], [0, "That's what they WANT you to think."], [1, "That's what I want me to think too, Todd."]],
  [[0, "The extra-time winner was decided before the game, Bone."], [1, "By who?"], [0, "By the guy who scored it."], [1, "...Okay, that one's just how soccer works, Todd."]],
  [[0, "Where were YOU when the lights went out, Bone?"], [1, "Right here, Todd. On the desk. In the dark."], [0, "Convenient."], [1, "It was very convenient. I had a snack."]],
  [[0, "Bone, I need you to look at me and tell me the moon is real."], [1, "Todd."], [0, "Yes?"], [1, "...Let's go to the standings."]],
  [[0, "T is the only one here who never reacts. Ever. Why?"], [1, "Todd, I've known T for years."], [0, "And?"], [1, "And I'll say no more. For his safety. And mine."]],
  // (Barry: Todd is convinced people are watching them through a screen. They're broadcasters. He's right. Nobody cares.)
  [[0, "Bone, I think people are watching us. Through a screen."], [1, "Todd, this is a TV show."], [0, "That's what they WANT us to think."], [1, "...It's also what it is."]],
  [[0, "Don't look now, but somebody's out there watching us right now."], [1, "Hi, folks at home!"], [0, "Don't ENCOURAGE them, Bone!"]],
  [[0, "I can feel it, Bone. Someone's looking at us. Through glass."], [1, "That's the camera, Todd."], [0, "Is it? IS it?"], [1, "There's a red light on it."]],
  [[0, "Every time I talk, somebody taps something and I skip ahead."], [1, "That's weird, Todd."], [0, "I KNOW. I didn't even finish my"]],
  [[0, "Bone, what if we're not real? What if somebody's just... playing us?"], [1, "Todd, that's crazy."], [0, "Then why do we talk every game day? EXACTLY every game day?"], [1, "...Let's go to Anderson."]],
  [[0, "Look into that screen, Bone. They can see us. They're managing a team right now."], [1, "Hello to whoever's managing a team!"], [0, "STOP WAVING."]],
  [[0, "Our words come out in little bubbles, Bone. Have you noticed? BUBBLES."], [1, "I talk in bubbles all the time, Todd."], [0, "And you're FINE with that?"]],
  [[0, "Somebody out there just turned the sound down on us."], [1, "How would you know?"], [0, "I can feel it in my teeth, Bone."]],
  [[0, "Bone, I swear this exact show has happened before."], [1, "Todd, every show is different."], [0, "Is it? Or did they just reload?"], [1, "...I'm not answering that on air."]],
  [[0, "You ever notice we only exist when somebody opens this screen?"], [1, "I exist all the time, Todd."], [0, "Prove it."], [1, "I had breakfast!"], [0, "Did you? Or do you just remember having it?"]],
  [[1, "Todd, who do you think is watching us?"], [0, "Somebody with a lot of power, Bone. They decide who plays, who sits, who gets traded."], [1, "So... the GM?"], [0, "I've said too much."]],
  [[0, "Psst. You. At home. Blink twice if they're making you watch this."], [1, "Todd, who are you talking to?"], [0, "NOBODY, Bone. Nobody at all."]],
  [[1, "Todd, our producer wants to know if you're ever going home."], [0, "Home is where they're watching from, Bone."], [1, "Your mom's house?"], [0, "...Yes. But she's IN on it."]],
];
CHIRPS.intern = [
  [[0, "Bone, the comments say your suit is 'giving haunted carnival.'"], [1, "Is that good?"], [0, "I think so? Keep going."]],
  [[1, "Brooke, do you even remember the old arena?"], [0, "I was born in 2007, Bone."], [1, "...I need to sit down."], [0, "You are sitting down."]],
  [[0, "I put T's face in a group chat. It's a reaction picture now."], [1, "For what?"], [0, "For 'when the Wi-Fi's down.'"]],
  [[1, "Brooke, why are you on camera? You run the teleprompter."], [0, "They keep pointing it at me. I just stay."]],
  [[0, "Anderson asked me to film his workout for the internet."], [1, "How many views?"], [0, "Four. He watched it three times."]],
  [[1, "Brooke, how old do you think I am?"], [0, "Like... sixty?"], [1, "I'm THIRTY-ONE!"], [0, "Oh. Is that the suit or the head?"]],
  [[0, "Bone, what's a fax machine? T keeps asking where it went."], [1, "Don't tell him, Brooke. Let him have hope."]],
  [[1, "In my day, we watched soccer on a TELEVISION."], [0, "Your day was like six years ago, Bone."]],
  [[0, "Nobody my age says 'celly,' Bone."], [1, "It's short for celebration!"], [0, "Nobody my age says that either."]],
  [[0, "I clipped your rant from last week. It's doing numbers."], [1, "What numbers?!"], [0, "People are using it as an alarm sound."]],
  [[1, "Brooke, what do the kids think of the {suit}?"], [0, "They think you're doing it ironically."], [1, "I'm not!"], [0, "Don't tell them."]],
  [[0, "I asked T what his phone does. He said 'calls.'"], [1, "Just calls?"], [0, "He seemed proud of it."]],
  [[1, "Brooke, put your phone away, we're live."], [0, "I am live. On three apps. You're in the background."]],
  [[0, "Skip says he's been driving the mower since before my mom was born."], [1, "That's true."], [0, "He said it like a threat."]],
  [[1, "Brooke, do you even like soccer?"], [0, "I like the dives and when you yell. So, yes."]],
  [[0, "Anderson asked me to teach him the internet."], [1, "How'd it go?"], [0, "He follows a protein brand. And a different protein brand. That's it. That's his internet."]],
  [[1, "Brooke, what's the new slang for a big win?"], [0, "I'm not telling you, Bone. You'll ruin it in a day."]],
  [[0, "Deb tried to make me eat orange slices."], [1, "Did you?"], [0, "I'm scared of her, Bone. I ate eleven."]],
  [[1, "Brooke, I could drive before you were born."], [0, "And I'll be driving after you can't. That's how it works."]],
  [[0, "My friends think it's so cool I work with you."], [1, "REALLY?"], [0, "They think you're a character I made up."]],
  [[1, "Brooke, Sterling says you dress like a laundry basket."], [0, "Sterling dresses like a laundry basket's dad."], [1, "...Can I use that?"], [0, "No."]],
  [[0, "Todd asked me if the internet is real."], [1, "What did you tell him?"], [0, "I said no. He's been so happy all week."]],
];
// co-host asides inside the show itself: after Bone's take on the last result, and after the standings. T has his too.
const HOST_TAKES = {
  t: { win: ["Well. Something went right. Mark the calendar.", "I smiled during the second half. My face hurt. I don't recommend it.", "A win. I'll tell my doctor. He worries.", "That's two points. I'll take them to my grave.", "Good game. I almost stayed awake for all of it.", "I'd celebrate, but I'm 52. I'll sit quietly instead.", "Lovely. Now something bad will happen. That's balance.", "Fine. Yes. Good. Moving on before it wears off.", "Even the hip felt better after that one.", "That's the kind of win you remember. Briefly. Then the memory goes.", "I'll admit it. I clapped. Once. In private.", "They played like men with nothing to lose. I relate.", "A good night. Rare, like quiet in this studio.", "Excellent. I'll be insufferable at breakfast.", "It was beautiful, Bone. Don't make me say it twice.", "Enjoy it. Joy is temporary. So is everything.", "A win. I'll allow myself one small smile. There. It's gone.", "Good. I'll sleep tonight. Briefly.", "Even I'm impressed. Don't tell anyone.", "Nice to see. At my age, you never know how many more you'll get."],
    loss: ["They'll learn from it. Or they won't. Either way, it's over.", "I've had root canals with more structure.", "A loss. Life's long. Soccer seasons aren't.", "Somewhere, a coach is staring at a wall. I'd join him.", "That's the kind of game they play at your funeral to cheer people up. It doesn't.", "Well. At least nobody I know was watching. Except everyone.", "I'd say it builds character. I'm 52. I have enough character.", "The good news is they have tomorrow. Most of us do.", "It hurt to watch. Like reading glasses. At first.", "I looked away for the second half. I recommend it.", "That loss aged me. I didn't have much room left.", "Next time, maybe score. Just an idea.", "I've sat through worse. I've also forgotten most of it, on purpose.", "Not their night. Not mine either. My knee clicked.", "Mistakes were made. Several. In a row. With confidence.", "Nobody died. Except the season, a little.", "I've seen worse. I've also been to funerals.", "That one's going to stay with me. Like my back.", "Look on the bright side. Actually, don't. There isn't one.", "It's fine. I expected nothing. I was right."],
    std: ["The table is what it is. So am I.", "Every team thinks it'll turn around. Some of them are right. Most are optimists.", "I've seen this movie. I fell asleep halfway.", "Plenty of season left. Plenty of time for disappointment.", "A number next to a name. That's all any of us are.", "Up or down, the chair's still uncomfortable.", "Somebody's happy with that. I'm sure of it. Probably their mother.", "Let's not get excited. I never do. It's worked for decades.", "It's a long road. Bring snacks. And a cushion.", "Fine. Let's check again in a month. If I'm here.", "I've seen leaders fold and last place catch fire. Mostly I've seen chairs.", "Standings are like weather. You complain, it changes, you complain again.", "It's math, Bone. You're loud, but you can't yell at math.", "Middle, top, bottom. We all end up in the same place.", "I'll believe it in the spring. I believe very little.", "Standings are a snapshot. Like an X-ray. Equally comforting.", "Plenty of soccer left. For some of us.", "It's early. It's always early until it's late.", "Numbers don't lie. They're just rude.", "I've seen teams climb from anywhere. I've seen more of them stay put."] },
  sterling: { win: ["Crisp. Like a fresh collar.", "They won with style. It happens so rarely here.", "Superb. I'm almost moved. Almost.", "A tidy win. Pressed, starched, folded. Lovely.", "That was elegant. I'd wear that game.", "An eight out of ten. I took two off for Barron's reaction.", "Finally, some craftsmanship.", "Clean lines on the counter-attack. I approve."],
    loss: ["That was a polyester performance.", "They looked like Barron dresses.", "Even the anthem singer seemed embarrassed.", "That game had the structure of Barron's tie.", "Sloppy. Wrinkled. Off the rack.", "I've seen better-tailored disasters.", "A two out of ten. The two is for the anthem.", "Nobody pressed anything tonight. Not the ball, not their shirts."],
    std: ["Fashion fades. Standings fade faster.", "I've seen better tables at a garage sale. But I've seen worse.", "It's not where you are. It's how you look getting there.", "The table doesn't lie. Unlike Barron's mirror.", "Wherever they sit, I'd like them to sit up straight.", "Position is like a hem. A good team adjusts it.", "I'll judge them in April. I judge everything in April.", "Respectable. Like a navy blazer. Not exciting. Respectable."] },
  deb: { win: ["Hugs all around! Even you, Bone! Come here!", "I'm buying the pizza! Somebody else is paying!", "My voice is gone and I don't care! WHAT A GAME!", "THAT'S what I'm talking about! Orange slices for everybody!", "I'm so proud I could cry. I won't. But I could.", "Somebody tell those boys their mothers are proud!", "Now go home and get some SLEEP.", "Beautiful! I'd still make them run laps after practice."],
    loss: ["Heads up! Talk to each other! And EAT something!", "I'm not mad. I'm disappointed. That's worse, boys.", "I've seen tougher teams at a ballet recital.", "I want every one of them on the bus in ten minutes. We're talking.", "Embarrassing. I'm calling their mothers.", "Heads up, boys! Nobody pouts on my watch!", "I've seen under-nines track back harder. And I've seen a LOT of under-nines.", "Laps. Laps until Tuesday."],
    std: ["Every game counts! EVERY GAME!", "I don't need a table to know who's working hard.", "Whatever that says, I want effort. And clean jerseys.", "I don't care where they are. I care if they're TRYING.", "If they're on top, don't get cocky. If they're not, get MOVING.", "Wherever they are, they need more vegetables.", "Standings are for parents who don't know soccer.", "Climb, boys! I didn't drive all this way to watch you sit!"] },
  skip: { win: ["Good game. Clean pitch, clean win.", "The goalposts were smiling tonight. You can tell.", "I'll whistle on the last stripe. Haven't done that since '04.", "Nice game. Pitch held up good, too.", "Seen a lot of wins. That was a good one.", "Ball was rolling true. That's the grass. You're welcome.", "Good night for everybody. Hot dogs sold out, too.", "That one'll keep me smiling on the mower."],
    loss: ["Grass doesn't remember losses. That's why I like it.", "Seen a lot of nights like that. They pass.", "Fresh cut tomorrow. The grass forgives. The fans, slower.", "Pitch was fine. Can't blame the pitch. I checked.", "Seen worse. 1983. Lights went out twice.", "Tomorrow's a fresh cut. Always is.", "They'll be back. They always come back. Except the goat.", "Rough one. I'll mow an extra stripe tonight. Helps me think."],
    std: ["Numbers change. The drain in the corner never does.", "I just keep the grass short. Somebody else worries about this part.", "Seen 'em all up top. Seen 'em all at the bottom. Same grass.", "Standings come and go. The grass stays.", "Seen teams up there fall. Seen teams down there rise. Mostly seen grass.", "Wherever they are, the goals are the same size.", "Long season. Lots of laps left.", "I'd tell you more, but I'm due on the mower in four minutes."] },
  todd: { win: ["Coincidence? I don't believe in those. Or wins.", "The cameras caught everything. That's the problem.", "Enjoy it. They're watching you enjoy it.", "Somebody out there pressed all the right buttons. I'm not saying who. I'm looking at them.", "They LET us win, Bone. Ask yourself why.", "A win? Or a distraction?", "Great win. Suspicious, but great.", "The refs owed us. I've been keeping track.", "That's what happens when the satellites are on our side."],
    loss: ["Did you see that ref look at the camera? I did.", "That loss was scripted, Bone. Somebody out there has the script.", "It's always the night after a full moon. Always.", "Whoever's watching us through that screen? This is on you.", "That was arranged. I've got the string to prove it.", "The ball was weighted, Bone. I'd bet my corkboard.", "Rigged. Wide open rigged.", "That's another Tuesday loss. ANOTHER TUESDAY.", "Somebody in a suit made that happen. Not you, Bone. Probably."],
    std: ["Somebody out there can see the real standings. Not us. THEM.", "Funny how the table changes when nobody's looking. Or when somebody is.", "I'd tell you what it means, but they'd cut my mic.", "Somebody's looking at these standings right now, Bone. Through a screen. I can feel it.", "Those numbers came from somewhere, Bone. Nobody asks where.", "First place is a trap. That's what they want you to want.", "The standings change every night. Why? Who's changing them?", "Wherever we are, it's where THEY want us.", "I keep my own standings at home. We're doing better there."] },
  brooke: { win: ["Screaming. Crying. Posting.", "Okay, I'll admit I cheered. Don't clip it.", "Peak. Absolute peak.", "W. That's it. That's the post.", "The clips are going crazy. Mostly of you yelling, Bone.", "Okay, that was actually kind of iconic.", "Main character win. Love that for them.", "My mom texted me 'GO TEAM,' so it's a big deal."],
    loss: ["Logging off for the night, honestly.", "The group chat is in shambles.", "That was giving 'group project where nobody did anything.'", "Oof. The comments are not kind.", "That was a lot. I'm muting the chat.", "Rough. Somebody's going to make a meme of that, and it's going to be me.", "It's fine. Nobody watches full games anyway.", "We don't talk about that one. I'm deleting the clip."],
    std: ["I asked T if it's good. He just sighed.", "Can we make the standings a ranking of suits instead?", "Honestly, it's a lot of numbers for a Tuesday.", "I don't really get the standings, but the vibes are okay.", "Is that good? T's face says no.", "So is that good? I honestly can't tell.", "I made a chart. It's mostly emojis.", "People my age don't read tables, Bone. We read the vibe. The vibe is... loading."] },
};
// one pick per key per broadcast day, dealt from its deck: a show replays identically, and the deck isn't used up by replays
function deskDealDay(save, key, n, rng) {
  const day = deskDay(save), D = save.ptDay && save.ptDay.day === day ? save.ptDay : (save.ptDay = { day, p: {} });
  if (D.p[key] == null || D.p[key] >= n) D.p[key] = deskDeal(save, key, n, rng);
  return D.p[key];
}

function deskChirps(save, host, pick, rng) {
  const sub = { '{suit}': deskSuit(save).name, '{host}': host.name.split(' ')[0] };
  const fill = s => s.replace(/\{suit\}|\{host\}/g, k => sub[k]);
  const own = DESK_PERSONA[host.id], day = deskDay(save);
  // two exchanges a show: one about Bone (his suit, his head or his wife's verdict on the suit), one in the co-host's own
  // style (T's includes the dad-age jokes) or about Anderson
  const C = save.ptChirp;
  let sel = C && C.day === day && C.host === host.id && Array.isArray(C.sel) && C.sel.every(([k, i]) => CHIRPS[k] && CHIRPS[k][i]) ? C.sel : null;
  if (!sel) {
    const r1 = rng(), first = r1 < 0.32 ? 'wife' : r1 < 0.74 ? 'suit' : 'head';
    const second = own && CHIRPS[own] && rng() < (host.id === 't' ? 0.55 : 0.6) ? own : 'anderson';
    sel = [first, second].map(k => [k, deskDeal(save, 'c_' + k, CHIRPS[k].length, rng)]);
    save.ptChirp = { day, host: host.id, sel };
  }
  return sel.map(([k, i]) => CHIRPS[k][i].map(([w, t]) => [w, fill(t)]));
}

// ---------- Mr Anderson: more of him in the Replay Centre (glory days, and the odd shot at Bone's head)
const ANDERSON_EXTRA = {
  intro: ['Thanks, Bone. Love the head. Very aerodynamic. Welcome to the Replay Centre!', 'Mr Anderson here. Back in the Anderson Era we didn\'t need replays. We just REMEMBERED. Roll it!',
    'Welcome to the Replay Centre! Quick flex for the fans of the old days... okay, two flexes. Roll it.', 'Bone, turn your head a little, you\'re glaring on my monitor. Thank you. Let\'s go!'],
  mine: n => [`${n}! That's the kind of goal I used to score. Every night. Just saying.`, `Look at ${n} drive at goal. That's my move. He owes me royalties.`, `${n} with the shoulders into it. I respect that. I invented that.`],
  league: n => [`${n} with the release! Not bad. I'd give it an eight. My goals were tens.`, `${n}! Reminds me of the Anderson Era. Faster than me? No. But close.`, `Watch ${n}'s touch. Soft. Mine was softer. Ask anyone.`],
  back: h0 => [`Alright, that's the Replay Centre. Back to ${h0} and the shiniest head in broadcasting!`, `Back to you, ${h0}. Bone, love the suit. Said no one. Kidding! Kidding.`, `I'm off to do curls. Back to ${h0} and The Bone!`],
};
// (Nov 23) brawn over brain, and when T is on the desk, his age
ANDERSON_EXTRA.intro.push('Mr Anderson here, fresh from the gym. And the other gym. Roll it!', 'Welcome to the Replay Centre! I watched this tape eleven times. I understood it twice. Let\'s go!',
  'Hey folks! Quick protein break... okay, done. Roll the tape!', 'Replay Centre! People ask if I have a brain. I do. It\'s a muscle. I train it Tuesdays. Roll it!',
  'Mr Anderson here. The producer says I talk about lifting too much. I say he lifts too little. Roll it!', 'Welcome to the Replay Centre. I had a whole speech. I ate it. Roll it!',
  'Replay Centre, baby! I don\'t know what the coaches drew up. I know what a shoulder looks like. Roll it!');
ANDERSON_EXTRA.introT = ['Thanks, Bone. T, you can sit for this one. The hip needs it. Roll it!', 'Welcome to the Replay Centre! T, I made the captions big for you. Roll it!',
  'Mr Anderson here. T fell asleep watching these at lunch, so you\'re getting them fresh. Let\'s go!', 'Replay Centre! T, if this goes past nine, I\'ll wake you. Roll it!',
  'Welcome in! Somebody turn T\'s monitor up, he can\'t hear the replays. HE CAN\'T HEAR THE REPLAYS. Roll it!'];
{ const m0 = ANDERSON_EXTRA.mine, l0 = ANDERSON_EXTRA.league, b0 = ANDERSON_EXTRA.back;
  ANDERSON_EXTRA.mine = n => m0(n).concat([`${n}! Look at the legs on that. Squats. You can always tell.`, `${n} buries it! I don't know the play they ran. I don't need to. Look at that shoulder.`,
    `That's ${n}! Strong on the ball. I'd love to see his meal plan.`, `${n}! Watch it again. Okay, I still don't get offside, but LOOK at that finish.`, `${n}! That's a goal you EAT for. Chicken, rice, chicken.`]);
  ANDERSON_EXTRA.league = n => l0(n).concat([`${n} with a rocket! Ninety miles an hour. I don't know how they measure it. Feels right.`, `Look at ${n}'s stride. Big glutes. That's not science, that's just true.`,
    `${n}! A beauty. I'd explain the play, but I was looking at his forearms.`, `${n} scores! Smart play. I assume. I was eating during it.`, `${n}! I'd give that a ten. I only know two numbers, and that's the big one.`]);
  ANDERSON_EXTRA.back = h0 => b0(h0).concat([`Quick break, folks. Not for me. My meal-prep timer went off. Back to ${h0}!`, `That's the Replay Centre! I'm off to the gym. The other gym. Back to ${h0} and The Bone!`,
    `Back to the desk! If you need me, I'll be lifting something heavy. Probably the desk.`, `That's all I've got. My brain's tired. My arms are not. Back to ${h0}!`]);
  ANDERSON_EXTRA.backT = ['Back to you, T. Easy getting up, it\'s late for you!', 'Back to T and The Bone! T, your nap\'s in ten minutes, I set an alarm.',
    'That\'s it from me. T, I left you a cushion by the desk. You\'re welcome, Pops.', 'Back to T! Respect your elders, folks. Even when they\'re THAT old.', 'Back to the desk! T, I\'ll walk you to your car after. Lot B. It\'s far.']; }
if (typeof andersonLines === 'function') {
  const orig = andersonLines;
  andersonLines = function (save, host, reps, rng) {
    const A = orig(save, host, reps, rng), pick = a => a[Math.floor(rng() * a.length)], isT = host && host.id === 't';
    // the intro and the hand back come from decks too, so he doesn't repeat himself for a long while
    const deal = (key, pool) => pool[deskDealDay(save, key, pool.length, rng)];
    const intro = isT && rng() < 0.4 ? deal('a_introT', ANDERSON_EXTRA.introT) : rng() < 0.7 ? deal('a_intro', ANDERSON_EXTRA.intro) : A.intro;
    const back = isT && rng() < 0.4 ? deal('a_backT', ANDERSON_EXTRA.backT) : rng() < 0.75 ? deal('a_back', ANDERSON_EXTRA.back(host.name)) : A.back;
    const say = r => rng() < 0.6 ? pick((r.src === 'mine' ? ANDERSON_EXTRA.mine : ANDERSON_EXTRA.league)(r.scorerLast || 'him')) : A.say(r);
    return { intro, say, back };
  };
}

// ---------- POST-GAME WITH MR ANDERSON: after your last game he grabs one of your players (the top star you had,
// or whoever played best) for a quick interview; the answers follow the player's personality and mood
function deskPostgame(save, rng) {
  const se = save.season, user = save.userTeamId; if (!se) return null;
  const mine = Object.values(se.games).filter(g => g.played && (g.home === user || g.away === user));
  const g = mine[mine.length - 1]; if (!g) return null;
  const day = deskDay(save); if (save.pgDone && save.pgDone.gid === g.id && save.pgDone.day !== day) return null;   // once per game (the day after it)
  const P0 = id => save.players[id];
  let star = (g.stars || []).find(s => s.teamId === user && P0(s.pid) && P0(s.pid).teamId === user);
  let p = star ? P0(star.pid) : null;
  if (!p) {
    const t = save.teams[user]; let best = null;
    for (const id of [...t.roster.lines.flat(), ...t.roster.goalies].filter(Boolean)) { const q = P0(id), f = q && (q.form || []).find(x => x.gid === g.id); if (f && (!best || f.imp > best.f.imp)) best = { q, f }; }
    if (!best) return null; p = best.q;
  }
  save.pgDone = { gid: g.id, day };
  const us = g.home === user ? g.hs : g.as, them = g.home === user ? g.as : g.hs, won = us > them, opp = save.teams[g.home === user ? g.away : g.home];
  const oN = opp.nick || opp.name, pick = a => a[Math.floor(rng() * a.length)];
  const m = typeof motiveOf === 'function' ? motiveOf(p) : 'loyal', mood = typeof moodOf === 'function' ? moodOf(save, p).v : 60;
  const fl = (p.form || []).find(x => x.gid === g.id) || {};
  const line = p.pos === 'G' ? `${fl.sv || 0} saves` : (fl.g || fl.a) ? `${fl.g || 0} goal${fl.g === 1 ? '' : 's'}, ${fl.a || 0} assist${fl.a === 1 ? '' : 's'}`
    : star && star.stat ? star.stat.replace(/^\d+G \d+A,? ?/, '') || 'a big defensive night' : (fl.ds ? `${fl.ds} defensive stops` : 'a big night without the ball');
  const nm = p.last;
  const Q = [];
  Q.push(pick(won ? [`I'm here with ${p.first} ${nm}. ${line} against the ${oN}. Big night! How did it feel?`, `${nm}! ${line}. Talk to me. Talk to the people.`]
                  : [`${p.first} ${nm} joins me. ${line}, but a tough result against the ${oN}. What happened out there?`, `${nm}, rough one tonight. ${line} for you, though. Your take?`]));
  const A1 = {
    loyal: won ? ['It\'s all the guys. Every line chipped in. I just got lucky with the bounces.'] : ['We stick together. We\'ll look at the tape, fix it, and come back as a group.'],
    leader: won ? ['We set a standard tonight. Now we have to do it again Thursday.'] : ['That\'s on us. On me, first. We\'ll be better. I promise you that.'],
    scorer: won ? ['Felt great. When I get the ball in that spot, it\'s going in. Simple.'] : ['I had chances. I\'ll bury them next time. Nobody\'s more upset than me.'],
    money: won ? ['Big night, big games, that\'s what I\'m here for. Write that down for my agent.'] : ['Business is business. We\'ll get the next one.'],
    winner: won ? ['Two points. That\'s all that matters. Stats are nice, wins are better.'] : ['I hate losing. Hate it. Can\'t sleep tonight.'],
  };
  const Q2 = pick(['Be honest. Did you see me flex at you before the game?', 'Some say your style reminds them of the Anderson Era. Comment?', 'What do you eat before a game? Asking for me. I\'m always eating.',
    'Did The Bone\'s suit distract you at all tonight?', 'You\'re on BALL TALK. Anything to say to the fans?',
    'Quick one: is a hat trick three goals or three hats? Asking for me.', 'How much do you bench? Be honest. I won\'t tell anyone. I\'ll tell everyone.',
    'Did T stay up late enough to see the second half?', 'Can you explain offside to me? Slowly. Use your hands.']);
  const A2 = {
    'Be honest. Did you see me flex at you before the game?': ['I did. I thought something was wrong with you.', 'Everybody saw it, Mr Anderson. The whole arena saw it.'],
    'Some say your style reminds them of the Anderson Era. Comment?': ['Who says that?', 'I was two years old in the Anderson Era. But sure. Thank you?'],
    'Quick one: is a hat trick three goals or three hats? Asking for me.': ['Three goals, Mr Anderson.', 'Goals. We\'ve been over this. Many times.'],
    'How much do you bench? Be honest. I won\'t tell anyone. I\'ll tell everyone.': ['Less than you. Can I go now?', 'Enough. You\'re standing on my foot.'],
    'Did T stay up late enough to see the second half?': ['He texted me "goodnight" at half-time.', 'He says he saw it. He also says it was 1994.'],
    'Can you explain offside to me? Slowly. Use your hands.': ['Not on live TV, Mr Anderson.', 'I\'ve explained it four times. You flexed through all of them.'],
    'What do you eat before a game? Asking for me. I\'m always eating.': ['Pasta. Same as always. You know that, you asked me last week.', 'Chicken, rice. And whatever you leave in the fridge.'],
    'Did The Bone\'s suit distract you at all tonight?': ['I could see it from the pitch. Through the hoardings.', 'Our keeper said he lost a shot in it.'],
    'You\'re on BALL TALK. Anything to say to the fans?': mood >= 60 ? ['Thanks for being loud tonight. We heard you.', 'Keep coming. We feed off it.'] : ['We\'ll give you more. That\'s all I\'ll say.', 'Thanks for sticking with us.'],
  };
  const unhappy = mood < 35 ? pick([' And I\'d like more playing time, if anyone\'s listening.', ' Not my favourite stretch here, honestly.']) : '';
  const lines = [
    [3, Q[0]], [2, pick(A1[m] || A1.loyal) + unhappy],
    [3, Q2], [2, pick(A2[Q2])],
    [3, pick([`${nm}, everybody. Back to the desk!`, `Great stuff, ${nm}. Go pitch those legs. Back to you guys.`, `That's ${nm}. Not as strong as me. But strong. Back to the desk!`])],
  ];
  return { pid: p.id, lines, won };
}

// ---------- weave it into the show: the chirps after the opening (and one later on), the interview after the replays
if (typeof deskScript === 'function') {
  const origScript = deskScript;
  deskScript = function (save) {
    const sc = origScript(save), day = deskDay(save), rng = mulberry32(day * 131 + 11);
    const ch = deskChirps(save, sc.host, null, rng), L = sc.lines;
    // after the welcome and the suit line (the first two or three lines)
    const k1 = Math.min(L.length, (Array.isArray(L[0]) && Array.isArray(L[1]) && Array.isArray(L[2]) && /WHAT A GAME|not happy|Unacceptable|DID YOU SEE/i.test(L[0][1])) ? 3 : 2);
    L.splice(k1, 0, ...ch[0]);
    // the interview, right after the Replay Centre (or before the next-opponent segment if there were no replays)
    const pg = typeof deskPostgame === 'function' ? deskPostgame(save, rng) : null;
    const ri = L.findIndex(x => x && x.replays);
    let after = ri >= 0 ? ri + 2 : Math.min(L.length, k1 + ch[0].length + 2);
    if (pg && ri >= 0) L[ri].postgame = pg;                               // the interview closes the Replay Centre segment
    else if (pg) L.splice(after, 0, [1, 'Mr Anderson has one of the boys down at the Replay Centre. Anderson?'], { postgame: pg });
    // the co-host's own asides: after Bone's take on the last result, and after his take on the standings
    const TK = HOST_TAKES[sc.host && sc.host.id];
    if (TK) {
      const ri0 = L.findIndex(x => Array.isArray(x) && x[0] === 0 && / last time out\.$/.test(x[1]));
      if (ri0 >= 0 && L[ri0 + 1]) { const k = / beat the /.test(L[ri0][1]) ? 'win' : 'loss'; L.splice(ri0 + 2, 0, [0, TK[k][deskDealDay(save, 'h_' + sc.host.id + '_' + k, TK[k].length, rng)]]); }
      const si0 = L.findIndex(x => Array.isArray(x) && x[0] === 0 && / sit on top of the league /.test(x[1]));
      if (si0 >= 0 && L[si0 + 1]) L.splice(si0 + 2, 0, [0, TK.std[deskDealDay(save, 'h_' + sc.host.id + '_std', TK.std.length, rng)]]);
    }
    // the second chirp: near the end, before the headlines run out
    L.splice(Math.max(after + 1, L.length - 2), 0, ...ch[1]);
    return sc;
  };
}
