"use client";

import { Button } from "@relume_io/relume-ui";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import React from "react";

const useRelume = () => {
  const { scrollYProgress } = useScroll();
  const opacityContent = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const opacityOverlay = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [3.2, 1]);

  return {
    opacityContent,
    opacityOverlay,
    scale,
  };
};

export function Header83() {
  const useActive = useRelume();
  return (
    <section id="relume" className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          className="flex h-full items-center justify-center"
          style={{ opacity: useActive.opacityContent }}
        >
          <div className="px-[5%] py-16 md:py-24 lg:py-28">
            <div className="relative z-10 mx-auto max-w-lg text-center">
              <h1 className="mb-5 text-6xl font-bold text-text-alternative md:mb-6 md:text-9xl lg:text-10xl">
                Trade moves fast in the Kingdom
              </h1>
              <p className="text-text-alternative md:text-md">
                Laima connects you to what matters. No app. No friction. Just
                WhatsApp and results that speak for themselves—98% open rates,
                same-day delivery, and the reliability of someone who knows your
                neighborhood.
              </p>
              <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
                <Button title="Start now">Start now</Button>
                <Button title="Learn more" variant="secondary-alt">
                  Learn more
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="absolute inset-0 z-0">
          <motion.div
            className="absolute inset-0 z-10 bg-black/50"
            style={{ opacity: useActive.opacityOverlay }}
          />
          <motion.div
            style={{ scale: useActive.scale }}
            className="grid size-full auto-cols-fr grid-cols-1 gap-x-4 gap-y-4 md:grid-cols-3"
          >
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-1.webp"
                alt="Laima delivery scene in Maseru"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative">
              <Image
                src="/images/hero-mosaic-2.webp"
                alt="Laima Captain on a motorbike"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-3.webp"
                alt="Packages ready for delivery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-4.webp"
                alt="Laima logistics coordination"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative">
              <Image
                src="/images/hero-mosaic-5.webp"
                alt="A Laima trader receiving a delivery"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-6.webp"
                alt="Mountain roads around Maseru"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-7.webp"
                alt="Laima eco-friendly packaging"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative">
              <Image
                src="/images/hero-mosaic-8.webp"
                alt="Laima Captain navigating the city"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
            <div className="relative hidden md:block">
              <Image
                src="/images/hero-mosaic-9.webp"
                alt="Community commerce in Lesotho"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
