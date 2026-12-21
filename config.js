
window.BDAY_CONFIG = {

  /* 1. Who it's for */
  name: "Mahathi",
  nickname: "Mahathi",
  lights: "MAHATHI",
  portrait: "assets/images/photo.jpg",

  /* 2. Who it's from */
  from: "Harish",
  replyLink: "",

  /* 3. Dates and clocks */
  birthdayDate: "2026-12-22",
  locale: "en-IN",
  clock: "12h",

  /* 4. The cake */
  age: 23,
  candles: 5,

  /* 5. Photos */
  photos: [
  { src: "assets/images/photo1.jpg", caption: "A smile that makes everything brighter" },
  { src: "assets/images/photo2.jpg", caption: "A mother's love, her forever strength" },
  { src: "assets/images/photo3.jpg", caption: "Daddy's little princess, always" },
  { src: "assets/images/photo4.jpg", caption: "A bond full of love and mischief" },
  { src: "assets/images/20250607_162054.jpg", caption: "Two idiots, countless memories, one priceless friendship" },
  { src: "assets/images/photo5.jpg", caption: "Two braids, endless beauty" },
  { src: "assets/images/photo6.jpg", caption: "Beautiful inside and out" },
  { src: "assets/images/photo7.jpg", caption: "Little moments, lovely memories" } 
  
],

  /* 6. Music */
  music: {
    src: "assets/audio/hbd.mp3",
    volume: 0.9,
    nameAt: 50.36,
    beat: 0.673,
    songLength: 77.45
  },

  /* 7. Birthday message */
  message: `
Hey Mahathi,

Today is not just another day.
Today is all about someone special.

Today, a beautiful person turns 23!

A very, very happy birthday, Mahathi! 🎂

You know what?
Some people enter our lives unexpectedly,
but slowly become really special.

And I'm genuinely glad
that I got to know you.

Thank you for being yourself.
Thank you for all those little conversations,
the smiles, the silly moments
and all the memories.

I may not always say it,
but you are someone I truly value.

On your 23rd birthday,
I wish you endless happiness.

May all your dreams come true.
May you achieve everything you work for.
May you always find reasons to smile.

Life won't always be perfect.
There will be difficult days
and unexpected challenges.

But I hope you never lose yourself.
Keep believing in your dreams.
Keep growing.
Keep smiling.
And never lose that beautiful smile!

And one more thing...
Don't become too serious after turning 23!
You're still allowed to be silly,
laugh at random things
and enjoy all the little moments. 😄

I hope this new chapter
brings you beautiful opportunities,
wonderful memories
and countless reasons to be happy.

I'm really happy
that our paths crossed.

You deserve all the happiness
this world has to offer.

Stay blessed, Mahathi.
Take care of yourself.
And keep shining always.

A very HAPPY 23rd BIRTHDAY,
MAHATHI! ❤️🎂

With lots of care and warm wishes.

`,

  /* 8. Analytics */
  googleAnalyticsId: "",

  /* 9. Original V3 interface text */
  ui: {
    meta: {
      title: "Happy birthday, {name}"
    },
    chrome: {
      slate: "Scene {n} of {total}",
      soundHint: "(Sound on, if you can)",
      pauseMusic: "Pause music",
      playMusic: "Play music"
    },
    countdown: {
      slug: "INT. A DARK ROOM — NOT YET",
      lead: "Not yet, {nickname}.",
      line: "This room opens at midnight on your birthday.",
      oneDay: "{n} DAY",
      manyDays: "{n} DAYS",
      hint: "(Leave this open. It starts by itself.)",
      timerLabel: "Time left until midnight"
    },
    dark: {
      slug: "A LITTLE WORLD MADE JUST FOR YOU",
      leadOfficial: "It’s officially your birthday, {name}.",
      leadToday: "It’s your birthday, {name}.",
      leadDefault: "Happy birthday, {name}.",
      line: "Every light in here is yours to turn on.",
      cordLabel: "Pull for the lights",
      cordAria: "Pull the cord to turn on the lights",
      cordHint: "(A tap works too.)",
      lightsUp: "(Lights up. It’s all for you.)",
      midnight: "(You came at midnight. Of course you did.)",
      playRecord: "Put the record on"
    },
    record: {
      playing: "(It’s your song today.)",
      blocked: "(No sound? Tap Play music, up top.)",
      missing: "(The record’s quiet tonight. The show goes on.)",
      projectorOn: "Turn on the projector"
    },
    projector: {
      starring: "STARRING",
      portraitAlt: "{name}",
      next: "Next photo",
      back: "Back",
      skip: "Skip to the cake",
      counter: "Photo {n} / {total}",
      photoAlt: "Photo {n} of {total}",
      captionHint: "(add a caption in config.js)",
      bringCake: "Bring out the cake"
    },
    cake: {
      enter: "(Candles first. Then a wish.)",
      strike: "Strike a match",
      strikeHint: "(Tap it, or swipe the match along the box.)",
      light: "Light the candles",
      lightHint: "(Touch the flame to each wick, or tap Light the candles.)",
      counter: "{n} of {total} lit",
      candleAria: "Light candle {n} of {total}",
      wish: "Make a wish. Take your time.",
      hold: "Hold to blow out the candles",
      holdLonger: "Hold it a little longer.",
      useMic: "or blow into your mic",
      micNote: "(Nothing is recorded.)",
      listening: "Blow now. I’m listening.",
      micFailed: "Couldn’t hear you. Hold the label instead."
    },
    peak: {
      title: "Happy birthday,",
      wishMade: "(Wish made at {time}. Don’t tell anyone.)",
      openCard: "Open your card",
      encore: "Light your name again",
      sr: "Happy birthday, {name}. Your name is in lights.",
      srCustom: "Happy birthday, {name}. The sign says {lights}."
    },
    card: {
      next: "Next card",
      back: "Back",
      counter: "{n} / {total}",
      cardLabel: "Card {n} of {total}",
      lightsOff: "Turn off the lights",
      readAll: "Read it all at once"
    },
    letter: {
      heading: "For {nickname}",
      stamp: "({date} · {time})",
      signoff: "— {from}",
      save: "Save it as a picture",
      saved: "(Saved. Look in your downloads.)",
      savedIos: "(Press and hold the picture to keep it.)",
      close: "Close",
      fileName: "a-letter-for-{name}"
    },
    curtain: {
      direction: "(The show’s over. One light stays on for you.)",
      title: "Happy birthday, {name}.",
      playbill: "Opening night · {date} · {time}",
      credit: "Lights, music and words by {from}.",
      replay: "Start from the top",
      relight: "or light the candles again",
      reply: "Write back to {from}",
      replyNoName: "Write back"
    },
    rehearsal: {
      heading: "REHEARSAL NOTES",
      start: "(Tap anywhere to start the show.)",
      roll: "(Rehearsal: {scene}. Tap anywhere to roll.)",
      photoFailed: "{file} didn’t load, so it’s skipped.",
      tooManyPhotos: "Only the first 12 photos are shown.",
      portraitFailed: "{file} didn’t load. The Starring slide shows the name only.",
      musicFailed: "{file} didn’t load. The show runs without music.",
      songSync: "Your song isn’t {seconds} seconds long, so the big moment restarts it from the top.",
      signTrimmed: "The sign fits 20 characters, so it shows “{lights}”.",
      signEmoji: "The sign can’t light up emoji (a heart works), so it shows “{lights}”.",
      signSmall: "On phones the sign comes out small. A shorter word, or two words, reads bigger.",
      dateInvalid: "birthdayDate “{value}” isn’t a date like 2026-12-01, so there’s no countdown.",
      cardSplit: "A card had more than 5 lines, so it was split to fit.",
      replyRefused: "replyLink should start with https://, so the Write back button is hidden.",
      missingText: "Some words are missing in config.js: {key}.",
      unknownWord: "{key} has {word}, which the page doesn’t know, so it’s left out. Check the spelling."
    }
  }
};
