import { lazy, Suspense } from 'react';

const AtprotoIdentity = lazy(() => import('../atproto/AtprotoIdentity'));
const NowSection = lazy(() => import('../atproto/NowSection'));
const ActivityFeed = lazy(() => import('../atproto/ActivityFeed'));
const CommunityGarden = lazy(() => import('../atproto/CommunityGarden'));
const GardenNotes = lazy(() => import('../atproto/GardenNotes'));

function LabFallback() {
    return (
        <div className="mx-auto max-w-[1400px] px-4 py-12">
            <div className="h-32 animate-pulse rounded-[32px] bg-[#f7f7f9]" />
        </div>
    );
}

export default function LabBento() {
    return (
        <section
            aria-label="AT Protocol Lab"
            className="mx-auto mt-5 w-full max-w-[1400px] px-4 pb-[108px] sm:px-6 md:mt-[88px] md:px-4 md:pb-[120px]"
        >
            <div className="bento-tile mb-6 p-6 sm:p-8">
                <p className="mb-3 text-[12px] font-medium uppercase leading-none text-[#747474]">
                    AT://PROTOCOL EXPERIMENTS
                </p>
                <h1 className="text-[24px] sm:text-[31px] font-medium leading-[1.25] tracking-[-0.4px] text-black">
                    Lab.
                </h1>
                <p className="mt-3 max-w-[58ch] text-[16px] sm:text-[18px] leading-[1.7] text-[#707070]">
                    Small live experiments built on the AT Protocol: a decentralized identity badge, a Now card,
                    streamed Bluesky posts, a community garden, and portable notes.
                </p>
            </div>

            <div className="bento-tile overflow-hidden py-4">
                <Suspense fallback={<LabFallback />}>
                    <AtprotoIdentity />
                    <NowSection />
                    <ActivityFeed />
                    <CommunityGarden />
                    <GardenNotes />
                </Suspense>
            </div>
        </section>
    );
}
