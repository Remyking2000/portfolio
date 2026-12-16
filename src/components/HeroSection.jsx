import { ArrowDown } from "lucide-react"
import portrait from "../assets/remy-portrait.jpeg"


export const HeroSection = () => {
    return ( 
      <section id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-24"
      >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                <div className="mx-auto size-36 overflow-hidden rounded-full ring-2 ring-primary/40 shadow-lg motion-safe:animate-float sm:size-44">
                  <img
                    src={portrait}
                    alt="Portrait of Remy Richard"
                    className="h-full w-full origin-[42%_bottom] scale-[2.65] object-cover object-bottom"
                  />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                   <span>Hi, I'm </span>
                    <span className="text-primary">Remy</span>
                   <span className="text-gradient ml-2"> Richard</span>
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto">
                  I’m a full-stack developer. I build online stores, dashboards, and interactive websites.
                </p>

                <div className="pt-4">
                  <a href="#projects" className="cosmic-button">
                    View My Work
                  </a>
                </div>

            </div>

        </div>

        <div>

        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center motion-safe:animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary"/>
        </div>
      </section>
    )
}
