const extractHashtags = (post) => {
  // Your code here
  const words = post.split(" ");
  const hashtags = [];

  for (let i = 0; i < words.length; i++) {
    const word = words[i];

    if (word.startsWith("#")) {
      let cleaned = "#";

      for (let j = 1; j < word.length; j++) {
        const char = word[j];

        if (
          (char >= "A" && char <= "Z") ||
          (char >= "a" && char <= "z") ||
          (char >= "0" && char <= "9") ||
          char === "-"
        ) {
          cleaned += char;
        } else {
          break;
        }
      }

      if (cleaned.length > 1) {
        hashtags.push(cleaned);
      }
    }
  }

  return hashtags;
}
console.log(extractHashtags('Love this #coding bootcamp! #javascript #WebDev'));
// ["#coding", "#javascript", "#WebDev"]

console.log(extractHashtags('No hashtags here'));
// []

console.log(extractHashtags('#First word #last-word and #middle123 word'));
// ["#First", "#last-word", "#middle123"]
