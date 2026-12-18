export function convertToRomanNumerals(num: number) {
    const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
    return romanNumerals[num - 1] || "";
}
