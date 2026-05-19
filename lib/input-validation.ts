const repeatedCharacterPattern = /(.)\1{12,}/;

export function isNonsenseConversation(input: string) {
  const normalized = input.trim().toLowerCase();
  const lettersAndNumbers = normalized.replace(/[^\p{L}\p{N}]+/gu, "");
  const words = normalized.match(/[\p{L}\p{N}]{2,}/gu) ?? [];
  const uniqueWords = new Set(words);

  if (!normalized) return true;
  if (lettersAndNumbers.length < 18) return true;
  if (repeatedCharacterPattern.test(normalized)) return true;
  if (words.length < 5) return true;
  if (uniqueWords.size < 3) return true;

  return false;
}
