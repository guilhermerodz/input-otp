'use client'

import * as React from 'react'

import { OTPInput } from 'input-otp'

import { BaseOTPInput } from '@/components/base-input'

export default function Page() {
  return (
    <div className="container relative flex-1 flex flex-col justify-center items-center">
      <BaseOTPInput data-testid="input-otp-1" disabled />
      <BaseOTPInput data-testid="input-otp-2" inputMode="numeric" />
      <BaseOTPInput data-testid="input-otp-3" inputMode="text" />
      <BaseOTPInput data-testid="input-otp-4" containerClassName="testclassname" />
      <BaseOTPInput data-testid="input-otp-5" maxLength={3} />
      <BaseOTPInput data-testid="input-otp-6" id="testid" name="testname" />
      <BaseOTPInput data-testid="input-otp-7" pattern={' '} />
      <OTPInput
        data-testid="input-otp-8"
        maxLength={6}
        defaultValue="123"
        render={({ slots }) => slots.map(slot => slot.char)}
      />
    </div>
  )
}
