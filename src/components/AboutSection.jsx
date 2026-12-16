import { Code, FlaskConical, ShoppingBag } from "lucide-react";
import { createElement } from "react";

const highlights = [
  {
    title: "Online stores and admin tools",
    description: "I like working on both sides of a store. With Laces & Heels, that meant a storefront for shoppers and tools for the team to manage stock and orders.",
    icon: ShoppingBag,
  },
  {
    title: "AI tools",
    description: "ChemAI brings a molecular editor, compound lookup, and an AI assistant into one place so you can go from drawing a structure to asking questions about it.",
    icon: FlaskConical,
  },
  {
    title: "Interactive websites",
    description: "On Voyageon, I worked on an interactive map of Kenya so people can explore destinations and use what they find to plan a trip.",
    icon: Code,
  },
];

export const AboutSection = () => (
  <section id="about" className="relative px-4 py-24" aria-labelledby="about-heading">
    <div className="container mx-auto max-w-5xl">
      <h2 id="about-heading" className="mb-12 text-center text-3xl font-bold md:text-4xl">
        About <span className="text-primary">Me</span>
      </h2>
      <div className="grid gap-10 text-left md:grid-cols-2 md:items-start">
        <div className="space-y-5">
          <h3 className="text-2xl font-semibold">Full-stack developer based in Nairobi</h3>
          <p>
            I’m Remy Richard. I build websites, apps, and the systems behind them.
            I enjoy getting the details right on both sides, from how someone
            browses a shop to how the team keeps track of what’s in stock.
          </p>
          <p>
            I’ve also built tools for exploring chemistry and a travel site with an
            interactive map. I like figuring out what would make a product easier
            to use and then building it.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href="#projects" className="cosmic-button">View my work</a>
            <a href="#contact" className="rounded-full border border-primary px-6 py-2 text-primary hover:bg-primary/10">
              Get in touch
            </a>
          </div>
        </div>
        <div className="grid gap-4">
          {highlights.map(({ title, description, icon }) => (
            <article key={title} className="gradient-border flex items-start gap-4 p-5">
              <div className="shrink-0 rounded-full bg-primary/10 p-3 text-primary">
                {createElement(icon, { "aria-hidden": true, size: 20 })}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);
