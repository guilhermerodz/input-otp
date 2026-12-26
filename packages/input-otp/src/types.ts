export interface SlotProps {
  isActive: boolean
  char: string | null
  placeholderChar: string | null
  hasFakeCaret: boolean
}
export interface RenderProps {
  slots: SlotProps[]
  isFocused: boolean
  isHovering: boolean
}
type OverrideProps<T, R> = Omit<T, keyof R> & R
type OTPInputBaseProps = OverrideProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  {
    value?: string | undefined
    onChange?: ((newValue: string) => unknown) | undefined

    maxLength: number

    textAlign?: 'left' | 'center' | 'right' | undefined

    // Deliberately variadic until 2.0.0: narrowing to `(value: string)`
    // breaks compilation of handlers typed with extra or non-string params
    // (e.g. react-hook-form's `handleSubmit(onSubmit)` passed directly).
    onComplete?: ((...args: any[]) => unknown) | undefined
    pushPasswordManagerStrategy?: 'increase-width' | 'none' | undefined
    pasteTransformer?: ((pasted: string) => string) | undefined

    containerClassName?: string | undefined

    noScriptCSSFallback?: string | null | undefined

    nonce?: string | undefined
  }
>
type InputOTPRenderFn = (props: RenderProps) => React.ReactNode
export type OTPInputProps = OTPInputBaseProps &
  (
    | {
        render: InputOTPRenderFn
        children?: never
      }
    | {
        render?: never
        children: React.ReactNode
      }
  )
