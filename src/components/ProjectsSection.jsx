import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { Tags } from "lucide-react"

const projects = [
   {
     id: 1,
     title: "Loruki",
     description: "A beautiful Web page that dispays a simple HTML and CSS design.",
     Image:"/projects/loruki.png", 
     Tags : ["HTML", "CSS"],
     DemoURL: "https://cloudremastered.netlify.app/",
     githubURL: "https://github.com/Remyking2000/cloud-project.git",
   } ,
   {
     id: 2,
     title: "Movie-Guide Site",
     description: "Keep Upto date with Informaton on your favorite Movies.",
     Image:"/projects/Movie guide.png", 
     Tags : ["HTML", "CSS", "JavaScript"],
     DemoURL: "https://remyking2000.github.io/Movie-guide-web/",
     githubURL: "https://github.com/Remyking2000/Movie-guide-web.git",
   } ,
   {
     id: 3,
     title: "tic-tac-toe",
     description: "A simple tic-tac-toe game built with HTML, CSS, and JavaScript.",
     Image:"/projects/tictactoe.png", 
     Tags : ["HTML", "CSS" , "JavaScript"],
     DemoURL: "https://remyking2000.github.io/theGame/",
     githubURL: "https://github.com/Remyking2000/theGame.git",
   }, 
];


export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-4 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Featured <span className="text-primary">Projects</span>
                    </h2>
                    <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                    Here are some of my projects that I have worked on. 
                    You can find more on my GitHub profile. 
                    </p>
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {projects.map((project,key) => (
                        <div 
                        key={key} 
                        className="bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                         <div className="h-48 overflow-hidden">
                            <img src={project.Image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                         </div>
                         <div className="p-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.Tags.map((tag) => (
                                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 bg-secondary text-secondary-foreground">
                                       {tag} 
                                    </span>
                                ))}
                            </div>
                         

                         <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                         <p className="text-muted-foreground text-sm mb-4">
                            {project.description}
                            </p>
                            <div className="flex justify-between items-center">
                                <div className="flex space-x-3">
                                 <a href={project.DemoURL}
                                  target="_blank"
                                  className="text-foreground hover:text-primary transition-colors duration-300">
                                    <ExternalLink size={20}/>
                                 </a>
                                 <a href={project.githubURL}
                                    target="_blank" 
                                 className="text-foreground hover:text-primary transition-colors duration-300">
                                    <Github size={20}/>
                                 </a>
                                 </div>
                                </div>
                            </div>
                        </div>
                     ))}
                    </div> 

                    <div className="text-center mt-12">
                        <a className="cosmic-button w-fit flex items-center mx-auto gap-2" 
                        target="_blank"
                        href="https://github.com/Remyking2000">
                            Check My GitHub <ArrowRight size={60}/>
                        </a>
                    </div>
            </div>
        </section>
    )
}