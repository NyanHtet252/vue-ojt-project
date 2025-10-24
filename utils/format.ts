export function shortenText(text: string, length = 40) {
    return text.length > length ? text.slice(0, length) + "..." : text;
}