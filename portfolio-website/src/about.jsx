export default function About() {
    return (
        <section
            id="about"
            className="px-10 w-full flex flex-col lg:flex-row py-20 align-centre bg-emerald-200 max-w-5xl mx-auto"
        >

            <div className="flex-1 flex flex-col justify-center items-center gap-5 px-6">
            <div>
                <h2 className="text-center text-emerald-500 text-5xl font-bold">
                    About me:
                </h2>
            </div>
            <p>
                I am a 16 year old studying in college with plans to persue a Computer Science Degree. I spend most of my time building software, playing and developing games. I use arch btw
            </p>
            <p>
                I have also participated in Daydream (2025) and currently participating in MFG Gamblers Jam
            </p>
            </div>
        </section>
    );
}