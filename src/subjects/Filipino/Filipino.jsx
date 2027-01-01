import Nav from "./../../components/Nav";
import FirstFilipino from "./FirstFilipino";
import SecondFilipino from "./SecondFilipino";
import ThirdFilipino from "./ThirdFilipino";
import "./Filipino.css";

function Filipino() {
    return (
        <>
            <title>Filipino</title>

            <Nav page="filipino" />
            <main>
                <div id="header">
                    <h1>Filipino</h1>
                    <svg xmlns="http://w3.org" viewBox="-100 -100 200 200" width="48" height="48" fill="currentColor">
                        <circle cx="0" cy="0" r="45" />

                        <g id="ray-bundle">
                            <polygon points="0,-95 -6.5,-43 6.5,-43" />
                            <polygon points="-14.5,-83.8 -14.8,-42.5 -8.5,-43.8" />
                            <polygon points="14.5,-83.8 14.8,-42.5 8.5,-43.8" />
                        </g>

                        <use href="#ray-bundle" transform="rotate(45)" />
                        <use href="#ray-bundle" transform="rotate(90)" />
                        <use href="#ray-bundle" transform="rotate(135)" />
                        <use href="#ray-bundle" transform="rotate(180)" />
                        <use href="#ray-bundle" transform="rotate(225)" />
                        <use href="#ray-bundle" transform="rotate(270)" />
                        <use href="#ray-bundle" transform="rotate(315)" />
                    </svg>
                </div>
                <div id="lessons">
                    <FirstFilipino />
                    <SecondFilipino />
                    <ThirdFilipino />
                </div>
            </main>
        </>
    );
}

export default Filipino;