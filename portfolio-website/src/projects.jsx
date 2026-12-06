export default function Projects() {
    return(
        <section id="projects"
        className="my-20 w-full flex flex-col gap-5 align-center max-w-5xl mx-auto">
            <h2 className="text-5xl text-emerald-500 font-bold text-center">
                My Projects
            </h2>
            <div className="p-10 bg-emerald-200 flex flex-col justify-center items-center gap-5 lg:flex-row max-w-5xl mx-auto shadow transition hover:shadow-x1 hover:scale-[102%] w-full">
                <div className="w-80 rounded">
                    <a href="to-be-added" className="w-full h-full bg-cover rounded">
                        <img src="tobeadded"
                        alt="Project 1"
                        className="w-full h-full bg-cover rounded"/>
                    </a>
                </div>
            <div className="flex flex-col align-center mx-auto gap-4 justify-center flex-1">
                <h2 className="font-bold text-3xl text-center">
                    <a className="hover:underline"
                    href="tobeadded">
                        PROJECT NAME (2ba)
                    </a>
                </h2>
                <p>
                    Discription of the project 
                </p>
            </div>
            </div>
        </section>
    );
}