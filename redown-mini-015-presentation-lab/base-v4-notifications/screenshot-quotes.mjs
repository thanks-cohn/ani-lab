const library={
  "quotes": [
    "The lore deepens",
    "No one will believe you",
    "An unfortunate day for the internet",
    "Questionable, but saved",
    "Another masterpiece, apparently",
    "Not my proudest upload",
    "Congratulations on your new rectangle",
    "Yoink",
    "It ain't much, but it's honest pixels",
    "The council shall review this",
    "This changes absolutely everything",
    "Well, that's certainly something",
    "Of all the things on the internet...",
    "Your collection concerns me",
    "I won't ask",
    "I have so many questions",
    "I'm beginning to notice a pattern",
    "Interesting use of cloud storage",
    "We're doing that now, huh...",
    "What a terrible day to have eyes",
    "Mmhmmm, OK",
    "Yikes"
  ]
};
const fallback="Yoink";
export function selectScreenshotQuote(random=Math.random,data=library,previous){
 const pool=[...new Set(Array.isArray(data?.quotes)?data.quotes.filter(q=>typeof q==='string'&&q.trim()).map(q=>q.trim()):[])];
 const eligible=pool.filter(q=>q!==previous);
 const choices=eligible.length?eligible:pool;
 return choices[Math.floor(random()*choices.length)]??fallback;
}
