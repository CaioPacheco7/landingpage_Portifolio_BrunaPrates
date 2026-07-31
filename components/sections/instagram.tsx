"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

const posts = [
  { image: "/images/post_instaDRBRUNA/post_foto1.jpg", label: "Post recente" },
  { image: "/images/bruna/bruna-formatura.jpg", label: "Formatura" },
  { image: "/images/bruna/bruna-cta.jpg", label: "Bruna Prates" },
];

export function InstagramFeed() {
  return (
    <section className="py-28 lg:py-36">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-10 lg:px-10 xl:px-14">
        <SectionHeading
          eyebrow="Instagram"
          title="Acompanhe no Instagram"
          align="center"
          className="mb-16 items-center"
        />
      </div>

      <div className="w-full px-6 sm:px-10 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {posts.map((post, i) => (
            <motion.a
              key={post.label}
              href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group relative aspect-square overflow-hidden rounded-card shadow-soft"
            >
              <Image
                src={post.image}
                alt={post.label}
                fill
                quality={95}
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-navy-dark/0 transition-colors duration-400 group-hover:bg-navy-dark/40">
                <InstagramIcon
                  className="text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                  size={28}
                />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={`https://instagram.com/${siteConfig.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-[16px] font-medium text-navy-dark transition-colors hover:bg-navy-dark hover:text-white"
          >
            <InstagramIcon size={18} />
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
