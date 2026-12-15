'use client';

import { useTranslations } from 'next-intl';
import Select from 'react-select';

import { SERVICES } from '@/lib/contact';

const options = SERVICES.map((s) => ({ value: s, label: s }));

// unstyled react-select, themed with the globals.css colors
const classNames = {
  control: ({ isFocused }) =>
    `rounded-lg px-2.5 py-1 text-sm cursor-text ${
      isFocused ? 'bg-muted ring-2 ring-ring' : 'bg-muted/60'
    }`,
  valueContainer: () => 'gap-1.5 py-0.5',
  placeholder: () => 'px-1 text-muted-foreground/60',
  input: () => 'px-1 text-foreground',
  multiValue: () => 'items-center rounded-full bg-accent text-accent-foreground text-sm',
  multiValueLabel: () => 'py-0.5 pr-1 pl-3',
  multiValueRemove: () => 'cursor-pointer rounded-full p-1 mr-1 hover:bg-primary hover:text-white',
  indicatorsContainer: () => 'gap-1 text-muted-foreground',
  clearIndicator: () => 'cursor-pointer p-1 hover:text-foreground',
  dropdownIndicator: () => 'cursor-pointer p-1 hover:text-foreground',
  menu: () => 'mt-2 overflow-hidden rounded-lg bg-popover p-1.5 text-popover-foreground shadow-lg',
  option: ({ isFocused, isSelected }) =>
    `cursor-pointer rounded-md px-3 py-2 text-sm ${
      isSelected ? 'bg-primary text-primary-foreground' : isFocused ? 'bg-accent' : ''
    }`,
  noOptionsMessage: () => 'p-3 text-sm text-muted-foreground',
};
export default function ServiceSelect({ value, onChange }) {
  const t = useTranslations('Contact.form.fields.services');

  return (
    <Select
      unstyled
      isMulti
      instanceId="services"
      inputId="services"
      options={options}
      value={options.filter((o) => value.includes(o.value))}
      onChange={(selected) => onChange(selected.map((o) => o.value))}
      closeMenuOnSelect={false}
      hideSelectedOptions={false}
      placeholder={t('placeholder')}
      classNames={classNames}
    />
  );
}
