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
          <p className="pb-4 p-4">
            <b>We&apos;re ready to roll.</b> With existing technology, you can deploy AI enhanced software within your business today.
          </p>

          <p className="p-4">
            With our focus on <acronym title="Large Language Model">LLM technology</acronym> we can help you integrate with <a href="https://platform.openai.com">OpenAI</a> or other cloud based services.
          </p>

          <h2 className="p-4 pt-8 text-2xl font-bold">
            AI Technology Use Cases & Inspiration
          </h2>

          <p className="p-4">We want you to know that we&apos;re here to provide practical solutions using AI, below are a couple of examples of what can be deployed right now.</p>

          <h3 className="p-4 text-xl"><span className="font-bold">Semantic Search</span>: Harness the Power of Understanding</h3>

          <p className="p-4">
            While a lot of search engines are based on keywords, semantic search goes beyond keyword matching to understand the intent and context behind search queries.
            This has become possible with the advent of large language models.

            <br /><br />
            Semantic search takes search terms, splits them up into tokens (like words or phrases), and turns those tokens into vectors (math numbers) which the Large Language Model
            then analyzes to grasp the deep meaning of your words, allowing it to match your query with the most relevant information or answers by <b><i>comparing meaning</i></b>.

            <br /><br />
            This basic building block is one powerful tool in the AI toolbox.
          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">Unstructured to Structured Data</span>: Unlock the full potential</h3>

          <p className="p-4">
            While handling vast amounts of data, businesses often encounter a mix of unstructured information - like emails,
            social media interactions, and documents that traditional databases can&apos;t easily organize or understand.
            <br /><br />
            Large Language Models meticulously analyze unstructured data, identifying key elements, themes, and patterns.

            It can then organize these insights into structured formats - such as tables or databases - that are easily searchable and analyzable.
            <br />
            <br />
            We can provide software which goes beyond what LLMs can do out of the box, by integrating with your existing data sources and mixing AI with good old fashioned software engineering.

          </p>

          <hr />

          <h3 className="p-4 text-xl"><span className="font-bold">And the rest...</span></h3>
          <p className="p-4">The above are just two practical examples of what&apos;s now possible, but <i>&quot;that&apos;s not all!&quot;</i></p>
          <p className="p-4">We&apos;re happy to have a chat about what AI can do for you, whether it&apos;s something from the above or one of many other use cases.<br /><br /> <i>( Yes, if you want an AI chatbot, you can talk to us about that as well! )</i></p>

          <hr />

          <p className="p-4">
            <a href="mailto:mail@superlinear.com">mail@superlinear.com</a> &middot; <a href="tel:+6498877448">+64 9 8877 448</a>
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

        {/* <a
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
