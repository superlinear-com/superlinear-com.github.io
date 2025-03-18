import Image from 'next/image'

export const metadata = {
  title: 'Superlinear - AI Software Solutions',
  description: 'Superlinear - AI Software Development. Auckland, NZ',
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-20 w-full max-w-5xl items-center justify-between text-sm lg:flex">
        <h1 className="font-bold fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30 text-lg">
          <acronym title="Artificial Intelligence">AI</acronym>&nbsp;Software Solutions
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
          <h2 className="p-4 pt-8 text-2xl font-bold">
            Transform Your Business with AI
          </h2>

          <p className="p-4">
            Using current AI technology, your business can implement intelligent automation and enhanced capabilities today. We focus on Large Language Model (LLM) technology and help integrate with OpenAI and other cloud-based AI services.
          </p>

          <h2 className="p-4 pt-8 text-2xl font-bold">
            AI Capabilities & Use Cases
          </h2>

          <p className="p-4">Here are key areas where AI can deliver practical results:</p>

          <h3 className="p-4 text-xl"><span className="font-bold">AI Agent Automation</span></h3>

          <p className="p-4">
            AI agents are intelligent digital workers that can:
            <br /><br />
            • Handle customer inquiries autonomously
            <br />
            • Automate data processing between systems
            <br />
            • Manage tasks and optimize workflows
            <br />
            • Learn from interactions to improve over time
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">AI-Enhanced Developer Tools</span></h3>

          <p className="p-4">
            AI tools for development teams that provide:
            <br /><br />
            • Code completion and generation assistance
            <br />
            • Debugging and error detection support
            <br />
            • Context-aware documentation and reference
            <br />
            • Knowledge and skill development resources
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">RAG Search Systems</span></h3>

          <p className="p-4">
            Retrieval-Augmented Generation search capabilities that:
            <br /><br />
            • Understand query meaning beyond keywords
            <br />
            • Connect to various knowledge sources
            <br />
            • Generate summaries and direct answers
            <br />
            • Adapt to evolving information needs
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">AI-first UX Consulting</span></h3>

          <p className="p-4">
            Reimagining user experience with AI integration:
            <br /><br />
            • AI-powered interface design principles
            <br />
            • Contextual personalization strategies
            <br />
            • Predictive and adaptive interactions
            <br />
            • Ethical AI implementation in user workflows
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">LLM Operations</span></h3>

          <p className="p-4">
            Infrastructure and operations for AI systems:
            <br /><br />
            • Deployment and management solutions
            <br />
            • Performance monitoring and optimization
            <br />
            • Scalability and reliability planning
            <br />
            • Security and governance frameworks
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">AI Voice Interfaces</span></h3>

          <p className="p-4">
            Voice technology applications including:
            <br /><br />
            • Voice-activated assistants and controls
            <br />
            • Hands-free workflow automation
            <br />
            • Accessibility enhancements
            <br />
            • Natural language interaction systems
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">Additional Applications</span></h3>

          <p className="p-4">
            These represent just some of the AI applications ready to deploy. We&apos;re here to discuss how these or other AI solutions might fit your specific business needs.
            <br /><br />
            (And yes, we build AI chatbots too.)
          </p>

          <hr />

          <p className="pb-6">
            We&apos;re at the forefront of AI software development, helping businesses leverage cutting-edge AI technology to solve real-world problems.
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
            Learn about what we do best; building software that helps your business grow.
          </p>
        </a>
        <a
          href="/about"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800 hover:dark:bg-opacity-30"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            About{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            We&quot;ve worked with top companies in the New Zealand, Australia, the UK and around the world.
          </p>
        </a>

        <a
          href="/research"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800 hover:dark:bg-opacity-30"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Research{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            View our latest research and insights into AI and software development.
          </p>
        </a>

        {/* <a
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800 hover:dark:bg-opacity-30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Clients{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            We&quot;ve worked with top companies in the New Zealand, Australia, the UK and around the world.
          </p>
        </a> */}

        {/* <a
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Demos{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Explore the Next.js 13 playground.
          </p>
        </a> */}

        {/* <
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Contact{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Instantly deploy your Next.js site to a shareable URL with Vercel.
          </p>
        </a> */}
      </div>
    </main>
  )
}
