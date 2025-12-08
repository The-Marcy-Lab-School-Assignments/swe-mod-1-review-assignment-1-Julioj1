const maskEmail = (email) => {
   email = email.trim();

   const [before, after] = email.split("@");

   if (before.length <= 2) return email;

   const masked = before[0] + "***";
   
   return masked + "@" + after;
}

console.log(maskEmail("maya.rodriguez@example.com"));
// "m***@example.com"

console.log(maskEmail("  abc@example.com"));
// "a***@example.com"

console.log(maskEmail("j@example.com"));
// "j@example.com" (too short to mask)