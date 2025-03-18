'use client';

import Image from 'next/image'
import { stagger, inView } from "motion";
import { useEffect } from 'react';
import { useMotionAnimate} from 'motion-hooks';

export default function Home() {
  const { play, isFinished, replay } = useMotionAnimate(
    '.section',
    { x: 100, opacity: 1 },
    {
        delay: stagger(0.2),
        duration: 0.5,
        ease: 'easeInOut',},
  );

// Play the animation on mount of the component
  useEffect(() => {
    inView('.section' , ({ target }) => {
    play();
    })
  }, [play]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-20 w-full max-w-5xl items-center justify-between text-sm lg:flex">
        <h1 className="font-bold fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30 text-3xl">
          superlinear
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
          <p className="pb-4">Creating something truly exceptional requires a non-linear approach. That&apos;s where Superlinear® comes in.</p>
          <p className="pb-4">
            We&apos;re a boutique software development agency that specialises in providing custom <acronym title="Artificial Intelligence">AI</acronym> enhanced software to companies in New Zealand and around the world. With decades of experience working with cutting-edge tech and innovative companies, we excel at crafting quality software that truly adds value to your business.
          </p>
        </div>
      </div>



      <div
      className=" mb-32 grid text-center lg:mb-0 lg:grid-cols-1 lg:text-left">
        <a
          href="/ai-software-solutions"
          className="section group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            AI Solutions{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Learn about what we do best; building AI software that helps your business.
          </p>
        </a>

        <a
          href="/about"
          className="section group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800 hover:dark:bg-opacity-30"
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
          className="section group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800 hover:dark:bg-opacity-30"
        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            Research{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Explore our latest research on AI and software development.
          </p>
        </a>
        <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-[240px] after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px]">
        <div className="z-10 m-8 mb-16 max-w-lg block text-lg">
          <p className="pb-4 font-bold">Contact Us</p>
          <p className="pb-4">
            We&apos;d love to hear from you. If you&apos;re interested in working with us, or just want to find out more about what we do, please get in touch.
            <br /><br /><a href="mailto:mail@superlinear.nz">mail@superlinear.nz</a> &middot; <a href="tel:+6498877448">+64 9 8877 448</a>

          </p>
        </div>
      </div>
        {/* <a
          href="/ai-demos"
          className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"

        >
          <h2 className={`mb-3 text-2xl font-semibold`}>
            AI Demos{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            See some of the AI software we&apos;ve built in action.
          </p>
        </a> */}


      </div>

    </main>
  )
}
