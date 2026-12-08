export default function Projects() {
    return(
        <section id="projects"
        className="my-20 w-full flex flex-col gap-5 align-center max-w-5xl mx-auto">
            <h2 className="text-5xl text-emerald-500 font-bold text-center">
                My Projects
            </h2>
            
            <div className="w-full flex flex-col gap-6">
            <div className="p-10 bg-emerald-200 flex flex-col justify-center items-center gap-5 lg:flex-row max-w-5xl mx-auto shadow transition hover:shadow-x1 hover:scale-[102%] w-full">
                <div className="w-80 rounded">
                    <a href="to-be-added" className="w-full h-full bg-cover rounded">
                        <img src="hinansho.png"
                        alt="Project 1"
                        className="w-full h-full bg-cover rounded"/>
                    </a>
                </div>
            <div className="flex flex-col align-center mx-auto gap-4 justify-center flex-1">
                <h2 className="font-bold text-3xl text-center">
                    <a className="hover:underline"
                    href="https://www.jaferraza.itch.io/hinansho">
                        Hinansho
                    </a>
                </h2>
                <p>
                    A Street fighter game I made with the help of a friend for the Haven Event hosted by Hack Club! 
                </p>
            </div>
            </div>
            
            
            
            <div className="p-10 bg-emerald-200 flex flex-col justify-center items-genter gap-5 lg:flex-row max-w-5xl mx-auto shadow transition hover:shadow-x1 hover:scale-[102%] w-full">
                 <div className="w-80 rounded">
                    <a href="to-be-added" className="w-full h-full bg-cover rounded">
                        <img src="greedy.png"
                        alt="Project 1"
                        className="w-full h-full bg-cover rounded"/>
                    </a>
                </div>   
                <div className="flex flex-col align-center mx-auto gap-4 justify-center flex-1">
                <h2 className="font-bold text-3xl text-center">
                    <a>
                        Greedy Crow
                    </a>
                </h2>
                <p>
                    An upcoming game I am making with a team for the MFG Gamblers Jam! Stay tuned to see how it turns out. 
                </p>
            </div>
            </div>
            </div>
        </section>
    );
}