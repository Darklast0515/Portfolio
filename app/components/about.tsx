import Link from "next/link";
import GradientCard from "./styles/card";
import FoldText from './styles/foldText';

export default function About() {
    return (
        <GradientCard style={{ backgroundImage: "url('/Rectangle198.png')", backgroundSize: "cover", backgroundPosition: "center" }}>

            <FoldText
                text="Daglas"
                splitBy="char"
                hinge="left"
                trigger="mount"
                duration={1.2}
                stagger={0.045}
                ease="power3.out"
                perspective={600}
                creaseShading={1}
                fontSize={70}
                fontWeight={800}
                color="#ffffff"
            />
            <br></br>
            <br></br>
            <ul className="list-disc pl-5 space-y-2">
                <li>Aspiring Junior Software Developer seeking opportunities to grow and contribute.</li>
                <li>Comfortable working with both frontend (preferable) and backend technologies.</li>
                <li>Completed a 5-month Frontend Developer Internship at{" "}
                    <Link
                        href="https://www.virtualtechfrontier.com/"
                        target="_blank"
                        className="text-white  hover:text-blue-700 underline italic"
                    >
                        Virtualtech Frontier
                    </Link>
                    , gaining hands-on experience in frontend development and real-world workflows.
                </li>
                <li>Proficient in English, Malay, and Chinese, with experience working in diverse teams.</li>
                <li>Fundamental knowledge of computer networking through university elective courses.</li>
                <li>Experienced with Email UI design for eDM campaigns blasting using Brevo and Stripo during internship.</li>
                <li>Eager to continue learning and contribute to a software development team.</li>
            </ul>
        </GradientCard>
    );
}