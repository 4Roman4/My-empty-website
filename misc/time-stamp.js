// Include time stamp on an entry

const source = document.getElementsByClassName("time-stamp");

for (const stamp of source)
{
    const time = stamp.textContent;
    stamp.textContent = `Written at: ${time}`;
}