import { type FC } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation, Trans } from 'react-i18next'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button/Button'
import { buttonVariants } from '@/components/ui/button/Button.types'
import { SendIcon } from '@/components/ui/icons'
import { Input } from '@/components/ui/input/Input'

import styles from './ContactForm.module.css'

type FormValues = {
  name: string
  email: string
  message: string
}

export const ContactForm: FC = () => {
  const { t } = useTranslation('contacts')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    const request = (async () => {
      const res = await fetch('/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Request failed')
    })()

    toast.promise(request, {
      loading: t('form.loading'),
      success: () => {
        reset()
        return (
          <Trans
            i18nKey='form.success'
            ns='contacts'
            components={{ br: <br /> }}
          />
        )
      },
      error: () => (
        <Trans
          i18nKey='form.error'
          ns='contacts'
          components={{ br: <br /> }}
        />
      ),
    })

    await request
  }

  return (
    <form
      className={styles.contactForm}
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <Input
        id='name'
        label={t('form.name')}
        autoComplete='name'
        registration={register('name', {
          required: t('form.validation.nameRequired'),
          minLength: {
            value: 2,
            message: t('form.validation.nameMin', { count: 2 }),
          },
        })}
        errorMessage={errors.name?.message as string}
      />
      <Input
        id='email'
        label={t('form.email')}
        type='email'
        autoComplete='email'
        registration={register('email', {
          required: t('form.validation.emailRequired'),
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: t('form.validation.emailInvalid'),
          },
        })}
        errorMessage={errors.email?.message as string}
      />
      <Input
        id='message'
        placeholder={t('form.message')}
        as='textarea'
        rows={7}
        spellCheck={true}
        registration={register('message', {
          required: t('form.validation.messageRequired'),
        })}
        errorMessage={errors.message?.message as string}
      />
      <Button
        variant={buttonVariants.PRIMARY}
        type='submit'
        className={styles.submitButton}
        disabled={isSubmitting}
      >
        {t('form.send')}
        <SendIcon />
      </Button>
    </form>
  )
}
