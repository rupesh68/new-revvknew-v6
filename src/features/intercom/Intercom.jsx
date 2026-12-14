'use client';

import {
  IconChevronDown,
  IconChevronLeft,
  IconHome2,
  IconMessageCircle,
  IconMessages,
  IconX,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { TALK } from '../../lib/intercom/flow';
import Conversation from './Conversation';
import HomeTab from './HomeTab';

import MessagesTab from './MessagesTab';
import { useChat } from './useChat';
import { Loader } from '../../components/ui/Loader';

const TABS = [
  { id: 'home', label: 'Home', Icon: IconHome2 },
  { id: 'messages', label: 'Messages', Icon: IconMessages },
];

// user (optional): { name, email } of the signed-in person
export function Intercom({
  title = 'RevKnew Assistant',
  calendlyUrl = 'https://calendly.com/revvknew/new-meeting-1',
  user,
}) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState('home'); // home | messages | chat
  const chat = useChat(user);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // the panel opens at once; content appears when it arrives
  const toggle = () => {
    if (!open && !chat.home) chat.loadHome();
    setOpen(!open);
  };

  const startChat = (value) => {
    setView('chat');
    chat.start(value);
  };

  const openChat = (id) => {
    setView('chat');
    chat.open(id);
  };

  const loading = view === 'chat' ? !chat.conversation && chat.busy : !chat.home && !chat.error;

  return (
    <div className="fixed right-4 bottom-4 z-100 flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label={title}
          className="flex h-[min(680px,calc(100dvh-7rem))] w-100 flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl ring-1 ring-border transition duration-200 max-sm:fixed max-sm:inset-0 max-sm:h-dvh max-sm:w-full max-sm:rounded-none starting:translate-y-4 starting:opacity-0"
        >
          <header
            className={`flex shrink-0 items-center gap-2 px-3 py-2 ${
              view === 'home' ? 'bg-primary text-primary-foreground' : ''
            }`}
          >
            {view === 'chat' && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Back"
                  onClick={() => setView('messages')}
                >
                  <IconChevronLeft size={18} />
                </Button>
                <p className="min-w-0 flex-1 truncate text-sm font-semibold">{title}</p>
                <Button
                  type="button"
                  variant="muted"
                  size="xs"
                  pill
                  disabled={chat.busy || !chat.conversation}
                  onClick={() => chat.send(TALK)}
                >
                  {TALK}
                </Button>
              </>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close chat"
              className="ml-auto"
              onClick={() => setOpen(false)}
            >
              <IconX size={18} />
            </Button>
          </header>

          {chat.error && (
            <p
              role="alert"
              className="mx-3 rounded-lg bg-accent px-3 py-2 text-xs text-accent-foreground"
            >
              {chat.error}
            </p>
          )}

          <div className="flex min-h-0 flex-1 flex-col">
            {loading ? (
              <Loader />
            ) : view === 'chat' ? (
              <Conversation
                conversation={chat.conversation}
                pending={chat.pending}
                busy={chat.busy}
                calendlyUrl={calendlyUrl}
                onSend={chat.send}
                onBooked={chat.booked}
              />
            ) : view === 'messages' ? (
              <MessagesTab
                conversations={chat.home?.conversations ?? []}
                onOpen={openChat}
                onNew={() => startChat()}
              />
            ) : (
              <HomeTab title={title} visitor={chat.home?.visitor ?? user} onStart={startChat} />
            )}
          </div>

          {view !== 'chat' && (
            <nav
              aria-label="Chat sections"
              className="grid shrink-0 grid-cols-2 gap-1 bg-muted p-1.5"
            >
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  aria-current={view === id ? 'page' : undefined}
                  className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-lg py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-primary ${
                    view === id ? 'bg-card text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </nav>
          )}
        </section>
      )}

      {/* <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className={`flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 ${open ? 'max-sm:hidden' : ''}`}
      >
        {open ? <IconChevronDown size={26} /> : <IconMessageCircle size={26} />}




 

      </button> */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className={`flex size-14 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 ${open ? 'max-sm:hidden' : ''}`}
      >
        {/* {open ? <IconChevronDown size={26} /> : <IconMessageCircle size={26} />} */}

        {open ? (
          <IconChevronDown size={40} />
        ) : (
          <img src="/intercom/Gemini_Generated_Image_bubxwububxwububx.png" alt="" />
        )}
      </button>
    </div>
  );
}
