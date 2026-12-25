/** Join semantic CSS class names. StyleX styles go through `sx()`. */
export function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ')
}
