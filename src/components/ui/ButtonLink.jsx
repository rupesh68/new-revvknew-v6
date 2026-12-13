'use client';

import { Button } from '@/components/ui/Button';
import { Link } from '@/features/i18n/navigation';

export default function ButtonLink(props) {
  return <Button as={Link} {...props} />;
}
