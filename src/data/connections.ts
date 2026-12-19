import type { Connection, ConnectionKind } from "./types";
import { canonicalRef } from "./ref";

/**
 * The knowledge graph: typed cross-reference edges between verses.
 *
 * Keyed by the verse being studied; each entry lists the verses it connects
 * to, HOW they connect (`kind`), and a one-line explanation (the pedagogy).
 *
 * This is the heart of "biblical pedagogy": Scripture interprets Scripture.
 * Every target ref resolves to text because the full Bible is vendored.
 */
const c = (target: string, kind: ConnectionKind, note: string): Connection => ({
  target,
  kind,
  note,
});

export const connections: Record<string, Connection[]> = {
  // ------------------------------------------------------------------
  // John's gospel: who Jesus is
  // ------------------------------------------------------------------
  "John 1:1": [
    c(
      "Genesis 1:1",
      "theme",
      "John opens his Gospel with the opening words of Genesis ('In the beginning…') so we see the Word was already there before creation began.",
    ),
    c(
      "John 8:58",
      "theme",
      "'Before Abraham came into existence, I AM': the Word's eternity and divine name.",
    ),
    c(
      "Colossians 1:16-17",
      "theme",
      "All things were created through the Word and hold together in Him.",
    ),
    c(
      "Hebrews 1:2-3",
      "theme",
      "God made the worlds through the Son, the radiance of His glory.",
    ),
    c(
      "Revelation 19:13",
      "theme",
      "The returning King is called 'The Word of God': the same Word who was in the beginning.",
    ),
  ],
  "John 1:14": [
    c(
      "Philippians 2:6-7",
      "pattern",
      "The Word who was God took the form of a servant: 'the Word became flesh.'",
    ),
    c(
      "Hebrews 2:14-17",
      "theme",
      "He shared in our flesh and blood so He could be a merciful High Priest.",
    ),
    c(
      "Colossians 2:9",
      "fulfilled",
      "The fullness of deity dwells in Him bodily: the Word made flesh.",
    ),
  ],
  "John 8:58": [
    c(
      "Exodus 3:14",
      "quotes",
      "Jesus takes the name God revealed in the burning bush, 'I AM WHO I AM,' as His own.",
    ),
    c(
      "John 1:1",
      "theme",
      "The Word was with God in the beginning, before Abraham existed.",
    ),
    c(
      "Isaiah 43:10-13",
      "contrast",
      "God says 'before me there was no God formed,' yet the man Jesus claims the divine 'I AM.'",
    ),
  ],
  "John 20:28": [
    c(
      "Isaiah 45:22-23",
      "quotes",
      "God swears that every knee will bow and every tongue swear to Him alone, and Thomas bows to Jesus.",
    ),
    c(
      "Philippians 2:10-11",
      "fulfilled",
      "Paul applies Isaiah's 'every knee… every tongue' to Jesus Christ as Lord.",
    ),
    c(
      "Psalm 22:28",
      "theme",
      "'The kingdom is Yahweh’s. He is the ruler over the nations,' and Thomas calls Jesus his Lord and his God.",
    ),
  ],
  "Philippians 2:9-11": [
    c(
      "Isaiah 45:23",
      "quotes",
      "The name above every name: God's own words, now given to Jesus.",
    ),
    c(
      "John 13:13",
      "theme",
      "Jesus: 'You call me Teacher and Lord. You say so correctly, for so I am.'",
    ),
  ],
  "Hebrews 1:3": [
    c(
      "Colossians 1:15",
      "theme",
      "The Son is 'the image of the invisible God.'",
    ),
    c(
      "2 Corinthians 4:6",
      "theme",
      "The glory of God shines in the face of Jesus Christ.",
    ),
    c(
      "John 1:14",
      "theme",
      "We beheld His glory: glory as of the only Son from the Father.",
    ),
  ],
  "Colossians 2:9": [
    c(
      "John 1:14",
      "theme",
      "The Word became flesh: the fullness of deity dwelling bodily.",
    ),
    c("Hebrews 1:3", "theme", "The exact imprint of God's nature."),
  ],

  // ------------------------------------------------------------------
  // The cross: why He died
  // ------------------------------------------------------------------
  "Isaiah 53:5": [
    c(
      "1 Peter 2:24",
      "fulfilled",
      "Peter explains the cross in Isaiah's own words: 'his own self bore our sins in his body on the tree.'",
    ),
    c(
      "Matthew 8:17",
      "fulfilled",
      "Matthew applies this Servant-song to Jesus' healings.",
    ),
    c(
      "Romans 4:25",
      "fulfilled",
      "Paul says He was delivered up for our trespasses and raised for our justification, the same substitution in a sentence.",
    ),
  ],
  "Isaiah 53:6": [
    c(
      "2 Corinthians 5:21",
      "fulfilled",
      "The LORD laid on Him the iniquity of us all: God made Him who knew no sin to be sin for us.",
    ),
    c(
      "Romans 5:8",
      "theme",
      "While we were still sinners, the sheep who had gone astray, Christ died for us.",
    ),
    c(
      "1 Peter 2:25",
      "fulfilled",
      "Peter takes Isaiah's straying sheep as the story of his readers: you were going astray like sheep, but now have returned to the Shepherd.",
    ),
  ],
  "Romans 3:23": [
    c(
      "Psalm 14:1-3",
      "quotes",
      "Paul's 'There is no one righteous; no, not one' echoes the psalmist's verdict on all humanity.",
    ),
    c(
      "Psalm 51:4",
      "theme",
      "'Against you, and you only, have I sinned': the deepest wrong of sin is against God.",
    ),
  ],
  "Romans 5:8": [
    c(
      "John 3:16",
      "theme",
      "God loved the world, so He gave His Son while we were still sinners.",
    ),
    c(
      "Romans 8:32",
      "theme",
      "'He who didn't spare his own Son': the love proven at the cross.",
    ),
    c(
      "1 John 4:9-10",
      "theme",
      "This is love: not that we loved God, but that He loved us and sent His Son.",
    ),
  ],
  "2 Corinthians 5:21": [
    c(
      "Isaiah 53:6",
      "fulfilled",
      "'Yahweh has laid on him the iniquity of us all': the great exchange.",
    ),
    c(
      "Galatians 3:13",
      "theme",
      "Christ became a curse for us, redeeming us from the curse of the law.",
    ),
    c(
      "Leviticus 16:21-22",
      "pattern",
      "The scapegoat bore the people's sins and carried them away: a picture of the sinless One becoming sin for us.",
    ),
  ],
  "Mark 10:45": [
    c(
      "Isaiah 53:10-12",
      "fulfilled",
      "The Servant 'poured out his soul to death… yet he bore the sin of many': the ransom Jesus came to pay.",
    ),
    c(
      "1 Timothy 2:5-6",
      "theme",
      "The one mediator gave himself as a ransom for all.",
    ),
  ],

  // ------------------------------------------------------------------
  // Salvation: how we come
  // ------------------------------------------------------------------
  "John 14:6": [
    c(
      "Acts 4:12",
      "theme",
      "'Neither is there any other name under heaven… by which we must be saved.'",
    ),
    c(
      "John 10:9",
      "theme",
      "'I am the door. If anyone enters in by me, he will be saved.'",
    ),
    c(
      "Hebrews 10:19-20",
      "theme",
      "A new and living way into the holy place: opened through His flesh.",
    ),
  ],
  "John 3:16": [
    c(
      "Numbers 21:8-9",
      "pattern",
      "Just as the lifted bronze serpent brought life, the lifted Son of Man gives eternal life (John 3:14).",
    ),
    c(
      "1 John 4:9",
      "theme",
      "'By this, God’s love was revealed in us: that God has sent his one and only Son into the world.'",
    ),
  ],
  "Romans 10:9-10": [
    c(
      "Joel 2:32",
      "quotes",
      "Paul's 'whoever will call on the name of the Lord will be saved' is the prophet Joel's promise.",
    ),
    c(
      "Deuteronomy 30:12-14",
      "quotes",
      "Moses' 'the word is very near to you': Paul applies it to the word of faith we preach.",
    ),
  ],
  "Ephesians 2:8-9": [
    c("Titus 3:5", "theme", "'Not by works… but according to his mercy.'"),
    c(
      "Romans 3:24",
      "theme",
      "Justified freely by His grace through the redemption that is in Christ Jesus.",
    ),
    c(
      "Jonah 2:9",
      "theme",
      "'Salvation belongs to Yahweh': it is His to give, not ours to earn.",
    ),
  ],
  "John 10:27-28": [
    c(
      "Romans 8:38-39",
      "theme",
      "Nothing can separate us from the love of God; no one can snatch them from His hand.",
    ),
    c("John 6:37", "theme", "'He who comes to me I will in no way throw out.'"),
    c("John 17:12", "theme", "Of those the Father gave Him, Jesus lost none."),
  ],
  "Romans 8:38-39": [
    c(
      "John 10:28",
      "theme",
      "The Shepherd holds His sheep; no one can snatch them out of His hand.",
    ),
    c(
      "Deuteronomy 31:6",
      "theme",
      "'He will not fail you nor forsake you': from Sinai to the cross, the same faithful God.",
    ),
  ],
  "1 John 1:9": [
    c(
      "Psalm 32:5",
      "theme",
      "'I acknowledged my sin… and you forgave the iniquity of my sin.'",
    ),
    c(
      "Proverbs 28:13",
      "theme",
      "'He who conceals his sins doesn't prosper, but whoever confesses and renounces them finds mercy.'",
    ),
  ],
  "1 John 2:1-2": [
    c(
      "Hebrews 7:25",
      "theme",
      "Jesus 'lives forever to make intercession' for us: our advocate above.",
    ),
    c(
      "John 14:16",
      "theme",
      "The same word 'Helper/Advocate' (paraclete): Jesus is our advocate with the Father, and He sent another Helper, the Spirit.",
    ),
  ],
  "Luke 1:6": [
    c(
      "Genesis 6:9",
      "parallel",
      "The same verdict, righteous and blameless, marks Noah before the flood and this couple before the birth of the forerunner.",
    ),
    c(
      "Job 1:8",
      "parallel",
      "God gives Job the same verdict He gives Zacharias, in a book that never claims Job was sinless.",
    ),
    c(
      "Psalms 18:23",
      "parallel",
      "David uses the same word of himself, and the same Psalter records his confession of sin.",
    ),
    c(
      "Philippians 3:6",
      "contrast",
      "Paul says he was blameless under the law, then counts that blamelessness as loss because it was not the righteousness he needed.",
    ),
  ],
  "1 John 1:8": [
    c(
      "1 John 2:1",
      "parallel",
      "John denies sinless perfection and immediately gives the believer an advocate for the sins he still commits.",
    ),
    c(
      "Psalms 143:2",
      "parallel",
      "The psalm states the rule John applies: no living man is righteous in God's sight, so confession, not denial, is the way to stand.",
    ),
  ],

  // ------------------------------------------------------------------
  // The Holy Spirit
  // ------------------------------------------------------------------
  "John 14:16-17": [
    c(
      "John 15:26",
      "theme",
      "The Spirit 'whom I will send… the Spirit of truth': the Helper who testifies about Jesus.",
    ),
    c(
      "Romans 8:9",
      "fulfilled",
      "'If any man doesn't have the Spirit of Christ, he is not his': He dwells in you (John 14:17).",
    ),
  ],
  "John 16:13-14": [
    c(
      "John 15:26",
      "theme",
      "The Spirit bears witness about Jesus and glorifies Him.",
    ),
    c(
      "1 Corinthians 2:12-13",
      "theme",
      "We have received the Spirit, who teaches the deep and spiritual things of God.",
    ),
  ],
  "Acts 5:3-4": [
    c(
      "Psalm 51:4",
      "theme",
      "To deceive the Spirit is to sin against God: 'against you, and you only, have I sinned.'",
    ),
    c(
      "Numbers 32:23",
      "theme",
      "'You have sinned against Yahweh; and be sure your sin will find you out': sin against God is never private or cost-free.",
    ),
  ],
  "Matthew 28:19": [
    c(
      "2 Corinthians 13:14",
      "theme",
      "The apostolic benediction names Father, Son, and Spirit as the one source of grace.",
    ),
    c(
      "Genesis 1:26",
      "theme",
      "'Let us make man in our image': the plural address hints at the triune God.",
    ),
    c(
      "Isaiah 48:16",
      "theme",
      "'Now the Lord Yahweh has sent me, with his Spirit': Father, Son, and Spirit working together.",
    ),
  ],
  "Hebrews 9:14": [
    c(
      "Genesis 1:2",
      "theme",
      "The same Spirit who brooded over creation is the 'eternal Spirit' through whom Christ offered Himself.",
    ),
    c(
      "Psalm 139:7",
      "theme",
      "'Where could I go from your Spirit?' He is everywhere, the eternal Spirit.",
    ),
  ],
  "Romans 8:11": [
    c(
      "1 Corinthians 6:14",
      "theme",
      "The Spirit who raised Jesus will also raise us; resurrection is His work.",
    ),
    c(
      "Ezekiel 37:5-6",
      "pattern",
      "The Spirit gives life to dry bones: the same Spirit who will raise our mortal bodies.",
    ),
  ],

  // ------------------------------------------------------------------
  // The Spirit's work + the walk (new questions)
  // ------------------------------------------------------------------
  "John 16:11": [
    c(
      "Colossians 2:15",
      "fulfilled",
      "The cross disarmed the rulers and authorities; the prince of this world is judged.",
    ),
    c(
      "John 12:31",
      "theme",
      "'Now the prince of this world will be cast out': Jesus said at the cross.",
    ),
  ],
  "Daniel 7:13-14": [
    c(
      "Mark 14:62",
      "fulfilled",
      "At His trial Jesus answers the high priest: 'You will see the Son of Man sitting at the right hand of Power, and coming with the clouds': Daniel's vision, claimed by Christ.",
    ),
    c(
      "Revelation 1:13",
      "theme",
      "John sees 'one like a son of man' among the lampstands: the risen Jesus bearing Daniel's title.",
    ),
    c(
      "Matthew 26:64",
      "fulfilled",
      "Jesus applies Daniel's 'Son of Man' to Himself before the Sanhedrin.",
    ),
  ],
  "John 15:5": [
    c(
      "Colossians 1:27",
      "theme",
      "'Christ in you': the union that makes fruitfulness possible.",
    ),
    c(
      "Galatians 2:20",
      "theme",
      "'No longer I that live, but Christ living in me': the branch-life he describes.",
    ),
  ],
  "2 Corinthians 3:18": [
    c(
      "2 Corinthians 4:6",
      "theme",
      "The glory of God shining in the face of Christ: the glory we are being changed into.",
    ),
    c(
      "Romans 12:2",
      "theme",
      "Transformed by the renewing of the mind: the Spirit's ongoing work.",
    ),
    c(
      "1 John 3:2",
      "promise",
      "When He appears we will be like Him: the transformation's glorious destination.",
    ),
  ],
  "Galatians 5:16": [
    c(
      "Romans 8:5-8",
      "theme",
      "Those who live according to the flesh vs. those who live according to the Spirit.",
    ),
    c(
      "Colossians 3:1-2",
      "theme",
      "Set your minds on things above: the bent of the Spirit-led life.",
    ),
  ],
  "Romans 6:11": [
    c(
      "Galatians 2:20",
      "theme",
      "Crucified with Christ, and yet alive: He lives in me.",
    ),
    c(
      "Colossians 3:3",
      "theme",
      "You died, and your life is hidden with Christ in God.",
    ),
  ],
  "Hebrews 7:25": [
    c(
      "Romans 8:34",
      "parallel",
      "Christ at the right hand of God is interceding for us.",
    ),
    c(
      "Hebrews 4:16",
      "theme",
      "Because He ever lives to intercede, we come boldly for grace.",
    ),
    c(
      "1 John 2:1",
      "theme",
      "We have an advocate with the Father, Jesus Christ the righteous.",
    ),
  ],
  "John 14:2-3": [
    c(
      "Revelation 21:1-4",
      "promise",
      "A new heaven and a new earth: God dwelling with His people, the place He prepared.",
    ),
    c(
      "Hebrews 11:16",
      "promise",
      "He has prepared a city for them: a better, heavenly country.",
    ),
  ],

  // ------------------------------------------------------------------
  // God the Father + faith & works
  // ------------------------------------------------------------------
  "John 14:9": [
    c(
      "John 1:18",
      "theme",
      "The only Son, who is at the Father's side, has made Him known.",
    ),
    c(
      "Colossians 1:15",
      "theme",
      "Jesus is the image of the invisible God; to see Him is to see the Father.",
    ),
    c("Hebrews 1:3", "theme", "The Son is the exact imprint of God's nature."),
  ],
  "1 John 3:1": [
    c(
      "John 3:16",
      "theme",
      "God so loved: the same love that gave His Son makes us His children.",
    ),
    c(
      "Galatians 4:4-5",
      "theme",
      "He sent forth His Son… that we might receive adoption as children.",
    ),
    c(
      "Ephesians 1:5",
      "theme",
      "Predestined us for adoption through Jesus Christ, in love.",
    ),
  ],
  "James 2:17": [
    c(
      "Romans 3:28",
      "contrast",
      "Paul: justified by faith apart from works. James: faith without works is dead. Two sides of the same reality.",
    ),
    c(
      "John 15:5",
      "theme",
      "A branch that abides in the vine bears fruit; genuine faith naturally produces works.",
    ),
    c(
      "Ephesians 2:8-9",
      "contrast",
      "Paul's 'justified by faith apart from the works of the law,' while James insists real faith works. The same Spirit wrote both.",
    ),
  ],
  "James 2:26": [
    c(
      "Romans 4:5",
      "contrast",
      "Paul: faith counted as righteousness. James: faith without works is dead. The ground and the fruit of the same faith.",
    ),
    c(
      "James 2:17",
      "parallel",
      "James' own summary: a body without the spirit is dead, so faith without works is dead.",
    ),
  ],
  "Galatians 5:6": [
    c(
      "Ephesians 2:10",
      "theme",
      "Created in Christ Jesus for good works: faith that works through love.",
    ),
    c(
      "1 Corinthians 13:13",
      "theme",
      "The greatest of gifts is love, and genuine faith is ever 'working through love.'",
    ),
  ],
  "1 Corinthians 15:3": [
    c(
      "Romans 5:8",
      "theme",
      "Christ died for the ungodly: 'for our sins,' as the gospel says.",
    ),
    c(
      "Isaiah 53:5",
      "fulfilled",
      "He was pierced for our transgressions: the death 'for our sins' the Servant-song foretold.",
    ),
    c(
      "Mark 10:45",
      "theme",
      "The Son of Man came to give his life as a ransom for many.",
    ),
    c(
      "Galatians 1:8",
      "theme",
      "The message Paul delivered is the one he cursed anyone for changing, even an angel from heaven.",
    ),
    c(
      "Romans 10:9",
      "parallel",
      "The same message in the mouth of a believer: Jesus is Lord, and God raised Him from the dead.",
    ),
  ],
  "1 Corinthians 15:5": [
    c(
      "Luke 24:34",
      "parallel",
      "Cephas, the first witness in Paul's list, is the Simon the eleven report seeing on the day itself.",
    ),
    c(
      "John 1:42",
      "theme",
      "The Cephas Paul names is the Simon Jesus renamed, so the witness list reaches back to this first meeting with Jesus.",
    ),
  ],
  "1 Corinthians 15:6": [
    c(
      "Acts 1:3",
      "parallel",
      "Luke sums up the same forty days as appearances by many proofs without counting them, which leaves room for the crowd Paul names.",
    ),
    c(
      "John 20:30",
      "theme",
      "The five hundred are named in one book only, and John says plainly that many signs were never written down, so a Gospel can be true and still incomplete.",
    ),
  ],
  "Romans 3:24": [
    c(
      "Ephesians 2:8",
      "theme",
      "By grace through faith, the gift of justification.",
    ),
    c(
      "Titus 3:7",
      "theme",
      "Justified by his grace, heirs according to the hope of eternal life.",
    ),
    c(
      "Romans 4:5",
      "parallel",
      "Faith credited as righteousness: Paul's own explanation of how we are justified.",
    ),
  ],
  "Hebrews 11:1": [
    c(
      "Hebrews 11:6",
      "theme",
      "Without faith it is impossible to please God: the same letter, the same point.",
    ),
    c(
      "Romans 10:17",
      "theme",
      "Faith comes by hearing the word: the content and the confidence of biblical faith.",
    ),
  ],
  "Romans 8:28": [
    c(
      "Genesis 50:20",
      "parallel",
      "You meant evil against me, but God meant it for good: the same sovereign working.",
    ),
    c(
      "Romans 8:18",
      "theme",
      "The present sufferings are not worth comparing with the glory to come.",
    ),
    c(
      "2 Corinthians 4:17",
      "theme",
      "A light affliction working an eternal weight of glory.",
    ),
  ],
  "Daniel 4:35": [
    c(
      "Isaiah 46:9-10",
      "theme",
      "I am God, and there is none like me; I will do all my pleasure.",
    ),
    c(
      "Romans 11:36",
      "theme",
      "From him and through him and to him are all things.",
    ),
    c(
      "Ephesians 1:11",
      "theme",
      "He works all things after the counsel of his will.",
    ),
  ],
  "Proverbs 3:5": [
    c(
      "James 1:5",
      "theme",
      "Ask God for wisdom, and he will give it: the trust that leads to guidance.",
    ),
    c(
      "Psalm 32:8",
      "theme",
      "I will instruct you and teach you in the way that you should go.",
    ),
    c(
      "Romans 12:2",
      "theme",
      "Renew your mind, and you will discern the will of God.",
    ),
  ],
  "Acts 3:19": [
    c(
      "2 Corinthians 7:10",
      "theme",
      "Godly sorrow produces repentance leading to salvation.",
    ),
    c(
      "Luke 24:47",
      "theme",
      "Repentance and remission of sins proclaimed in his name.",
    ),
    c(
      "Joel 2:13",
      "pattern",
      "Return to the LORD your God, for he is gracious and merciful, slow to anger and abundant in lovingkindness.",
    ),
  ],
  "Romans 6:23": [
    c(
      "Romans 5:12",
      "theme",
      "Sin entered through one man, and death through sin: the wage of the offense.",
    ),
    c(
      "Ephesians 2:8",
      "contrast",
      "The wage is death, but the gift is eternal life: grace versus debt.",
    ),
    c(
      "1 John 5:11",
      "theme",
      "God gave us eternal life, and this life is in his Son: the gift.",
    ),
  ],
  "2 Timothy 3:16": [
    c(
      "2 Peter 1:21",
      "theme",
      "Men spoke from God, carried along by the Spirit: the origin of Scripture.",
    ),
    c(
      "Psalm 19:7",
      "theme",
      "The law of the Lord is perfect, restoring the soul.",
    ),
    c(
      "Hebrews 4:12",
      "theme",
      "The word of God is living and active, sharper than any two-edged sword.",
    ),
  ],
  "Ephesians 6:12": [
    c(
      "Ephesians 6:13-17",
      "theme",
      "The armor of God: how we stand against these spiritual forces.",
    ),
    c(
      "Colossians 2:15",
      "fulfilled",
      "Christ disarmed the rulers and authorities at the cross: the enemy we resist is already defeated.",
    ),
    c(
      "1 Peter 5:8",
      "parallel",
      "Your adversary the devil walks about as a roaring lion.",
    ),
  ],
  "Revelation 21:4": [
    c(
      "Isaiah 65:19",
      "quotes",
      "The voice of weeping and crying will be heard no more.",
    ),
    c("1 Corinthians 15:26", "theme", "The last enemy, death, is destroyed."),
    c(
      "Revelation 7:17",
      "theme",
      "God will wipe away every tear from their eyes: the same promise to the martyrs.",
    ),
  ],
  "Hebrews 1:14": [
    c("Psalm 103:20", "theme", "Angels who excel in strength, doing his word."),
    c(
      "Hebrews 1:5-6",
      "theme",
      "Above angels, the Son is worshiped; they are servants.",
    ),
    c(
      "2 Kings 6:17",
      "theme",
      "The mountain is full of horses and chariots of fire: angels minister unseen.",
    ),
  ],
  "Galatians 5:22": [
    c(
      "John 15:5",
      "theme",
      "Abide in the vine and bear fruit: the fruit of the Spirit grows in union with Christ.",
    ),
    c(
      "Ephesians 5:9",
      "theme",
      "The fruit of the Spirit: goodness, righteousness, and truth.",
    ),
    c(
      "Colossians 3:12",
      "theme",
      "Put on compassion, kindness, humility: the same fruit described another way.",
    ),
  ],
  "Romans 5:12": [
    c(
      "Genesis 3:6-7",
      "theme",
      "The first disobedience through which sin entered the world.",
    ),
    c(
      "Romans 3:23",
      "theme",
      "All have sinned: because all died in the one man's transgression.",
    ),
    c(
      "Ezekiel 18:20",
      "contrast",
      "The soul who sins will die: the just sentence for the offense.",
    ),
  ],
  "Mark 14:36": [
    c(
      "Matthew 6:10",
      "theme",
      "Your will be done: the Lord's Prayer petition that Gethsemane prays at the cost of everything.",
    ),
    c(
      "Luke 22:42-44",
      "parallel",
      "The parallel account of the same surrender, with the angel strengthening recorded only by Luke.",
    ),
  ],
  "Hebrews 4:15": [
    c(
      "Psalms 55:4-5",
      "pattern",
      "David's terror and horror foreshadow the greater David's sorrow even to death.",
    ),
    c(
      "1 Peter 2:23",
      "theme",
      "He suffered without threatening, because he entrusted himself to the one who judges rightly.",
    ),
  ],
  "Philippians 4:7": [
    c(
      "Isaiah 26:3",
      "theme",
      "Perfect peace kept for the mind stayed on God; the same guarding promise in the prophets.",
    ),
    c(
      "John 14:27",
      "parallel",
      "The peace Jesus bequeathed on his last night is the peace Paul says now garrisons believers.",
    ),
  ],
  "Psalms 42:5": [
    c(
      "Psalms 43:5",
      "theme",
      "The refrain repeated across two psalms: questioning the soul, then commanding it to hope in God.",
    ),
    c(
      "2 Corinthians 7:5",
      "parallel",
      "Paul's honest report: fightings outside, fears inside. Distress and faith in the same breath.",
    ),
    c(
      "Jonah 2:7",
      "theme",
      "When my soul fainted within me, I remembered Yahweh. Despair remembered becomes prayer.",
    ),
  ],
  "Psalms 88:18": [
    c(
      "Psalms 30:5",
      "contrast",
      "Psalm 30 promises that weeping is for a night only; Psalm 88 sings a night that lasts to its final verse.",
    ),
    c(
      "Matthew 27:46",
      "pattern",
      "My God, my God, why have you forsaken me? The darkness of lament finds its deepest address at the cross.",
    ),
  ],
  "1 Peter 5:8": [
    c(
      "Job 1:7",
      "theme",
      "Where have you come from? From roaming the earth: the prowler at work.",
    ),
    c(
      "Revelation 12:10",
      "theme",
      "The accuser who accuses our brothers day and night.",
    ),
    c(
      "Ephesians 6:12",
      "parallel",
      "Our wrestling is not against flesh and blood, but against him.",
    ),
  ],
  "Ephesians 6:13-17": [
    c(
      "Ephesians 6:12",
      "theme",
      "The foe we face: spiritual forces of darkness.",
    ),
    c(
      "2 Corinthians 10:4-5",
      "parallel",
      "Divine weapons to pull down the strongholds of the enemy.",
    ),
    c(
      "1 Thessalonians 5:8",
      "theme",
      "Put on the breastplate of faith and love, and the helmet of hope: the same armor.",
    ),
  ],

  // ------------------------------------------------------------------
  // OT story studies (canonical era trails)
  // ------------------------------------------------------------------
  // what-does-the-flood-show-us-about-god
  "Genesis 6:6": [
    c(
      "Hosea 11:8",
      "parallel",
      "The God who grieved over drowning a violent world also cries out over Ephraim with His heart turned within Him, proving divine judgment always flows through grief, not indifference.",
    ),
  ],
  "Genesis 6:8": [
    c(
      "Ephesians 2:8",
      "pattern",
      "Noah found favor in God's eyes before any achievement, the same order of salvation Paul names directly: by grace you have been saved, and that not of yourselves.",
    ),
  ],
  "Genesis 7:23": [
    c(
      "Matthew 24:37",
      "theme",
      "Jesus points back to the days of Noah as the standing pattern for His return, so the flood teaches that history is heading toward a real day of verdict.",
    ),
  ],
  "Genesis 8:1": [
    c(
      "Exodus 2:24",
      "parallel",
      "God remembered Noah at the ark and God remembered His covenant with Abraham at the Red Sea, marking both turning points where deliverance begins with God acting on His promise.",
    ),
  ],
  "Genesis 9:15": [
    c(
      "Isaiah 54:9",
      "promise",
      "God stakes future salvation on the flood covenant itself, swearing that as the waters of Noah will not again cover the earth, so His anger will not return against His redeemed people.",
    ),
  ],
  "1 Peter 3:21": [
    c(
      "Romans 6:4",
      "fulfilled",
      "Peter calls the flood waters a symbol of baptism, and Paul explains the reality: burial with Christ in baptism and rising with Him to newness of life.",
    ),
  ],
  // what-happened-at-babel
  "Genesis 11:4": [
    c(
      "Daniel 4:30",
      "pattern",
      "Nebuchadnezzar repeats Babel word for word, boasting of great Babylon he built for his own majesty's glory.",
    ),
    c(
      "Luke 14:11",
      "contrast",
      "Babel exalts a name and is scattered; Jesus says whoever exalts himself will be humbled, and whoever humbles himself will be exalted.",
    ),
  ],
  "Genesis 11:5": [
    c(
      "Psalms 113:6",
      "theme",
      "The God who must come down even to see mankind's tallest tower is the same God who stoops down to see heaven and earth.",
    ),
  ],
  "Genesis 11:9": [
    c(
      "Zephaniah 3:9",
      "promise",
      "What Yahweh confused at Babel He promises to purify, giving the peoples pure lips to call on His name together.",
    ),
  ],
  "Genesis 11:8": [
    c(
      "Acts 17:26",
      "fulfilled",
      "Paul reads the scattering as God's providence, fixing the appointed seasons and boundaries of every nation made from one blood.",
    ),
  ],
  "Acts 2:6": [
    c(
      "Genesis 11:7",
      "contrast",
      "At Babel confused languages stopped understanding; at Pentecost many languages carry one message and everyone understands.",
    ),
  ],
  // why-did-god-test-abraham-with-isaac
  "Genesis 22:5": [
    c(
      "Hebrews 11:19",
      "parallel",
      "Telling the servants that both would come back shows Abraham had already concluded that God is able to raise up even from the dead.",
    ),
  ],
  "Genesis 22:8": [
    c(
      "John 1:29",
      "fulfilled",
      "Abraham's confidence that God would provide the lamb is answered when John names Jesus the Lamb of God who takes away the sin of the world.",
    ),
  ],
  "Genesis 22:12": [
    c(
      "Romans 8:32",
      "contrast",
      "Abraham was stopped before he could give his son, but God went through with it and did not spare His own Son for us all.",
    ),
  ],
  "Genesis 22:13": [
    c(
      "1 Peter 1:19",
      "pattern",
      "A substitute dies so the promised son lives, foreshadowing the faultless and pure lamb, the blood of Christ.",
    ),
  ],
  "Genesis 22:14": [
    c(
      "Genesis 15:6",
      "theme",
      "The mountain named Yahweh Will Provide stands near the earlier moment when Abraham believed Yahweh and was counted righteous.",
    ),
    c(
      "2 Chronicles 3:1",
      "pattern",
      "Solomon built the house of Yahweh at Jerusalem on Mount Moriah, so the mountain where a substitute died became the place of Israel's sacrifice.",
    ),
    c(
      "Hebrews 13:12",
      "contrast",
      "The offerings continued on Moriah for centuries, but Jesus sanctified the people through His own blood and suffered outside the gate.",
    ),
  ],
  "Hebrews 11:19": [
    c(
      "John 11:25",
      "theme",
      "The resurrection Abraham trusted God for is the reality Jesus claims to be when He calls Himself the resurrection and the life.",
    ),
  ],
  // why-did-god-give-israel-the-law-at-sinai
  "Exodus 20:2": [
    c(
      "Romans 6:14",
      "theme",
      "Paul's order matches Sinai's preamble: being under grace rather than law does not weaken obedience, it grounds obedience in rescue already accomplished.",
    ),
  ],
  "Exodus 19:5": [
    c(
      "1 Peter 2:9",
      "fulfilled",
      "Peter applies Sinai's covenant identity language directly to the church, calling believers 'a people for God’s own possession'.",
    ),
  ],
  "Exodus 19:6": [
    c(
      "Revelation 1:6",
      "fulfilled",
      "John sees the Sinai ideal realized in Christ, who made us 'priests to his God and Father', a kingdom of priestly worshipers.",
    ),
  ],
  "Exodus 20:19": [
    c(
      "Hebrews 12:22",
      "contrast",
      "Israel begged God to stop speaking from the trembling mountain, while the writer of Hebrews announces that believers have come instead to joyful Mount Zion through the Mediator.",
    ),
  ],
  "Matthew 5:17": [
    c(
      "Romans 10:4",
      "fulfilled",
      "Paul agrees with Jesus that the law is not discarded but reaches its goal, since 'Christ is the fulfillment of the law' for everyone who believes.",
    ),
  ],
  "Galatians 3:24": [
    c(
      "Romans 3:31",
      "parallel",
      "Both apostles defend the law against misuse: the tutor leads to Christ, and faith upholds the law rather than nullifying it.",
    ),
  ],
  // why-did-god-spare-rahab
  "Joshua 2:11": [
    c(
      "Deuteronomy 4:39",
      "parallel",
      "Israel's own confession that Yahweh alone is God over heaven and earth comes first here from a Canaanite woman's lips.",
    ),
  ],
  "Joshua 2:21": [
    c(
      "Exodus 12:13",
      "pattern",
      "A visible sign on the house marks out those spared when judgment passes through, just as the Passover blood marked the doorposts.",
    ),
  ],
  "Joshua 6:17": [
    c(
      "Genesis 15:16",
      "fulfilled",
      "Jericho falls in exactly the generation God named to Abraham, when the iniquity of the Amorite would finally be full.",
    ),
  ],
  "Joshua 6:25": [
    c(
      "Genesis 12:3",
      "fulfilled",
      "The promise to bless all families of the earth through Abraham's seed begins reaching Canaanites in Rahab's rescue.",
    ),
  ],
  "Hebrews 11:31": [
    c(
      "James 2:25",
      "parallel",
      "Two New Testament writers hold up the same woman: Hebrews to display her faith, James to show that her faith worked.",
    ),
  ],
  "Matthew 1:5": [
    c(
      "Galatians 3:8",
      "fulfilled",
      "The nations blessed through Abraham arrive inside Messiah's own family tree by way of a Canaanite mother.",
    ),
  ],
  // what-does-ruth-teach-about-redemption
  "Ruth 2:12": [
    c(
      "Psalms 91:4",
      "theme",
      "Boaz blesses the foreigner who took refuge under the wings of the God of Israel, and the Psalm turns that same shelter into every believer's promise.",
    ),
    c(
      "Matthew 23:37",
      "theme",
      "Jesus longs to gather Jerusalem 'even as a hen gathers her chicks under her wings,' the very refuge image Boaz invoked over Ruth.",
    ),
  ],
  "Ruth 2:20": [
    c(
      "Ruth 4:14",
      "theme",
      "What Naomi names as God's hesed over the barley harvest ripens into the town's cry, 'Blessed be Yahweh,' over a grandson.",
    ),
  ],
  "Leviticus 25:25": [
    c(
      "Ephesians 1:7",
      "pattern",
      "The law's provision for a kinsman to buy back what a brother lost anticipates redemption's core cost: in Christ we have 'redemption through his blood', the price Boaz's transaction only foreshadowed.",
    ),
  ],
  "Ruth 4:9": [
    c(
      "Ephesians 1:7",
      "fulfilled",
      "Boaz pays out silver to buy back a lost inheritance, while we have redemption through blood, the costlier purchase Boaz only foreshadowed.",
    ),
  ],
  "Ruth 4:10": [
    c(
      "1 Peter 1:18-19",
      "contrast",
      "Ruth was bought with a legal transaction at the gate, but Peter says we were redeemed not with silver or gold 'but with precious blood, as of a faultless and pure lamb.'",
    ),
  ],
  "Ruth 4:22": [
    c(
      "Matthew 1:5",
      "fulfilled",
      "The book ends its genealogy at David, and Matthew traces that exact line through Rahab, Boaz, Ruth, Obed, and Jesse straight to Jesus.",
    ),
  ],
  // why-did-david-spare-saul
  "1 Samuel 24:6": [
    c(
      "Psalms 105:15",
      "theme",
      "Yahweh guards His anointed ones Himself, warning 'Don't touch my anointed ones!', so David refuses the very touch God reserved to His own authority.",
    ),
  ],
  "1 Samuel 24:12": [
    c(
      "Romans 12:19",
      "parallel",
      "David hands his case to Yahweh centuries before Paul tells every believer to give place to God's wrath instead of seeking revenge.",
    ),
  ],
  "1 Samuel 26:10": [
    c(
      "Psalms 37:7",
      "theme",
      "David lives out the psalmist's counsel to rest in Yahweh and wait patiently, trusting God's timing for a throne already promised.",
    ),
  ],
  "Romans 12:19": [
    c(
      "Deuteronomy 32:35",
      "quotes",
      "Paul cites the song of Moses, where Yahweh claims vengeance and recompense as His own prerogative rather than Israel's.",
    ),
  ],
  "Romans 12:21": [
    c(
      "1 Peter 2:23",
      "pattern",
      "Jesus embodied the command: when he was cursed he didn't curse back, but committed himself to him who judges righteously.",
    ),
  ],
  // why-did-god-send-jonah-to-nineveh
  "Jonah 1:17": [
    c(
      "Matthew 12:40",
      "fulfilled",
      "Jesus reads Jonah's three days in the fish as a prophetic sign of His own burial and resurrection.",
    ),
  ],
  "Jonah 2:9": [
    c(
      "Psalms 3:8",
      "theme",
      "A hunted psalmist and a drowning prophet land on the same confession, that salvation belongs to Yahweh alone.",
    ),
  ],
  "Jonah 3:10": [
    c(
      "Exodus 32:14",
      "pattern",
      "Both scenes show Yahweh relenting from declared disaster, once at Moses' intercession and once at Nineveh's repentance.",
    ),
  ],
  "Jonah 4:2": [
    c(
      "Exodus 34:6",
      "quotes",
      "Jonah prays back what God proclaimed about Himself at Sinai, including that He is 'slow to anger, and abundant in loving kindness'.",
    ),
  ],
  "Jonah 3:5": [
    c(
      "Matthew 12:41",
      "fulfilled",
      "Jesus treats Nineveh's repentance as historical and so real that its citizens will rise in judgment on unbelieving generations.",
    ),
  ],
  "Jonah 4:11": [
    c(
      "Luke 15:10",
      "theme",
      "God's pity for the hundred twenty thousand of Nineveh anticipates heaven's joy over one repenting sinner.",
    ),
  ],
  // how-did-jacob-become-israel
  "Genesis 28:12": [
    c(
      "John 1:51",
      "fulfilled",
      "Jesus tells Nathanael he will see the angels of God ascending and descending on the Son of Man, presenting Jesus as the true stairway where heaven meets earth.",
    ),
  ],
  "Genesis 28:14": [
    c(
      "Genesis 12:3",
      "pattern",
      "God repeats to fleeing Jacob the exact promise He gave Abraham, that all the families of the earth will be blessed in him and his seed.",
    ),
  ],
  "Genesis 28:15": [
    c(
      "Matthew 28:20",
      "promise",
      "The risen Jesus closes Matthew with the same covenant presence, saying he is with his people always, even to the end of the age.",
    ),
  ],
  "Genesis 32:28": [
    c(
      "Hosea 12:4",
      "parallel",
      "Hosea looks back on this night centuries later, remembering how Jacob struggled with the angel, wept, and pleaded until he prevailed.",
    ),
  ],
  "Genesis 35:11": [
    c(
      "Genesis 17:1",
      "pattern",
      "The God who named himself God Almighty to Abram reappears under the same name to confirm the identical covenant with Jacob.",
    ),
  ],
  // what-was-god-doing-in-josephs-slavery
  "Genesis 37:28": [
    c(
      "Matthew 26:15",
      "pattern",
      "Another hated brother is handed over by his own for silver weighed out in betrayal.",
    ),
  ],
  "Genesis 39:21": [
    c(
      "Acts 7:9",
      "parallel",
      "Stephen retells the story centuries later and draws the same conclusion: men sold Joseph, but God was with him.",
    ),
  ],
  "Genesis 45:8": [
    c(
      "Proverbs 16:9",
      "pattern",
      "The brothers planned a course for Joseph's life, but Yahweh directed where his steps actually went.",
    ),
  ],
  "Genesis 50:20": [
    c(
      "Romans 8:28",
      "theme",
      "Paul states the same principle for every believer: God works all things, even evil things, together for good.",
    ),
    c(
      "Acts 2:23",
      "pattern",
      "At the cross the pattern repeats: lawless men did the wicked deed by God's determined counsel and foreknowledge.",
    ),
  ],
  // why-did-god-harden-pharaohs-heart
  "Exodus 8:15": [
    c(
      "Hebrews 3:13",
      "theme",
      "Pharaoh shows where a habit of refusing to listen ends: Scripture warns that any of us can be hardened by the deceitfulness of sin.",
    ),
  ],
  "Exodus 9:27": [
    c(
      "2 Corinthians 7:10",
      "contrast",
      "Pharaoh admitted guilt yet changed nothing once the pain stopped; only godly sorrow works repentance leading to salvation.",
    ),
  ],
  "Hebrews 3:15": [
    c(
      "Psalms 95:8",
      "quotes",
      "The warning Hebrews repeats three times is drawn directly from the psalm recalling Israel's rebellion at Meribah.",
    ),
  ],
  "Romans 9:17": [
    c(
      "Exodus 9:16",
      "quotes",
      "Paul cites God's word to Pharaoh about being raised up to display His power when he answers the charge that hardening is unjust.",
    ),
  ],
  "Romans 9:22": [
    c(
      "2 Peter 3:9",
      "parallel",
      "The patience that bears with vessels of wrath is the same forbearance by which the Lord delays judgment, wanting all to come to repentance.",
    ),
  ],
  // what-was-the-tabernacle-for
  "Exodus 25:8": [
    c(
      "Revelation 21:3",
      "theme",
      "The sanctuary command already aimed at the end of the story, where a loud voice announces that God's dwelling is with people and He will dwell with them.",
    ),
  ],
  "Exodus 25:21": [
    c(
      "Romans 3:25",
      "pattern",
      "Paul calls Jesus the atoning sacrifice through faith in his blood, the reality toward which the covering placed over the testimony pointed.",
    ),
  ],
  "Exodus 25:22": [
    c(
      "Hebrews 9:24",
      "parallel",
      "The meeting place God appointed above the ark was one of the hand-made holy places that Hebrews calls representations of the true, where Christ now appears in God's presence for us.",
    ),
  ],
  "Exodus 40:34": [
    c(
      "John 1:14",
      "parallel",
      "The glory that once filled the tent and barred Moses from entering is the glory the apostles say they saw in the Word become flesh, full of grace and truth.",
    ),
  ],
  "Leviticus 16:2": [
    c(
      "Hebrews 9:24",
      "contrast",
      "Aaron was forbidden to enter the Most Holy Place at all times on pain of death, while Christ enters heaven itself to appear in the presence of God for us.",
    ),
  ],
  // what-did-the-sacrificial-system-teach-israel
  "Leviticus 17:11": [
    c(
      "Matthew 26:28",
      "fulfilled",
      "Jesus calls His own poured-out blood the blood of the covenant given for the remission of sins, the atonement-by-blood principle reaching its intended end.",
    ),
  ],
  "Leviticus 1:4": [
    c(
      "Isaiah 53:6",
      "theme",
      "The hand laid on the victim's head pictures exactly what Yahweh later did, laying on Him the iniquity of us all.",
    ),
  ],
  "Leviticus 16:21": [
    c(
      "2 Corinthians 5:21",
      "pattern",
      "Confessed sins placed on the innocent goat foreshadow God making Him who knew no sin to be sin on our behalf.",
    ),
  ],
  "Leviticus 16:22": [
    c(
      "John 1:29",
      "fulfilled",
      "A goat carrying Israel's iniquity to a solitary land anticipates the Lamb of God who takes away the sin of the world.",
    ),
  ],
  "Hebrews 10:4": [
    c(
      "Hebrews 10:14",
      "contrast",
      "What bulls and goats were powerless to do, one offering of Christ accomplished, perfecting forever those who are being sanctified.",
    ),
  ],

  // ------------------------------------------------------------------
  // Grief and hope: what happens when a believer dies
  // ------------------------------------------------------------------
  "Luke 23:43": [
    c(
      "2 Corinthians 12:4",
      "theme",
      "Paul too knew Paradise as a real place, caught up there though forbidden to tell what he heard.",
    ),
    c(
      "Revelation 2:7",
      "promise",
      "Paradise lost in Eden is promised again: the tree of life stands in the Paradise of God for those who overcome.",
    ),
    c(
      "2 Chronicles 33:13",
      "parallel",
      "Manasseh prayed in chains and this thief prayed from a cross, and neither late prayer was refused.",
    ),
  ],
  "Philippians 1:23": [
    c(
      "2 Corinthians 5:8",
      "parallel",
      "Paul twice weighs death as gain: to depart is to be with Christ, absent from the body and at home with the Lord.",
    ),
    c(
      "Luke 23:43",
      "parallel",
      "Jesus promised the thief 'today you will be with me in Paradise'; Paul calls departing to be with Christ far better.",
    ),
    c(
      "Ecclesiastes 12:7",
      "theme",
      "At death the spirit returns to the God who gave it; being with Christ is the personal fulfillment of that return.",
    ),
  ],
  "2 Corinthians 5:8": [
    c(
      "Philippians 1:23",
      "parallel",
      "The same dilemma from the other letter: to depart and be with Christ is far better.",
    ),
    c(
      "Luke 23:43",
      "promise",
      "Being at home with the Lord is what Jesus promised the dying thief: today with me in Paradise.",
    ),
    c(
      "Ecclesiastes 12:7",
      "theme",
      "The dust returns to the earth and the spirit returns to God; Paul fills that return with the face of the Lord.",
    ),
  ],
  "Hebrews 11:13": [
    c(
      "1 Peter 2:11",
      "parallel",
      "Peter addresses believers as foreigners and pilgrims, the same confession Abraham's family made.",
    ),
    c(
      "Hebrews 11:16",
      "theme",
      "They died not having received, yet God prepared a city for them and is not ashamed to be called their God.",
    ),
    c(
      "Hebrews 11:39-40",
      "theme",
      "Their story is unfinished without us: apart from us they will not be made perfect.",
    ),
  ],
  "Hebrews 11:16": [
    c(
      "Hebrews 11:13",
      "theme",
      "The strangers and pilgrims who died in faith are the ones God prepared the city for.",
    ),
    c(
      "John 14:3",
      "fulfilled",
      "The city God prepared for them is the place Jesus went to prepare: that where I am, you may be there also.",
    ),
  ],
  "Ephesians 4:8": [
    c(
      "Psalms 68:18",
      "quotes",
      "Paul quotes the psalm and reads it of Jesus: ascended on high, He led captivity captive and gave gifts to men.",
    ),
    c(
      "Revelation 5:12",
      "theme",
      "The ascended King pours out what He won: worthy is the Lamb to receive power, and gifts flow from His victory.",
    ),
  ],
  "Job 19:26-27": [
    c(
      "1 Corinthians 15:20",
      "fulfilled",
      "Job hoped to see God in his flesh after death; Christ risen as the first fruits of those who are asleep makes that hope sure.",
    ),
    c(
      "John 11:25",
      "theme",
      "The one who said 'I am the resurrection and the life' holds Job's expectation: I shall see God, even after my skin is destroyed.",
    ),
  ],
  "John 11:25": [
    c(
      "John 14:19",
      "parallel",
      "His resurrection is the life He gives: because I live, you will live also.",
    ),
    c(
      "1 Corinthians 15:20",
      "fulfilled",
      "He became the first fruits of those who are asleep: His rising is the guarantee of every believer's.",
    ),
  ],
  "1 Thessalonians 4:17": [
    c(
      "John 14:3",
      "promise",
      "The reception He promised arrives here: I will come again, and will receive you to myself.",
    ),
    c(
      "Luke 23:43",
      "theme",
      "Today with me in Paradise and forever with the Lord: the with-Christ promise spans death and the resurrection both.",
    ),
  ],
  "Lamentations 3:22-23": [
    c(
      "Psalms 30:5",
      "parallel",
      "Mercies new every morning are the reason weeping may stay for the night but joy comes in the morning.",
    ),
    c(
      "Psalms 42:11",
      "theme",
      "Even lament turns to hope in God: His compassion does not fail, so the soul can praise again.",
    ),
  ],
  "Psalms 30:5": [
    c(
      "John 16:20",
      "parallel",
      "Jesus promises the same exchange: your sorrow will be turned into joy.",
    ),
    c(
      "Lamentations 3:22-23",
      "parallel",
      "The night ends because His compassions do not fail; they are new every morning.",
    ),
  ],
  "Psalms 42:11": [
    c(
      "Psalms 43:5",
      "parallel",
      "The same refrain closes the next psalm: hope in God, for I shall still praise him.",
    ),
    c(
      "Lamentations 3:22-23",
      "theme",
      "The soul's question has an answer in God's unfailing compassion: hope in God, and praise returns.",
    ),
  ],
  "Psalms 13:5": [
    c(
      "Psalms 13:1",
      "contrast",
      "The same psalm moves from how long, Yahweh to trust: but I trust in your loving kindness.",
    ),
    c(
      "Psalms 62:5",
      "theme",
      "The soul that argued itself back to hope now rests: my expectation is from him.",
    ),
  ],
  "Psalms 13:1": [
    c(
      "Revelation 6:10",
      "parallel",
      "The martyrs under the altar cry the same how long; the psalmist's question is heaven's question too.",
    ),
    c(
      "Habakkuk 1:2",
      "parallel",
      "Habakkuk prayed it first: how long will I cry, and you will not hear?",
    ),
    c(
      "Psalms 13:5",
      "contrast",
      "The psalm does not end where it begins: but I trust in your loving kindness.",
    ),
  ],
  "Job 2:13": [
    c(
      "Romans 12:15",
      "pattern",
      "Job's friends did one thing right before they spoke: they sat with him seven days. Paul makes it a command: weep with those who weep.",
    ),
    c(
      "Job 16:2",
      "contrast",
      "Their silence honored grief; opening their mouths made them miserable comforters.",
    ),
  ],
  "2 Corinthians 1:4": [
    c(
      "Job 2:13",
      "pattern",
      "Presence before words: the comfort we receive equips us to sit with others the way Job's friends first did.",
    ),
    c(
      "1 Corinthians 12:26",
      "theme",
      "Comfort flows along the body: when one member suffers, all the members suffer with it.",
    ),
  ],
  "Romans 12:15": [
    c(
      "1 Corinthians 12:26",
      "theme",
      "The body's shared feeling made explicit: weep with those who weep, rejoice with those who rejoice.",
    ),
    c(
      "Job 2:13",
      "pattern",
      "The best grief counsel in Scripture began in silence: they sat with him seven days and no one spoke a word.",
    ),
  ],
  "1 Kings 19:7": [
    c(
      "Matthew 4:11",
      "parallel",
      "Angels served exhausted servants in both stories: they fed Elijah under the broom tree, they served Jesus after the temptation.",
    ),
    c(
      "Psalms 103:13-14",
      "theme",
      "The angel's word knows our frame: the journey is too great for you, so God's compassion treats the man as dust that needs sleep and food.",
    ),
    c(
      "James 5:17",
      "theme",
      "James says Elijah was a man with a nature like ours, which is why the angel's care for his body belongs in the story.",
    ),
  ],

  // ------------------------------------------------------------------
  // The fixed gulf: death, judgment, and no crossing over
  // ------------------------------------------------------------------
  "Luke 16:22": [
    c(
      "Revelation 7:17",
      "theme",
      "The beggar who longed for crumbs is carried to comfort, and heaven's own promise is the same picture: the Lamb 'shepherds them, and leads them to springs of waters of life.'",
    ),
    c(
      "Hebrews 1:14",
      "parallel",
      "Angels carry Lazarus to Abraham's bosom because that is their office: 'serving spirits, sent out to do service for the sake of those who will inherit salvation.'",
    ),
  ],
  "Luke 16:22-23": [
    c(
      "2 Corinthians 5:8",
      "theme",
      "Lazarus is at rest the moment he dies, which is Paul's own hope in other words: 'to be absent from the body, and to be at home with the Lord.'",
    ),
    c(
      "Hebrews 9:27",
      "theme",
      "Both men die once and wake with their destination settled, the appointment the whole parable rests on: 'it is appointed for men to die once, and after this, judgment.'",
    ),
  ],
  "Luke 16:22-26": [
    c(
      "Hebrews 11:39-40",
      "theme",
      "Abraham's bosom is comfort but not yet completion: the faithful of the old covenant 'should not be made perfect' apart from us.",
    ),
    c(
      "Luke 23:43",
      "fulfilled",
      "What the parable pictures as a place of rest becomes personal at the cross: 'today you will be with me in Paradise.'",
    ),
  ],
  "Luke 16:23-26": [
    c(
      "Mark 9:48",
      "theme",
      "The anguish of the parable is the Gehenna Jesus warns about elsewhere, the place 'where their worm doesn't die, and the fire is not quenched.'",
    ),
    c(
      "Revelation 20:14-15",
      "fulfilled",
      "Hades is not the last word, and the gulf is not the end of the story: 'Death and Hades were thrown into the lake of fire. This is the second death, the lake of fire.'",
    ),
    c(
      "Matthew 25:41",
      "theme",
      "The fire of the parable is the fire of the judgment, and Jesus names its first occupants: 'Depart from me, you cursed, into the eternal fire which is prepared for the devil and his angels.'",
    ),
  ],
  "Luke 16:24": [
    c(
      "Isaiah 66:24",
      "pattern",
      "The thirst and the flame are imagery Jesus' hearers knew from the prophets: 'their worm shall not die, neither shall their fire be quenched.'",
    ),
    c(
      "Matthew 25:46",
      "theme",
      "The same word measures both destinations, in the parable and in the judgment: 'These will go away into eternal punishment, but the righteous into eternal life.'",
    ),
  ],
  "Luke 16:26": [
    c(
      "Hebrews 9:27-28",
      "theme",
      "The gulf is a settled verdict rather than a waiting room, because there is no third step between the two: 'it is appointed for men to die once, and after this, judgment.'",
    ),
    c(
      "Luke 23:43",
      "contrast",
      "Two men died that same day and woke on opposite sides of this gulf: the thief with Jesus in Paradise, the rich man in anguish.",
    ),
    c(
      "2 Corinthians 5:8",
      "theme",
      "The crossing is fixed because each person is already home somewhere: 'to be absent from the body, and to be at home with the Lord.'",
    ),
    c(
      "Revelation 20:15",
      "theme",
      "What the gulf fixes in the parable is ratified at the judgment: 'If anyone was not found written in the book of life, he was cast into the lake of fire.'",
    ),
    c(
      "Isaiah 55:6",
      "contrast",
      "The crossing no one may make afterward is the seeking God commands beforehand: 'Seek Yahweh while he may be found; call you on him while he is near.'",
    ),
  ],
  "Luke 16:31": [
    c(
      "John 5:46-47",
      "parallel",
      "Jesus says the same to His own hearers: Moses wrote about Him, and a heart unmoved by Scripture will not be moved by wonders either.",
    ),
    c(
      "John 3:18",
      "theme",
      "Abraham's answer is a verdict rather than a delay: 'He who doesn't believe has been judged already, because he has not believed in the name of the one and only Son of God.'",
    ),
    c(
      "2 Corinthians 6:2",
      "contrast",
      "The warning against waiting for a sign becomes the apostle's plea to the living: 'Behold, now is the acceptable time. Behold, now is the day of salvation.'",
    ),
  ],

  // ------------------------------------------------------------------
  // Worship: spirit and truth, gathered and scattered
  // ------------------------------------------------------------------
  "John 4:23-24": [
    c(
      "Philippians 3:3",
      "parallel",
      "Paul describes the same worshipers: worship God in the Spirit, and have no confidence in the flesh.",
    ),
    c(
      "Psalms 51:17",
      "theme",
      "What the Father seeks, David already knew: a broken and contrite heart, O God, you will not despise.",
    ),
  ],
  "Romans 12:1": [
    c(
      "Hebrews 13:15-16",
      "parallel",
      "The living sacrifice continues as a sacrifice of praise, the fruit of lips which proclaim allegiance to his name.",
    ),
    c(
      "Psalms 51:17",
      "parallel",
      "The sacrifice God has always wanted: a broken and contrite heart, now offered with the whole body.",
    ),
    c(
      "Micah 6:8",
      "theme",
      "The daily shape of the living sacrifice: act justly, love mercy, walk humbly with your God.",
    ),
  ],
  "Psalms 50:12": [
    c(
      "Acts 17:25",
      "parallel",
      "Paul preaches the same truth in Athens: God is not served by men's hands as though he needed anything.",
    ),
    c(
      "Isaiah 66:1-2",
      "quotes",
      "Heaven is my throne: the question 'what kind of house will you build to me' was already rhetorical in Isaiah.",
    ),
  ],
  "Acts 17:24-25": [
    c(
      "Psalms 50:12",
      "parallel",
      "The psalm behind the sermon: if I were hungry, I would not tell you, for the world is mine.",
    ),
    c(
      "Isaiah 66:1-2",
      "parallel",
      "The God who gives all life and breath cannot be housed: heaven is my throne, and the earth is my footstool.",
    ),
  ],
  "Psalms 50:15": [
    c(
      "Psalms 91:15",
      "parallel",
      "The same promise in another psalm: I will be with him in trouble, I will deliver him, and honor him.",
    ),
    c(
      "Jeremiah 33:3",
      "promise",
      "Call to me, and I will answer you: the invitation Psalms 50 makes in the day of trouble.",
    ),
  ],
  "Amos 5:23-24": [
    c(
      "Micah 6:8",
      "parallel",
      "What God wanted instead of noise: to act justly, to love mercy, and to walk humbly with your God.",
    ),
    c(
      "Isaiah 1:15-17",
      "parallel",
      "Isaiah preaches the same indictment and the same cure: hands full of blood, so wash yourselves and seek justice.",
    ),
  ],
  "Isaiah 1:15": [
    c(
      "Amos 5:23-24",
      "parallel",
      "Two prophets, one verdict on worship without justice: God will not hear, and will not listen to the music.",
    ),
    c(
      "Isaiah 1:16-17",
      "theme",
      "The command that follows the indictment: cease to do evil, learn to do well, seek justice, relieve the oppressed.",
    ),
  ],
  "Mark 7:6-7": [
    c(
      "Isaiah 29:13",
      "quotes",
      "Jesus is quoting Isaiah's charge against His own generation: this people honors me with their lips, but their heart is far from me.",
    ),
    c(
      "Isaiah 1:15",
      "parallel",
      "Lip service and bloody hands: both prophets say God refuses worship that hides injustice.",
    ),
  ],
  "2 Samuel 6:7": [
    c(
      "Leviticus 10:1-2",
      "parallel",
      "Strange fire before Yahweh which he had not commanded: Nadab and Abihu died at the altar as Uzzah died at the ark.",
    ),
    c(
      "Deuteronomy 4:24",
      "theme",
      "Good intentions do not make the holy safe: Yahweh your God is a devouring fire, a jealous God.",
    ),
    c(
      "Hebrews 4:16",
      "contrast",
      "The same holy God now invites what Uzzah presumed: draw near with boldness to the throne of grace.",
    ),
  ],
  "Hebrews 12:28-29": [
    c(
      "Deuteronomy 4:24",
      "quotes",
      "Hebrews takes Sinai's warning as a present description: for Yahweh your God is a devouring fire, and our God is a consuming fire.",
    ),
    c(
      "Hebrews 4:16",
      "theme",
      "Reverence and access held together: the consuming fire is met at a throne of grace.",
    ),
  ],
  "Hebrews 4:16": [
    c(
      "Leviticus 16:2",
      "contrast",
      "Once even the high priest entered the Most Holy Place at the risk of death; now all may draw near with boldness.",
    ),
    c(
      "Hebrews 10:19-22",
      "theme",
      "The ground of the boldness: entrance into the holy place by the blood of Jesus.",
    ),
  ],
  "Revelation 5:13": [
    c(
      "Philippians 2:10-11",
      "parallel",
      "The homage John hears anticipated: at the name of Jesus every knee should bow, in heaven, on earth, and under the earth.",
    ),
    c(
      "Revelation 5:12",
      "theme",
      "The crescendo it completes: worthy is the Lamb who has been killed to receive the power, wealth, wisdom, strength, honor, glory, and blessing.",
    ),
  ],
  "Revelation 19:10": [
    c(
      "Matthew 4:10",
      "quotes",
      "The angel answers as Jesus answered Satan: worship God, and serve him only.",
    ),
    c(
      "Acts 10:25-26",
      "parallel",
      "Peter refused Cornelius' worship with the same reflex: a fellow servant of God will not accept what belongs to God.",
    ),
  ],
  "Acts 2:42": [
    c(
      "Hebrews 10:24-25",
      "parallel",
      "The first church's devotion becomes Hebrews' charge: do not forsake assembling, but consider how to provoke love and good works.",
    ),
    c(
      "Colossians 3:16",
      "parallel",
      "Teaching and admonishing one another with psalms: the word of Christ dwells richly where the church gathers.",
    ),
  ],
  "Colossians 3:16": [
    c(
      "Ephesians 5:18-19",
      "parallel",
      "Two letters, one recipe: be filled with the Spirit, and the Spirit-filled church sings psalms, hymns, and spiritual songs.",
    ),
    c(
      "Acts 2:42",
      "parallel",
      "The apostles' teaching and fellowship is the word of Christ dwelling richly in a gathered people.",
    ),
  ],
  "Hebrews 10:24-25": [
    c(
      "Hebrews 3:13",
      "parallel",
      "Gathering is daily care, not only weekly habit: exhort one another day by day, lest anyone be hardened by the deceitfulness of sin.",
    ),
    c(
      "Acts 2:42",
      "parallel",
      "The devoted continuing of the first church is the practice Hebrews commands: teaching, fellowship, breaking of bread, prayer.",
    ),
  ],
  "Habakkuk 3:17-18": [
    c(
      "Job 1:21",
      "parallel",
      "Job worshiped with nothing left: Yahweh gave, and Yahweh has taken away. Blessed be Yahweh's name.",
    ),
    c(
      "Philippians 4:11-12",
      "parallel",
      "Paul learned the same joy in any state: I have learned in whatever state I am, to be content in it.",
    ),
  ],
  "Acts 16:25": [
    c(
      "Habakkuk 3:17-18",
      "parallel",
      "Rejoicing though the fig tree doesn't flourish: midnight hymns in chains are Habakkuk's empty stalls made flesh.",
    ),
    c(
      "James 5:13",
      "parallel",
      "James' rule kept in the hardest place: is any cheerful? Let him sing praises. Paul and Silas sang in a prison.",
    ),
  ],
  "1 Corinthians 14:26": [
    c(
      "1 Corinthians 12:7",
      "theme",
      "Why each one brings something: to each one is given the manifestation of the Spirit for the profit of all.",
    ),
    c(
      "1 Peter 4:10-11",
      "parallel",
      "The gifts exercised in the gathering serve one another as good managers of the grace of God in its various forms.",
    ),
  ],
  "1 Corinthians 12:7": [
    c(
      "1 Peter 4:10",
      "parallel",
      "The manifestation given to each is a gift to be managed: employ it in serving one another.",
    ),
    c(
      "1 Corinthians 14:26",
      "theme",
      "The gathering is where the profit of all happens: each brings a psalm, a teaching, a revelation.",
    ),
  ],
  "1 Corinthians 14:29": [
    c(
      "1 Corinthians 14:34",
      "theme",
      "The weighing of prophecy is the activity the sentence interrupts, which is why some read the next verses as a rule about joining that judgment.",
    ),
  ],
  "1 Corinthians 14:33": [
    c(
      "1 Corinthians 14:40",
      "theme",
      "The practical outworking of the God of peace: let all things be done decently and in order.",
    ),
  ],
  "1 Corinthians 14:34": [
    c(
      "1 Timothy 2:11-12",
      "parallel",
      "A related ruling written to a different church, about teaching and authority rather than about speaking in the assembly.",
    ),
    c(
      "1 Corinthians 11:5",
      "contrast",
      "Paul has already assumed women praying and prophesying, so this silence is narrower than all speech, and what it covers is the disputed part.",
    ),
  ],
  "1 Corinthians 11:3": [
    c(
      "Ephesians 5:23",
      "parallel",
      "The same headship named plainly elsewhere: the husband is the head of the wife, and Christ is the head of the assembly.",
    ),
    c(
      "1 Timothy 2:13",
      "parallel",
      "Paul's other word on men and women in the church reaches back to the same ground, the priority of Adam and Eve.",
    ),
    c(
      "John 14:28",
      "theme",
      "The Son says the Father is greater in His sending and incarnate obedience, and Paul still calls God the head of Christ, so distinction in the Godhead is not a difference in worth.",
    ),
  ],
  "1 Timothy 2:12": [
    c(
      "1 Corinthians 14:34",
      "parallel",
      "A related ruling to a different church, argued from creation rather than from the law, so the two are compared rather than identified.",
    ),
    c(
      "1 Timothy 3:2",
      "theme",
      "The office answerable for the teaching is the overseer's, and its qualification is that he be good at teaching.",
    ),
  ],
  "1 Corinthians 10:31": [
    c(
      "Colossians 3:17",
      "parallel",
      "The same all-of-life scope: whatever you do, in word or in deed, do all in the name of the Lord Jesus.",
    ),
    c(
      "Micah 6:8",
      "theme",
      "Eating and drinking done justly, mercifully, humbly: what Yahweh requires of you.",
    ),
  ],
  "Micah 6:8": [
    c(
      "Isaiah 1:17",
      "parallel",
      "Micah's summary in Isaiah's imperatives: learn to do well, seek justice, relieve the oppressed, judge the fatherless, plead for the widow.",
    ),
    c(
      "1 Corinthians 10:31",
      "theme",
      "The ordinary acts of eating and drinking belong to the walk humbly with your God.",
    ),
  ],
  "Revelation 21:22": [
    c(
      "John 2:19-21",
      "fulfilled",
      "Destroy this temple: the temple the new Jerusalem needs no building for is His risen body.",
    ),
    c(
      "Revelation 22:3-4",
      "theme",
      "Temple, throne, and presence are one: the throne of God and of the Lamb will be in it, and his servants serve him.",
    ),
  ],
  "Revelation 22:3-4": [
    c(
      "Exodus 33:20",
      "contrast",
      "Moses was told man may not see me and live; then his servants will see his face.",
    ),
    c(
      "1 John 3:2",
      "fulfilled",
      "The sight promised: when he is revealed, we will be like him, for we will see him just as he is.",
    ),
    c(
      "Revelation 21:22",
      "theme",
      "No temple because the Lord God and the Lamb are its temple: service and sight have the same address.",
    ),
  ],
  "Revelation 7:9-10": [
    c(
      "Revelation 5:9",
      "parallel",
      "The multitude out of every nation is the purchase of the new song: you were killed, and bought us for God with your blood, out of every tribe, language, people, and nation.",
    ),
    c(
      "Revelation 5:13",
      "theme",
      "The palm-branch crowd joins every created thing blessing the Lamb: salvation to our God and to the Lamb.",
    ),
  ],

  // ------------------------------------------------------------------
  // Fruit, filling, incarnation, and the Kingdom that is not of this world
  // ------------------------------------------------------------------
  "Galatians 5:22-23": [
    c(
      "John 15:5",
      "theme",
      "Fruit grows only on the vine: he who remains in me bears much fruit, for apart from me you can do nothing.",
    ),
    c(
      "Psalms 1:3",
      "parallel",
      "A tree planted by the streams of water produces its fruit in its season; the rooted soul bears the Spirit's fruit.",
    ),
    c(
      "Matthew 7:16",
      "contrast",
      "Fruit also exposes the counterfeit: do you gather grapes from thorns, or figs from thistles?",
    ),
  ],
  "Galatians 5:16-17": [
    c(
      "Romans 8:5-8",
      "parallel",
      "Paul names the war precisely: the mind set on the flesh is hostile to God, the mind set on the Spirit is life and peace.",
    ),
    c(
      "Galatians 5:22-23",
      "contrast",
      "The works of the flesh and the fruit of the Spirit are the two outcomes of this war.",
    ),
  ],
  "Romans 8:5-8": [
    c(
      "Galatians 5:16-17",
      "parallel",
      "The same two powers at war: the flesh lusts against the Spirit, and the Spirit against the flesh.",
    ),
    c(
      "Galatians 5:22-23",
      "contrast",
      "Where the flesh produces its works, the Spirit produces fruit of another kind entirely.",
    ),
  ],
  "Matthew 7:16": [
    c(
      "Galatians 5:22-23",
      "contrast",
      "The Spirit's fruit is what the test looks for: love, joy, peace, patience, kindness, goodness, faith.",
    ),
    c(
      "Luke 6:43-45",
      "parallel",
      "No good tree produces rotten fruit: the treasure of the heart determines what the mouth produces.",
    ),
  ],
  "1 Corinthians 12:13": [
    c(
      "Galatians 3:27-28",
      "parallel",
      "The one baptism creates the one people: as many as were baptized into Christ have put on Christ, neither Jew nor Greek.",
    ),
    c(
      "Ephesians 4:4-5",
      "theme",
      "The unity the baptism creates, confessed back: one body, one Spirit, one hope of your calling.",
    ),
  ],
  "Ephesians 5:18": [
    c(
      "Acts 4:31",
      "parallel",
      "What the command looks like when it happens: they were all filled with the Holy Spirit, and spoke the word of God with boldness.",
    ),
    c(
      "Colossians 3:16",
      "parallel",
      "The twin command: let the word of Christ dwell in you richly; Spirit-filling and Word-dwelling sing the same songs.",
    ),
  ],
  "Acts 4:31": [
    c(
      "Acts 2:4",
      "parallel",
      "Pentecost repeated for a praying church: all filled, all speaking the word of God with boldness.",
    ),
    c(
      "Ephesians 6:19-20",
      "theme",
      "Paul asks prayer for the same filling: utterance and boldness to make known the mystery of the Good News.",
    ),
  ],
  "Galatians 3:27": [
    c(
      "Romans 6:3-4",
      "parallel",
      "Baptized into his death and raised with him: the burial and the clothing are one union with Christ.",
    ),
    c(
      "1 Corinthians 12:13",
      "parallel",
      "The same baptism from the body's side: in one Spirit we were all baptized into one body.",
    ),
  ],
  "Philippians 2:6-8": [
    c(
      "2 Corinthians 8:9",
      "parallel",
      "The self-emptying in one sentence: though he was rich, yet for your sakes he became poor.",
    ),
    c(
      "Isaiah 53:7",
      "fulfilled",
      "He didn't open his mouth: the Lamb led to the slaughter is the servant's obedience unto death.",
    ),
  ],
  "1 John 4:9-10": [
    c(
      "John 3:16",
      "parallel",
      "The same gift John saw firsthand: God has sent his one and only Son into the world that we might live through him.",
    ),
    c(
      "Romans 5:8",
      "parallel",
      "Paul says it as demonstration, John as definition: God commends his love in Christ dying for us while we were yet sinners.",
    ),
  ],
  "Revelation 5:5-6": [
    c(
      "Genesis 49:9-10",
      "fulfilled",
      "Judah is a lion's cub: Jacob's blessing finds its Lion, and he has overcome.",
    ),
    c(
      "John 1:29",
      "contrast",
      "The Lion the elder announces appears as a Lamb: John had already met Him as the Lamb of God, who takes away the sin of the world.",
    ),
    c(
      "Isaiah 53:7",
      "parallel",
      "The throne's victory belongs to the victim: a lamb led to the slaughter, who didn't open his mouth.",
    ),
  ],
  "Genesis 49:10": [
    c(
      "Revelation 5:5",
      "quotes",
      "John hears the blessing fulfilled: the Lion who is of the tribe of Judah, the Root of David, has overcome.",
    ),
    c(
      "Numbers 24:17",
      "parallel",
      "Balaam saw the same scepter: a star will come out of Jacob, a scepter will rise out of Israel.",
    ),
    c(
      "Revelation 22:16",
      "fulfilled",
      "The scepter's end and source meet in one person: I am the root and the offspring of David.",
    ),
  ],
  "Revelation 22:16": [
    c(
      "Isaiah 11:1",
      "fulfilled",
      "Root and offspring at once: a shoot out of the stock of Jesse grows from the root that is also His.",
    ),
    c(
      "Numbers 24:17",
      "fulfilled",
      "The Bright and Morning Star: the star out of Jacob rises at last and names Himself.",
    ),
  ],
  "Romans 1:3": [
    c(
      "2 Samuel 7:12-16",
      "fulfilled",
      "The throne promise to David's seed: I will establish his kingdom, now born of the seed of David according to the flesh.",
    ),
    c(
      "Matthew 1:1",
      "parallel",
      "Matthew's first verse says the same: the book of the genealogy of Jesus Christ, the son of David.",
    ),
  ],
  "Romans 8:15-16": [
    c(
      "Galatians 4:6-7",
      "parallel",
      "Two letters, one cry: God sent out the Spirit of his Son into your hearts, crying, Abba, Father.",
    ),
    c(
      "John 1:12",
      "theme",
      "The right to become God's children given to all who received Him, sealed by the Spirit of adoption.",
    ),
  ],
  "Galatians 4:6-7": [
    c(
      "Romans 8:15-16",
      "parallel",
      "The same adoption from the other letter: you received the Spirit of adoption, by whom we cry, Abba! Father!",
    ),
    c(
      "John 1:12",
      "theme",
      "Believing gave the right to become children; adoption gives the Spirit who makes the relationship a cry.",
    ),
  ],
  "1 John 4:11": [
    c(
      "John 13:34-35",
      "parallel",
      "The new commandment is John's logic: if God loved us in this way, we also ought to love one another.",
    ),
    c(
      "1 John 4:19-21",
      "theme",
      "We love him, because he first loved us: love for the brother is how love for God is seen.",
    ),
  ],
  "John 18:36": [
    c(
      "1 John 2:15-17",
      "theme",
      "My Kingdom is not of this world: the world passes away, so its love cannot be kingdom love.",
    ),
    c(
      "Colossians 1:13",
      "contrast",
      "Kingdoms of this world take people by force; the Father translated us into the Kingdom of the Son of his love.",
    ),
  ],
  "1 John 2:15-17": [
    c(
      "James 4:4",
      "parallel",
      "John's warning sharpened: friendship with the world is hostility toward God.",
    ),
    c(
      "Matthew 6:19-21",
      "parallel",
      "The passing world cannot hold the heart: where your treasure is, there your heart will be also.",
    ),
  ],
  "Colossians 1:13": [
    c(
      "John 18:36",
      "contrast",
      "The Kingdom not of this world is still a Kingdom you enter: delivered out of the power of darkness, translated into the Son's.",
    ),
    c(
      "Ephesians 2:19",
      "parallel",
      "Translation becomes citizenship: no longer strangers and foreigners, but fellow citizens with the saints.",
    ),
  ],
  "Matthew 6:33": [
    c(
      "Luke 12:31",
      "parallel",
      "Luke preserves the same words from another day: seek God's Kingdom, and all these things will be added to you.",
    ),
    c(
      "Matthew 6:19-21",
      "theme",
      "Seeking first means treasuring first: the Kingdom commands where the heart lives.",
    ),
  ],
  "1 Peter 4:10": [
    c(
      "1 Corinthians 12:7",
      "parallel",
      "The manifestation given to each for the profit of all is the gift each must employ in serving one another.",
    ),
    c(
      "Romans 12:6-8",
      "parallel",
      "The same stewardship in other words: gifts differing according to the grace that was given to us.",
    ),
    c(
      "Matthew 25:21",
      "theme",
      "Good managers aim at the audit: well done, good and faithful servant.",
    ),
  ],
  "1 Corinthians 12:11": [
    c(
      "Romans 12:6-8",
      "parallel",
      "One Spirit, many gifts, all by grace: distributing to each one separately as he desires.",
    ),
    c(
      "1 Corinthians 12:7",
      "theme",
      "The distribution has a direction: the manifestation is for the profit of all.",
    ),
  ],
  "Matthew 25:21": [
    c(
      "Luke 19:17",
      "parallel",
      "The same commendation in the other parable: well done, you good servant, because you were found faithful with very little.",
    ),
    c(
      "1 Corinthians 4:2",
      "theme",
      "The parable's standard stated plainly: it is required of stewards that they be found faithful.",
    ),
  ],
  "Colossians 4:3-4": [
    c(
      "Ephesians 6:19-20",
      "parallel",
      "Paul asks Ephesus the same thing: utterance to open my mouth and make known the mystery with boldness.",
    ),
    c(
      "1 Corinthians 16:9",
      "parallel",
      "The open door is real and contested: a great and effective door has opened to me, and there are many adversaries.",
    ),
  ],
  "Acts 4:29-31": [
    c(
      "Ephesians 6:19-20",
      "parallel",
      "The church's prayer and Paul's request are one: words and boldness to speak the mystery of the Good News.",
    ),
    c(
      "Acts 12:24",
      "theme",
      "The prayed-for boldness compounds over decades: the word of God grew and multiplied.",
    ),
  ],
  "2 Thessalonians 3:1": [
    c(
      "Acts 12:24",
      "parallel",
      "What running swiftly looks like in history: the word of God grew and multiplied.",
    ),
    c(
      "Colossians 4:3-4",
      "parallel",
      "One apostolic prayer list: open doors for the word, and boldness to speak it.",
    ),
  ],
  "Matthew 9:38": [
    c(
      "Luke 10:2",
      "parallel",
      "The same command on another mission: the harvest is plentiful, the laborers few, so pray to the Lord of the harvest.",
    ),
    c(
      "John 4:35",
      "parallel",
      "Jesus already saw what prayer sends: the fields are white for harvest already.",
    ),
  ],

  // ------------------------------------------------------------------
  // God's chosen people: from Sinai to the church
  // ------------------------------------------------------------------
  "1 Peter 2:9-10": [
    c(
      "Exodus 19:5-6",
      "fulfilled",
      "Israel's calling becomes the church's: my own possession, a kingdom of priests, a holy nation, applied to those in Christ.",
    ),
    c(
      "Hosea 2:23",
      "fulfilled",
      "Hosea's mercy promise lands: I will tell those who were not my people, You are my people.",
    ),
  ],
  "Ephesians 2:14": [
    c(
      "Ephesians 2:19",
      "theme",
      "The wall broken means the strangers are now no longer foreigners, but fellow citizens and of the household of God.",
    ),
    c(
      "Galatians 3:28-29",
      "parallel",
      "The partition Paul demolished is the division he declared dissolved: neither Jew nor Greek, all one in Christ Jesus.",
    ),
  ],
  "Ephesians 3:6": [
    c(
      "Ephesians 2:19",
      "parallel",
      "Fellow citizens becomes fellow heirs: Gentiles are fellow heirs, members of the same body, and partakers of the promise.",
    ),
    c(
      "Galatians 3:28-29",
      "parallel",
      "One in Christ Jesus means Abraham's seed and heirs according to promise, Jew and Greek alike.",
    ),
  ],
  "Romans 11:17": [
    c(
      "Jeremiah 11:16",
      "quotes",
      "Israel was Yahweh's green olive tree, beautiful with goodly fruit; Paul pictures the same tree with branches broken off.",
    ),
    c(
      "Ephesians 3:6",
      "theme",
      "Grafted in among them: partaker of the root is Paul's image for fellow heir of the same promise.",
    ),
    c(
      "John 15:5",
      "contrast",
      "A graft lives by the vine or not at all: apart from me you can do nothing.",
    ),
  ],

  // ------------------------------------------------------------------
  // The story of Scripture: Eden, the throne, exile, and Esther
  // ------------------------------------------------------------------
  "Genesis 2:17": [
    c(
      "Genesis 3:4-5",
      "contrast",
      "God said the day they ate they would surely die; the serpent answered that they would not. The first doctrine ever denied was God's own warning.",
    ),
    c(
      "Romans 5:12",
      "theme",
      "Paul traces death's entrance into the world back to this one command and this one choice.",
    ),
    c(
      "James 1:13-14",
      "contrast",
      "God tempts no one. The boundary tested trust; the desire that followed was the couple's own.",
    ),
  ],
  "Genesis 3:15": [
    c(
      "Galatians 4:4",
      "fulfilled",
      "In the fullness of time God sent His Son, born of a woman: the offspring promised in the garden.",
    ),
    c(
      "Romans 16:20",
      "fulfilled",
      "The God of peace will crush Satan under the feet of His people, the same promise widened to the church.",
    ),
    c(
      "Hebrews 2:14",
      "fulfilled",
      "Through His own death He destroyed the one who had the power of death.",
    ),
    c(
      "Revelation 12:9",
      "fulfilled",
      "The ancient serpent is finally thrown down, the heel-bruise avenged.",
    ),
  ],
  "2 Samuel 7:16": [
    c(
      "Luke 1:32-33",
      "fulfilled",
      "The angel speaks this promise over Mary's son almost word for word: the throne of His father David, a kingdom without end.",
    ),
    c(
      "Psalms 89:34",
      "promise",
      "God swore not to break His covenant or alter what His lips had uttered, which is why the fallen crown could not be the last word.",
    ),
    c(
      "Matthew 1:1",
      "pattern",
      "Matthew opens his Gospel by naming Jesus the son of David, the heir of this throne.",
    ),
  ],
  "Jeremiah 31:33": [
    c(
      "Hebrews 8:10",
      "quotes",
      "Hebrews quotes this verse at length to prove the new covenant has already come in Christ.",
    ),
    c(
      "Ezekiel 36:26-27",
      "parallel",
      "The companion promise: a new heart, a new spirit, and God's own Spirit placed within.",
    ),
    c(
      "2 Corinthians 3:3",
      "fulfilled",
      "Believers are a letter written not on stone tablets but on hearts, by the Spirit of the living God.",
    ),
  ],
  "Habakkuk 2:3": [
    c(
      "Hebrews 10:37",
      "quotes",
      "Hebrews quotes this verse to urge endurance: the coming One will come and will not delay.",
    ),
    c(
      "Galatians 4:4",
      "fulfilled",
      "The appointed time arrived when God sent His Son, born under the law.",
    ),
    c(
      "2 Peter 3:9",
      "theme",
      "The Lord is not slow concerning His promise; His delay is patience, not forgetfulness.",
    ),
  ],
  "Psalms 27:14": [
    c(
      "Isaiah 40:31",
      "parallel",
      "Waiting on Yahweh is the very posture that renews strength, so that the weary run and do not faint.",
    ),
    c(
      "Lamentations 3:25",
      "parallel",
      "Yahweh is good to those who wait for Him, to the soul that seeks Him.",
    ),
    c(
      "Hebrews 10:36",
      "theme",
      "Endurance is what carries a believer from doing God's will to receiving the promise.",
    ),
  ],
  "Job 28:28": [
    c(
      "Proverbs 1:7",
      "parallel",
      "Proverbs states the same thesis from the other direction: the fear of Yahweh is where knowledge begins.",
    ),
    c(
      "Ecclesiastes 12:13",
      "parallel",
      "Ecclesiastes lands exactly where Job lands: fear God and keep His commandments.",
    ),
    c(
      "1 Corinthians 1:24",
      "fulfilled",
      "Christ is the wisdom of God, the fear of the Lord made visible in a person.",
    ),
  ],
  "Proverbs 1:7": [
    c(
      "Job 28:28",
      "parallel",
      "Job's poem reaches the same conclusion after searching the earth, the deep, and the grave.",
    ),
    c(
      "James 1:5",
      "theme",
      "If anyone lacks wisdom, the instruction is to ask God, who gives liberally and without reproach.",
    ),
    c(
      "1 Kings 3:9",
      "pattern",
      "Solomon asked for a listening heart rather than riches, and God gave him both.",
    ),
  ],
  "Ecclesiastes 1:2": [
    c(
      "Romans 8:20",
      "theme",
      "Creation was subjected to futility, yet in hope, which is why the vapor is not the whole story.",
    ),
    c(
      "Ecclesiastes 12:13",
      "theme",
      "The book answers its own complaint: fear God and keep His commandments.",
    ),
  ],
  "Daniel 1:8": [
    c(
      "Daniel 6:10",
      "parallel",
      "The same resolve decades later: he prayed as he had always done, even with the decree signed.",
    ),
    c(
      "Romans 12:2",
      "theme",
      "Refusing the world's shaping while serving faithfully inside it is the exile's double calling.",
    ),
    c(
      "1 Corinthians 10:31",
      "theme",
      "Even eating and drinking are to be done for the glory of God, which is why the king's table was not a small matter.",
    ),
  ],
  "Jeremiah 29:7": [
    c(
      "1 Peter 2:11-12",
      "theme",
      "Peter's exile ethic matches Jeremiah's: abstain from fleshly desires, and do good among the nations.",
    ),
    c(
      "Matthew 5:14",
      "theme",
      "A city set on a hill cannot be hidden, which is what God intends a scattered people to be.",
    ),
    c(
      "1 Timothy 2:1-2",
      "theme",
      "The church prays for kings and all in authority, seeking the same peace Jeremiah commanded the exiles to seek.",
    ),
  ],
  "1 Peter 2:11": [
    c(
      "Philippians 3:20",
      "parallel",
      "Citizenship in heaven is why the pilgrim posture makes sense.",
    ),
    c(
      "Hebrews 11:13",
      "parallel",
      "The faithful of the old covenant confessed the same thing: strangers and pilgrims on the earth.",
    ),
    c(
      "John 17:15",
      "theme",
      "Kept in the world rather than taken out of it, which is the tension every exile lives in.",
    ),
  ],
  "1 Peter 3:15": [
    c(
      "Matthew 5:16",
      "theme",
      "Let your light shine so that others see your good works and give glory to your Father.",
    ),
    c(
      "Colossians 4:6",
      "theme",
      "Speech seasoned with salt, so that you know how to answer each person.",
    ),
    c(
      "1 Peter 2:12",
      "theme",
      "Good conduct among the nations turns slander into glory to God on the day of visitation.",
    ),
  ],
  "Colossians 2:14": [
    c(
      "Ephesians 2:15-16",
      "parallel",
      "The law of commandments abolished in His flesh, making peace between Jew and Gentile.",
    ),
    c(
      "2 Corinthians 5:21",
      "theme",
      "God made the sinless One to be sin for us, which is how the record against us was cancelled.",
    ),
    c(
      "Esther 9:1",
      "pattern",
      "The decree against God's people reversed on the appointed day.",
    ),
  ],
  "Luke 22:20": [
    c(
      "Jeremiah 31:31",
      "fulfilled",
      "The new covenant Jeremiah promised, here sealed in blood rather than written on stone.",
    ),
    c(
      "Exodus 24:8",
      "pattern",
      "Moses sprinkled the blood of the covenant over the people at Sinai; now the covenant is ratified in Christ's own blood.",
    ),
    c(
      "Hebrews 9:15",
      "theme",
      "Mediator of a new covenant, so that a death has occurred for the redemption of transgressions.",
    ),
  ],
  "1 Corinthians 5:7": [
    c(
      "Exodus 12:13",
      "fulfilled",
      "The Passover blood that turned away judgment finds its substance in Christ.",
    ),
    c(
      "John 1:29",
      "fulfilled",
      "The Lamb of God who takes away the sin of the world.",
    ),
    c(
      "1 Peter 1:19",
      "theme",
      "Redeemed not with perishable things like silver or gold, but with the precious blood of a faultless lamb.",
    ),
  ],
  "Esther 3:13": [
    c(
      "Exodus 1:22",
      "parallel",
      "Pharaoh's decree to cast the sons into the river; the same enemy, a new empire, an older grudge.",
    ),
    c(
      "Exodus 17:16",
      "theme",
      "Yahweh swore war with Amalek from generation to generation, and Haman is the Agagite.",
    ),
    c(
      "Esther 9:1",
      "contrast",
      "The day appointed for slaughter becomes the day of reversal.",
    ),
  ],
  "Esther 4:16": [
    c(
      "John 10:11",
      "pattern",
      "The good shepherd lays down his life for the sheep.",
    ),
    c(
      "Hebrews 2:9",
      "fulfilled",
      "The greater Mediator did more than risk death; He tasted death for everyone.",
    ),
    c(
      "Exodus 32:32",
      "pattern",
      "Moses offered to be blotted out of God's book for the sake of a guilty people.",
    ),
  ],
  "Esther 9:22": [
    c(
      "Psalms 30:11",
      "theme",
      "Mourning turned into dancing, sackcloth exchanged for gladness: the same reversal sung in the psalms.",
    ),
    c(
      "Revelation 19:9",
      "theme",
      "The marriage supper of the Lamb, the final feast of reversal to which every rescued people is invited.",
    ),
    c(
      "Esther 3:13",
      "contrast",
      "The month appointed for destruction becomes a month of feasting and gifts to the needy.",
    ),
  ],
  "Deuteronomy 18:15": [
    c(
      "Acts 3:22",
      "fulfilled",
      "Peter applies this promise directly to Jesus and warns that refusing Him is refusing the prophet God sent.",
    ),
    c(
      "John 1:45",
      "fulfilled",
      "Philip announces the fulfillment: the one Moses and the prophets wrote about has been found.",
    ),
    c(
      "Hebrews 1:1-2",
      "fulfilled",
      "God, who spoke to the fathers by the prophets, has now spoken by His Son.",
    ),
  ],
  "Genesis 22:18": [
    c(
      "Galatians 3:16",
      "quotes",
      "Paul notices that the promise speaks of a singular seed, and says that seed is Christ.",
    ),
    c(
      "Acts 3:25",
      "quotes",
      "Peter tells the crowd they are heirs of the covenant God made with Abraham.",
    ),
    c(
      "Revelation 7:9",
      "fulfilled",
      "A multitude from every nation, the blessing finally reaching all the families of the earth.",
    ),
  ],
  // why-did-god-test-abraham-with-isaac: the shape of the cross on Moriah
  "Genesis 22:2": [
    c(
      "John 3:16",
      "theme",
      "Abraham is told to offer his son, his only son, the one he loves; the Gospel says God gave His one and only Son because He loved the world.",
    ),
    c(
      "Mark 1:11",
      "theme",
      "The Father's voice at the Jordan names Jesus His beloved Son, the same words that made Isaac the son of the promise.",
    ),
  ],
  "Genesis 22:6": [
    c(
      "John 19:17",
      "pattern",
      "Isaac carries the wood for his own offering up the mountain, and Jesus carries His own cross out to Golgotha.",
    ),
    c(
      "1 Peter 2:24",
      "pattern",
      "The son who carried the wood is answered by the Savior who bore our sins in His body on the tree.",
    ),
  ],
  "Genesis 22:7": [
    c(
      "Revelation 5:6",
      "fulfilled",
      "Isaac's question about where the lamb is finds its final answer at the throne, where a Lamb stands as though it had been slain.",
    ),
    c(
      "Isaiah 53:7",
      "pattern",
      "The servant is led as a lamb to the slaughter and does not open his mouth, the lamb Abraham could not yet see.",
    ),
  ],
  "Genesis 22:9": [
    c(
      "Philippians 2:8",
      "theme",
      "Isaac is laid on the altar by his father's hand; the Son of God humbled Himself and became obedient to death, yes, the death of the cross.",
    ),
    c(
      "Hebrews 9:28",
      "pattern",
      "The offering of the beloved son on the mountain foreshadows the Christ offered once to bear the sins of many.",
    ),
  ],
  "Genesis 22:16": [
    c(
      "Hebrews 6:13",
      "quotes",
      "Because He could swear by no one greater, God swore by Himself, and Hebrews quotes this very oath given to Abraham.",
    ),
    c(
      "Hebrews 6:17",
      "theme",
      "The oath was given so the heirs of the promise would have strong encouragement, which is why the test on Moriah ends in a covenant secured by God alone.",
    ),
  ],
  "Genesis 12:3": [
    c(
      "Galatians 3:8",
      "quotes",
      "Paul says God announced the gospel in advance to Abraham in this very promise.",
    ),
    c(
      "Acts 3:25",
      "quotes",
      "Peter names the blessing of Abraham as the covenant now fulfilled in the risen Jesus.",
    ),
    c(
      "Psalms 72:17",
      "theme",
      "Men shall be blessed by him and all nations call him blessed: the same promise sung in the psalms.",
    ),
  ],

  // ------------------------------------------------------------------
  // Understanding hard passages: why God conceals, and how we read
  // ------------------------------------------------------------------
  "Proverbs 25:2": [
    c(
      "Deuteronomy 29:29",
      "theme",
      "Moses draws the same boundary between what God keeps secret and what He reveals for us to live by.",
    ),
    c(
      "Matthew 13:11",
      "theme",
      "Jesus applies the principle to His own teaching: the mysteries of the Kingdom are given to some and not to others.",
    ),
  ],
  "Deuteronomy 29:29": [
    c(
      "Proverbs 25:2",
      "theme",
      "The hidden things are God's glory and the searching is ours, so concealment is an invitation rather than a refusal.",
    ),
    c(
      "1 Peter 1:10-11",
      "theme",
      "Even the prophets who carried revelation did not understand its timing, but searched their own words diligently.",
    ),
  ],
  "Matthew 13:11": [
    c(
      "Isaiah 6:9-10",
      "quotes",
      "Jesus explains the parables with Isaiah's commission: a people who closed their own eyes cannot see.",
    ),
    c(
      "Daniel 12:9",
      "theme",
      "Understanding is sealed only until the time God appoints, so the veil is temporary and not a final verdict.",
    ),
    c(
      "Mark 4:33-34",
      "parallel",
      "Mark gives the same scene from the other side: the crowds received parables, and the disciples received the explanation.",
    ),
  ],
  "Mark 4:33-34": [
    c(
      "Matthew 13:11",
      "parallel",
      "Matthew records the reason Jesus gave for the parables; Mark records the private explanation He gave afterward.",
    ),
    c(
      "John 16:12",
      "theme",
      "Jesus measured His teaching to what His hearers could carry, and told them plainly that He was holding things back.",
    ),
  ],
  "John 16:12": [
    c(
      "John 16:25",
      "theme",
      "The same conversation promises an end to figures of speech, when He will speak plainly about the Father.",
    ),
    c(
      "Hebrews 5:14",
      "theme",
      "What is withheld is not withheld forever; maturity, exercised by use, is what opens the solid food.",
    ),
  ],
  "John 16:25": [
    c(
      "John 16:12",
      "theme",
      "The plainness Jesus promises answers the burden He said they could not yet bear.",
    ),
    c(
      "Mark 4:34",
      "theme",
      "Figures of speech in public and plainness in private is the same pattern Mark describes.",
    ),
  ],
  "Proverbs 2:4-5": [
    c(
      "Proverbs 25:2",
      "theme",
      "Wisdom is treated as hidden treasure, which is why God conceals it: what is dug for is valued.",
    ),
    c(
      "James 1:5",
      "theme",
      "The search is not left to our own cleverness; God gives wisdom liberally to the one who asks.",
    ),
  ],
  "1 Corinthians 2:10": [
    c(
      "John 16:13",
      "theme",
      "The Spirit who searches the deep things of God is the same Spirit Jesus promised would guide us into all truth.",
    ),
    c(
      "Daniel 12:9",
      "fulfilled",
      "What Daniel was told was sealed until the time of the end is now revealed to us by the Spirit.",
    ),
  ],
  "1 Corinthians 2:14": [
    c(
      "Luke 24:45",
      "theme",
      "Understanding Scripture is something God does in a reader, which is why the natural man cannot receive it.",
    ),
    c(
      "1 John 2:27",
      "theme",
      "The anointing that teaches is the same Spirit, so no reader is left to his own resources.",
    ),
  ],
  "Luke 24:45": [
    c(
      "Psalm 119:18",
      "parallel",
      "The psalmist prays for what Jesus gives: eyes opened to see wondrous things in the law.",
    ),
    c(
      "1 Corinthians 2:14",
      "theme",
      "Paul explains why opened minds are necessary: the things of God are spiritually discerned.",
    ),
  ],
  "1 Peter 1:10-11": [
    c(
      "Daniel 12:9",
      "theme",
      "The prophets searched what was sealed, which is why they inquired so carefully about the time.",
    ),
    c(
      "Hebrews 1:1-2",
      "theme",
      "God spoke in many portions and many ways before He spoke finally and plainly in His Son.",
    ),
  ],
  "Hebrews 5:14": [
    c(
      "1 Corinthians 2:6",
      "parallel",
      "Paul also reserves his wisdom teaching for the full grown, the same distinction Hebrews draws.",
    ),
    c(
      "John 16:12",
      "theme",
      "Growing up into solid food is the answer to the things Jesus said they could not yet bear.",
    ),
  ],
  "2 Peter 3:16": [
    c(
      "Acts 17:11",
      "contrast",
      "The Bereans searched the Scriptures daily to test what they heard; the ignorant and unsettled twist them instead.",
    ),
    c(
      "Acts 20:27",
      "theme",
      "Paul's answer to hard letters is the whole counsel of God, not a few favorite verses.",
    ),
  ],
  "1 Corinthians 13:12": [
    c(
      "Job 11:7",
      "theme",
      "Job is asked whether he can fathom the mystery of God, and the answer is the same as Paul's: not yet, but then.",
    ),
    c(
      "Romans 11:33",
      "theme",
      "Paul ends his hardest argument in doxology rather than a system, because God's judgments are past tracing out.",
    ),
  ],
  "1 John 5:7": [
    c(
      "Matthew 28:19",
      "parallel",
      "The three who testify in John's letter are the three named in one name at the Great Commission.",
    ),
    c(
      "2 Corinthians 13:14",
      "parallel",
      "The same three appear in the blessing, which is why the doctrine rests on the whole witness rather than one verse.",
    ),
  ],
  // ------------------------------------------------------------------
  // Verses the studies cite most: the threads that hold the graph together
  // ------------------------------------------------------------------
  "Romans 8:1": [
    c(
      "Romans 5:1",
      "parallel",
      "Justification by faith is the ground Paul stands on: peace with God is why there is now no condemnation for those in Christ.",
    ),
    c(
      "Zechariah 3:1-5",
      "pattern",
      "Joshua the high priest stands accused in filthy garments until the angel strips them off, a courtroom picture of condemnation removed by God alone.",
    ),
    c(
      "John 5:24",
      "theme",
      "Jesus says the one who hears and believes has eternal life and does not come into judgment but has passed out of death into life, the very verdict Paul declares.",
    ),
  ],
  "Acts 17:11": [
    c(
      "2 Timothy 3:16-17",
      "parallel",
      "The Bereans' daily search rests on what Scripture is for: God-breathed and profitable for teaching, reproof, correction, and training in righteousness.",
    ),
    c(
      "John 5:39",
      "theme",
      "Jesus tells His hearers that the Scriptures they search are the very writings that testify about Him, the test the Bereans applied.",
    ),
    c(
      "Isaiah 8:20",
      "theme",
      "Isaiah sends the same questioner back to the law and the testimony, the standard by which every claimed word is judged.",
    ),
  ],
  "Luke 24:27": [
    c(
      "Luke 24:44",
      "parallel",
      "Later the same day Jesus names the three divisions, the law of Moses, the prophets, and the psalms, as the writings that speak of Him.",
    ),
    c(
      "Genesis 3:15",
      "fulfilled",
      "The first promise in Scripture already points to the offspring who will bruise the serpent's head, one of the things concerning Himself that Jesus explained.",
    ),
    c(
      "Isaiah 53:5-6",
      "fulfilled",
      "The servant pierced for our transgressions and crushed for our iniquities is the center of the prophetic witness Jesus opened to them.",
    ),
  ],
  "John 6:37": [
    c(
      "John 10:28-29",
      "parallel",
      "Jesus says the same thing in the shepherd's voice: no one will snatch His sheep out of His hand or out of the Father's hand.",
    ),
    c(
      "Isaiah 42:1-3",
      "pattern",
      "The servant will not break a bruised reed or quench a dimly burning wick, the picture behind Jesus' promise never to throw out the one who comes.",
    ),
    c(
      "John 6:39",
      "theme",
      "The ones the Father gives Him are the ones He will raise up at the last day, so His welcome and His keeping are one work.",
    ),
    c(
      "Revelation 22:17",
      "parallel",
      "The Bible's last invitation says what Jesus said in Galilee: whoever is thirsty is told to come and take the water of life freely.",
    ),
  ],
  "James 4:7": [
    c(
      "1 Peter 5:8-9",
      "parallel",
      "Peter gives the same two moves, steadfast faith and resistance, against the devil who prowls looking for someone to devour.",
    ),
    c(
      "Ephesians 6:11",
      "theme",
      "Paul's whole armor exists for standing against the schemes of the devil, which is what submission to God makes possible.",
    ),
    c(
      "Matthew 4:10-11",
      "pattern",
      "Jesus answers the tempter from the word and the devil leaves Him, the pattern James promises to every believer who resists.",
    ),
  ],
  "Acts 1:8": [
    c(
      "Luke 24:48-49",
      "parallel",
      "Luke's Gospel ends with the same promise: the disciples are witnesses, and they are to wait until they are clothed with power from on high.",
    ),
    c(
      "Acts 2:1-4",
      "fulfilled",
      "At Pentecost the promise arrives in wind and fire, and the witness begins in Jerusalem exactly as Jesus said.",
    ),
    c(
      "Isaiah 43:10",
      "theme",
      "God's ancient words to Israel, that they are His witnesses, now pass to the disciples who carry the same testimony to the ends of the earth.",
    ),
  ],
  "James 1:5": [
    c(
      "Proverbs 2:3-6",
      "theme",
      "Proverbs promises that the one who calls out for discernment and searches for it will find the knowledge of God, for Yahweh gives wisdom.",
    ),
    c(
      "1 Kings 3:9-12",
      "pattern",
      "Solomon asks for an understanding heart and God gives what was asked and more, the generosity James appeals to.",
    ),
    c(
      "Matthew 7:7-8",
      "parallel",
      "Jesus makes asking the ordinary way the Father gives, which is why a lack of wisdom is an invitation to pray rather than to despair.",
    ),
  ],
  "2 Timothy 3:16-17": [
    c(
      "Hebrews 4:12",
      "parallel",
      "Hebrews describes the same word as living and active, sharper than any two-edged sword, discerning the thoughts and intentions of the heart.",
    ),
    c(
      "Psalm 119:105",
      "theme",
      "The psalmist calls the word a lamp to his feet, the practical shape of being equipped for every good work.",
    ),
    c(
      "Matthew 4:4",
      "pattern",
      "Jesus answers hunger in the wilderness with Scripture rather than argument, showing the sufficiency of every word that proceeds from the mouth of God.",
    ),
  ],
  "Acts 2:38": [
    c(
      "Ezekiel 36:25-27",
      "fulfilled",
      "The promised clean water, new heart, and Spirit within are what Peter announces as the gift received in baptism.",
    ),
    c(
      "Titus 3:5",
      "theme",
      "Paul names the same washing and renewal and traces them to mercy rather than to works of righteousness.",
    ),
    c(
      "Mark 1:15",
      "parallel",
      "Jesus begins His ministry with the same call: repent and believe the Good News, because the kingdom is at hand.",
    ),
  ],
  "2 Corinthians 12:9": [
    c(
      "Isaiah 40:29-31",
      "theme",
      "Isaiah promises that God gives power to the weak and increases strength for the one who has no might, which is Paul's boast.",
    ),
    c(
      "1 Corinthians 1:27-29",
      "parallel",
      "God chooses the weak and despised so that no flesh may boast, the same logic Paul applies to his own thorn.",
    ),
    c(
      "Hebrews 11:34",
      "theme",
      "The heroes of faith were made strong out of weakness, and Paul's paradox is that the power of Christ rests on him rather than replacing the weakness.",
    ),
  ],
  "John 5:39": [
    c(
      "Luke 24:27",
      "theme",
      "On the Emmaus road Jesus does what He says here, opening Moses and all the prophets and explaining the things concerning Himself.",
    ),
    c(
      "2 Timothy 3:15",
      "theme",
      "Paul tells Timothy that the sacred writings are able to make him wise to salvation through faith in Christ Jesus, the same testimony Jesus claims.",
    ),
    c(
      "Deuteronomy 18:15-18",
      "promise",
      "Moses promised a prophet like himself whom God would raise and whose words must be heard, one of the writings that testify of Jesus.",
    ),
  ],
  "Colossians 2:15": [
    c(
      "Genesis 3:15",
      "fulfilled",
      "The first promise already aimed at the serpent's head, and the cross is where that blow falls.",
    ),
    c(
      "Hebrews 2:14-15",
      "parallel",
      "Hebrews says He shared flesh and blood so that through death He might destroy the one who had the power of death.",
    ),
    c(
      "1 John 3:8",
      "theme",
      "The Son of God appeared for this purpose, to destroy the works of the devil, which is what the public triumph describes.",
    ),
  ],
  "1 John 4:4": [
    c(
      "1 John 5:4-5",
      "parallel",
      "John defines the victory as faith, the same faith that overcomes the world because of the One who is in the believer.",
    ),
    c(
      "2 Kings 6:16",
      "pattern",
      "Elisha tells his frightened servant that those with them are more than those with the enemy, and John locates that greater power in the Spirit who indwells the believer.",
    ),
    c(
      "Romans 8:31",
      "theme",
      "If God is for us, Paul asks, who can be against us, the same confidence John places in the indwelling Spirit.",
    ),
  ],
  "Genesis 1:27": [
    c(
      "Genesis 5:1-2",
      "parallel",
      "The generations of Adam restate it: God made man in His likeness, created them male and female, and blessed them.",
    ),
    c(
      "Genesis 9:6",
      "theme",
      "The sanctity of human life rests on this verse, for God made man in His own image.",
    ),
    c(
      "Colossians 3:10",
      "theme",
      "The new man is renewed in knowledge after the image of his Creator, so the image marred by sin is being restored in Christ.",
    ),
  ],
  "1 John 4:10": [
    c(
      "Romans 5:8",
      "parallel",
      "Paul says God commends His love in that while we were yet sinners Christ died for us, love that begins entirely on God's side.",
    ),
    c(
      "John 3:16",
      "theme",
      "The sending of the Son is the shape God's love takes in the Gospel's most familiar verse, and the initiative is His.",
    ),
    c(
      "Titus 3:4-5",
      "theme",
      "Paul says the kindness and love of God our Savior appeared, not by works of righteousness but according to His mercy.",
    ),
  ],
  "Hebrews 1:1-2": [
    c(
      "John 1:14",
      "parallel",
      "The Word who spoke through the prophets became flesh and lived among us, which is how God has now spoken in a Son.",
    ),
    c(
      "Numbers 12:6-8",
      "contrast",
      "God speaks to prophets in visions and dreams but with Moses mouth to mouth, and Hebrews announces a Son who surpasses even that intimacy.",
    ),
    c(
      "John 1:18",
      "theme",
      "No one has seen God at any time, but the one and only Son has declared Him, the final word Hebrews announces.",
    ),
  ],
  "Philippians 1:6": [
    c(
      "1 Thessalonians 5:23-24",
      "parallel",
      "Paul prays for the Thessalonians to be preserved complete and rests on the same certainty: the One who calls is faithful and will do it.",
    ),
    c(
      "Ephesians 1:13-14",
      "theme",
      "The Spirit is the guarantee of the inheritance until redemption, which is why the work begun cannot be left unfinished.",
    ),
    c(
      "Hebrews 12:2",
      "theme",
      "Jesus is the author and perfecter of faith, the One who both begins and completes what He starts in His people.",
    ),
  ],
  "1 John 4:1": [
    c(
      "Matthew 7:15-16",
      "parallel",
      "Jesus warns of false prophets in sheep's clothing and gives the same test John does: they are known by their fruits.",
    ),
    c(
      "Deuteronomy 13:1-3",
      "pattern",
      "Even a prophet whose sign comes true is to be rejected if he leads away from Yahweh, which is why every spirit must be tested.",
    ),
    c(
      "Acts 17:11",
      "theme",
      "The Bereans examined the Scriptures daily to see whether what they heard was so, the practice John commands.",
    ),
  ],
  "1 Timothy 2:5": [
    c(
      "Job 9:32-33",
      "pattern",
      "Job longs for an umpire between himself and God who could lay a hand on both, a longing answered in the man Christ Jesus.",
    ),
    c(
      "Hebrews 9:15",
      "theme",
      "Jesus is the mediator of a new covenant, whose death redeems the transgressions committed under the first.",
    ),
    c(
      "Acts 4:12",
      "theme",
      "Peter says there is salvation in no other name under heaven given among men, the exclusive claim of the one mediator.",
    ),
  ],
  "John 20:31": [
    c(
      "1 John 5:13",
      "parallel",
      "John says he wrote so that believers may know they have eternal life, the same purpose he states here.",
    ),
    c(
      "John 1:12",
      "theme",
      "To those who received Him He gave the right to become children of God, the life that is in His name.",
    ),
    c(
      "Luke 1:3-4",
      "parallel",
      "Luke writes so that Theophilus may know the certainty of the things he was taught, the same aim of a written witness.",
    ),
  ],
  "Romans 8:32": [
    c(
      "Genesis 22:12-14",
      "pattern",
      "Abraham does not withhold his only son and God provides the ram, a picture of the Father who did not spare His own Son.",
    ),
    c(
      "John 3:16",
      "theme",
      "The giving of the only Son is the measure of the love Paul reasons from, and the guarantee of every other gift.",
    ),
    c(
      "Hebrews 11:17-19",
      "pattern",
      "Abraham offered Isaac believing God could raise him from the dead, and Paul's argument rests on that same God.",
    ),
  ],
  "2 Corinthians 13:14": [
    c(
      "Matthew 28:19",
      "parallel",
      "The three named in the baptismal formula are the three named in the blessing, one name over one people.",
    ),
    c(
      "Ephesians 2:18",
      "theme",
      "Through Christ we both have access in one Spirit to the Father, which is the fellowship the blessing asks for.",
    ),
    c(
      "Numbers 6:24-26",
      "pattern",
      "The threefold Aaronic blessing asks Yahweh to bless, keep, and give peace, and the apostolic blessing fills that shape with the Father, Son, and Spirit.",
    ),
  ],
  "Ephesians 1:13-14": [
    c(
      "2 Corinthians 1:21-22",
      "parallel",
      "Paul says God sealed us and gave the Spirit in our hearts as a guarantee, the same pledge of what is to come.",
    ),
    c(
      "Romans 8:16",
      "theme",
      "The Spirit testifies with our spirit that we are children of God, which is the inward side of being sealed.",
    ),
    c(
      "Romans 8:23",
      "theme",
      "The Spirit is the first fruits, and those who have Him groan for the redemption of the body that the seal guarantees.",
    ),
  ],
  "Luke 15:20": [
    c(
      "Hosea 11:8",
      "pattern",
      "God's heart turns within Him and His compassion is aroused even as judgment looms, the prophet's version of a father running down the road.",
    ),
    c(
      "Micah 7:18-19",
      "theme",
      "Micah celebrates a God who delights in loving kindness and casts sins into the depths of the sea, the welcome the father gives.",
    ),
    c(
      "Isaiah 55:7",
      "theme",
      "Isaiah calls the wicked to return because God will abundantly pardon, which is what the father does before the son finishes his speech.",
    ),
  ],
  "John 20:29": [
    c(
      "1 Peter 1:8-9",
      "parallel",
      "Peter blesses those who have not seen Him and yet love and believe, receiving the outcome of their faith.",
    ),
    c(
      "2 Corinthians 5:7",
      "theme",
      "Paul states the rule Jesus blesses here: we walk by faith, not by sight.",
    ),
    c(
      "Hebrews 11:1",
      "theme",
      "Faith is the assurance of things hoped for and the conviction of things not seen, which is why the unseen believer is called blessed.",
    ),
  ],
  "Acts 2:23": [
    c(
      "Genesis 50:20",
      "pattern",
      "Joseph tells his brothers that they meant evil while God meant it for good, the earliest shape of the cross Peter preaches.",
    ),
    c(
      "Isaiah 53:10",
      "promise",
      "It pleased Yahweh to bruise the servant and make his soul an offering for sin, the determined counsel behind the crucifixion.",
    ),
    c(
      "Acts 4:27-28",
      "parallel",
      "The same church prays that Herod, Pilate, the Gentiles, and Israel did whatever God's hand and counsel foreordained to happen.",
    ),
  ],
  "Ephesians 6:18": [
    c(
      "1 Thessalonians 5:17",
      "parallel",
      "Paul gives the shortest form of the same command elsewhere: pray without ceasing.",
    ),
    c(
      "Luke 18:1",
      "theme",
      "Jesus tells a parable so that His disciples ought always to pray and not lose heart, the perseverance Paul asks for.",
    ),
    c(
      "Romans 8:26-27",
      "theme",
      "The Spirit helps our weakness and intercedes for us, which is what praying in the Spirit means when we do not know how to pray.",
    ),
  ],
  "Hebrews 4:12": [
    c(
      "Jeremiah 23:29",
      "theme",
      "Jeremiah hears God describe His word as fire and as a hammer that breaks the rock in pieces, the same piercing power.",
    ),
    c(
      "Ephesians 6:17",
      "theme",
      "Paul names the word of God as the sword of the Spirit, the one offensive piece in the whole armor.",
    ),
    c(
      "2 Timothy 3:16-17",
      "parallel",
      "Paul's charge rests on the same conviction: every Scripture is God-breathed and profitable for correction and training.",
    ),
  ],
  "1 Corinthians 11:26": [
    c(
      "Luke 22:19-20",
      "parallel",
      "At the table Jesus commands that the bread and cup be done in memory of Him, the new covenant in His blood.",
    ),
    c(
      "Exodus 12:14",
      "pattern",
      "Passover was kept as a memorial throughout every generation, the meal whose shape the Supper fulfills and reopens.",
    ),
    c(
      "Matthew 26:29",
      "promise",
      "Jesus will not drink the fruit of the vine again until He drinks it anew with His disciples in the Father's Kingdom.",
    ),
  ],
  "John 10:30": [
    c(
      "Deuteronomy 6:4",
      "theme",
      "The confession that Yahweh is one is the heart of Israel's faith, and Jesus places Himself and the Father inside that unity rather than beside it.",
    ),
    c(
      "John 14:9-11",
      "parallel",
      "Whoever has seen Jesus has seen the Father, for He is in the Father and the Father in Him.",
    ),
    c(
      "John 17:22",
      "theme",
      "Jesus asks that His people be one even as He and the Father are one, so that unity is both His identity and His gift.",
    ),
  ],
  "1 Corinthians 13:13": [
    c(
      "1 Corinthians 13:8",
      "parallel",
      "Paul has just said that prophecies, tongues, and knowledge pass away while love never fails, which is why it is the greatest.",
    ),
    c(
      "Colossians 3:14",
      "theme",
      "Paul calls love the bond of perfection, the thing that holds every other virtue together.",
    ),
    c(
      "1 Peter 4:8",
      "theme",
      "Peter sets love above all things because love covers a multitude of sins.",
    ),
  ],
  "Romans 5:1": [
    c(
      "Romans 3:24-26",
      "theme",
      "Paul has already shown the ground: justified freely by grace through the redemption in Christ Jesus, who is both just and the justifier.",
    ),
    c(
      "Romans 5:9-10",
      "parallel",
      "Justified by His blood and reconciled while we were enemies, much more will we be saved by His life.",
    ),
    c(
      "John 14:27",
      "theme",
      "The peace Jesus leaves with His disciples is not the peace the world gives, which is why it survives trouble.",
    ),
  ],
  "2 Corinthians 7:10": [
    c(
      "Psalm 51:17",
      "pattern",
      "David learns that the sacrifice God wants is a broken spirit and a contrite heart He will not despise.",
    ),
    c(
      "Proverbs 28:13",
      "theme",
      "Whoever conceals his sins does not prosper, but whoever confesses and renounces them finds mercy.",
    ),
    c(
      "Matthew 27:3-5",
      "contrast",
      "Judas felt remorse and still went to the priests and hanged himself, the sorrow of the world that works death rather than repentance.",
    ),
  ],
  "Galatians 4:6": [
    c(
      "Romans 8:15",
      "parallel",
      "Paul says the very same thing in Romans: the Spirit of adoption is the One by whom we cry Abba, Father.",
    ),
    c(
      "Mark 14:36",
      "pattern",
      "In Gethsemane Jesus prays Abba, Father, and the Spirit puts that same Son-shaped prayer on the lips of His people.",
    ),
    c(
      "Psalm 103:13",
      "theme",
      "As a father has compassion on his children, so Yahweh has compassion on those who fear Him.",
    ),
  ],
  "Matthew 4:4": [
    c(
      "Deuteronomy 8:3",
      "quotes",
      "Jesus answers the wilderness temptation with the wilderness text itself, where God taught Israel that man lives by every word from His mouth.",
    ),
    c(
      "John 6:35",
      "theme",
      "Jesus later names Himself the bread of life, the food the word supplies in the wilderness.",
    ),
    c(
      "Luke 4:4",
      "parallel",
      "Luke records the same answer in his account of the temptation, confirming the saying as Jesus' own reply.",
    ),
  ],
  "John 15:4-5": [
    c(
      "Psalm 1:3",
      "pattern",
      "The blessed man is like a tree planted by streams of water that yields its fruit in season, the image behind the vine and branches.",
    ),
    c(
      "Jeremiah 17:7-8",
      "pattern",
      "Jeremiah compares the one who trusts Yahweh to a tree planted by the waters that does not cease from yielding fruit.",
    ),
    c(
      "Galatians 5:22-23",
      "theme",
      "The fruit of the Spirit is love, joy, peace, and the rest, and fruit only grows on a branch that remains in the vine.",
    ),
  ],
  "Mark 1:15": [
    c(
      "Daniel 2:44",
      "promise",
      "Daniel foretold that the God of heaven would set up a kingdom that shall never be destroyed, the kingdom Jesus announces as at hand.",
    ),
    c(
      "Galatians 4:4-5",
      "theme",
      "When the fullness of time came God sent His Son, born under the law, to redeem those under the law.",
    ),
    c(
      "Isaiah 61:1-2",
      "fulfilled",
      "The anointed servant preaches good news to the humble and proclaims the year of Yahweh's favor, the program Jesus claims in Nazareth.",
    ),
  ],
  "2 Corinthians 1:3-4": [
    c(
      "Isaiah 40:1-2",
      "theme",
      "Comfort, comfort my people, says your God, the ancient command that shapes Paul's name for God here.",
    ),
    c(
      "Psalm 34:18",
      "theme",
      "Yahweh is near to those who have a broken heart and saves those who have a crushed spirit.",
    ),
    c(
      "2 Corinthians 1:5",
      "parallel",
      "As the sufferings of Christ abound toward us, so our comfort also abounds through Christ.",
    ),
  ],
  "Ephesians 1:11": [
    c(
      "Isaiah 46:9-10",
      "theme",
      "God declares the end from the beginning and says His counsel shall stand, the purpose Paul says works all things.",
    ),
    c(
      "Romans 8:28-30",
      "parallel",
      "All things work together for good for those called according to His purpose, whom He foreknew and predestined to be conformed to His Son.",
    ),
    c(
      "Ephesians 1:4-5",
      "parallel",
      "He chose us in Him before the foundation of the world and predestined us for adoption according to the good pleasure of His will.",
    ),
  ],
  "Romans 12:2": [
    c(
      "Ephesians 4:22-24",
      "parallel",
      "Put away the old man, be renewed in the spirit of your mind, and put on the new man created in righteousness and holiness of truth.",
    ),
    c(
      "2 Corinthians 3:18",
      "theme",
      "Beholding the glory of the Lord we are transformed into the same image from glory to glory, the renewal Paul commands here.",
    ),
    c(
      "Titus 3:5",
      "theme",
      "The renewing of the mind is the work of the Holy Spirit, given according to mercy rather than works.",
    ),
  ],
  "Romans 8:26-27": [
    c(
      "John 14:16-17",
      "theme",
      "Jesus promises another Counselor, the Spirit of truth, who will be with His people and in them, which is why He can pray within them.",
    ),
    c(
      "Ephesians 6:18",
      "theme",
      "Paul tells the church to pray at all times in the Spirit, the practice this intercession makes possible.",
    ),
    c(
      "Psalm 38:9",
      "pattern",
      "The psalmist says his groaning is not hidden from God, prayer that outruns words long before Paul names the Spirit's intercession.",
    ),
  ],
  "Romans 8:16": [
    c(
      "Galatians 4:6",
      "parallel",
      "God sent the Spirit of His Son into our hearts, crying Abba, Father, the same inward testimony of sonship.",
    ),
    c(
      "1 John 4:13",
      "theme",
      "We know that we remain in Him and He in us because He has given us of His Spirit.",
    ),
    c(
      "Ephesians 1:13-14",
      "theme",
      "The Spirit who testifies is also the seal and guarantee of the inheritance until redemption.",
    ),
  ],
  "Romans 8:15": [
    c(
      "Galatians 4:6",
      "parallel",
      "Paul says the same in Galatians: the Spirit of His Son in our hearts cries Abba, Father.",
    ),
    c(
      "Mark 14:36",
      "pattern",
      "The Spirit's cry is the prayer Jesus prayed in Gethsemane, making His own address to the Father the believer's.",
    ),
    c(
      "Romans 8:23",
      "theme",
      "Having the first fruits of the Spirit, we groan waiting for adoption, the redemption of the body.",
    ),
  ],
  "Hebrews 12:6": [
    c(
      "Proverbs 3:11-12",
      "quotes",
      "The appeal is drawn straight from the proverb: do not despise Yahweh's discipline, for whom He loves He reproves.",
    ),
    c(
      "Revelation 3:19",
      "parallel",
      "The risen Christ says the same to Laodicea: as many as I love, I reprove and chasten.",
    ),
    c(
      "Deuteronomy 8:5",
      "theme",
      "As a man disciplines his son, so Yahweh your God disciplines you, the fatherly pattern behind the chastening.",
    ),
  ],
  "Philippians 2:12-13": [
    c(
      "Ephesians 2:10",
      "theme",
      "We are His workmanship, created in Christ Jesus for good works that God prepared beforehand, which is why obedience is the outworking of His work in us.",
    ),
    c(
      "Hebrews 13:20-21",
      "theme",
      "The God of peace works in His people that which is well pleasing in His sight, the same divine working Paul names.",
    ),
    c(
      "Philippians 1:6",
      "theme",
      "The One who began a good work in them will complete it, which is why working out salvation is not working it up.",
    ),
  ],
  "Ephesians 4:30": [
    c(
      "Isaiah 63:10",
      "pattern",
      "Israel rebelled and grieved His holy Spirit, so the warning Paul gives is an old wound in the story of God with His people.",
    ),
    c(
      "Ephesians 1:13-14",
      "parallel",
      "The Spirit grieved here is the same Spirit who sealed them as the guarantee of the inheritance.",
    ),
    c(
      "Hebrews 10:29",
      "contrast",
      "Hebrews warns against insulting the Spirit of grace, the final stage of the grieving Paul tells the church to avoid.",
    ),
  ],
  "Titus 3:5": [
    c(
      "Ezekiel 36:25-27",
      "promise",
      "The promised clean water, new heart, and Spirit within are the mercy Paul says saved us, not our own righteous deeds.",
    ),
    c(
      "Ephesians 2:8-9",
      "parallel",
      "The same apostle says salvation is by grace through faith, not of works, so that no one may boast.",
    ),
    c(
      "John 3:5",
      "theme",
      "Jesus tells Nicodemus that one must be born of water and the Spirit, the regeneration Paul names.",
    ),
  ],
  "Acts 4:12": [
    c(
      "John 14:6",
      "parallel",
      "Jesus says He is the way, the truth, and the life, and that no one comes to the Father except through Him.",
    ),
    c(
      "Joel 2:32",
      "promise",
      "Joel promises that whoever calls on the name of Yahweh will be saved, the name Peter says is given among men.",
    ),
    c(
      "Philippians 2:9-11",
      "theme",
      "God highly exalted Him and gave Him the name above every name, the ground of Peter's exclusive claim.",
    ),
  ],
  "Luke 24:44": [
    c(
      "Luke 24:27",
      "parallel",
      "Earlier the same day Jesus began with Moses and all the prophets, and here He names the three divisions He opened.",
    ),
    c(
      "Psalm 40:7-8",
      "fulfilled",
      "The psalmist says it is written about him in the scroll and that he delights to do God's will, a text Hebrews applies to Christ.",
    ),
    c(
      "John 5:39",
      "theme",
      "Jesus says the Scriptures testify about Him, which is the claim He restates to the disciples.",
    ),
  ],
  "Revelation 21:3": [
    c(
      "Leviticus 26:11-12",
      "promise",
      "God promised to set His tent among His people, to walk among them, and to be their God.",
    ),
    c(
      "Ezekiel 37:27",
      "promise",
      "The restored people are promised a dwelling place with God, the same sentence John hears from heaven.",
    ),
    c(
      "John 1:14",
      "theme",
      "The Word became flesh and lived among us, the tabernacling that Revelation brings to its final home.",
    ),
  ],
  "Acts 2:38-39": [
    c(
      "Joel 2:28-29",
      "fulfilled",
      "Peter has just quoted Joel's promise that God will pour out His Spirit on all flesh, which is the gift he now announces.",
    ),
    c(
      "Titus 3:5",
      "theme",
      "Paul names the same washing of regeneration and renewing by the Holy Spirit that Peter promises.",
    ),
    c(
      "Acts 2:41",
      "pattern",
      "Those who received his word were baptized, and three thousand were added that day, the promise taking effect immediately.",
    ),
  ],
  "2 Corinthians 5:17": [
    c(
      "Isaiah 43:18-19",
      "promise",
      "God promises to do a new thing, making a way in the wilderness, the newness Paul says belongs to those in Christ.",
    ),
    c(
      "Revelation 21:5",
      "theme",
      "The One on the throne says He is making all things new, the same new creation seen from its final horizon.",
    ),
    c(
      "Romans 6:4",
      "theme",
      "Buried with Christ in baptism and raised with Him, we walk in newness of life, the personal form of the new creation.",
    ),
  ],
  "Psalm 119:105": [
    c(
      "Proverbs 6:23",
      "theme",
      "The commandment is a lamp and the law is light, the same image for the same gift.",
    ),
    c(
      "2 Peter 1:19",
      "theme",
      "Peter calls the prophetic word a lamp shining in a dark place until the day dawns, which is how the psalmist's lamp works.",
    ),
    c(
      "2 Timothy 3:16-17",
      "theme",
      "Scripture is God-breathed and profitable for instruction, the light the psalmist walks by.",
    ),
  ],
  "Proverbs 3:5-6": [
    c(
      "Psalm 37:5",
      "theme",
      "Commit your way to Yahweh and trust also in Him, the same surrender of the whole path.",
    ),
    c(
      "Proverbs 16:9",
      "theme",
      "A man's heart plans his course, but Yahweh directs his steps, the reason leaning on our own understanding fails.",
    ),
    c(
      "Jeremiah 17:7-8",
      "theme",
      "The one who trusts Yahweh is like a tree by the waters that does not fear when the heat comes.",
    ),
  ],
  "2 Peter 1:21": [
    c(
      "2 Timothy 3:16",
      "theme",
      "Paul grounds the same claim: every Scripture is God-breathed, so its origin is divine rather than human.",
    ),
    c(
      "Acts 1:16",
      "theme",
      "Peter says the Holy Spirit spoke beforehand by the mouth of David, the human mouth and the divine speaker held together.",
    ),
    c(
      "Micah 3:8",
      "theme",
      "Micah says he is full of power by the Spirit of Yahweh to declare Israel's sin, a prophet describing the same moving.",
    ),
  ],
  "2 Corinthians 1:20": [
    c(
      "Romans 15:8-9",
      "theme",
      "Christ became a servant to confirm the promises given to the fathers, so that the Gentiles might glorify God for mercy.",
    ),
    c(
      "Hebrews 6:17-18",
      "theme",
      "God interposed with an oath so that the heirs of the promise might have strong encouragement, the certainty behind the Amen.",
    ),
    c(
      "Luke 24:44",
      "theme",
      "All things written in the law, the prophets, and the psalms concerning Him must be fulfilled, which is why every promise is Yes in Him.",
    ),
  ],
  "Luke 22:19-20": [
    c(
      "Exodus 24:8",
      "pattern",
      "At Sinai Moses sprinkles the blood of the covenant on the people, the scene Jesus reopens over the cup.",
    ),
    c(
      "Jeremiah 31:31-34",
      "promise",
      "Jeremiah foretells a new covenant with the law written on hearts and sins remembered no more, the covenant Jesus inaugurates.",
    ),
    c(
      "1 Corinthians 11:26",
      "theme",
      "Paul draws the practice straight from this night: proclaiming the Lord's death until He comes.",
    ),
  ],
  "1 Corinthians 11:28": [
    c(
      "1 Corinthians 11:27",
      "parallel",
      "Paul has just warned that eating and drinking unworthily makes one guilty of the body and blood of the Lord.",
    ),
    c(
      "2 Corinthians 13:5",
      "theme",
      "Paul tells the Corinthians to test themselves and see whether they are in the faith, the same self-examination.",
    ),
    c(
      "Psalm 139:23-24",
      "theme",
      "The psalmist asks God to search him and see if there is any wicked way in him, the prayer that makes self-examination honest.",
    ),
  ],
  "Hebrews 9:27": [
    c(
      "Genesis 3:19",
      "theme",
      "The sentence in Eden, that man returns to the dust, is why dying once is appointed to all.",
    ),
    c(
      "Hebrews 9:28",
      "parallel",
      "Christ was offered once to bear the sins of many and will appear a second time for salvation, the answer to the judgment that follows death.",
    ),
    c(
      "2 Corinthians 5:10",
      "theme",
      "We must all be revealed before the judgment seat of Christ to receive what is due, the judgment Hebrews says follows death.",
    ),
  ],
  "1 Corinthians 8:6": [
    c(
      "Deuteronomy 6:4",
      "theme",
      "Israel confesses that Yahweh is one, and Paul places the one God the Father and one Lord Jesus Christ inside that confession.",
    ),
    c(
      "Ephesians 4:4-6",
      "parallel",
      "Paul gives the same confession in Ephesians: one Lord, one faith, one baptism, one God and Father of all.",
    ),
    c(
      "John 17:3",
      "theme",
      "Jesus defines eternal life as knowing the only true God and the One He sent, the two names Paul joins here.",
    ),
  ],
  "Romans 6:3-4": [
    c(
      "Colossians 2:12",
      "parallel",
      "Buried with Him in baptism and raised with Him through faith in the working of God, the same death and resurrection.",
    ),
    c(
      "Galatians 3:27",
      "theme",
      "As many as were baptized into Christ have put on Christ, the union Paul works out here.",
    ),
    c(
      "Romans 6:11",
      "theme",
      "Paul draws the conclusion: reckon yourselves dead to sin and alive to God in Christ Jesus.",
    ),
  ],
  "1 Corinthians 10:13": [
    c(
      "Hebrews 4:15-16",
      "theme",
      "We have a high priest tempted in all points yet without sin, so we can draw near to the throne of grace for help in time of need.",
    ),
    c(
      "2 Peter 2:9",
      "theme",
      "The Lord knows how to deliver the godly out of temptation, the faithfulness Paul rests on.",
    ),
    c(
      "James 1:13-14",
      "contrast",
      "James locates temptation in our own lust rather than in God, while Paul locates the way of escape in the God who is faithful.",
    ),
  ],
  "1 Thessalonians 5:23": [
    c(
      "1 Thessalonians 5:24",
      "parallel",
      "Paul immediately grounds the prayer: the One who calls is faithful, and He will do it.",
    ),
    c(
      "Philippians 1:6",
      "theme",
      "The God who began a good work will complete it until the day of Christ, the same certainty of final sanctification.",
    ),
    c(
      "Hebrews 13:20-21",
      "theme",
      "The God of peace makes His people complete in every good work, the sanctifying work Paul asks for.",
    ),
  ],
  "1 Corinthians 1:30": [
    c(
      "Jeremiah 23:5-6",
      "promise",
      "The Branch from David is named Yahweh our righteousness, the righteousness Paul says Christ became to us.",
    ),
    c(
      "2 Corinthians 5:21",
      "theme",
      "God made the sinless One to be sin for us so that we might become the righteousness of God in Him.",
    ),
    c(
      "1 Corinthians 6:11",
      "theme",
      "The Corinthians were washed, sanctified, and justified in the name of the Lord Jesus, the same gifts named here.",
    ),
  ],
  "Hebrews 10:14": [
    c(
      "Hebrews 9:26",
      "parallel",
      "Once at the end of the ages He has been revealed to put away sin by the sacrifice of Himself, which is why one offering is enough.",
    ),
    c(
      "Hebrews 10:10",
      "theme",
      "By God's will we have been sanctified through the offering of the body of Jesus Christ once for all.",
    ),
    c(
      "Leviticus 16:34",
      "contrast",
      "The law repeated atonement year after year, the standing reminder that those sacrifices could not perfect the worshiper.",
    ),
  ],
  "1 Peter 5:7": [
    c(
      "Psalm 55:22",
      "theme",
      "Cast your burden on Yahweh and He will sustain you, the practice Peter commands.",
    ),
    c(
      "Philippians 4:6-7",
      "theme",
      "Paul tells the church to make requests known with thanksgiving, and the peace of God guards heart and mind.",
    ),
    c(
      "Matthew 6:26",
      "theme",
      "Jesus points to the birds the heavenly Father feeds to prove that anxiety is unnecessary.",
    ),
  ],
  "1 Peter 5:10": [
    c(
      "Romans 8:18",
      "theme",
      "The sufferings of this present time are not worthy to be compared with the glory to be revealed, which is why the suffering is only a little while.",
    ),
    c(
      "2 Corinthians 4:17",
      "theme",
      "Light and momentary affliction works an eternal weight of glory, the same arithmetic.",
    ),
    c(
      "1 Peter 5:6",
      "parallel",
      "Peter has just called for humility under God's mighty hand with exaltation promised in due time, the shape of the restoring he now prays for.",
    ),
  ],
  "1 John 4:19": [
    c(
      "1 John 4:10",
      "parallel",
      "John has just said that love is not that we loved God but that He loved us and sent His Son.",
    ),
    c(
      "Romans 5:8",
      "theme",
      "God commends His love in that while we were yet sinners Christ died for us, love that starts on His side.",
    ),
    c(
      "Deuteronomy 7:7-8",
      "pattern",
      "God set His love on Israel not because they were numerous but because He loves them, the same free initiative.",
    ),
  ],
  "Acts 2:41": [
    c(
      "Acts 2:38",
      "pattern",
      "Peter's call to repent and be baptized is answered immediately by those who gladly received his word.",
    ),
    c(
      "Acts 4:4",
      "theme",
      "The number of believing men grows to about five thousand, the same word bearing the same fruit.",
    ),
    c(
      "Isaiah 55:11",
      "theme",
      "God's word does not return void but accomplishes what He pleases, which is what happens on the day of Pentecost.",
    ),
  ],
  "Galatians 5:25": [
    c(
      "Galatians 5:16",
      "parallel",
      "Paul has just given the command in its negative form: walk by the Spirit, and you will not fulfill the lust of the flesh.",
    ),
    c(
      "Romans 8:14",
      "theme",
      "As many as are led by the Spirit of God are children of God, the family identity behind the walk.",
    ),
    c(
      "Ezekiel 36:27",
      "theme",
      "God promises to put His Spirit within His people and cause them to walk in His statutes, the promise that makes the walk possible.",
    ),
  ],
  "Matthew 6:9": [
    c(
      "Luke 11:2",
      "parallel",
      "Luke records the same prayer on another occasion, so the opening address belongs to the disciples' whole practice of prayer.",
    ),
    c(
      "Isaiah 6:3",
      "theme",
      "The seraphim cry that Yahweh of Armies is holy, holy, holy, and the prayer asks that His name be kept holy on earth.",
    ),
    c(
      "Ezekiel 36:23",
      "theme",
      "God promises to sanctify His great name that has been profaned among the nations, which is what the petition asks Him to do.",
    ),
  ],
  "Philippians 4:6-7": [
    c(
      "Matthew 6:25-26",
      "theme",
      "Jesus forbids anxiety and points to the Father who feeds the birds, the reasoning Paul turns into prayer.",
    ),
    c(
      "Isaiah 26:3",
      "theme",
      "God keeps the one whose mind is steadfast in perfect peace because he trusts in Him.",
    ),
    c(
      "John 14:27",
      "theme",
      "The peace Jesus gives is not the peace the world gives, which is why it can guard a heart in the middle of trouble.",
    ),
  ],
  "2 Timothy 2:15": [
    c(
      "2 Timothy 3:16-17",
      "theme",
      "Paul grounds the workman's confidence in Scripture itself: God-breathed and profitable for every part of the ministry.",
    ),
    c(
      "Hebrews 4:12",
      "theme",
      "The word handled rightly is living and active, discerning the thoughts and intentions of the heart.",
    ),
    c(
      "James 1:22",
      "theme",
      "James names the same danger from the other side: hearing the word without doing it is self-deception.",
    ),
  ],
  "1 Thessalonians 4:16-17": [
    c(
      "1 Corinthians 15:51-52",
      "parallel",
      "At the last trumpet the dead are raised incorruptible and the living are changed, the same moment Paul describes here.",
    ),
    c(
      "Daniel 7:13-14",
      "promise",
      "Daniel sees one like a son of man coming with the clouds and receiving everlasting dominion, the coming Paul describes.",
    ),
    c(
      "Matthew 24:30-31",
      "parallel",
      "Jesus says the Son of Man will come on the clouds with power and send His angels to gather the chosen.",
    ),
  ],
  "Philippians 3:20-21": [
    c(
      "1 Corinthians 15:43",
      "theme",
      "The body sown in dishonor and weakness is raised in glory and power, the transformation Paul says the Savior brings.",
    ),
    c(
      "Romans 8:23",
      "theme",
      "We groan waiting for adoption, the redemption of the body, which is exactly the change of our lowly body Paul awaits.",
    ),
    c(
      "1 John 3:2",
      "theme",
      "When He is revealed we will be like Him, for we will see Him just as He is.",
    ),
  ],
  "2 Peter 3:13": [
    c(
      "Isaiah 65:17",
      "promise",
      "God promises to create new heavens and a new earth where the former things are not remembered.",
    ),
    c(
      "Isaiah 66:22",
      "promise",
      "As the new heavens and new earth remain before Him, so the seed and name of His people will remain.",
    ),
    c(
      "Revelation 21:1",
      "theme",
      "John sees the new heaven and new earth with the first passed away, the hope Peter says we are looking for.",
    ),
  ],
  "John 15:26": [
    c(
      "John 14:26",
      "parallel",
      "Jesus promises the Counselor, the Holy Spirit, whom the Father will send in His name to teach and remind.",
    ),
    c(
      "John 16:13-14",
      "theme",
      "The Spirit of truth will guide into all truth and glorify the Son, which is the testimony Jesus describes here.",
    ),
    c(
      "Romans 8:16",
      "theme",
      "The Spirit testifies with our spirit that we are children of God, the inward side of His witness to Christ.",
    ),
  ],
  "Isaiah 44:6": [
    c(
      "Isaiah 48:12",
      "theme",
      "God says it again through the same prophet: I am He, I am the first, I also am the last.",
    ),
    c(
      "Revelation 1:17-18",
      "fulfilled",
      "The risen Christ takes the title as His own and adds that He was dead and is alive forever more.",
    ),
    c(
      "Deuteronomy 32:39",
      "theme",
      "Moses hears God say that there is no god with Him, no one who can deliver out of His hand.",
    ),
  ],
  "Acts 26:20": [
    c(
      "Matthew 3:8",
      "parallel",
      "John the Baptist demands fruit worthy of repentance, the same deeds Paul says should follow the turning.",
    ),
    c(
      "Acts 3:19",
      "theme",
      "Peter's own sermon calls for repentance and turning so that sins may be blotted out.",
    ),
    c(
      "Ezekiel 18:30",
      "theme",
      "God calls Israel to return and turn from all their transgressions so that iniquity will not be their ruin.",
    ),
  ],
  "Psalm 34:18": [
    c(
      "Psalm 51:17",
      "theme",
      "The sacrifice God wants is a broken spirit, and a broken and contrite heart He will not despise.",
    ),
    c(
      "Isaiah 57:15",
      "theme",
      "The high and lofty One who inhabits eternity also dwells with the contrite and humble in spirit.",
    ),
    c(
      "Matthew 5:4",
      "theme",
      "Jesus calls those who mourn blessed because they will be comforted, the nearness the psalmist celebrates.",
    ),
  ],
  "Luke 22:42": [
    c(
      "Matthew 26:39",
      "parallel",
      "Matthew records the same prayer in Gethsemane with the same surrender: not what I desire, but what you desire.",
    ),
    c(
      "Hebrews 5:7-8",
      "theme",
      "Jesus offered up prayers with strong crying and learned obedience through what He suffered, the scene Hebrews reads back into His prayer.",
    ),
    c(
      "John 6:38",
      "theme",
      "Jesus says He came down from heaven not to do His own will but the will of the One who sent Him.",
    ),
  ],
  "1 John 5:14": [
    c(
      "1 John 5:15",
      "parallel",
      "John draws the confidence out: if He listens, we know we have the petitions we asked of Him.",
    ),
    c(
      "Matthew 6:10",
      "theme",
      "The Lord's Prayer asks for God's will to be done, which is the condition John names for answered prayer.",
    ),
    c(
      "James 4:3",
      "contrast",
      "James explains the prayers that go unanswered: they ask with wrong motives, to spend on their own pleasures.",
    ),
  ],
  "Psalm 1:2": [
    c(
      "Joshua 1:8",
      "pattern",
      "Joshua is told to meditate on the book of the law day and night so that he may observe to do it.",
    ),
    c(
      "Psalm 119:97",
      "theme",
      "The same delight appears again: how I love your law, it is my meditation all day.",
    ),
    c(
      "2 Timothy 3:16-17",
      "theme",
      "Scripture is God-breathed and profitable for instruction, the ground of the delight the psalmist describes.",
    ),
  ],
  "2 Corinthians 5:7": [
    c(
      "Hebrews 11:1",
      "theme",
      "Faith is the assurance of things hoped for and the conviction of things not seen, which is how the walk by faith works.",
    ),
    c(
      "1 Peter 1:8-9",
      "theme",
      "Peter blesses those who have not seen Him and yet believe, receiving the outcome of their faith.",
    ),
    c(
      "Romans 8:24-25",
      "theme",
      "Hope that is seen is not hope, so we wait for what we do not see with patience.",
    ),
  ],
  "Romans 8:30": [
    c(
      "Romans 8:28-29",
      "parallel",
      "Paul has just said that all things work together for those called according to His purpose, foreknown and predestined to be conformed to His Son.",
    ),
    c(
      "Ephesians 1:4-5",
      "theme",
      "He chose us in Him before the foundation of the world and predestined us for adoption, the same golden chain from the other end.",
    ),
    c(
      "2 Thessalonians 2:13-14",
      "theme",
      "God chose them from the beginning for salvation and called them through the Good News to obtain the glory of Christ.",
    ),
  ],
  "2 Peter 1:20-21": [
    c(
      "2 Samuel 23:2",
      "theme",
      "David says the Spirit of Yahweh spoke by him and His word was on his tongue, the human mouth and divine origin together.",
    ),
    c(
      "Jeremiah 1:9",
      "pattern",
      "God touches Jeremiah's mouth and puts His words there, the calling that shows how prophecy comes to be.",
    ),
    c(
      "Numbers 12:6",
      "theme",
      "God says He makes Himself known to a prophet in a vision and speaks with him in a dream.",
    ),
  ],
  "Zephaniah 3:17": [
    c(
      "Isaiah 12:6",
      "theme",
      "Zion is told to shout because the Holy One of Israel is great in her midst, the presence Zephaniah celebrates.",
    ),
    c(
      "Zephaniah 3:15",
      "parallel",
      "Two verses earlier the same prophet announces that Yahweh the King of Israel is in your midst and the enemy is thrown out.",
    ),
    c(
      "Deuteronomy 30:9",
      "pattern",
      "God promises to rejoice over His people for good, the joy Zephaniah hears as singing.",
    ),
  ],
  "1 Peter 5:8-9": [
    c(
      "James 4:7",
      "parallel",
      "James gives the same counsel in two moves: submit to God, resist the devil, and he will flee from you.",
    ),
    c(
      "Luke 22:31",
      "theme",
      "Jesus tells Simon that Satan asked to sift him as wheat, the prowling adversary seen from the inside of a trial.",
    ),
    c(
      "2 Corinthians 2:11",
      "theme",
      "Paul says we are not ignorant of Satan's schemes, the watchfulness Peter demands.",
    ),
  ],
  "Matthew 28:20": [
    c(
      "Matthew 28:18-19",
      "parallel",
      "The promise closes a commission that opens with all authority in heaven and on earth and the command to make disciples of all nations.",
    ),
    c(
      "Exodus 3:12",
      "pattern",
      "God answers Moses' fear with the same assurance: certainly I will be with you.",
    ),
    c(
      "Hebrews 13:5",
      "promise",
      "God has said He will in no way leave His people nor forsake them, the promise Jesus speaks in His own name.",
    ),
  ],
  "Hebrews 9:28": [
    c(
      "Hebrews 9:26",
      "parallel",
      "Once at the end of the ages He has been revealed to put away sin by the sacrifice of Himself, which is why the second appearing carries no more offering.",
    ),
    c(
      "1 Thessalonians 4:16-17",
      "parallel",
      "The Lord descends with a shout and a trumpet and the dead in Christ rise first, the appearing Hebrews says the eager wait for.",
    ),
    c(
      "Titus 2:13",
      "theme",
      "Paul calls it the blessed hope, the appearing of the glory of our great God and Savior Jesus Christ.",
    ),
  ],
  "1 John 2:2": [
    c(
      "John 1:29",
      "theme",
      "John the Baptist names Jesus the Lamb of God who takes away the sin of the world, the scope John's letter echoes.",
    ),
    c(
      "Isaiah 53:6",
      "theme",
      "Yahweh laid on the servant the iniquity of us all, the sacrifice that reaches beyond Israel.",
    ),
    c(
      "Romans 3:25",
      "theme",
      "God put Him forward as an atoning sacrifice through faith in His blood, the same propitiation John names.",
    ),
  ],
  "2 Peter 3:9": [
    c(
      "Ezekiel 33:11",
      "theme",
      "God swears He has no pleasure in the death of the wicked but that they turn and live, the patience Peter explains.",
    ),
    c(
      "1 Timothy 2:4",
      "theme",
      "God desires all people to be saved and to come to full knowledge of the truth, the wish behind the delay.",
    ),
    c(
      "Romans 2:4",
      "theme",
      "The goodness and forbearance of God lead to repentance, which is what His slowness is for.",
    ),
  ],
  "Esther 4:14": [
    c(
      "Genesis 50:20",
      "pattern",
      "Joseph tells his brothers they meant evil while God meant it for good, the same hidden hand Mordecai trusts.",
    ),
    c(
      "Proverbs 21:1",
      "theme",
      "The king's heart is in Yahweh's hand like a watercourse, which is how a decree and a queen both serve His purpose.",
    ),
    c(
      "Romans 8:28",
      "theme",
      "All things work together for good for those who love God, the confidence behind relief from another place.",
    ),
  ],
  "John 3:3": [
    c(
      "John 3:5",
      "parallel",
      "Jesus restates it two verses later as being born of water and spirit, without which no one can enter the Kingdom.",
    ),
    c(
      "Ezekiel 36:26",
      "promise",
      "God promises a new heart and a new spirit, the birth from above that Nicodemus had not yet understood.",
    ),
    c(
      "1 Peter 1:3",
      "theme",
      "God in His great mercy caused us to be born again to a living hope through the resurrection of Jesus Christ.",
    ),
  ],
  "Hebrews 4:15-16": [
    c(
      "Hebrews 2:17",
      "parallel",
      "He was made like His brothers so that He might become a merciful and faithful high priest, the sympathy argued here.",
    ),
    c(
      "2 Corinthians 5:21",
      "theme",
      "He who knew no sin was made sin for us, the sinlessness that lets His sympathy be trusted.",
    ),
    c(
      "1 Corinthians 10:13",
      "theme",
      "God provides the way of escape in temptation, the help found at the throne of grace.",
    ),
  ],
  "Colossians 3:12-14": [
    c(
      "Galatians 5:22-23",
      "theme",
      "The compassion, kindness, and patience Paul lists are the fruit the Spirit grows rather than virtues we manufacture.",
    ),
    c(
      "Ephesians 4:32",
      "parallel",
      "Paul gives the same list with the same motive: be kind and tender hearted, forgiving as God in Christ forgave you.",
    ),
    c(
      "1 Peter 4:8",
      "theme",
      "Love above all things covers a multitude of sins, which is why Paul calls it the bond of perfection.",
    ),
  ],
  "Ephesians 1:5": [
    c(
      "Romans 8:15",
      "theme",
      "The Spirit of adoption is the One by whom we cry Abba, Father, the sonship predestined here.",
    ),
    c(
      "Galatians 4:4-5",
      "parallel",
      "God sent His Son so that we might receive the adoption of children, the same purpose Paul states in Ephesians.",
    ),
    c(
      "John 1:12",
      "theme",
      "To those who received Him He gave the right to become children of God, the adoption applied.",
    ),
  ],
  "Romans 4:5": [
    c(
      "Genesis 15:6",
      "quotes",
      "Abraham believed Yahweh and it was reckoned to him for righteousness, the verse Paul builds the whole argument on.",
    ),
    c(
      "Romans 3:24",
      "theme",
      "Justified freely by His grace through the redemption in Christ Jesus, the ground on which the ungodly are justified.",
    ),
    c(
      "Ephesians 2:8-9",
      "theme",
      "Saved by grace through faith, not of works, so that no one may boast, the same exclusion of earning.",
    ),
  ],
  "James 1:22": [
    c(
      "Matthew 7:24-25",
      "parallel",
      "Jesus likens the one who hears His words and does them to a man who built his house on rock.",
    ),
    c(
      "James 2:17",
      "theme",
      "James presses the same point to its conclusion: faith without works is dead in itself.",
    ),
    c(
      "Luke 6:46",
      "theme",
      "Jesus asks why His disciples call Him Lord and do not do what He says, the self-deception James warns against.",
    ),
  ],
  "1 Corinthians 12:27": [
    c(
      "Romans 12:5",
      "parallel",
      "Paul says the same in Romans: we who are many are one body in Christ and individually members of one another.",
    ),
    c(
      "Ephesians 4:15-16",
      "theme",
      "The body grows up into the head, Christ, as each part works in its measure, which is why the members matter.",
    ),
    c(
      "1 Corinthians 12:12",
      "theme",
      "As the body is one and has many members, so also is Christ, the image Paul applies directly to the church.",
    ),
  ],
  // ------------------------------------------------------------------
  // The Genesis arc studies (In the Beginning, The Fathers)
  // ------------------------------------------------------------------
  "Genesis 6:2": [
    c(
      "Job 1:6",
      "parallel",
      "The same phrase names the heavenly beings who present themselves before Yahweh in Job, which is why the oldest reading takes them to be angelic.",
    ),
    c(
      "Jude 1:6",
      "theme",
      "Jude speaks of angels who did not keep their first domain, the rebellion the New Testament places behind the days of Noah.",
    ),
  ],
  "Genesis 6:5": [
    c(
      "Genesis 8:21",
      "parallel",
      "After the flood God says in His heart that the imagination of man's heart is evil from his youth, the same diagnosis repeated after judgment.",
    ),
    c(
      "Jeremiah 17:9",
      "theme",
      "Jeremiah asks who can know the heart, because it is deceitful above all things and exceedingly corrupt.",
    ),
    c(
      "Mark 7:21-23",
      "theme",
      "Jesus traces evil thoughts, murders, and pride back to the heart, which is where Genesis 6 locates the corruption.",
    ),
  ],
  "Job 1:6": [
    c(
      "Zechariah 3:1",
      "parallel",
      "Zechariah sees Joshua the high priest standing before the angel of Yahweh with Satan at his right hand to accuse him.",
    ),
    c(
      "1 Kings 22:19",
      "theme",
      "Micaiah sees Yahweh sitting on His throne with all the army of heaven standing beside Him, the same court Job describes.",
    ),
  ],
  "2 Peter 2:4": [
    c(
      "Jude 1:6",
      "parallel",
      "Jude records the same tradition: the angels who sinned are kept in everlasting bonds under darkness for judgment.",
    ),
    c(
      "Genesis 6:2",
      "theme",
      "Peter reaches behind the flood to heavenly beings who overstepped their place, the rebellion Genesis 6 narrates.",
    ),
  ],
  "Jude 1:6": [
    c(
      "2 Peter 2:4",
      "parallel",
      "Peter says the same thing, that God did not spare angels when they sinned but cast them down to be reserved for judgment.",
    ),
    c(
      "Revelation 20:2",
      "theme",
      "The dragon, the old serpent who is the devil and Satan, is finally bound, the end of the rebellion that began before the flood.",
    ),
  ],
  "Genesis 14:18-20": [
    c(
      "Psalms 110:4",
      "promise",
      "A thousand years later Yahweh swears that the coming king will be a priest forever in the order of Melchizedek.",
    ),
    c(
      "Hebrews 7:3",
      "fulfilled",
      "Hebrews reads the silence of Genesis as a portrait: no father, no mother, no genealogy, made like the Son of God.",
    ),
    c(
      "Hebrews 7:25",
      "theme",
      "The priest with no recorded end points to the priest who lives forever and saves completely.",
    ),
  ],
  "Psalms 110:4": [
    c(
      "Hebrews 7:21",
      "quotes",
      "Hebrews quotes the oath to show that Jesus became a priest with a sworn guarantee, not by a temporary rule.",
    ),
    c(
      "Genesis 14:18-20",
      "theme",
      "The oath points back to the priest-king who blessed Abraham and received a tenth of everything.",
    ),
  ],
  "Hebrews 7:3": [
    c(
      "Psalms 110:4",
      "quotes",
      "The argument rests on the psalm's oath about an order of priesthood older than Levi.",
    ),
    c(
      "Genesis 14:18-20",
      "pattern",
      "Melchizedek appears without genealogy, the pattern Hebrews reads as a priesthood without end.",
    ),
    c(
      "Hebrews 7:25",
      "theme",
      "Because He remains a priest continually, He is able to save to the uttermost those who draw near through Him.",
    ),
  ],
  "Genesis 17:10-11": [
    c(
      "Romans 4:11",
      "theme",
      "Paul explains what the sign was for: a seal of the righteousness of the faith Abraham already had.",
    ),
    c(
      "Deuteronomy 30:6",
      "theme",
      "The outward sign pointed toward an inward one, the circumcision of the heart that God Himself would perform.",
    ),
    c(
      "Colossians 2:11",
      "fulfilled",
      "In Christ believers receive a circumcision not made with hands, the putting off of the body of the flesh.",
    ),
  ],
  "Romans 4:11": [
    c(
      "Genesis 15:6",
      "quotes",
      "Paul builds the argument on the verse where Abraham believed God and it was reckoned to him as righteousness.",
    ),
    c(
      "Genesis 17:10-11",
      "theme",
      "The sign came after the believing, which is why Paul can call it a seal rather than a cause.",
    ),
    c(
      "Romans 2:29",
      "theme",
      "Paul says the real circumcision is of the heart, in the spirit rather than the letter.",
    ),
  ],
  "Deuteronomy 30:6": [
    c(
      "Deuteronomy 10:16",
      "theme",
      "Israel is commanded to circumcise the foreskin of their heart, a demand they could not meet on their own.",
    ),
    c(
      "Romans 2:29",
      "theme",
      "Paul names the circumcision of the heart as the mark of the true Jew, whose praise is from God.",
    ),
    c(
      "Colossians 2:11",
      "fulfilled",
      "What Moses promised God would do is accomplished in Christ, the circumcision made without hands.",
    ),
    c(
      "Ezekiel 36:26",
      "parallel",
      "Ezekiel promises the same surgery from God's side: a new heart and a new spirit within His people.",
    ),
  ],
  "Colossians 2:11-12": [
    c(
      "Romans 6:4",
      "parallel",
      "Buried with Him in baptism and raised with Him, we walk in newness of life, the same death and resurrection Paul describes.",
    ),
    c(
      "Genesis 17:11",
      "fulfilled",
      "The token of the covenant in the flesh is answered by a cutting away that no hand performs.",
    ),
    c(
      "Deuteronomy 30:6",
      "theme",
      "God's promise to circumcise the heart is what the believer receives in Christ.",
    ),
  ],
  "Genesis 18:25": [
    c(
      "Deuteronomy 32:4",
      "theme",
      "Moses sings that the Rock's work is perfect and all His ways are just, the character Abraham appeals to.",
    ),
    c(
      "Romans 3:6",
      "theme",
      "Paul argues from the same premise: if God were unjust, how could He judge the world?",
    ),
    c(
      "Psalms 96:13",
      "theme",
      "The psalm announces that Yahweh comes to judge the earth with righteousness and the peoples with His truth.",
    ),
  ],
  "Genesis 19:24": [
    c(
      "Luke 17:29",
      "parallel",
      "Jesus recalls the day Lot left Sodom and fire and sulfur fell from the sky, and says the day of the Son of Man will be like it.",
    ),
    c(
      "2 Peter 2:6",
      "fulfilled",
      "Peter says the cities were turned to ashes as an example to those who would live ungodly.",
    ),
  ],
  "Genesis 19:29": [
    c(
      "2 Peter 2:7",
      "theme",
      "Peter names Lot righteous and distressed by the lawless life around him, and says God rescued him.",
    ),
    c(
      "Genesis 18:23",
      "parallel",
      "Abraham had interceded for the city, and the rescue of Lot is the answer to that prayer.",
    ),
  ],
  "2 Peter 2:9": [
    c(
      "Genesis 19:29",
      "pattern",
      "God remembered Abraham and brought Lot out of the overthrow, the deliverance Peter draws his lesson from.",
    ),
    c(
      "1 Corinthians 10:13",
      "theme",
      "Paul promises that God will not allow you to be tempted beyond what you are able, but will make a way of escape.",
    ),
  ],
  "Genesis 24:7": [
    c(
      "Exodus 23:20",
      "theme",
      "God promises to send an angel before Israel to keep them in the way, the same care the servant expects for his errand.",
    ),
    c(
      "Hebrews 1:14",
      "theme",
      "Angels are serving spirits sent out for the sake of those who will inherit salvation.",
    ),
  ],
  "Genesis 24:15": [
    c(
      "Isaiah 65:24",
      "theme",
      "God promises that before they call He will answer, and Rebekah arrives before the servant finishes speaking.",
    ),
    c(
      "Daniel 9:21",
      "pattern",
      "While Daniel was still speaking in prayer, Gabriel came to him, the same swift answer to a praying servant.",
    ),
  ],
  "Genesis 24:58": [
    c(
      "Ruth 1:16",
      "pattern",
      "Ruth answers with the same willingness, binding herself to Naomi's people and Naomi's God.",
    ),
    c(
      "Hebrews 11:8",
      "pattern",
      "Abraham went out not knowing where he was going, and Rebekah leaves for a land she has never seen.",
    ),
  ],
  "Genesis 24:67": [
    c(
      "Matthew 5:4",
      "theme",
      "Jesus calls those who mourn blessed because they will be comforted, which is what Isaac receives in Rebekah.",
    ),
    c(
      "Psalms 34:18",
      "theme",
      "Yahweh is near to those who have a broken heart and saves those who have a crushed spirit.",
    ),
  ],
  "Genesis 25:33-34": [
    c(
      "Hebrews 12:16",
      "quotes",
      "Hebrews names Esau a profane person who sold his birthright for one meal, pointing straight at this exchange.",
    ),
    c(
      "Genesis 27:36",
      "parallel",
      "Esau's own summary of his life: he took away my birthright, and now he has taken away my blessing.",
    ),
  ],
  "Genesis 27:34": [
    c(
      "Hebrews 12:17",
      "quotes",
      "Hebrews says Esau afterward sought the blessing with tears and found no place for a change of mind.",
    ),
    c(
      "Matthew 26:75",
      "contrast",
      "Peter also wept bitterly after denying Jesus, but his tears led to repentance and restoration rather than loss.",
    ),
  ],
  "Hebrews 12:16-17": [
    c(
      "Genesis 25:33-34",
      "quotes",
      "The warning points back at the sale: Esau swore the oath and sold his birthright for a meal.",
    ),
    c(
      "Hebrews 12:15",
      "parallel",
      "The same paragraph warns of a root of bitterness springing up, the soil in which Esau's contempt grew.",
    ),
  ],
  "Romans 9:12": [
    c(
      "Genesis 25:23",
      "quotes",
      "Paul quotes the oracle given before the twins were born: the elder will serve the younger.",
    ),
    c(
      "Malachi 1:3",
      "theme",
      "Malachi carries the same word forward: Jacob I loved, but Esau I hated.",
    ),
  ],
  "Genesis 39:2": [
    c(
      "Genesis 26:28",
      "pattern",
      "Abimelech tells Isaac that he saw plainly Yahweh was with him, the same visible presence that prospered Joseph.",
    ),
    c(
      "Acts 7:9",
      "theme",
      "Stephen tells the story and reaches the same conclusion: men sold Joseph, but God was with him.",
    ),
  ],
  "Genesis 41:16": [
    c(
      "Daniel 2:28",
      "pattern",
      "Daniel stands before a king with the same answer: there is a God in heaven who reveals secrets.",
    ),
    c(
      "Genesis 40:8",
      "parallel",
      "Joseph has already said it in the prison, that interpretations belong to God.",
    ),
    c(
      "Genesis 41:38",
      "theme",
      "Pharaoh recognizes what Joseph refused to claim for himself, a man in whom is the Spirit of God.",
    ),
  ],
  "Psalms 105:19": [
    c(
      "Genesis 45:7",
      "theme",
      "Joseph tells his brothers that God sent him ahead to preserve a remnant and save them alive.",
    ),
    c(
      "Acts 7:10",
      "fulfilled",
      "Stephen says God delivered Joseph out of all his afflictions and gave him favor before Pharaoh.",
    ),
  ],
  // ------------------------------------------------------------------
  // Prophets & Exile: Elijah, Isaiah, Ezekiel, and Daniel
  // ------------------------------------------------------------------
  "1 Kings 19:4": [
    c(
      "Jonah 4:3",
      "parallel",
      "Jonah asks God to take his life too, a prophet at the end of himself right after a great work.",
    ),
    c(
      "Numbers 11:14-15",
      "pattern",
      "Moses tells God the burden is too heavy for him and asks to die, so the exhaustion of leaders is an old story.",
    ),
    c(
      "Psalms 42:5",
      "theme",
      "The psalm speaks to the same despair and answers it by addressing the soul with hope in God.",
    ),
  ],
  "1 Kings 19:12": [
    c(
      "Job 26:14",
      "theme",
      "Job says these are only the outskirts of His ways and that we hear but a small whisper of Him.",
    ),
    c(
      "Isaiah 30:21",
      "theme",
      "Isaiah promises a voice behind you saying this is the way, walk in it, the guidance the whisper gives.",
    ),
    c(
      "Exodus 34:6",
      "theme",
      "At this same mountain God proclaimed His name to Moses as merciful and gracious, slow to anger.",
    ),
  ],
  "1 Kings 19:18": [
    c(
      "Romans 11:4",
      "quotes",
      "Paul quotes this verse almost word for word to prove that God has not rejected His people.",
    ),
    c(
      "Romans 11:5",
      "theme",
      "The seven thousand become Paul's model of a remnant chosen by grace rather than by works.",
    ),
  ],
  "Romans 11:4": [
    c(
      "1 Kings 19:18",
      "quotes",
      "The answer God gave Elijah at Horeb is the text Paul builds his whole argument on.",
    ),
    c(
      "Romans 9:27",
      "theme",
      "Isaiah also says that though Israel be as the sand of the sea, it is the remnant who will be saved.",
    ),
  ],
  "Isaiah 6:3": [
    c(
      "Revelation 4:8",
      "parallel",
      "The living creatures around the throne never rest from saying the same threefold holy.",
    ),
    c(
      "John 12:41",
      "fulfilled",
      "John says Isaiah saw His glory, so the throne and the song belong to Christ.",
    ),
  ],
  "Isaiah 6:5": [
    c(
      "Luke 5:8",
      "pattern",
      "Peter falls at Jesus' knees with the same confession after the catch of fish, asking Him to depart from a sinful man.",
    ),
    c(
      "Job 42:5-6",
      "pattern",
      "Job says he had heard of God by the hearing of the ear but now his eye sees Him, and he repents in dust and ashes.",
    ),
  ],
  "Isaiah 6:7": [
    c(
      "Hebrews 9:14",
      "theme",
      "The coal is taken from the altar, and Hebrews names the blood of Christ as what cleanses the conscience from dead works.",
    ),
    c(
      "1 John 1:9",
      "theme",
      "God is faithful and righteous to forgive us and cleanse us, the promise the coal enacts for Isaiah.",
    ),
  ],
  "Isaiah 6:8": [
    c(
      "Genesis 22:1",
      "pattern",
      "Abraham answers God with the same words, Here I am, when he is called to the hardest test of his life.",
    ),
    c(
      "Matthew 4:19-20",
      "pattern",
      "Jesus says come after me, and the disciples immediately leave their nets and follow, the same readiness Isaiah shows.",
    ),
  ],
  "John 12:41": [
    c(
      "Isaiah 6:1-3",
      "fulfilled",
      "The throne vision of Isaiah 6 was a vision of Christ, which is why the seraphim's song is His.",
    ),
    c(
      "John 12:38",
      "parallel",
      "John sets the quotation from Isaiah 53:1 right beside the comment, tying the throne to the suffering servant.",
    ),
  ],
  "Isaiah 53:7": [
    c(
      "Acts 8:32",
      "quotes",
      "The Ethiopian official was reading this very verse when he asked the prophet meant himself or someone else.",
    ),
    c(
      "John 19:9",
      "theme",
      "Jesus gives Pilate no answer, the silence of the servant before his accusers.",
    ),
    c(
      "Matthew 27:12-14",
      "fulfilled",
      "Matthew records that Jesus answered the accusations with nothing, to the governor's great astonishment.",
    ),
  ],
  "Isaiah 53:11": [
    c(
      "Romans 5:19",
      "theme",
      "Through the obedience of the one, many will be made righteous, which is Isaiah's servant justifying many.",
    ),
    c(
      "2 Corinthians 5:21",
      "theme",
      "God made the sinless One to be sin for us so that in Him we might become the righteousness of God.",
    ),
  ],
  "Acts 8:35": [
    c(
      "Isaiah 53:7-8",
      "quotes",
      "The passage Philip began from describes a sheep led to the slaughter and silent before its shearers.",
    ),
    c(
      "Luke 24:27",
      "parallel",
      "Jesus did the same on the Emmaus road, beginning from Moses and all the prophets and explaining the things concerning Himself.",
    ),
  ],
  "1 Peter 2:24": [
    c(
      "Isaiah 53:5",
      "quotes",
      "Peter is quoting the servant song: by his wounds you were healed.",
    ),
    c(
      "Isaiah 53:6",
      "quotes",
      "The shepherd who bore our sins is the one Isaiah said would carry the iniquity of us all.",
    ),
  ],
  "Ezekiel 37:3": [
    c(
      "Genesis 2:7",
      "pattern",
      "Life began the same way in Genesis, with God breathing into dust, so the answer to the question belongs to God alone.",
    ),
    c(
      "John 5:28",
      "theme",
      "Jesus says the hour is coming when all who are in the tombs will hear His voice, the question answered at the last day.",
    ),
  ],
  "Ezekiel 37:5": [
    c(
      "John 3:8",
      "theme",
      "Jesus compares the Spirit to wind that blows where it wants, the breath Ezekiel is told to prophesy.",
    ),
    c(
      "Ezekiel 36:27",
      "parallel",
      "The promise in the previous chapter says God will put His Spirit within them and cause them to walk in His statutes.",
    ),
  ],
  "Ezekiel 37:14": [
    c(
      "Romans 8:11",
      "fulfilled",
      "The Spirit who raised Jesus from the dead will give life to mortal bodies, the promise Ezekiel saw in the valley.",
    ),
    c(
      "Ezekiel 36:27",
      "parallel",
      "God promises to put His Spirit within His people, the gift that turns a valley of bones into a living nation.",
    ),
    c(
      "Joel 2:28-29",
      "theme",
      "Joel promises that God will pour out His Spirit on all flesh, the same outpouring on servants and handmaids.",
    ),
  ],
  "Ezekiel 37:24": [
    c(
      "John 10:16",
      "fulfilled",
      "Jesus speaks of one flock with one shepherd, the single shepherd Ezekiel promised.",
    ),
    c(
      "Ezekiel 34:23-24",
      "parallel",
      "God promises one shepherd over them, His servant David, and promises to be their God.",
    ),
    c(
      "Revelation 7:17",
      "theme",
      "The Lamb in the midst of the throne shepherds His people and leads them to springs of living water.",
    ),
  ],
  "John 5:28": [
    c(
      "Ezekiel 37:12",
      "fulfilled",
      "God promised to open graves and bring His people up, and Jesus says the hour is coming when He will do exactly that.",
    ),
    c(
      "1 Thessalonians 4:16",
      "parallel",
      "The Lord will descend with a shout and the dead in Christ will rise first.",
    ),
  ],
  "Daniel 3:17-18": [
    c(
      "Matthew 10:28",
      "theme",
      "Jesus tells His disciples not to fear those who kill the body, the fear these three had already settled in advance.",
    ),
    c(
      "Acts 5:29",
      "theme",
      "Peter and the apostles answer the council the same way: we must obey God rather than men.",
    ),
  ],
  "Daniel 3:25": [
    c(
      "Isaiah 43:2",
      "promise",
      "God promises that when you walk through the fire you will not be burned, and the promise is kept in this furnace.",
    ),
    c(
      "Daniel 6:22",
      "parallel",
      "In the next deliverance God again sends His angel, this time to shut the mouths of the lions.",
    ),
  ],
  "Daniel 3:27": [
    c(
      "1 Peter 1:7",
      "theme",
      "Peter says the proof of faith tested by fire is more precious than gold, which is what the furnace demonstrated.",
    ),
    c(
      "Hebrews 11:34",
      "parallel",
      "Hebrews lists those who quenched the power of fire among the exploits of faith.",
    ),
  ],
  "Hebrews 11:34": [
    c(
      "Daniel 3:27",
      "quotes",
      "The catalogue is pointing at the furnace, where the fire had no power on their bodies and not a hair was singed.",
    ),
    c(
      "Isaiah 43:2",
      "promise",
      "The promise that flame will not scorch those who pass through it is the faith Hebrews is describing.",
    ),
  ],
  "Daniel 6:10": [
    c(
      "Psalms 55:17",
      "theme",
      "The psalmist prays evening, morning, and at noon, the same rhythm of set prayer Daniel kept.",
    ),
    c(
      "Acts 10:9",
      "pattern",
      "Peter goes up on the housetop to pray at about noon, the same habit of fixed hours.",
    ),
  ],
  "Daniel 6:22": [
    c(
      "Hebrews 11:33",
      "quotes",
      "Hebrews names this faith among those who stopped the mouths of lions.",
    ),
    c(
      "Acts 12:7",
      "parallel",
      "An angel of the Lord wakes Peter in prison and his chains fall off, the same angelic rescue.",
    ),
    c(
      "Psalms 91:11-12",
      "theme",
      "God commands His angels to guard His people in all their ways.",
    ),
  ],
  "Daniel 6:23": [
    c(
      "Hebrews 11:33",
      "quotes",
      "The reason given is that he had trusted in his God, which is how Hebrews files the deliverance under faith.",
    ),
    c(
      "Psalms 91:11-12",
      "theme",
      "The promise of angelic guard is what Daniel experienced in the den.",
    ),
  ],
  "Hebrews 11:33": [
    c(
      "Daniel 6:22",
      "quotes",
      "Daniel told the king that God sent His angel and shut the mouths of the lions, the deliverance Hebrews summarizes.",
    ),
    c(
      "1 Samuel 17:34-37",
      "pattern",
      "David killed the lion and the bear and trusted God to deliver him again, courage under the same promise.",
    ),
  ],
  // ------------------------------------------------------------------
  // Exodus & Covenant: the calf, the wilderness, and Deuteronomy
  // ------------------------------------------------------------------
  "Exodus 32:4": [
    c(
      "Psalms 106:20",
      "quotes",
      "The psalmist describes the same exchange: they exchanged their glory for the image of a bull that eats grass.",
    ),
    c(
      "Romans 1:23",
      "theme",
      "Paul's charge against the nations is the same move, trading the glory of the incorruptible God for the likeness of an image.",
    ),
    c(
      "1 Corinthians 10:7",
      "quotes",
      "Paul quotes the feast that followed the calf: the people sat down to eat and drink, and rose up to play.",
    ),
  ],
  "Exodus 32:14": [
    c(
      "Jonah 3:10",
      "parallel",
      "When Nineveh turns, God relents of the disaster He said He would do, the same mercy Moses appeals to here.",
    ),
    c(
      "Numbers 23:19",
      "contrast",
      "Balaam says God is not a man that He should repent, which is why what changes here is a threatened judgment withdrawn, not God's character.",
    ),
  ],
  "Exodus 32:32": [
    c(
      "Romans 9:3",
      "parallel",
      "Paul says he could wish himself accursed from Christ for the sake of his brothers, the same self-offering heart.",
    ),
    c(
      "Isaiah 53:12",
      "fulfilled",
      "The servant makes intercession for the transgressors and bears the sin of many, which is what Moses offers to do and cannot.",
    ),
  ],
  "Exodus 34:6": [
    c(
      "Psalms 103:8",
      "quotes",
      "The psalm repeats the formula: Yahweh is merciful and gracious, slow to anger, and abundant in loving kindness.",
    ),
    c(
      "Joel 2:13",
      "quotes",
      "Joel calls Israel to tear their hearts rather than their garments, appealing to this same self-description.",
    ),
    c(
      "Jonah 4:2",
      "quotes",
      "Jonah complains that he knew God was gracious and merciful, slow to anger, which is this verse on a prophet's lips.",
    ),
  ],
  "1 Corinthians 10:14": [
    c(
      "1 John 5:21",
      "theme",
      "John ends his letter with the same short command: little children, keep yourselves from idols.",
    ),
    c(
      "Colossians 3:5",
      "theme",
      "Paul names covetousness as idolatry, showing how far the command reaches beyond carved images.",
    ),
  ],
  "Numbers 13:30": [
    c(
      "Joshua 14:8",
      "parallel",
      "Forty-five years later Caleb still says he wholly followed Yahweh his God, the same confidence he showed at Kadesh.",
    ),
    c(
      "Romans 8:31",
      "theme",
      "If God is for us, who can be against us, which is the arithmetic Caleb uses against the giants.",
    ),
  ],
  "Numbers 14:9": [
    c(
      "Deuteronomy 1:29-30",
      "parallel",
      "Moses reminds the next generation not to dread, because Yahweh your God who goes before you will fight for you.",
    ),
    c(
      "2 Chronicles 20:15",
      "theme",
      "Jehoshaphat is told the same thing before a greater army: do not be afraid, for the battle is not yours but God's.",
    ),
  ],
  "Numbers 14:24": [
    c(
      "Joshua 14:12",
      "fulfilled",
      "Caleb asks for the hill country where the Anakim were, still trusting the promise after forty-five years.",
    ),
    c(
      "Joshua 14:8",
      "quotes",
      "Caleb's own account is that his brothers made the people's heart melt, but he wholly followed Yahweh his God.",
    ),
  ],
  "Psalms 95:8": [
    c(
      "Hebrews 3:15",
      "quotes",
      "Hebrews quotes this verse word for word and applies it to the church's today.",
    ),
    c(
      "Exodus 17:7",
      "theme",
      "Meribah and Massah are named in the wilderness, where Israel tested Yahweh by asking whether He was among them.",
    ),
  ],
  "Hebrews 3:12": [
    c(
      "Hebrews 3:19",
      "parallel",
      "The chapter ends with the diagnosis repeated: they were not able to enter in because of unbelief.",
    ),
    c(
      "1 Corinthians 10:12",
      "theme",
      "Paul draws the same warning from the same history: let him who thinks he stands be careful that he does not fall.",
    ),
  ],
  "Deuteronomy 8:2-3": [
    c(
      "Matthew 4:4",
      "quotes",
      "Jesus answers the wilderness temptation with this verse: man does not live by bread alone.",
    ),
    c(
      "Exodus 16:4",
      "parallel",
      "God states the manna's purpose at the start, that He may test whether they will walk in His law.",
    ),
  ],
  "Exodus 16:4": [
    c(
      "Deuteronomy 8:3",
      "quotes",
      "Moses later explains the test: God humbled them and allowed them to be hungry, then fed them with manna.",
    ),
    c(
      "Psalms 78:24",
      "quotes",
      "The psalm remembers it as God raining down manna on them and giving them food from the sky.",
    ),
  ],
  "Deuteronomy 8:18": [
    c(
      "Deuteronomy 8:17",
      "contrast",
      "The verse just before names the lie this answers: my power and the might of my hand has gotten me this wealth.",
    ),
    c(
      "1 Chronicles 29:12",
      "theme",
      "David prays the same truth: riches and honor come from you, and it is in your hand to make great.",
    ),
  ],
  "John 6:35": [
    c(
      "Exodus 16:15",
      "fulfilled",
      "Moses told Israel the manna was the bread Yahweh had given them, and Jesus says He is the bread of life.",
    ),
    c(
      "Isaiah 55:1",
      "theme",
      "Isaiah invites everyone who thirsts to come and buy and eat without money, the same free invitation.",
    ),
  ],
  "Deuteronomy 30:14": [
    c(
      "Romans 10:8",
      "quotes",
      "Paul quotes this sentence and applies it to the word of faith he preaches.",
    ),
    c(
      "Psalms 119:11",
      "theme",
      "The psalmist hides God's word in his heart, which is the near word Moses describes.",
    ),
  ],
  "Deuteronomy 30:19": [
    c(
      "Joshua 24:15",
      "parallel",
      "Joshua sets the same choice before Israel at Shechem: choose this day whom you will serve.",
    ),
    c(
      "Jeremiah 21:8",
      "quotes",
      "Jeremiah gives the same two ways to the city: I set before you the way of life and the way of death.",
    ),
  ],
  "Romans 10:9": [
    c(
      "Deuteronomy 30:14",
      "quotes",
      "Paul's word of faith is Moses' near word, now with the name of Jesus in the mouth and heart.",
    ),
    c(
      "Philippians 2:11",
      "theme",
      "Every tongue will confess that Jesus Christ is Lord, which is the confession Paul says saves.",
    ),
    c(
      "Matthew 10:32",
      "theme",
      "Jesus promises to confess before His Father everyone who confesses Him before men.",
    ),
  ],

  // ------------------------------------------------------------------
  // Ecumenical: what is essential, and what is not
  // ------------------------------------------------------------------
  "Galatians 1:8": [
    c(
      "1 Corinthians 15:3-4",
      "parallel",
      "The good news Paul refuses to see altered is exactly this: Christ died for our sins and was raised the third day.",
    ),
    c(
      "Acts 15:28",
      "parallel",
      "The assembly in Jerusalem refused to add to what was necessary; Paul refuses to let anything be added to the message he preached.",
    ),
    c(
      "2 John 1:10-11",
      "theme",
      "John gives the same instruction in miniature: do not welcome the teacher who brings a different teaching.",
    ),
  ],
  "Acts 15:28": [
    c(
      "Acts 15:10",
      "theme",
      "The yoke the fathers could not bear is not to be laid on disciples: the assembly names a short list and calls the rest no greater burden.",
    ),
    c(
      "1 Timothy 1:3",
      "parallel",
      "Paul tells Timothy to command certain men not to teach a different doctrine: the category of the necessary did not end at Jerusalem.",
    ),
    c(
      "Revelation 2:6",
      "parallel",
      "The risen Christ commends a church for hating a teaching, which is the same instinct the apostles showed here.",
    ),
  ],
  "Romans 14:4": [
    c(
      "Philippians 3:15",
      "parallel",
      "Where believers genuinely differ, Paul leaves room for God to reveal what is still hidden rather than forcing the question.",
    ),
    c(
      "1 Corinthians 8:2",
      "theme",
      "None of us yet knows as we ought; it is the Lord, not our grasp of every question, who holds His servant up.",
    ),
    c(
      "1 Corinthians 3:15",
      "theme",
      "God's power to make a servant stand is the same confidence Paul has that the man whose work burns is still saved.",
    ),
  ],
  "1 Corinthians 3:15": [
    c(
      "1 Corinthians 3:11",
      "theme",
      "The fire tests what was built on the foundation; the foundation itself, which is Jesus Christ, is never what burns.",
    ),
    c(
      "Matthew 7:24-25",
      "contrast",
      "Jesus tests the house by the storm, and Paul tests the building by fire: both ask what was actually built, not how loudly it was claimed.",
    ),
    c(
      "Philippians 1:6",
      "promise",
      "The work God began He will complete, which is why a badly built life can still be pulled through the fire.",
    ),
  ],
  "1 John 4:2": [
    c(
      "John 1:14",
      "fulfilled",
      "The confession that Jesus Christ has come in the flesh is the confession that the Word became flesh and lived among us.",
    ),
    c(
      "2 John 1:7",
      "parallel",
      "The same test appears in the second letter: the deceiver is the one who refuses to confess that Jesus Christ came in the flesh.",
    ),
    c(
      "Colossians 2:9",
      "theme",
      "To deny the flesh is to deny the place where the fullness of deity was pleased to dwell bodily.",
    ),
  ],
  "Matthew 7:22-23": [
    c(
      "1 Corinthians 13:2",
      "theme",
      "Prophesying, knowledge, and mountain-moving faith are nothing without love; accuracy in His name is not the same as knowing Him.",
    ),
    c(
      "James 2:19",
      "parallel",
      "Accurate belief about God is not saving trust in God; even the demons have the former.",
    ),
    c(
      "1 John 2:23",
      "theme",
      "Whoever denies the Son does not have the Father either: the person you are trusting and the words you confess cannot be separated.",
    ),
  ],
  "Philippians 3:15": [
    c(
      "1 Corinthians 13:12",
      "theme",
      "Now we know in part and see dimly; Paul's peace about the gaps is that God will finish the revealing.",
    ),
    c(
      "1 Corinthians 8:2",
      "parallel",
      "Anyone who thinks he knows anything does not yet know as he ought; the remedy is humility, not indifference.",
    ),
    c(
      "John 16:13",
      "promise",
      "The Spirit of truth was promised to guide into all truth, which is why a partially wrong believer can be led further.",
    ),
  ],

  // ------------------------------------------------------------------
  // The Life of Jesus: promises fulfilled and the King who serves
  // ------------------------------------------------------------------
  "Genesis 1:1": [
    c(
      "John 1:1",
      "theme",
      "John deliberately opens with the same words as Genesis, placing the Word already present when the heavens and the earth were made.",
    ),
  ],
  "Micah 5:2": [
    c(
      "Matthew 2:6",
      "fulfilled",
      "The chief priests answer Herod by quoting this verse, locating the Messiah in little Bethlehem.",
    ),
    c(
      "John 7:42",
      "theme",
      "The crowd reasons that the Christ must come from Bethlehem, David's village, and the answer is that He did.",
    ),
  ],
  "Matthew 1:23": [
    c(
      "Isaiah 7:14",
      "fulfilled",
      "Matthew reads Isaiah's sign of the virgin's son as fulfilled in Jesus, whose name Immanuel means God with us.",
    ),
  ],
  "Matthew 3:17": [
    c(
      "Psalms 2:7",
      "quotes",
      "The Father's declaration at the Jordan echoes the royal psalm of the anointed Son.",
    ),
    c(
      "Isaiah 42:1",
      "quotes",
      "The same voice names the chosen Servant on whom the Spirit rests, joining King and Servant in one Person.",
    ),
  ],
  "Matthew 16:16": [
    c(
      "John 6:69",
      "parallel",
      "Peter makes the same confession in John: that Jesus is the Christ, the Son of the living God.",
    ),
    c(
      "Matthew 14:33",
      "parallel",
      "Those in the boat had already worshiped Him as the Son of God, the confession Peter now puts into words.",
    ),
  ],
  "Matthew 17:5": [
    c(
      "2 Peter 1:17",
      "parallel",
      "Peter records the same voice from the Majestic Glory that he heard on the holy mountain.",
    ),
    c(
      "Deuteronomy 18:15",
      "fulfilled",
      "The command to listen to the beloved Son answers Moses' promise of a prophet like himself.",
    ),
  ],
  "Matthew 21:5": [
    c(
      "Zechariah 9:9",
      "fulfilled",
      "The humble King on a donkey arrives exactly as Zechariah foretold, righteous and bringing salvation.",
    ),
  ],
  "Matthew 26:28": [
    c(
      "Exodus 24:8",
      "pattern",
      "The blood of the covenant at Sinai, sprinkled on the people, is taken up and surpassed in the cup of the new covenant.",
    ),
    c(
      "Jeremiah 31:31",
      "fulfilled",
      "The new covenant Jeremiah promised, written on hearts and forgiving sin, is sealed in the blood of Jesus.",
    ),
  ],
  "Matthew 28:6": [
    c(
      "Psalms 16:10",
      "fulfilled",
      "The psalm that would not let the Holy One see decay is answered by the empty tomb.",
    ),
  ],
  "Luke 19:10": [
    c(
      "Ezekiel 34:16",
      "theme",
      "God promised to seek the lost sheep Himself, and in the Son of Man He comes to do it.",
    ),
    c(
      "Luke 15:4",
      "parallel",
      "The shepherd who leaves the ninety-nine to find the one is the Son of Man seeking the lost.",
    ),
  ],
  "Luke 22:19": [
    c(
      "Exodus 12:14",
      "pattern",
      "The Passover was to be remembered through all generations, and the bread now says do this in memory of me.",
    ),
    c(
      "1 Corinthians 11:24",
      "parallel",
      "Paul hands on the same words and the same command, making the Supper the church's ongoing remembrance.",
    ),
  ],
  "John 13:14": [
    c(
      "Luke 22:27",
      "parallel",
      "Jesus names Himself the one who serves, and then acts it out with a towel and a basin.",
    ),
    c(
      "Philippians 2:5",
      "theme",
      "The mind of Christ that counts others greater is the mind the foot washing commands.",
    ),
  ],
  // how-did-judas-die: the two accounts, the blood money, and the betrayer in prophecy
  "Matthew 27:3": [
    c(
      "Matthew 26:15",
      "theme",
      "The silver Judas now throws down is the very price he had agreed to take for Jesus.",
    ),
    c(
      "2 Corinthians 7:10",
      "contrast",
      "Paul distinguishes a sorrow that leads to repentance from the sorrow of the world that produces death, and Judas shows the second.",
    ),
  ],
  "Matthew 27:5": [
    c(
      "Acts 1:18",
      "parallel",
      "Luke tells the same death from another angle: after the hanging the body fell and burst open.",
    ),
    c(
      "2 Samuel 17:23",
      "pattern",
      "Ahithophel, the counselor who betrayed David, also hanged himself when his counsel failed.",
    ),
    c(
      "Deuteronomy 21:23",
      "contrast",
      "The law calls the one hanged on a tree accursed, and the apostles apply that text to the cross of Jesus, never to Judas.",
    ),
    c(
      "Galatians 3:13",
      "contrast",
      "Christ bore the curse a hanged man's death displays, the curse Judas' death could not remove.",
    ),
    c(
      "Acts 5:30",
      "contrast",
      "The tree in the apostles' preaching is where Jesus was hanged, not where Judas died.",
    ),
  ],
  "Matthew 27:7": [
    c(
      "Zechariah 11:13",
      "fulfilled",
      "The blood money was spent on a potter's field, echoing the silver the prophet threw to the potter in Yahweh's house.",
    ),
    c(
      "Jeremiah 19:11",
      "theme",
      "The potter's house and the burial ground are Jeremiah's: he spoke of graves in the valley until there was no place left to bury.",
    ),
    c(
      "Jeremiah 32:6-9",
      "contrast",
      "Jeremiah bought a field as a sign of hope and return, the opposite of the field bought with blood money.",
    ),
  ],
  "Matthew 27:8": [
    c(
      "Acts 1:19",
      "parallel",
      "Both writers report the same nickname rising in Jerusalem, the field of blood, Akeldama in the local tongue.",
    ),
  ],
  "Matthew 27:9": [
    c(
      "Zechariah 11:12-13",
      "fulfilled",
      "Matthew quotes the words about thirty pieces of silver and the potter while naming Jeremiah, the prophet of the potter's house.",
    ),
  ],
  "Acts 1:16": [
    c(
      "Psalms 41:9",
      "theme",
      "David's psalm of the trusted friend who ate bread and lifted his heel describes the guide who led them to Jesus.",
    ),
    c(
      "John 13:18",
      "parallel",
      "Jesus applied that same psalm to Judas at the table, before the betrayal.",
    ),
  ],
  "Acts 1:18": [
    c(
      "Matthew 27:5",
      "parallel",
      "Matthew records the hanging and Luke records the fall and the bursting, two parts of one death.",
    ),
    c(
      "Matthew 27:7",
      "parallel",
      "The field Luke says Judas obtained was the one the priests bought with his returned silver.",
    ),
  ],
  "Acts 1:20": [
    c(
      "Psalms 69:25",
      "quotes",
      "Peter quotes David's prayer that the dwelling of the betrayer be left desolate.",
    ),
    c(
      "Psalms 109:8",
      "quotes",
      "The psalm that asks for the betrayer's days to be few and for another to take his office.",
    ),
  ],
  "John 13:27": [
    c(
      "Luke 22:3",
      "parallel",
      "Luke also says that Satan entered Judas before he went to the chief priests.",
    ),
  ],
  "Zechariah 11:12": [
    c(
      "Matthew 26:15",
      "fulfilled",
      "The shepherd whose wage was thirty pieces of silver foreshadows the exact price paid for Jesus.",
    ),
  ],
  "Matthew 26:15": [
    c(
      "Mark 14:11",
      "parallel",
      "Mark also records the chief priests promising Judas money for the betrayal.",
    ),
    c(
      "Luke 22:5",
      "parallel",
      "Luke says they were glad and agreed to give him money.",
    ),
    c(
      "Exodus 21:32",
      "theme",
      "Thirty shekels was the price of a slave, the sum the leaders set on the Son of God.",
    ),
    c(
      "Zechariah 11:12",
      "fulfilled",
      "The shepherd's wage of thirty pieces of silver becomes the exact price of the betrayal.",
    ),
  ],
  "Mark 14:10": [
    c(
      "Matthew 26:14",
      "parallel",
      "Matthew records the same approach to the chief priests.",
    ),
    c(
      "Luke 22:3",
      "parallel",
      "Luke adds that Satan entered Judas before he went.",
    ),
    c(
      "John 13:2",
      "parallel",
      "John says the devil had already put the betrayal into his heart.",
    ),
  ],
  "Luke 22:3": [
    c(
      "John 13:27",
      "parallel",
      "John also says Satan entered Judas, at the table, before he went out into the night.",
    ),
    c(
      "Matthew 26:14",
      "parallel",
      "Matthew records the same turn to the chief priests.",
    ),
  ],

  // ------------------------------------------------------------------
  // Coming late: the eleventh hour, the thief, and the years restored
  // ------------------------------------------------------------------
  "Matthew 20:16": [
    c(
      "Matthew 19:30",
      "parallel",
      "Jesus says it twice, once as a sentence and once as the parable's point: many who are first will be last, and the last first.",
    ),
    c(
      "Luke 13:30",
      "parallel",
      "Luke puts the same saying at the door of the kingdom, where people come from every direction and sit down while some who thought they were first are outside.",
    ),
  ],
  "1 Corinthians 15:8": [
    c(
      "1 Timothy 1:15",
      "parallel",
      "In one letter Paul is the child born at the wrong time, in another the chief of sinners, and neither title kept him out.",
    ),
    c(
      "Acts 9:1-6",
      "parallel",
      "The appearance that made him an apostle found him mid-persecution, years after the resurrection, with nothing prepared and nothing earned.",
    ),
  ],
  "1 Timothy 1:15": [
    c(
      "1 Corinthians 15:8",
      "parallel",
      "Paul says the same thing two ways: the chief of sinners, and the child born at the wrong time.",
    ),
    c(
      "Luke 5:32",
      "parallel",
      "Jesus stated the rule Paul is applying to himself: He came to call sinners, not the righteous, to repentance.",
    ),
  ],
  "2 Chronicles 33:13": [
    c(
      "1 Timothy 1:16",
      "parallel",
      "Manasseh has the shape of the case Paul says he was: the worst record in the line, one prayer in chains, and a God who was entreated by him.",
    ),
    c(
      "Luke 23:43",
      "parallel",
      "A king taken in chains and a criminal on a cross both asked at the end of everything, and both were answered.",
    ),
  ],
  "1 Timothy 1:16": [
    c(
      "1 Corinthians 15:10",
      "theme",
      "Paul never lets the mercy be a story about himself: the same grace that pardoned him was the grace that labored through him and was not futile.",
    ),
  ],
  "Matthew 11:28-30": [
    c(
      "Isaiah 55:1",
      "theme",
      "Isaiah's open market and Jesus' open invitation are the same offer to the same people: come, though you have nothing to pay.",
    ),
    c(
      "Revelation 22:17",
      "parallel",
      "The Bible's last page keeps the invitation of the Gospels open: whoever is thirsty is still told to come.",
    ),
  ],
  "Joel 2:25": [
    c(
      "Genesis 50:20",
      "theme",
      "Joseph's years in slavery and prison were not erased but worked into the rescue of nations, which is the pattern behind the promise to give back what was eaten.",
    ),
    c(
      "Revelation 21:5",
      "promise",
      "The restoring of eaten years is an installment of the final promise that He makes all things new.",
    ),
  ],
  "2 Corinthians 6:2": [
    c(
      "Isaiah 49:8",
      "quotes",
      "Paul cites the servant song directly: the acceptable time and the day of salvation are the day God helps His servant.",
    ),
    c(
      "Isaiah 55:6",
      "parallel",
      "Isaiah's own invitation runs the same way: seek Him while He may be found, because the nearness is now.",
    ),
  ],

  // ------------------------------------------------------------------
  // The life of the unborn: innocent blood, and the hands that shed it
  // ------------------------------------------------------------------
  "Psalms 139:13": [
    c(
      "Jeremiah 1:5",
      "parallel",
      "Jeremiah says the same of himself: God knew him and set him apart before he came out of the womb.",
    ),
    c(
      "Luke 1:44",
      "pattern",
      "Elizabeth hears the unborn John leap at the sound of Mary's greeting, so the child in the womb answers before he is born.",
    ),
  ],
  "Psalms 106:38": [
    c(
      "Proverbs 6:17",
      "theme",
      "Proverbs lists hands that shed innocent blood among the things Yahweh hates, the same charge the psalm brings against Israel.",
    ),
    c(
      "Matthew 2:16",
      "parallel",
      "Herod kills the male children of Bethlehem, and the New Testament records it as murder rather than as a king's prerogative.",
    ),
  ],
  "Exodus 1:17": [
    c(
      "Acts 5:29",
      "pattern",
      "Peter and the apostles take the stand the midwives took: when a ruler commands what God forbids, the command loses.",
    ),
  ],
  "Genesis 9:6": [
    c(
      "James 3:9",
      "theme",
      "James applies the same ground to the tongue: the image of God is why a human being may not even be cursed.",
    ),
  ],
  "Exodus 21:23": [
    c(
      "Matthew 5:38-39",
      "contrast",
      "Jesus neither abolishes the eye for eye nor copies it; He absorbs the injury instead of repaying it.",
    ),
  ],
  "Numbers 5:31": [
    c(
      "Ezekiel 18:20",
      "theme",
      "Ezekiel states the principle the closing line assumes: each person answers for his own sin.",
    ),
  ],
  "Deuteronomy 32:39": [
    c(
      "1 Samuel 2:6",
      "parallel",
      "Hannah's song confesses the same prerogative in nearly the same words.",
    ),
    c(
      "Job 1:21",
      "theme",
      "Job names the same right in his grief: Yahweh gave, and Yahweh has taken away.",
    ),
    c(
      "Revelation 1:18",
      "fulfilled",
      "The risen Christ holds the keys of Death and of Hades, so the prerogative Moses declares belongs to Him.",
    ),
  ],

  // ------------------------------------------------------------------
  // Food, table fellowship, and the clean and unclean
  // ------------------------------------------------------------------
  "Leviticus 11:47": [
    c(
      "Acts 10:15",
      "contrast",
      "The law draws the line between clean and unclean, and the voice from heaven forbids Peter to draw it again over what God has cleansed.",
    ),
  ],
  "Mark 7:19": [
    c(
      "1 Timothy 4:4",
      "theme",
      "Mark's verdict that all foods are purified is Paul's ground for saying every creature of God is good.",
    ),
  ],
  "Acts 10:15": [
    c(
      "Mark 7:19",
      "parallel",
      "The cleansing the voice declares is the same verdict Jesus pronounced when He said nothing entering a man defiles him.",
    ),
  ],
  "Acts 10:28": [
    c(
      "Acts 15:20",
      "theme",
      "The vision opens the table to Gentiles, and the council names only the necessities that keep that table holy.",
    ),
  ],

  // ------------------------------------------------------------------
  // Judgment and restoration
  // ------------------------------------------------------------------
  "Matthew 7:1": [
    c(
      "Luke 6:37",
      "parallel",
      "Luke records the same saying and adds its positive commands: don't condemn, and set free, and you will be set free.",
    ),
    c(
      "John 7:24",
      "theme",
      "The same Lord who warns against judging commands a judgment that is righteous rather than superficial.",
    ),
    c(
      "Romans 14:10",
      "theme",
      "Paul brings the warning inside the church: why judge your brother when we will all stand before the judgment seat of Christ?",
    ),
  ],
  "John 7:24": [
    c(
      "1 Samuel 16:7",
      "theme",
      "God's own rule of sight: man looks at the outward appearance, but Yahweh looks at the heart.",
    ),
    c(
      "John 7:51",
      "theme",
      "Nicodemus names the legal safeguard: the law hears a man before it judges him.",
    ),
  ],
  "Romans 14:10": [
    c(
      "2 Corinthians 5:10",
      "theme",
      "Paul names the same seat: we must all be revealed before the judgment seat of Christ to receive the things in the body, according to what he has done.",
    ),
    c(
      "Matthew 7:1",
      "theme",
      "The Judge who tells us not to judge others will also judge us; the measure we use is the measure we are given.",
    ),
  ],
  "1 Corinthians 5:12": [
    c(
      "Matthew 18:17",
      "theme",
      "Jesus gives the church the last step in restoring a brother: tell it to the assembly.",
    ),
    c(
      "1 Corinthians 5:13",
      "theme",
      "The line runs both ways: judgment inside the church is real, and the outsider is left to God.",
    ),
  ],
  "Galatians 6:1": [
    c(
      "Matthew 18:15",
      "parallel",
      "Jesus gave the first step of restoration: go privately and show the brother his fault.",
    ),
    c(
      "James 5:19-20",
      "theme",
      "The one who turns a wanderer back saves a soul from death and covers a multitude of sins.",
    ),
  ],
  "James 4:11": [
    c(
      "Romans 14:4",
      "theme",
      "Paul asks the same question: who are you to judge another's servant, who stands before his own Lord?",
    ),
    c(
      "Matthew 7:1",
      "theme",
      "Both warn against taking the Judge's place: James asks who we are to judge another when there is one lawgiver, and Jesus says the measure we use will be measured to us.",
    ),
  ],
};

/** Connections leaving from a verse reference.
 *
 * Lookups and targets are canonicalized, so a study that writes "Psalm 23:1"
 * and one that writes "Psalms 23:1" reach the same edges, and the map the
 * reader walks never carries two spellings of one verse. */
export function getConnections(ref: string): Connection[] {
  return canonicalIndex().get(canonicalRef(ref)) ?? [];
}

/** Every node of the graph, canonical and deduped, in content order. */
export function connectionRefs(): string[] {
  return [...canonicalIndex().keys()];
}

/** The graph keyed by canonical ref, built once on first use. Raw keys and
 *  targets that differ only by book alias are merged into one node. */
let index: Map<string, Connection[]> | null = null;
function canonicalIndex(): Map<string, Connection[]> {
  if (index) return index;
  const map = new Map<string, Connection[]>();
  for (const [ref, edges] of Object.entries(connections)) {
    const key = canonicalRef(ref);
    const rows = edges.map((e) => ({ ...e, target: canonicalRef(e.target) }));
    const existing = map.get(key);
    map.set(key, existing ? [...existing, ...rows] : rows);
  }
  index = map;
  return map;
}
/** Human-readable label for a connection kind. */
export const connectionKindLabel: Record<ConnectionKind, string> = {
  quotes: "The Scripture echoes",
  promise: "A promise made",
  fulfilled: "Fulfilled here",
  pattern: "A pattern of",
  parallel: "In parallel with",
  theme: "The same thread",
  contrast: "In contrast to",
};
