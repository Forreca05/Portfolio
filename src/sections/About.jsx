import { useRef } from "react";
import Card from "../components/Card"
import { Globe } from "../components/Globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";

const About = () => {
    const grid2Container = useRef()
    return (
        <section className="c-space section-spacing">
            <h2 className="text-heading">About Me</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6
        md:auto-rows-[18rem] mt-12">
                {/* Grid 1 */}
                <div className="flex items-end grid-default-color grid-1">
                    <img
                        src="assets/coding-pov.webp"
                        alt=""
                        className="absolute scale-[1.75] -right-20 -top-4 
                    md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"/>
                    <div className="z-10">
                        <p className="headtext">Hi, I'm João Ferreira</p>
                        <p className="subtext">
                            I'm a 1st year Master's student in Informatics and Computer Engineering
                            at FEUP.
                            Over the last 3 years I've developed a strong
                            passion for this field, especially
                            low-level and systems programming.
                        </p>
                        <div className="absolute inset-x-0 pointer-events-none 
                        bottom-0 -z-10 h-3/4 rounded-b-2xl bg-linear-to-t from-indigo via-indigo/85" />
                    </div>
                </div>
                {/* Grid 2 */}
                <div className="grid-default-color grid-2">
                    <div ref= {grid2Container} className="flex items-center 
                    justify-center w-full h-full">
                        <p className="flex items-end 
                        text-5xl text-gray-500">
                            CODE IS MAGIC
                        </p>
                        <Card 
                            style={{rotate: "45deg", top: "40%", left: "35%"}}
                            text="STRUCTURE"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "25deg", top: "15%", left: "65%"}}
                            text="INNOVATION"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "25deg", top: "65%", left: "5%"}}
                            text="DISCIPLINE"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-25deg", top: "65%", left: "65%"}}
                            text="POWER"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-25deg", top: "15%", left: "5%"}}
                            text="ART"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-25deg", top: "15%", left: "5%"}}
                            image = "assets/logos/cplusplus.svg"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-25deg", top: "65%", left: "65%"}}
                            image = "assets/logos/javascript.svg"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-34deg", top: "25%", left: "55%"}}
                            image = "assets/logos/react.svg"
                            containerRef={grid2Container}
                        />
                        <Card 
                            style={{rotate: "-25deg", top: "75%", left: "5%"}}
                            image = "assets/logos/visualstudiocode.svg"
                            containerRef={grid2Container}
                        />
                    </div>
                </div>
                {/* Grid 3 */}
                <div className="grid-black-color grid-3">
                    <div className="z-10 w-[50%]">
                        <p className="headtext">Time Zone</p>
                        <p className="subtext">I'm based in Portugal but 
                           open to remote work opportunities worldwide.</p>
                    </div>
                    <figure className="absolute left-[30%] top-[10%]">
                        <Globe />
                    </figure>
                </div>
                {/* Grid 4 */}
                <div className="grid-special-color grid-4">
                    <div className="flex flex-col items-center 
                    justify-center gap-4 size-full">
                        <p className="text-center headtext">
                            Do you want to start a project together?
                        </p>
                        <CopyEmailButton />
                    </div>
                </div>
                {/* Grid 5 */}
                <div className="grid-default-color grid-5">
                    <div className="z-10 w-[50%]">
                        <p className="headtext">Frameworks and Tools</p>
                        <p className="subtext">
                            Throughout my journey, I've had the opportunity 
                            to work with a variety of languages, frameworks and tools 
                            that have enriched my skill set and broadened my horizons. 
                        </p>
                    </div>
                    <div className="absolute inset-y-0 md:inset-y-9 w-full
                    h-full start-[50%] md:scale-125">
                        <Frameworks />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About