/*
    Mood stamp
*/

//
// Setup
//

// Available emoticons
const emoticons = 
[
    ["angel", "angry"],
    ["bandit", "beer", "blush", "bow", "brokenheart", "bug"],
    ["cake", "call", "cash", "clap", "coffee", "cool", "cry"],
    ["dance", "devil", "doh", "drink", "drunk", "dull"],
    ["eg", "emo", "envy"],
    ["flower", "fubar"],
    ["giggle"],
    ["handshake", "happy", "headbang", "heart", "heidy", "hi", "hug"],
    ["inlove"],
    ["NULL"],
    ["kiss", "laugh", "lipssealed"],
    ["NULL"],
    ["mail", "makeup", "mmm", "mooning", "movie", "muscle", "music"],
    ["nerdy", "ninja", "no", "nod"],
    ["NULL"],
    ["party", "phone", "pizza", "poolparty", "priidu", "puke", "punch"],
    ["NULL"],
    ["rain", "rock", "rofl"],
    ["sad", "shake", "skype", "sleepy", "smile", "smirk", "smoke", "speechless", "star", "sun", "surprised", "swear", "sweat"],
    ["talk", "think", "time", "tmi", "toivo", "tongueout"],
    ["NULL"],
    ["NULL"],
    ["wait", "wasntme", "whew", "wink", "wonder", "worry"],
    ["NULL"],
    ["yawn"],
    ["NULL"]
];

// Hashing the first letter of an input
function hash(entry)
{
    // Safety checks
    if (!entry)
    {
        console.log("FUNCTION 'hash': No entry input, returning NaN.");
        return NaN;
    }
    else if (typeof(entry) !== 'string')
    {
        console.log("FUNCTION 'hash': Input is not a string, returning NaN.");
        return NaN;
    }
    else if (entry[0] >= '0' && entry[0] <= '9')
    {
        console.log("FUNCTION 'hash': First character is a number, returning NaN.");
        return NaN;
    }

    // Hashing first letter
    const hash_id = entry[0].toUpperCase().charCodeAt(0) - 65;
    if (!(hash_id >= 0 && hash_id <= 25))
    {
        console.log("FUNCTION 'hash': Invalid first character, is outside range, returning NaN.");
        return NaN;
    }
    else
    {
        return hash_id;
    }
}

// Grabbing mood traces
const tracks = document.getElementsByClassName("mood-stamp");
for (const track of tracks)
{
    // Searching
    const id = hash(track.innerHTML); // The text has to be written inside 'span' element
    let emoticon = "???";

    if (id === NaN)
    {
        console.log(`ERROR: Input '${track.innerHTML}' is not a valid entry, returning '???'.`);
    }
    else
    {
        for (const emoticon_base of emoticons[id])
        {
            if (emoticon_base === track.innerHTML)
            {
                console.log("Found emoticon");
                emoticon = emoticon_base;
                break;
            }
        }
    }

    // Creating
    if (emoticon === "???")
    {
        track.innerHTML = `Mood: ${emoticon}`;
    }
    else
    {
        const mood = document.createElement("p");
        mood.textContent = "Mood: ";

        const emoji = document.createElement("img");
        emoji.src = `../misc/mood-stamp/emoticons/${track.innerHTML}.gif`;
        emoji.alt = `${track.innerHTML} emoji`;

        track.innerHTML = "";
        track.appendChild(mood);
        track.appendChild(emoji);
    }
}