import type { OTPInputProps } from '../src/types'

// A wrapper can forward optional props without conditionally spreading them.
export function forwardProps(
  value?: string,
  onComplete?: () => void,
): OTPInputProps {
  return {
    maxLength: 6,
    render: () => null,
    value,
    onComplete,
    onChange: undefined,
    textAlign: undefined,
    pushPasswordManagerStrategy: undefined,
    pasteTransformer: undefined,
    containerClassName: undefined,
    noScriptCSSFallback: undefined,
    nonce: undefined,
  }
}
