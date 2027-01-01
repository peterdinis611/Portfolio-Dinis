import type { StyleXStyles } from '@stylexjs/stylex'
import * as stylex from '@stylexjs/stylex'

type SxArg = StyleXStyles | string | false | null | undefined | readonly SxArg[]

function isSxList(arg: SxArg): arg is readonly SxArg[] {
  return Array.isArray(arg)
}

function collect(arg: SxArg, styles: StyleXStyles[], classes: string[]) {
  if (!arg) return
  if (typeof arg === 'string') {
    classes.push(arg)
    return
  }
  if (isSxList(arg)) {
    for (const item of arg) collect(item, styles, classes)
    return
  }
  styles.push(arg)
}

/** Compile StyleX styles and keep semantic CSS class names used by the Disney chrome. */
export function sx(...args: SxArg[]) {
  const styles: StyleXStyles[] = []
  const classes: string[] = []
  for (const arg of args) collect(arg, styles, classes)
  const compiled = styles.length > 0 ? stylex.props(...styles) : { className: '', style: undefined }
  const className = [compiled.className, ...classes].filter(Boolean).join(' ')
  return {
    ...(className ? { className } : {}),
    ...(compiled.style && Object.keys(compiled.style).length > 0 ? { style: compiled.style } : {}),
  }
}
