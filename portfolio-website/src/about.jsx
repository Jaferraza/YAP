export default function About() {
    return (
        <section
            id="about"
            className="px-10 w-full flex flex-col lg:flex-row py-20 align-centre bg-emerald-200 max-w-5xl mx-auto"
        >
            <div className="flex-1">
                <img
                    src="2-b-added"
                    alt="About"
                    className="w-full h-full bg-cover"
                />
            </div>
            <div className="flex-1 flex flex-col justify-center items-center gap-5 px-6">
            <div>
                <h2 className="text-center text-emerald-500 text-5xl font-bold">
                    About me:
                </h2>
            </div>
            <p>
                Reminder to self: insert a discription here
            </p>
            <p>
                More items to be written...
            </p>
            </div>
        </section>
    );
}