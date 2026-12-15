'use client';

import { useTranslations } from 'next-intl';
import PhoneInput from 'react-phone-number-input';
import flags from 'react-phone-number-input/flags';
import 'react-phone-number-input/style.css';

import { inputClass } from './Field';

export default function PhoneField({ id, value, onChange }) {
  const t = useTranslations('Contact.form.fields.phoneNumber');

  return (
    <PhoneInput
      id={id}
      international
      countryCallingCodeEditable={false}
      defaultCountry="US"
      flags={flags}
      required
      autoComplete="tel"
      placeholder={t('placeholder')}
      value={value}
      onChange={(phone) => onChange(phone ?? '')}
      numberInputProps={{ className: `${inputClass} min-w-0 flex-1` }}
      className="gap-2 [&_.PhoneInputCountry]:m-0 [&_.PhoneInputCountry]:h-11 [&_.PhoneInputCountry]:rounded-lg [&_.PhoneInputCountry]:bg-muted/60 [&_.PhoneInputCountry]:px-3 [&_.PhoneInputCountry:focus-within]:ring-2 [&_.PhoneInputCountry:focus-within]:ring-ring [&_option]:bg-popover [&_option]:text-popover-foreground"
    />
  );
}
