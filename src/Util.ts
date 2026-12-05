import { Phrases } from "@vanilla-ts/core";
import { Br } from "./Br.js";
import { Text } from "./Text.js";


/**
 * Converts text to an array of `Text` components, replacing each newline (`\n`) with a `Br`
 * component.
 * @param text The text to format.
 * @see {@link Br}
 * @see {@link Text}
 * @returns An array of `Text` and `Br` components.
 */
export function lines(text: string): Phrases {
    const parts = text.split(/(\n)/);
    const result: Phrases = [];
    for (const part of parts) {
        part && result.push(part === "\n" ? new Br() : new Text(part));
    }
    return result;
}

/**
 * Converts any occurence of a tab character (`\t`) in `text` to a sequence of 4 non breaking space
 * characters (`\u00a0`).
 * @param text The text to convert.
 * @returns A string where any occurence of a tab character is converted to a sequence of 4 non
 * breaking spaces.
 */
export function tab(text: string): string {
    return tabN(text);
}

/**
 * Converts any occurence of a tab character (`\t`) in `text` to a sequence of 2 non breaking space
 * characters (`\u00a0`).
 * @param text The text to convert.
 * @returns A string where any occurence of a tab character is converted to a sequence of 2 non
 * breaking spaces.
 */
export function tab2(text: string): string {
    return tabN(text, 2);
}

/**
 * Converts any occurence of a tab character (`\t`) in `text` to a sequence of 8 non breaking space
 * characters (`\u00a0`).
 * @param text The text to convert.
 * @returns A string where any occurence of a tab character is converted to a sequence of 8 non
 * breaking spaces.
 */
export function tab8(text: string): string {
    return tabN(text, 8);
}

/**
 * Converts any occurence of a tab character (`\t`) in `text` to a sequence of non breaking space
 * characters (`\u00a0`).
 * @param text The text to convert.
 * @param n The number of non breaking spaces to be inserted for a tab character in `text`.
 * Default: `4`.
 * @returns A string where any occurence of a tab character is converted to a sequence of non
 * breaking spaces.
 */
export function tabN(text: string, n: number = 4): string {
    return text.replaceAll("\t", "\u00a0".repeat(n));
}
