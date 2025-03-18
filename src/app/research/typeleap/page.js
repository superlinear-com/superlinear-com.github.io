import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
    title: 'TypeLeap - Superlinear Research',
    description: 'Experiment in as-you-type intent recognition - A research report by Superlinear',
}

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between p-24">
            <div className="z-20 w-full max-w-5xl items-center justify-between text-sm lg:flex">
                <h1 className="font-bold fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30 text-lg">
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
                <div className="z-10 m-8 mb-16 max-w-2xl block text-lg">

                    <h2 className="pb-4 text-3xl font-bold">TypeLeap</h2>
                    <h3 className="pb-8 text-xl italic">LLM Powered Reactive Intent UI/UX</h3>

                    <div className="research-meta pb-8">
                        <p><strong>Published:</strong> March 2025</p>
                        <p><strong>Authors:</strong> Eaden McKee @ Superlinear NZ</p>
                    </div>

                    <h4 className="text-xl font-bold pb-4">Overview</h4>
                    <p className="pb-6">
                        TypeLeap is an experimental framework that goes beyond autocomplete to create dynamic interfaces that anticipate user needs. Using Large Language Models (LLMs), TypeLeap detects user intent as they type and adapts the interface in real-time to provide a more intuitive experience.
                    </p>

                    <blockquote className="text-lg border-l-4 border-gray-300 pl-4 my-4 italic">
                        &ldquo;TypeLeap is a groundbreaking advancement in user interface design.&rdquo;
                    </blockquote>

                    <p className="pb-6">
                        TypeLeap demonstrates how &ldquo;reactive intent&rdquo; UIs can &ldquo;read the user&apos;s mind&rdquo; and &ldquo;do the right thing&rdquo; in real-time as they type.
                    </p>

                    <h4 className="text-xl font-bold pb-4">Key Innovations</h4>
                    <ul className="list-disc pl-6 pb-6 space-y-2">
                        <li>Real-time intent recognition based on partial user input</li>
                        <li>Dynamic UI elements that adapt to detected user intent</li>
                        <li>Proactive interface suggestions based on typing patterns</li>
                        <li>Faster, more intuitive workflows with less mode switching</li>
                    </ul>

                    <h4 className="text-xl font-bold pb-4">Applications</h4>
                    <ul className="list-disc pl-6 pb-6 space-y-2">
                        <li>Smart search interfaces that differentiate between query types</li>
                        <li>Knowledge management systems with context-aware suggestions</li>
                        <li>Interactive AI assistants with dynamic UI components</li>
                        <li>Productivity tools with intent-driven workflow optimization</li>
                    </ul>

                    <div className="flex flex-col space-y-6 mt-8 mb-8">
                        <a href="https://www.typeleap.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 text-center text-sm inline-block max-w-xs mx-auto">
                            Visit TypeLeap.com for Demo and Full Report
                        </a>
                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                            Try the live demo where you can type phrases like &quot;apples are great&quot;, &quot;apples.com&quot;, &quot;what are apples?&quot;, or &quot;slice apples&quot; to see how TypeLeap detects different intents from your input.
                        </p>
                    </div>

                    <div className="flex space-x-4 pt-4 mt-6">
                        <Link href="/research" className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 text-sm">
                            ← Back to Research
                        </Link>
                        <a href="mailto:mail@superlinear.nz" className="px-3 py-1 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 text-sm">
                            Contact Us
                        </a>
                    </div>

                </div>
            </div>

            <div className="mb-32 grid text-center lg:mb-0 lg:grid-cols-1 lg:text-left">
                <a
                    href="/research"
                    className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
                >
                    <h2 className={`mb-3 text-2xl font-semibold`}>
                        Research Hub{' '}
                        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                            -&gt;
                        </span>
                    </h2>
                    <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
                        View all research reports and publications.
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
                        Discover how we apply our research in practical business solutions.
                    </p>
                </a>
            </div>
        </main>
    )
}
