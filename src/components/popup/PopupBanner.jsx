'use client';

import { useEffect, useRef } from 'react';

import { Button } from '@/components/ui/Button';
import PopupLeadForm from './PopupLeadForm';
import { markSeen } from './popup-storage';
import Image from 'next/image';

const SIZES = {
  SMALL: 'max-w-sm',
  MEDIUM: 'max-w-lg',
  LARGE: 'max-w-3xl',
};

const track = (id, event) =>
  fetch(`/api/popups/${id}/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
    keepalive: true,
  }).catch(() => {});

export default function PopupBanner({ popup, onClose }) {
  const dialogRef = useRef(null);
  const converted = useRef(false);

  useEffect(() => {
    if (dialogRef.current.open) return;
    dialogRef.current.showModal();
    markSeen(popup.id);
    track(popup.id, 'view');
  }, [popup.id]);

  const { id, title, description, imageUrl, redirectUrl, size, hasForm } = popup;
  const close = () => dialogRef.current.close();

  const handleClick = () => {
    converted.current = true;
    track(id, 'click');
  };

  const handleClose = () => {
    if (!converted.current) track(id, 'close');
    onClose();
  };

  const cta = redirectUrl && (
    <Button as="a" href={redirectUrl} onClick={handleClick} size="lg" pill fullWidth shiny>
      Explore now
    </Button>
  );

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(e) => e.target === dialogRef.current && close()}
      aria-labelledby="popup-title"
      className={`m-auto w-[calc(100%-2rem)] rounded-xl bg-background p-0 text-foreground transition duration-300 backdrop:bg-black/60 motion-reduce:transition-none starting:open:translate-y-4 starting:open:opacity-0 ${SIZES[size]}`}
    >
      {imageUrl && (
        <div className="relative aspect-8/3 w-full overflow-hidden bg-accent">
          <Image src={imageUrl} alt="" fill className="object-cover" />
        </div>
      )}

      <div
        className={`flex flex-col gap-4 p-6 text-center sm:p-8 ${imageUrl ? '' : 'pt-14 sm:pt-14'}`}
      >
        <div className="space-y-2">
          <h2 id="popup-title" className="text-2xl font-semibold tracking-tight text-balance">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">{description}</p>
        </div>

        {hasForm ? (
          <PopupLeadForm popupId={id} onSuccess={() => (converted.current = true)}>
            {cta}
          </PopupLeadForm>
        ) : (
          cta
        )}
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close popup"
        className="absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-muted text-xl leading-none text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
      >
        ×
      </button>
    </dialog>
  );
}
