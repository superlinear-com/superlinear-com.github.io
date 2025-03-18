import Image from 'next/image'
import Link from 'next/link'

export const metadata = {
    title: 'Your Codebase is a Monolith. AI is Coming for It. // Software Architecture 2.0 // Superlinear Research',
    description: 'Software architecture in the age of AI Engineers - A research report by Superlinear',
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

                    <h2 className="pb-4 text-3xl font-bold">Your Codebase is a Monolith. <br />AI is Coming for It.</h2>
                    <h3 className="pb-8 text-sm italic">Software Architecture 2.0</h3>
                    <h4 className="text-lg italic">[Part One]</h4>

                    <div className="research-meta pb-8">
                        <p><strong>Published:</strong> March 2025</p>
                    </div>

                    <div className="article-content space-y-4">
                        <p>
                            Early in my career, an engineering leader shared a valuable lesson: </p>
                        <blockquote className="text-lg border-l-4 border-gray-300 px-6 py-4 my-6 italic bg-gray-50/30 dark:bg-gray-800/30">
                            &ldquo;Your first job is to write code I can understand. Your second job is to write code that works.&rdquo;
                        </blockquote>

                        <p>
                            We&apos;ve optimized our codebases for human readability and collaboration. But the rapid evolution of AI coding assistants means that now, we&apos;re not just coding for human teammates; we&apos;re coding alongside AI engineers that operate under vastly different constraints.
                        </p>

                        <p>
                            Your code will be read, modified, and extended by both human and AI engineers, and our sprawling, interconnected codebases are poorly suited for AI collaboration. The advice emphasizing readability now takes on new meaning.
                        </p>

                        <h4 className="text-xl font-bold pt-6 pb-4">The Core Problem: AI&apos;s Limited Context Window</h4>

                        <p>
                            Today&apos;s large language models (LLMs)&#x2014;the backbone of tools like Copilot, Claude Code, Windsurf, Cursor and other code-generation tools are powerful but face a crucial limitation: their limited context window.
                        </p>

                        <p>
                            This &ldquo;short-term memory&rdquo; typically fits individual classes or smaller code segments, not entire codebases. For AI to approach human-level accuracy and usefulness, it needs not only code but also the broader product context humans inherently have: product decisions, design documents, API documentation, domain knowledge, inspiration, and more.
                        </p>

                        <p>
                            This limitation is further compounded by the fact that the AI&apos;s generated output itself consumes part of the limited context window. Attempting large rewrites or extensive modifications with detailed prompts can easily lead to <code>context overflow</code>, significantly hindering the AI&apos;s effectiveness.
                        </p>

                        <p>
                            Research such as the <a className="text-blue-800 underline" href="https://github.com/gkamradt/LLMTest_NeedleInAHaystack">needle in a haystack</a> test demonstrates that even when input tokens fit within a model&apos;s defined context window, the model&apos;s performance deteriorates as the context window fills up. Notably, these tests merely involved retrieving a single fact from a large context, not deeply understanding or integrating multiple complex contexts.
                        </p>

                        <p>AI code assistants struggle with monolithic codebases in predictable ways:</p>

                        <ul className="list-disc pl-6 space-y-2 py-4">
                            <li><strong>Increased Code Redundancy:</strong> AI tools, lacking global context, unknowingly reimplement existing features hidden deep within the system. Humans already inadvertently create redundancy; AI exacerbates it significantly.</li>
                            <li><strong>Logic Drift and Subtle Bugs:</strong> When AI operates on a limited context window, subtle errors and inconsistencies creep in, akin to a surgeon lacking the patient&apos;s medical history.</li>
                            <li><strong>Feature Regression and Side Effects:</strong> Complex systems rely heavily on implicit dependencies. An AI making seemingly isolated changes can unintentionally break existing functionality.</li>
                        </ul>

                        <p>
                            These aren&apos;t hypothetical concerns; early AI-adopters have already encountered these patterns, highlighting AI&apos;s difficulty navigating monolithic architectures.
                        </p>

                        <h4 className="text-xl font-bold pt-6 pb-4">Introducing Software Architecture 2.0: Optimized for AI</h4>

                        <p>
                            To leverage the full potential of AI coding assistants, we must rethink our software architectures. We need Software Architecture 2.0&#x2014;architectures designed explicitly for easy navigation by AI and humans alike.
                        </p>

                        <h5 className="text-lg font-bold pt-4 pb-2">Priority #1: Extreme Modularity and Isolation</h5>

                        <p>
                            At its core, Software Architecture 2.0 prioritizes extreme modularity and isolation. Instead of skyscraper-sized monoliths, think of your architecture as a city of smaller, interconnected buildings. Each module should be:
                        </p>

                        <ul className="list-disc pl-6 space-y-2 py-4">
                            <li><strong>Context Window-Friendly:</strong> Small enough to fit entirely within an AI&apos;s context window, maximizing the effectiveness of AI-driven code assistance.</li>
                            <li><strong>Independently Understandable:</strong> Self-contained, with minimal dependencies, enabling both humans and AI to quickly grasp functionality.</li>
                            <li><strong>Explicitly Defined with Clear Interfaces:</strong> Clear APIs reduce cognitive load and streamline AI interactions, avoiding unintentional side effects.</li>
                        </ul>

                        <h5 className="text-lg font-bold pt-4 pb-2">Priority #2: Languages with Robust Code Analysis and Introspection</h5>

                        <p>
                            The second critical priority is adopting languages and tools with robust code analysis, introspection capabilities, and powerful language servers (e.g., TypeScript, Rust, Elixir, Go). Historically, good tooling was always valuable but often considered a secondary factor. Now, its importance has significantly increased because AI assistants rely heavily on these capabilities to understand and navigate code effectively. Clearer introspection directly enhances the AI&apos;s ability to produce accurate, context-aware code.
                        </p>

                        <h5 className="text-lg font-bold pt-4 pb-2">Priority #3: Rapid, Comprehensive Testing</h5>

                        <p>
                            Fast, reliable test suites significantly boost productivity, particularly since AI-generated code doesn&apos;t always get things right on the first attempt. Rapid testing and robust checks enable quicker iteration cycles, helping AI detect and self-correct mistakes iteratively, ultimately enhancing code reliability and developer confidence.
                        </p>

                        <h4 className="text-xl font-bold pt-6 pb-4">Why Rewriting Could Actually Make Sense This Time</h4>

                        <p>
                            Joel Spolsky famously called rewrites &ldquo;<a className="text-blue-800 underline" href="https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/">the single worst strategic mistake</a>&rdquo; a software company can make. </p>

                        <p>25 years later, in the age of AI, the calculus might have shifted - especially considering that AI itself can carry out much of the rewriting process.
                        </p>

                        <p>
                            If re-architecting your software to better harness AI <i>actually unlocks the productivity of nearly &ldquo;free&rdquo; AI engineers</i>, the long-term payoff could be enormous. A one-time strategic rewrite&#x2014;especially incremental&#x2014;could substantially outweigh the ongoing cost and friction of maintaining a monolith that AI struggles to navigate effectively.
                        </p>

                        <p>
                            This scenario <i>could genuinely be</i> one of the rare exceptions where rewriting isn&apos;t just justified but strategically essential to leverage the transformative potential of AI.
                        </p>

                        <p>Maybe today isn&apos;t the day, but it&apos;s coming very very soon.</p>

                        <h4 className="text-xl font-bold pt-6 pb-4">Practical Steps for Transitioning</h4>

                        <p>Transitioning to AI-friendly architecture involves:</p>

                        <ul className="list-disc pl-6 space-y-2 py-4">
                            <li><strong>Incremental Modularization:</strong> Gradually extract features and domain logic into independent modules.</li>
                            <li><strong>Adopt Modular Design from Day One:</strong> Strictly enforce small modules and clear interfaces in new development.</li>
                            <li><strong>Leverage Modular Architectural Patterns:</strong> Patterns such as hexagonal architecture, bounded contexts, or component-based design inherently promote AI-friendly modularity.</li>
                            <li><strong>Enforce Small, Focused Code Units:</strong> Use linting and coding standards to keep functions and files small and manageable.</li>
                            <li><strong>Invest Heavily in Rapid Testing:</strong> Prioritize comprehensive, fast-running unit tests, empowering rapid iteration and verification by AI.</li>
                        </ul>

                        <p>
                            AI coding assistants aren&apos;t a passing trend; they&apos;re reshaping software engineering. Architecting our systems for seamless AI navigation isn&apos;t just accommodating machines&#x2014;it&apos;s enhancing software quality, reliability, and maintainability for <b>both</b> humans and AI.
                        </p>

                        <p className="italic pt-4">
                            Part Two coming soon: We&apos;ll explore concrete case studies and explore practical tooling and languages best suited for the AI-enhanced coding landscape.
                        </p>
                    </div>
                    <div className="flex space-x-4 pt-8 mt-6">
                        <p className="text-sm p-4"><strong>Authors:</strong> Eaden McKee, Superlinear Research Team</p>
                    </div>

                    <div className="flex space-x-4 pt-8 mt-6">
                        <Link href="/research" 
                            className="relative px-6 py-2 group rounded-lg overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 group-hover:from-blue-500/30 group-hover:via-purple-500/30 group-hover:to-pink-500/30 border border-white/10 rounded-lg"></div>
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                            <span className="relative flex items-center">
                                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Back to Research
                            </span>
                        </Link>
                        <a href="mailto:mail@superlinear.nz" 
                            className="relative px-6 py-2 group rounded-lg overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 group-hover:from-blue-500/30 group-hover:via-purple-500/30 group-hover:to-pink-500/30 border border-white/10 rounded-lg"></div>
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                            <span className="relative flex items-center">
                                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M12 16L12 8M12 8L8 12M12 8L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                                Contact Us
                            </span>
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
