import React from "react";
import { poppins } from "@/lib/fonts";
import Section from "@/components/layout/Section";
import { FadeInElement } from "@/components/animations/ContentAnimation";

const About = () => {
  return (
    <Section className="py-6 md:py-8">
      <FadeInElement delay={0.5}>
        <div className="grid grid-cols-1">
          <div className="bg-surface-2 rounded-2xl p-6 md:p-16 relative overflow-hidden">
            <p
              className={`
              ${poppins.className}
              text-sm md:text-base lg:text-lg
              text-fg-secondary leading-relaxed font-light
              relative z-10 max-w-none md:max-w-4xl
            `}
            >
              Full-stack developer from Kosovo. I build web and mobile apps
              using React, React Native, Next.js, and Supabase. Currently finishing
              my degree in Software Engineering at Kolegji AAB.
            </p>
          </div>
        </div>
      </FadeInElement>
    </Section>
  );
};

export default About;
