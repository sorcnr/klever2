import { useEffect, useRef } from 'react';
import portrait from "../img/masonry (3).jpg";
import paint from "../img/logo/bisan.png";

function Intro() {
    const borderPathRef = useRef<SVGPathElement | null>(null);
    const animPRef = useRef<HTMLParagraphElement | null>(null);

    useEffect(() => {
        const updatePath = () => {
            if (animPRef.current && borderPathRef.current) {
                const { offsetWidth, offsetHeight } = animPRef.current;
                borderPathRef.current.setAttribute(
                    "d",
                    `M0,0 V${offsetHeight} H${offsetWidth} v${offsetHeight / 2}`
                );
                const pathLength = borderPathRef.current.getTotalLength();

                borderPathRef.current.style.strokeDasharray = pathLength.toString();
                borderPathRef.current.style.strokeDashoffset = pathLength.toString();
            }
        };

        // Increment Counter
        const incrementCounter = (
            selector: string,
            current: number,
            target: number,
            duration: number,
            letter: string = ""
        ) => {
            const counter = document.getElementById(selector);
            const stepTime = Math.abs(Math.floor(duration / target));
            if (current < target && counter) {
                current++;
                if (counter) {
                    counter.innerText = current.toString() + letter;
                }
                setTimeout(
                    () =>
                        incrementCounter(selector, current, target, duration, letter),
                    stepTime
                );
            }
        };

        incrementCounter("art-counter", 0, 85, 1000);
        incrementCounter("youtube-counter", 0, 1200000, 1000, "k");
        incrementCounter("reviews-counter", 0, 250, 1000);

        // Update the path when the page loads
        window.addEventListener("scroll", updatePath);
        // Update the path when the window is resized
        window.addEventListener("resize", updatePath);

        return () => {
            // Cleanup event listeners
            window.removeEventListener("DOMContentLoaded", updatePath);
            window.removeEventListener("resize", updatePath);
        };
    }, []);

    return (
        <>
            <div className="relative mx-12 flex flex-col items-center justify-center gap-12 xl:flex-row xl:gap-36">
                <div className="w-full xl:w-1/2">
                    <h1 className="text-xl">
                        Enter Hua's Doodle-Dazzled{' '}
                        <span id="scribble" className="font-bold">
                            Digital Universe!
                        </span>
                    </h1>

                    <div className="relative">
                        <svg className="absolute h-full w-full overflow-visible">
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop
                                        offset="0%"
                                        style={{ stopColor: "#DC3A2B", stopOpacity: 1 }}
                                    ></stop>
                                    <stop
                                        offset="100%"
                                        style={{ stopColor: "#E18510", stopOpacity: 1 }}
                                    ></stop>
                                </linearGradient>
                            </defs>
                            <path
                                id="border-path"
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="4"
                                ref={borderPathRef}
                            ></path>
                        </svg>
                        <p id="anim-p" className="p-6 text-main" ref={animPRef}>
                            You've stumbled upon{' '}
                            <span className="font-bold text-primary">Hua's</span> little corner
                            of the internet, where creativity runs rampant and normal is just a
                            setting on a washing machine.
                            <br />
                            <br />
                            Stick around, explore the digital masterpieces, and enjoy the
                            occasional artistic shenanigans. It's more fun than you'd think!
                            <br />
                            <br />
                            Delight in the unpredictable artistic shenanigans that burst forth
                            from the canvas of this digital universe. Here, every visit is an
                            adventure, every glance an exploration. Dive in, the pixels are warm!
                        </p>
                    </div>
                    <div className="flex justify-center pt-12 text-center text-main text-content xl:gap-16">
                        <div className="w-32">
                            <h2>Art Posts</h2>
                            <p id="art-counter" className="text-xl font-bold">
                                85
                            </p>
                        </div>
                        <div className="w-32">
                            <h2>Youtube</h2>
                            <p id="youtube-counter" className="text-xl font-bold">
                                1.2m
                            </p>
                        </div>
                        <div className="w-32">
                            <h2>Reviews</h2>
                            <p id="reviews-counter" className="text-bold text-xl font-bold">
                                250+
                            </p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <img className="h-full" src={portrait} alt="Hua's portrait" />
                    <div id="paint" className="absolute bottom-0 right-0 translate-y-1/4">
                        <img src={paint} alt="paint" />
                    </div>
                </div>
            </div>
            <div className="mt-12 h-6 w-full bg-black"></div>

            <style>
                {`
          #border-path {
            animation: draw 1s forwards 1s ease-out;
          }

          @keyframes draw {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}
            </style>
        </>
    );
}

export default Intro;
