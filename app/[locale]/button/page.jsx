'use client';

import {
  IconArrowRight,
  IconArrowLeft,
  IconPlus,
  IconRefresh,
  IconExternalLink,
  IconTrash,
  IconMail,
  IconDownload,
  IconUpload,
  IconSparkles,
  IconCheck,
  IconSearch,
} from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

export default function ButtonShowcase() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
  };

  return (
    <div className="space-y-8 p-6">
      {/* 1. Variants (with subtle 3D depth) */}
      <section className="flex flex-wrap items-center gap-3">
        <Button variant="default">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="muted">Muted</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="white">White</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="destructive-soft">Destructive Soft</Button>
        <Button variant="destructive-outline">Destructive Outline</Button>
        <Button variant="link">Link Button</Button>
      </section>

      {/* 2. Shiny Sweep Effect */}
      <section className="flex flex-wrap items-center gap-3">
        <Button variant="default" size="lg" shiny leftIcon={<IconSparkles stroke={2} />}>
          Upgrade to Pro
        </Button>

        <Button
          variant="secondary"
          shiny
          pill
          rightIcon={<IconArrowRight stroke={2} />}
          iconMotion="arrow"
        >
          Get Started
        </Button>
      </section>

      {/* 3. Sizes & Shapes */}
      <section className="flex flex-wrap items-center gap-3">
        <Button size="xs" leftIcon={<IconPlus stroke={2} />}>
          Extra Small
        </Button>
        <Button size="sm" leftIcon={<IconPlus stroke={2} />}>
          Small
        </Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">Extra Large</Button>
        <Button pill variant="soft">
          Pill Button
        </Button>
      </section>

      {/* 4. Icon-Only Buttons */}
      <section className="flex flex-wrap items-center gap-3">
        <Button size="icon-sm" variant="outline" aria-label="Search">
          <IconSearch stroke={2} />
        </Button>
        <Button size="icon" variant="default" aria-label="Add item" iconMotion="plus">
          <IconPlus stroke={2} />
        </Button>
        <Button size="icon-lg" variant="secondary" aria-label="Refresh" iconMotion="rotate">
          <IconRefresh stroke={2} />
        </Button>
      </section>

      {/* 5. Icon Motions (hover on desktop) */}
      <section className="flex flex-wrap items-center gap-3">
        <Button variant="default" rightIcon={<IconArrowRight stroke={2} />} iconMotion="arrow">
          Continue
        </Button>

        <Button variant="outline" leftIcon={<IconArrowLeft stroke={2} />} iconMotion="back">
          Go Back
        </Button>

        <Button variant="soft" leftIcon={<IconPlus stroke={2} />} iconMotion="plus">
          Create New
        </Button>

        <Button variant="muted" leftIcon={<IconRefresh stroke={2} />} iconMotion="rotate">
          Sync Now
        </Button>

        <Button variant="outline" rightIcon={<IconExternalLink stroke={2} />} iconMotion="external">
          Open Docs
        </Button>

        <Button variant="destructive-soft" leftIcon={<IconTrash stroke={2} />} iconMotion="trash">
          Delete
        </Button>

        <Button variant="secondary" leftIcon={<IconMail stroke={2} />} iconMotion="mail">
          Send Invite
        </Button>

        <Button variant="outline" leftIcon={<IconDownload stroke={2} />} iconMotion="download">
          Export CSV
        </Button>

        <Button variant="muted" leftIcon={<IconUpload stroke={2} />} iconMotion="upload">
          Upload File
        </Button>
      </section>

      {/* 6. Loading, Disabled & Full Width */}
      <section className="max-w-sm space-y-3">
        <div className="flex flex-wrap gap-3">
          <Button loading={isSaving} onClick={handleSave} leftIcon={<IconCheck stroke={2} />}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button disabled variant="default">
            Disabled
          </Button>
        </div>

        <Button fullWidth variant="default" shiny>
          Full Width Action
        </Button>
      </section>

      {/* 7. Render as Another Element (e.g., Anchor / Link) */}
      <section>
        <Button
          as="a"
          href="#top"
          variant="outline"
          rightIcon={<IconExternalLink stroke={2} />}
          iconMotion="external"
        >
          Anchor Link
        </Button>
      </section>
    </div>
  );
}
