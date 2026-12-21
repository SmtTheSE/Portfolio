import profileAvatar from '../../assets/profile-avatar.webp';

type Props = {
    variant?: 'about' | 'contact';
    className?: string;
};

export default function SocialCard({ variant = 'about', className = '' }: Props) {
    const isContact = variant === 'contact';

    return (
        <article
            aria-label="Bluesky profile"
            className={`bento-tile flex h-auto w-full flex-col justify-between gap-4 rounded-[24px] p-5 sm:h-[328px] sm:gap-0 sm:rounded-[32px] sm:p-6 ${className}`}
        >
            {/* Top row: avatar + name/handle + 56x56 blue app badge */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <img
                        src={profileAvatar}
                        alt="Cartoon portrait of Sitt Min Thar"
                        className="h-12 w-12 shrink-0 rounded-full bg-[#C2E8FC] object-cover"
                    />
                    <div className="min-w-0">
                        <p className="truncate text-[17px] font-bold leading-[1.2] text-black">
                            {isContact ? 'sitt min thar' : 'Sitt Min Thar'}
                        </p>
                        <p className="truncate text-[16px] font-normal leading-[1.4] text-[#949495]">
                            @sitt03.bsky.social
                        </p>
                    </div>
                </div>

                <a
                    href="https://bsky.app/profile/sitt03.bsky.social"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Bluesky profile"
                    className="app-badge flex shrink-0 items-center justify-center bg-[#4a99e9] text-white"
                >
                    <svg width="30" height="30" viewBox="0 0 600 530" fill="currentColor" aria-hidden="true">
                        <path d="m135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z" />
                    </svg>
                </a>
            </div>

            {/* Bio copy */}
            <p className="text-[20px] font-normal leading-[1.35] text-black sm:mt-4 sm:text-[24px]">
                software engineer &bull;{' '}
                <a
                    href="https://beekrowd.com/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1685c7] hover:underline"
                >
                    @beekrowd
                </a>{' '}
                <a
                    href="https://bravestep.ai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1685c7] hover:underline"
                >
                    @bravestep
                </a>{' '}
                <a
                    href="https://malibu.tech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1685c7] hover:underline"
                >
                    @malibu
                </a>
            </p>

            {/* Bottom pill CTA */}
            <a
                href="https://bsky.app/profile/sitt03.bsky.social"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn flex h-[48px] w-full items-center justify-center px-4 text-[16px] font-medium leading-[22px] text-black"
            >
                <span>{isContact ? 'DM Me' : 'Read Bluesky posts'}</span>
            </a>
        </article>
    );
}
