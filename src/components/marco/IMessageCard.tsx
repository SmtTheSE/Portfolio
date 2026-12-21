import { FormEvent, useEffect, useRef, useState } from 'react';
import profileAvatar from '../../assets/profile-avatar.webp';

type Message = {
    id: number;
    from: 'sitt' | 'visitor';
    text: string;
};

type Step = 'idle' | 'name' | 'message' | 'done';

type Props = {
    inputId?: string;
    className?: string;
};

export default function IMessageCard({ inputId = 'imessage-input', className = '' }: Props) {
    const [step, setStep] = useState<Step>('idle');
    const [visitorName, setVisitorName] = useState('');
    const [draft, setDraft] = useState('');
    const [typing, setTyping] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            from: 'sitt',
            text: 'hey! want to build something together or just say hi? drop a message below.',
        },
        {
            id: 2,
            from: 'visitor',
            text: "let's chat 👋",
        },
    ]);

    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const box = scrollRef.current;
        if (!box) return;
        box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    }, [messages, typing]);

    const activate = () => {
        if (step !== 'idle') {
            inputRef.current?.focus();
            return;
        }
        setStep('name');
        setTyping(true);
        window.setTimeout(() => {
            setTyping(false);
            setMessages((prev) => [
                ...prev,
                { id: Date.now(), from: 'sitt', text: "what's your name?" },
            ]);
            inputRef.current?.focus();
        }, 420);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = draft.trim();
        if (!trimmed) {
            if (step === 'idle') activate();
            return;
        }

        const userMsg: Message = { id: Date.now(), from: 'visitor', text: trimmed };
        setMessages((prev) => [...prev, userMsg]);
        setDraft('');

        if (step === 'idle' || step === 'name') {
            setVisitorName(trimmed);
            setStep('message');
            setTyping(true);
            window.setTimeout(() => {
                setTyping(false);
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now() + 1,
                        from: 'sitt',
                        text: `hey ${trimmed}! what's on your mind?`,
                    },
                ]);
            }, 480);
        } else {
            setStep('done');
            setTyping(true);
            const subject = encodeURIComponent(`Message from ${visitorName || 'Portfolio Visitor'}`);
            const body = encodeURIComponent(`${trimmed}\n\n— ${visitorName || 'Sent from sittminthar.from-mm.dev'}`);
            const mailtoUrl = `mailto:sittminthar005@gmail.com?subject=${subject}&body=${body}`;

            window.setTimeout(() => {
                setTyping(false);
                setMessages((prev) => [
                    ...prev,
                    {
                        id: Date.now() + 1,
                        from: 'sitt',
                        text: 'got it! opening your mail app so it lands straight in my inbox ✉️',
                    },
                ]);
                window.location.href = mailtoUrl;
            }, 520);
        }
    };

    return (
        <article
            aria-label="Send Sitt a message"
            onClick={() => {
                if (step === 'idle') activate();
            }}
            className={`bento-tile flex h-[288px] w-full flex-col justify-between overflow-hidden rounded-[24px] sm:h-[328px] sm:rounded-[32px] ${
                step === 'idle' ? 'cursor-pointer' : ''
            } ${className}`}
        >
            {/* Scrollable chat thread */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-5 pt-[18px] pb-2 sm:px-7"
            >
                <div className="flex flex-col gap-3">
                    {messages.map((msg, i) => {
                        const isSitt = msg.from === 'sitt';
                        const showHeader = isSitt && (i === 0 || messages[i - 1].from !== 'sitt');
                        return isSitt ? (
                            <div key={msg.id} className="flex items-end gap-2.5 max-w-[88%]">
                                {showHeader ? (
                                    <img
                                        src={profileAvatar}
                                        alt="Cartoon portrait of Sitt Min Thar"
                                        className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 rounded-full bg-[#C2E8FC] object-cover"
                                    />
                                ) : (
                                    <div className="w-10 sm:w-12 shrink-0" />
                                )}
                                <div className="min-w-0">
                                    {showHeader && (
                                        <p className="mb-1 ml-3 text-[13px] sm:text-[14px] leading-[1.25] text-[#8e8d94]">
                                            Sitt
                                        </p>
                                    )}
                                    <div className="relative rounded-[24px] rounded-bl-[8px] bg-[#e9e9eb] px-4 py-2.5 text-[16px] sm:text-[19px] leading-[1.25] text-black">
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div key={msg.id} className="flex justify-end">
                                <div className="max-w-[82%] rounded-[24px] rounded-br-[8px] bg-[#0078ff] px-4 py-2.5 text-[16px] sm:text-[19px] leading-[1.25] text-white">
                                    {msg.text}
                                </div>
                            </div>
                        );
                    })}

                    {typing && (
                        <div className="flex items-end gap-2.5">
                            <div className="w-10 sm:w-12 shrink-0" />
                            <div className="inline-flex items-center gap-1.5 rounded-[24px] rounded-bl-[8px] bg-[#e9e9eb] px-4 py-3.5">
                                <span className="imessage-dot h-2 w-2 rounded-full bg-[#8e8d94]" />
                                <span className="imessage-dot h-2 w-2 rounded-full bg-[#8e8d94]" />
                                <span className="imessage-dot h-2 w-2 rounded-full bg-[#8e8d94]" />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom input bar matching marco.fyi */}
            <form
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-3 px-5 pb-5 pt-2 sm:px-6"
            >
                <a
                    href="mailto:sittminthar005@gmail.com"
                    aria-label="Send email"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#8e8d94] transition-colors hover:text-black"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M3.5 5.5h17A1.5 1.5 0 0 1 22 7v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17V7a1.5 1.5 0 0 1 1.5-1.5Zm0 2v.4l8.5 5.3 8.5-5.3V7.5L12 12.8 3.5 7.5Z" />
                    </svg>
                </a>

                <a
                    href="https://bsky.app/profile/sitt03.bsky.social"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message on Bluesky"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#8e8d94] transition-colors hover:text-[#4a99e9]"
                >
                    <svg width="22" height="22" viewBox="0 0 600 530" fill="currentColor" aria-hidden="true">
                        <path d="m135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z" />
                    </svg>
                </a>

                <div
                    className={`flex h-[48px] flex-1 items-center rounded-[80px] border-[2.2px] border-[#c4c4c6] bg-transparent pl-5 pr-2 transition-opacity ${
                        step === 'idle' ? 'opacity-60 hover:opacity-100' : 'opacity-100'
                    }`}
                >
                    <input
                        id={inputId}
                        ref={inputRef}
                        type="text"
                        value={draft}
                        onFocus={() => {
                            if (step === 'idle') activate();
                        }}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder={
                            step === 'name'
                                ? 'Your name...'
                                : step === 'message'
                                  ? 'Type your message...'
                                  : 'iMessage'
                        }
                        aria-label="Write a message"
                        className="w-full bg-transparent text-[17px] sm:text-[18px] text-black placeholder-[#c4c4c6] outline-none"
                    />
                    <button
                        type="submit"
                        aria-label="Send message"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
                            draft.trim() ? 'bg-[#0078ff] hover:bg-[#0066db]' : 'bg-[#c4c4c6]'
                        }`}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="12" y1="19" x2="12" y2="5" />
                            <polyline points="5 12 12 5 19 12" />
                        </svg>
                    </button>
                </div>
            </form>
        </article>
    );
}
