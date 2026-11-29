function getLanguage(message) {
  const t = normalize(message);

  const rw = [
    "muraho", "amakuru", "urakoze", "murakoze",
    "ndashaka", "nshaka", "mfasha", "urwanda",
    "igihugu", "angahe", "zingahe", "tungahe",
    "gute", "kuki", "kandi", "ariko", "cyangwa",
    "yego", "oya", "indirimbo", "umuntu", "abantu",
    "dukore", "ushaka", "ufasha", "uturere",
    "mbwira", "mwiriwe", "mwaramutse", "nkeneye",
    "uyu munsi", "ryari", "ese", "ibiki", "bite",
    "ikinyarwanda", "intego", "ubuzima",
    "ni ayahe", "bijyanye na", "mu rwanda",
    "amakuru mashya", "amakuru agezweho",
    "wayakuyeho", "amasoko"
  ];

  const sw = [
    "habari", "asante", "tafadhali", "karibu",
    "nataka", "unaweza", "vipi", "kwanini",
    "kwa nini", "wapi", "ngapi", "kiswahili",
    "rafiki", "nzuri", "ndiyo", "hapana",
    "naomba", "mambo", "ninahitaji"
  ];

  const en = [
    "hello", "hi", "hey", "please", "thank you",
    "what", "when", "where", "why", "how",
    "which", "who", "can you", "tell me",
    "explain", "help me", "write", "translate",
    "education", "good morning", "i need",
    "i want", "how many", "what is",
    "your name", "latest news", "weather",
    "price", "president", "election", "search"
  ];

  const score = words =>
    words.reduce((n, w) => n + (t.includes(w) ? 1 : 0), 0);

  const rwScore = score(rw);
  const swScore = score(sw);
  const enScore = score(en);

  if (rwScore > swScore && rwScore > enScore)
    return "Kinyarwanda";

  if (swScore > rwScore && swScore > enScore)
    return "Swahili";

  if (enScore > rwScore && enScore > swScore)
    return "English";

  return "undetermined";
}
