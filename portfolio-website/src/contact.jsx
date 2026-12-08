export default function Contact() {
    return(
        <section id="contact"
            className="my-40 align-center max-w-5xl mx-auto p-3">

        <h2 className="text-5xl font-bold text-emerald-500 text-center">
            Contact
        </h2>
        <div className="flex gap-5 justify-center my-10">
            <a rel="noreferrer" target="_blank" className="text-center hover:underline" href="https://instagram.com/jaferraza_">
            Instagram:
            <span className="font-bold">
                @Jaferraza_
            </span>
            </a>
        <a rel="nonreferrer" target="_blank" className="text-center hover:underline" href="https://github.com/Jaferraza">
        Github:
        <span className="font-bold">
            @Jaferraza
        </span>
        </a>
        <a rel="nonreferrer" target="_blank" className="text-center">
        Discord: 
        <span className="font-bold">
            jafjafdagoat
        </span>
        </a>
        </div>
            </section>
    );
}