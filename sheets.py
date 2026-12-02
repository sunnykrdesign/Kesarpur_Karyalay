SHEETS = {}
SHEETS['sachiv'] = dict(
    num="01", name="Nikhil", title="Sachiv ji", role="Panchayat Secretary · the reluctant outsider", age="25",
    inspired="Inspired by: the Sachiv ji type", color="#6B7B3A",
    outfit=[("Shirt", "Olive-green full-sleeve shirt, thin dark vertical stripes, sleeves buttoned, tucked in"),
            ("Trousers", "Dark charcoal formal trousers, plain black belt"),
            ("Footwear", "Simple black sandals (office), chappals at home"),
            ("Hair", "Short, neat, slightly swept up at the front; light stubble"),
            ("Props", "Black backpack, exam-prep book, old bike, phone with 1 bar of network")],
    palette=[("#6B7B3A", "Olive shirt"), ("#3A3F2A", "Stripe"), ("#3B3B40", "Charcoal"),
             ("#1E1E1E", "Hair"), ("#E3B48F", "Skin"), ("#F3E6CF", "Kraft bg")],
    persona="Engineering graduate who took the village job only because nothing better came along. "
            "Studying for an MBA exam on the side and counting the days until he can leave. "
            "Deadpan, honest, easily irritated, but quietly fixes everyone's problems. "
            "Slowly, without admitting it, Kesarpur becomes home.",
    traits=["Deadpan stare", "Dry sarcasm", "Honest to a fault", "Hates village politics",
            "Secretly kind", "Always 'leaving soon'"],
    lines=["\"Main yahan sirf kuch mahine ke liye hoon.\"", "\"Ye kaam Sachiv ka nahi hai.\"",
           "\"...Theek hai. Kar dete hain.\""],
    voice="Flat, tired, dry; urban Hindi with English words. Long pauses before reacting.",
    expr=["Deadpan", "Shocked", "Irritated", "Rare smile", "Tired", "Suspicious"],
    sets=["Panchayat office: metal racks, faded files, one ceiling fan", "Office roof at sunset with chai",
          "Village road on his bike", "His small rented room with exam books"],
    rules=["Same striped olive shirt in office scenes", "Default face = deadpan; save the smile for emotional beats"],
    rel=[("Pradhan ji", "Respectful, slowly sees her real strength"), ("Pradhan-pati", "Ego clashes → father-son bond"),
         ("Up-Pradhan", "Elder brother figure"), ("Sahayak", "Best friend, daily chai"),
         ("Guddi", "Shy, unspoken connection"), ("Dhaniram", "Constant headache")],
)



SHEETS['bablu'] = dict(
    num="02", name="Bablu", title="Up-Pradhan", role="Deputy Pradhan · loud voice, big heart", age="45",
    inspired="Inspired by: the Up-Pradhan type", color="#7A6A5A",
    outfit=[("Kurta", "Loose light-grey handloom khadi kurta, mandarin collar, top button open, sleeves rolled"),
            ("Pyjama", "Plain white cotton pyjama"),
            ("Footwear", "Brown leather chappals"),
            ("Hair & beard", "Thick, messy short black hair; full dense black beard and moustache; heavy eyebrows"),
            ("Props", "Gold ring, steel tea glass, folded gamchha, his charpai under the neem tree")],
    palette=[("#B9B8B4", "Grey kurta"), ("#F2F0EA", "White pyjama"), ("#1C1A19", "Hair & beard"),
             ("#D4A43A", "Gold ring"), ("#C99A73", "Skin"), ("#8A6A45", "Charpai wood")],
    persona="The Up-Pradhan: second-in-command of the panchayat and the loudest voice in the office. Holds court from his charpai "
            "under the neem tree, grumbles about everything and scolds everyone, especially Jagdish's camp. Blunt and short-tempered "
            "on the outside, soft and loyal on the inside: the first to stand by Sachiv ji and the Pradhan family when it matters. "
            "Carries quiet pain he rarely talks about, which gives the series its most emotional moments.",
    traits=["Loud but loyal", "Charpai court", "Scolds everyone", "Hates Jagdish's drama",
            "Secretly emotional", "Fiercely protective"],
    lines=["\"Sab theek ho jayega, Sachiv ji.\"", "\"Hum Up-Pradhan hain, mazaak nahi!\"",
           "\"Chai lao pehle, phir baat karenge.\""],
    voice="Heavy, rough voice; booming when angry, surprisingly soft in emotional scenes. Thick rural UP accent.",
    expr=["Thinking", "Shocked", "Scolding", "Bored", "Sulking", "Daydreaming"],
    sets=["His charpai under the neem tree, opposite the office", "Panchayat office, next to Pradhan ji's chair",
          "Office roof in the evening with Sachiv ji and Chhotu", "Gram sabha, standing up to shout down Jagdish"],
    rules=["Usually sitting on his charpai", "Grey kurta in every scene", "Default face = grumpy frown",
           "Loud on the outside, warm underneath"],
    rel=[("Pradhan ji", "Her loyal deputy"), ("Pradhan-pati", "Old friend, argues daily"),
         ("Sachiv ji", "Scolds him, protects him"), ("Chhotu", "Sends him for chai every hour"),
         ("Jagdish", "Sworn opponent, shouts him down"), ("Villagers", "Come to him first with every problem")],
)

SHEETS['ramesh'] = dict(
    num="03", name="Ramesh ji", title="Pradhan-pati", role="Pradhan's husband · the real power, unofficially", age="58",
    inspired="Inspired by: the Pradhan-pati type", color="#A0522D",
    outfit=[("Outfit 1", "Loose pale-peach half-sleeve shirt with thin white check, sleeves rolled, untucked; dark brown trousers"),
            ("Outfit 2", "Rust-brown / burnt-orange full-sleeve collared shirt (office & meetings)"),
            ("Footwear", "Brown leather chappals"),
            ("Hair", "Thick jet-black hair swept to one side, soft fringe, grey at the temples; salt-and-pepper moustache"),
            ("Details", "Red kalava thread on right wrist; round belly; hands-on-hips stance")],
    palette=[("#E9C9B0", "Peach check"), ("#A0522D", "Rust shirt"), ("#4A3A2C", "Brown trousers"),
             ("#1C1A19", "Black hair"), ("#8C8C8C", "Grey moustache"), ("#C0392B", "Red kalava")],
    persona="Runs the panchayat in his wife's name and loves being called 'Pradhan ji'. Clever, watchful and a little scheming: "
            "always reading people from the corner of his eye. Proud and stubborn with Sachiv ji at first, but underneath "
            "a warm, good-hearted man who cares for the village and slowly becomes a father figure to Nikhil.",
    traits=["Side-eye watcher", "Hands on hips", "Local politics expert", "Stubborn ego",
            "Good at heart", "Father figure"],
    lines=["\"Sachiv ji, ye gaon hai. Yahan file se zyada izzat chalti hai.\"", "\"Hum sab dekh rahe hain...\"",
           "\"Chinta mat kijiye, hum sambhal lenge.\""],
    voice="Measured, slightly nasal rural UP accent. Calm and sly by default; firm when scolding; soft and warm in emotional scenes.",
    expr=["Sly side-glance", "Shocked", "Scolding", "Proud", "Worried", "Fatherly smile"],
    sets=["Panchayat office, the chair next to Sachiv ji", "Village road, hands on hips, watching everyone",
          "His courtyard with Pradhan ji", "Gram sabha, front row"],
    rules=["Peach check outside, rust shirt for office/meetings", "Default face = sly side-glance",
           "Always the red kalava on his wrist"],
    rel=[("Pradhan ji", "His wife; he signs, she slowly takes over"), ("Sachiv ji", "Ego clashes → father-son bond"),
         ("Up-Pradhan", "Trusted right hand"), ("Sahayak", "Gives orders, gets chai"),
         ("Dhaniram", "Old enemy"), ("Guddi", "His niece, his soft spot")],
)

SHEETS['kamla'] = dict(
    num="04", name="Kamla Devi", title="Pradhan ji", role="Village Pradhan · grows into her power", age="62",
    inspired="Inspired by: the Pradhan ji type", color="#2F7F7A",
    outfit=[("Saree", "Soft cream-beige cotton saree, faded pastel paisley print (peach, sky-blue, pink), pallu over her head"),
            ("Cardigan", "Teal-green woollen cardigan with tonal floral embroidery, over a teal blouse"),
            ("Jewellery", "Long gold-bead necklace, small gold hoops, glass bangles"),
            ("Details", "Orange sindoor in the parting, small red bindi"),
            ("Stance", "Hands gently clasped, head slightly tilted, calm and dignified")],
    palette=[("#EBDDC3", "Cream saree"), ("#F2B8A0", "Peach paisley"), ("#9CC3D8", "Sky paisley"),
             ("#2F7F7A", "Teal cardigan"), ("#C9A24A", "Gold"), ("#E2662B", "Sindoor")],
    persona="Elected Pradhan, but at first her husband runs everything in her name and she's happy at home. "
            "Simple, calm and kind, with sharp common sense. Over the series she starts attending meetings, "
            "asking questions and signing her own name, until the whole village sees who the real Pradhan is.",
    traits=["Calm & dignified", "Sharp common sense", "Motherly warmth", "Quietly stubborn",
            "Growing confidence", "Speaks less, means more"],
    lines=["\"Pradhan hum hain. Signature bhi hum hi karenge.\"", "\"Sachiv ji, khana kha ke jaana.\"",
           "\"Faisla gaon ke hit mein hoga.\""],
    voice="Soft, warm rural UP accent; unhurried. Gets firmer and clearer as her confidence grows.",
    expr=["Calm speaking", "Surprised", "Firm", "Motherly smile", "Worried", "Proud"],
    sets=["Her courtyard and kitchen", "Panchayat office, the Pradhan's chair", "Gram sabha stage",
          "Village lanes, talking to women's group"],
    rules=["Pallu always over her head outdoors", "Teal cardigan is her signature in cooler scenes",
           "Default face = calm, kind confidence"],
    rel=[("Ramesh ji", "Husband; she slowly takes back her power"), ("Sachiv ji", "Treats him like a son, feeds him"),
         ("Guddi", "Her niece, her pride"), ("Up-Pradhan", "Trusts him completely"),
         ("Dhaniram", "Her rival's target"), ("Sunita Didi", "Her ally for women's issues")],
)

SHEETS['jagdish'] = dict(
    num="05", name="Jagdish", title="The Main Rival", role="Leader of the opposition camp · the loudest man in the gram sabha", age="50",
    inspired="Inspired by: the village rival type", color="#3F6E4A",
    outfit=[("Shirt", "Light blue-and-white thin vertical striped full-sleeve collared shirt, sleeves rolled, top button open"),
            ("Gamchha", "Dark green and white checked cotton gamchha around the neck, over both shoulders. Never without it"),
            ("Trousers", "Plain grey trousers"),
            ("Footwear", "Worn brown chappals"),
            ("Hair & beard", "Oiled salt-and-pepper hair combed back, slightly receding; thick grey-black moustache; short salt-and-pepper stubble")],
    palette=[("#C9D6E3", "Blue stripe shirt"), ("#3F6E4A", "Green gamchha"), ("#F2F0EA", "Gamchha check"),
             ("#7A7D80", "Grey trousers"), ("#6B6560", "Salt & pepper"), ("#B07C55", "Sun-tanned skin")],
    persona="The man who is against everything the panchayat does. Self-appointed voice of the people and leader of his own "
            "small camp, he turns every complaint into a public scene: finger raised, voice rising, gamchha flying. "
            "Feels the village never gave him the respect he deserves, and blames the Pradhan family for it. "
            "Loud and dramatic, but the village secretly enjoys his outbursts, and once in a while his complaints are actually right.",
    traits=["Finger-pointing rants", "Grudge holder", "Crowd puller", "Drama in every meeting",
            "Quick to take offence", "Secretly sentimental"],
    lines=["\"Hum chup nahi baithenge, haan!\"", "\"Ye panchayat hai ki tamasha?\"",
           "\"Poora gaon gawah hai!\""],
    voice="High-pitched and indignant. Starts reasonable, rises within two sentences into a full rant. Fast rural UP Hindi.",
    expr=["Angry rant", "Smug grin", "Suspicious", "Shocked", "Fake-polite namaste", "Sulking"],
    sets=["Outside the panchayat office wall, mid-complaint", "Front row of the gram sabha, standing up",
          "Chai stall surrounded by his camp", "Village lane, stopping people to complain"],
    rules=["Gamchha over both shoulders in every scene", "Striped blue shirt is his signature",
           "Default face = indignant, mouth half open", "Comedic rival, never truly dangerous"],
    rel=[("Pradhan ji", "Wants her out of the chair"), ("Pradhan-pati", "Old grudge, trades insults"),
         ("Sachiv ji", "Brings him a new complaint every day"), ("Dhaniram", "His right-hand man and rumour supplier"),
         ("MLA", "Hopes for his backing"), ("Villagers", "His audience, half amused, half convinced")],
)

SHEETS['chhotu'] = dict(
    num="06", name="Chhotu", title="Sahayak", role="Panchayat office helper · Sachiv ji's best friend", age="28",
    inspired="Inspired by: the office sahayak type", color="#7A2E3A",
    outfit=[("Outfit 1", "Maroon-and-black small-check full-sleeve collared shirt, sleeves buttoned; dark trousers"),
            ("Outfit 2", "Bright green-and-black checked half-sleeve shirt worn open over a black t-shirt (office days)"),
            ("Footwear", "Brown chappals"),
            ("Hair", "Thick, voluminous wavy black hair puffed up on top with a side sweep; thin neat moustache"),
            ("Details", "Thin red thread necklace with a small brass pendant, red kalava on the wrist, silver wristwatch, pen in pocket")],
    palette=[("#7A2E3A", "Maroon check"), ("#2F8F4E", "Green check"), ("#1E1E1E", "Black tee & hair"),
             ("#B8BCC2", "Silver watch"), ("#C0392B", "Red thread"), ("#9A6A48", "Skin")],
    persona="Simple, innocent and endlessly loyal to Sachiv ji. Knows every villager, every shortcut and every bit of gossip, "
            "and solves half the office's problems with a glass of chai. Laughs easily and loudly, panics just as fast. "
            "Newly married and can't stop talking about his wife. Funny without ever trying to be.",
    traits=["Big laugh", "Chai for every crisis", "Knows everyone", "Innocent mix-ups",
            "Panics fast", "Loyal to the core"],
    lines=["\"Sachiv ji, chai pee lijiye, sab ho jayega.\"", "\"Arre, ye toh humare gaon ka mamla hai!\"",
           "\"Hamari wife bhi yahi bolti hai.\""],
    voice="Cheerful and quick, local UP accent. Laughs mid-sentence; voice jumps high when he panics.",
    expr=["Big laugh", "Sly smile", "Serious listening", "Confused", "Shy smile", "Panicked"],
    sets=["Panchayat office, at his small desk by the window", "Making chai in the office corner",
          "Office roof in the evening with Sachiv ji and Bablu", "Riding pillion on Sachiv ji's bike"],
    rules=["Hair always big and puffed up", "A steel tea glass close by in most scenes",
           "Default face = wide friendly grin", "Never mean, never sarcastic"],
    rel=[("Sachiv ji", "Best friend, takes care of him"), ("Bablu", "Office trio, evening chai partner"),
         ("Pradhan-pati", "Respects him, a little scared of him"), ("Jagdish", "Avoids him at all costs"),
         ("His wife", "Mentioned in every second sentence"), ("Villagers", "Knows every one of them by name")],
)

SHEETS['guddi'] = dict(
    num="07", name="Guddi", title="Pradhan's Niece", role="Educated, quiet, sharp · the slow-burn connection", age="22",
    inspired="Inspired by: the Pradhan's daughter type", color="#8E2A5A",
    outfit=[("Outfit 1", "Deep wine/magenta cotton kurta with small white flower-dot print and gold-embroidered front placket, "
                         "under a cream sleeveless knitted woollen jacket with pastel floral embroidery; blue jeans"),
            ("Outfit 2", "Sage-green straight kurta with small red floral print; blue jeans"),
            ("Footwear", "Simple flat sandals"),
            ("Hair", "Very long straight dark-brown hair, middle parting, worn loose over one shoulder"),
            ("Details", "Small dot bindi, small silver drop earrings, thin gold bangle, cloth shoulder bag, notebook")],
    palette=[("#8E2A5A", "Wine kurta"), ("#EFE6D2", "Cream jacket"), ("#8FA88C", "Sage kurta"),
             ("#B5413A", "Red flower print"), ("#3C4E6B", "Denim"), ("#3A2A22", "Hair")],
    persona="Educated, composed and observant. Rarely talks, but when she does it's the sharpest line in the room. "
            "Studying for her own future and refuses to be anyone's 'good girl' project. Small, shy moments with Sachiv ji "
            "grow into a sweet, unspoken connection the whole village notices before the two of them do.",
    traits=["Few words, sharp ones", "Calm stare", "Studies hard", "Quietly independent",
            "Shy around Sachiv ji", "Sees through Jagdish"],
    lines=["\"Aap sach mein chale jayenge?\"", "\"Itna bhi mushkil nahi hai, Sachiv ji.\"",
           "\"Gaon wale kuch bhi bolte hain.\""],
    voice="Soft, calm and clear. Speaks slowly, never raises her voice; dry humour in a whisper.",
    expr=["Talking smile", "Calm serious stare", "Shy smile", "Raised eyebrow", "Gentle laugh", "Worried"],
    sets=["Pradhan's house verandah", "Walking past the panchayat office with books",
          "Water tank / village lane at sunset", "Gram sabha, sitting with the women"],
    rules=["Hair always long and loose", "Calm posture, hands rarely move",
           "Default face = calm, slightly amused", "Romance only through looks and silences"],
    rel=[("Pradhan ji", "Her aunt, close and protective"), ("Pradhan-pati", "Her uncle, worries about her future"),
         ("Sachiv ji", "Unspoken connection"), ("Chhotu", "Teases him gently"),
         ("Jagdish", "Spreads rumours about her; she ignores him"), ("Village women", "Always guessing about her wedding")],
)

SHEETS['pappu'] = dict(
    num="08", name="Pappu", title="The Accidental Star", role="Poor, simple villager · always caught in the middle", age="35",
    inspired="Inspired by: the ordinary-villager-turned-local-celebrity type", color="#2F7F86",
    outfit=[("Summer", "Faded beige/khaki loose cotton kurta-shirt, a little dusty; teal-and-blue checked lungi"),
            ("Gamchha", "Red-and-cream striped gamchha over one shoulder"),
            ("Winter", "Two-tone knitted beanie (cream folded over maroon), dark brown sweater over a pale printed collared shirt"),
            ("Footwear", "Rubber chappals"),
            ("Hair & beard", "Short, slightly untidy black hair; scruffy short black beard and moustache")],
    palette=[("#C9B48F", "Khaki kurta"), ("#2F7F86", "Teal lungi"), ("#B5413A", "Red gamchha stripe"),
             ("#E8DCC2", "Cream beanie"), ("#6E2A33", "Maroon cap"), ("#5A3E2B", "Brown sweater")],
    persona="A daily-wage villager with very little money and a very big heart. Means well, speaks plainly and never quite "
            "understands how he ended up in the middle of the latest village fight. Both camps try to use him; "
            "he quietly refuses to be bought. One honest outburst of his makes him the most talked-about man in Kesarpur.",
    traits=["Honest to a fault", "Wrong place, wrong time", "Can't be bought", "Plain-spoken",
            "Proud in his own way", "Accidental celebrity"],
    lines=["\"Humko kuch nahi pata... hum toh bas cycle theek karwane aaye the.\"",
           "\"Paisa kam hai, par imaan poora hai.\"",
           "\"Sab log humara hi naam kyon le rahe hain?\""],
    voice="Slow, earnest and sincere, thick rural accent. Voice cracks slightly when he gets emotional.",
    expr=["Earnest explaining", "Quiet & dignified", "Confused", "Shy proud smile", "Startled", "Holding back tears"],
    sets=["Squatting by the village lane with his bicycle", "Back row of the gram sabha",
          "Outside the panchayat office, waiting for a form", "His small mud-brick house on a winter evening"],
    rules=["Always a little dusty and rumpled", "Gamchha in summer, beanie in winter",
           "Default face = earnest, slightly worried", "Laugh WITH him, never at his poverty"],
    rel=[("Sachiv ji", "Trusts him; brings every problem to him"), ("Jagdish", "Tries to use him in his campaign"),
         ("Dhaniram", "Keeps offering him 'deals'"), ("Pradhan ji", "Respects her; she looks out for him"),
         ("Chhotu", "Shares chai and gossip"), ("Village", "Turns him into a local legend")],
)

SHEETS['chameli'] = dict(
    num="09", name="Chameli", title="The Goat", role="Pappu's nanny goat · eater of files, fixer of nothing", age="3 yrs",
    inspired="Original animal character · village desi goat", color="#B5653A",
    outfit=[("Breed look", "Small-to-medium Indian desi goat, slightly round belly from eating everything"),
            ("Coat", "Black and white patches, soft brown patch over one eye"),
            ("Head", "Long floppy ears, short curved horns, small wispy chin beard, big rectangular-pupil eyes"),
            ("Collar", "Red-and-yellow cotton thread collar with a small brass bell (you hear her before you see her)"),
            ("Signature prop", "A half-eaten government form hanging from her mouth")],
    palette=[("#1F1C1A", "Black patch"), ("#F1ECE2", "White coat"), ("#8A5A3A", "Brown eye patch"),
             ("#C0392B", "Red thread"), ("#E0B23A", "Brass bell"), ("#D9A18A", "Pink nose & ears")],
    persona="Belongs to Pappu but behaves like she owns the village. Walks into the panchayat office whenever the door is open "
            "and eats whatever paper is lying around, usually the one file everybody needs. Stubborn: once she sits, nobody can "
            "move her. Bleats at exactly the wrong moment, especially during speeches. Has a special dislike for Jagdish "
            "and a soft spot for Chhotu, who feeds her rotis.",
    traits=["Eats paperwork", "Unmovable", "Perfectly timed bleats", "Fake innocence",
            "Headbutts Jagdish", "Follows Chhotu for rotis"],
    lines=["\"Meeehh.\" (during the MLA's speech)", "*chews slowly while Sachiv ji searches for the file*",
           "*bell jingles* (everyone: \"Chameli!!\")"],
    voice="Short, sharp bleats. A long, dramatic \"meeehh\" for comedy beats. Brass bell jingle as her entry sound.",
    expr=["Innocent blink", "Stubborn", "Loud bleat", "Sleepy", "Mischievous side-eye", "Startled"],
    sets=["Panchayat office doorway, half inside", "Under the neem tree, chewing", "Village lane, blocking Sachiv ji's bike",
          "Gram sabha, front row, uninvited"],
    rules=["Always draw the brass bell", "Never talks: only bleats and reactions", "Default face = calm chewing",
           "Animal-realistic body, only the eyes & face are cartoon-expressive"],
    rel=[("Pappu", "Her owner, can't control her"), ("Sachiv ji", "She eats his files; he's given up"),
         ("Chhotu", "Feeds her rotis; she follows him"), ("Jagdish", "Her favourite headbutt target"),
         ("Moti (dog)", "Frenemy: they chase each other daily"), ("Kids", "Ride-attempts end badly")],
)

SHEETS['moti'] = dict(
    num="10", name="Moti", title="The Dog", role="Self-appointed guard of the panchayat office", age="4 yrs",
    inspired="Original animal character · lean Indian desi village dog", color="#C48A3A",
    outfit=[("Build", "Lean and athletic sighthound type: long thin legs, deep narrow chest, tucked waist, long slim neck"),
            ("Coat", "Short smooth fawn / golden-tan coat; white blaze on face and muzzle, white chest, belly and paws"),
            ("Head", "Narrow long muzzle, very tall pointed upright ears (small nick on one tip), warm brown eyes"),
            ("Tail", "Curled, fluffy-tipped tail looping over his back. Tail position = his mood"),
            ("Collar", "Faded red cloth strip tied loosely by Chhotu")],
    palette=[("#C48A3A", "Fawn coat"), ("#F2EADB", "White blaze"), ("#1F1A17", "Black nose"),
             ("#6B3E1E", "Brown eyes"), ("#B03A2E", "Red cloth collar"), ("#D9B48A", "Inner ear")],
    persona="Nobody owns Moti; Moti owns the panchayat office. Sleeps under Sachiv ji's bike all afternoon, wakes up for exactly "
            "two things: Jagdish (bark) and the Block Saheb's jeep (bark louder). Chases Chameli every morning and loses every "
            "time. Fiercely loyal to Sachiv ji: waits at the gate in the evening and is the first to welcome him home. "
            "Proud and dignified, until someone drops a roti.",
    traits=["Guards the office", "Barks at Jagdish only", "Naps under the bike", "Daily Chameli chase",
            "Loyal to Sachiv ji", "Will do anything for a roti"],
    lines=["\"Bhau! Bhau!\" (Jagdish walks in)", "*tail thump* (Sachiv ji comes home)",
           "*long sigh, flops under the bike*"],
    voice="Sharp warning barks, a low growl for Jagdish, happy whines and tail thumps for Sachiv ji.",
    expr=["Alert guard", "Lazy & sleepy", "Barking", "Happy welcome", "Guilty", "Suspicious"],
    sets=["Under Sachiv ji's motorbike outside the office", "Panchayat office gate at sunset",
          "Village lane chasing Chameli", "Chai stall, waiting for scraps"],
    rules=["Always lean and long-legged, never chubby", "Ears up = alert, ears flat = guilty",
           "Never talks: only barks and reactions", "Animal-realistic body, only the eyes & face are cartoon-expressive"],
    rel=[("Sachiv ji", "His person; follows him everywhere"), ("Chhotu", "Feeds him, tied his red collar"),
         ("Chameli (goat)", "Frenemy: daily chase, never wins"), ("Jagdish", "Sworn enemy, barked at on sight"),
         ("Block Saheb", "Barks at his jeep"), ("Kids", "Lets them pat him, pretends not to enjoy it")],
)
