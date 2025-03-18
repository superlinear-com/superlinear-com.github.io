import Image from 'next/image'

export const metadata = {
    title: 'Superlinear Research',
    description: 'Superlinear - AI Research and Publications',
}

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="z-20 w-full max-w-5xl items-center justify-between text-sm lg:flex">
                <h1 className="font-bold fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30 text-lg">
                    Research
                </h1>
                <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
                    <a
                        className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
                        href="/"
                    >
                        <Image
                            src="/superlinear.svg"
                            alt="Superlinear Logo"
                            className="dark:invert"
                            width={100}
                            height={24}
                            priority
                        />
                    </a>
                </div>
            </div>

            <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px]">
                <div className="z-10 m-8 mb-16 max-w-lg block text-lg">

                    <h2 className="pb-4 text-2xl font-bold">Superlinear Research</h2>

                    <p className="pb-4">At Superlinear, we believe in pushing the boundaries of what&apos;s possible with AI and software development. Our research efforts focus on practical applications of cutting-edge technologies to solve real-world problems.</p>

                    <p className="pb-6">
                        We&apos;re excited to share our latest research on AI and software development. Our research team explores cutting-edge topics in artificial intelligence, software architecture, and human-AI collaboration.
                    </p>

                    <div className="mt-8 space-y-12">
                        <div className="research-item">
                            <h3 className="text-xl font-bold pb-2">Software Architecture 2.0</h3>

                            <p className="pb-4">Your Codebase is a Monolith. AI is Coming for It.</p>
                            <h4 className="text-lg pb-4 italic">Rearchitecting software for effective AI collaboration</h4>
                            <p className="pb-4">
                                This research explores how the rise of AI coding assistants is challenging traditional monolithic software architectures. We analyze the limitations of current AI models, introduce principles for building AI-friendly codebases, and examine why strategic rewrites—historically discouraged—might now become critical to harnessing AI&apos;s full potential.
                            </p>
                            <a href="/research/software-architecture-2" className="text-blue-500 hover:underline">Read the full report →</a>
                        </div>

                        <hr className="my-8 border-t border-gray-300 dark:border-gray-700" />

                        <div className="research-item">
                            <h3 className="text-xl font-bold pb-2">TypeLeap</h3>
                            <h4 className="text-lg pb-4 italic">Experiment in as-you-type intent recognition</h4>
                            <p className="pb-4">
                                TypeLeap is our experimental framework for real-time user intent recognition. This report details our approach to predictive interaction, where systems anticipate user needs based on partial input, creating more responsive and intuitive interfaces.
                            </p>
                            <a href="/research/typeleap" className="text-blue-500 hover:underline">Read the full report →</a>
                        </div>
                    </div>

                    <p className="p-4 pt-8">
                        For more information about our research initiatives or to discuss potential collaborations, please contact us.
                    </p>
                    <p className="p-4">
                        <a href="mailto:mail@superlinear.nz">mail@superlinear.nz</a> &middot; <a href="tel:+6498877448">+64 9 8877 448</a>
                    </p>
                </div>
            </div>

            <div className="mb-32 grid text-center lg:mb-0 lg:grid-cols-1 lg:text-left">
                <a
                    href="/"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
                >
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        Home{' '}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        Return to our main page.
                    </p>
                </a>

                <a
                    href="/about"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
                >
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        About{' '}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        Learn about our team and experience.
                    </p>
                </a>

                <a
                    href="/ai-software-solutions"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
                >
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        AI Solutions{' '}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        Discover our AI software solutions for your business.
                    </p>
                </a>
            </div>
        </main>
    )
}
