import { clsx } from 'clsx'

import type { FC, InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

import styles from './Input.module.css'

interface BaseProps {
  id: string
  label?: string
  errorMessage?: string
  registration?: UseFormRegisterReturn
}

type InputPropsInput = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: 'input'
  }

type InputPropsTextarea = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: 'textarea'
  }

type InputProps = InputPropsInput | InputPropsTextarea

export const Input: FC<InputProps> = ({ id, label, errorMessage, as = 'input', registration, ...rest }) => {
  const errorMessageClass = clsx(styles.errorMessage, {
    [styles.show]: !!errorMessage,
  })

  return (
    <div className={styles.inputGroup}>
      {as === 'textarea' ? (
        <textarea
          className={clsx(styles.input)}
          id={id}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          {...registration}
        />
      ) : (
        <input
          className={styles.input}
          id={id}
          placeholder=''
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          {...registration}
        />
      )}

      {label && (
        <label
          className={styles.label}
          htmlFor={id}
        >
          {label}
        </label>
      )}

      <span className={errorMessageClass}>{errorMessage}</span>
    </div>
  )
}
