import { Link } from "react-router";
import { useRef, useLayoutEffect, useEffect } from "react";
import { useNav } from "./NavContext";
import logo from "./../assets/check-point.png";
import "./Nav.css";

/**
 * @param {{ page: string }} props 
 * @returns 
 */
function Nav({ page }) {
    const { isOpen, setIsOpen, scrollLeftRef, theme, setTheme } = useNav();
    /** @type {React.RefObject<HTMLUListElement | null>} */
    const listRef = useRef(null);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("darkmode", theme);
    }, [theme]);

    useLayoutEffect(() => {
        if (listRef.current) 
            listRef.current.scrollLeft = scrollLeftRef.current;
    }, [isOpen, scrollLeftRef]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    function toggleNav() {
        setIsOpen(!isOpen);
    }

     /** @param {React.UIEvent<HTMLUListElement>} e */
    function handleScroll(e) {
        scrollLeftRef.current = e.currentTarget.scrollLeft;
    }

    return (
        <nav id="nav-bar" className={isOpen ? "close" : ""}>
            <ul ref={listRef} onScroll={handleScroll}>
                <li>
                    <img src={logo} id="logo" className={isOpen ? "close" : ""} />
                    <div id="buttons">
                        <button id="toggleTheme" className={isOpen ? "rotate" : ""} onClick={toggleTheme}>
                            <svg className={`icon ${theme === "light" ? "active" : "inactive"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
                                <path d="M14.13,14.13Q15,13.25 15,12T14.13,9.88T12,9T9.88,9.88T9,12t0.88,2.13T12,15t2.13-0.88ZM8.46,15.54Q7,14.08 7,12Q7,9.92 8.46,8.46T12,7t3.54,1.46T17,12t-1.46,3.54T12,17q-2.07,0-3.54-1.46ZM5,13H1V11H5v2Zm18,0H19V11h4v2ZM11,5V1h2V5H11Zm0,18V19h2v4H11ZM6.4,7.75L3.88,5.32L5.3,3.85l2.4,2.5L6.4,7.75Zm12.3,12.4l-2.42-2.52l1.32-1.38l2.52,2.43L18.7,20.15ZM16.25,6.4l2.43-2.52L20.15,5.3l-2.5,2.4l-1.4-1.3ZM3.85,18.7l2.53-2.43L7.75,17.6L5.33,20.13L3.85,18.7ZM12,12Z"/>
                            </svg>
                            <svg className={`icon ${theme === "light" ? "inactive" : "active"}`} viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
                                <path d="M12,21q-3.75,0-6.38-2.63T3,12T5.63,5.63T12,3q0.35,0 0.69,0.02q0.34,0.02 0.66,0.07q-1.03,0.73-1.64,1.89T11.1,7.5q0,2.25 1.57,3.82T16.5,12.9q1.38,0 2.53-0.61t1.88-1.64q0.05,0.33 0.07,0.66T21,12q0,3.75-2.63,6.38T12,21Zm0-2q2.2,0 3.95-1.21t2.55-3.16q-0.5,0.13-1,0.2t-1,0.08q-3.07,0-5.24-2.16Q9.1,10.58 9.1,7.5q0-0.5 0.08-1t0.2-1Q7.43,6.3 6.21,8.05T5,12q0,2.9 2.05,4.95T12,19Zm-0.25-6.75Z"/>
                            </svg>
                        </button>
                        <button id="toggleButton" className={isOpen ? "rotate" : ""} onClick={toggleNav}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                                <path d="M11,18L5,12l6-6l1.4,1.4L7.83,12l4.58,4.6L11,18Zm6.6,0l-6-6l6-6L19,7.4L14.43,12L19,16.6L17.6,18Z"/>
                            </svg>
                        </button>
                    </div>
                </li>
                <li>
                    <button id="toggleThemeMobile" onClick={toggleTheme}>
                        <svg className={`icon ${theme === "light" ? "active" : "inactive"}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
                            <path d="M14.13,14.13Q15,13.25 15,12T14.13,9.88T12,9T9.88,9.88T9,12t0.88,2.13T12,15t2.13-0.88ZM8.46,15.54Q7,14.08 7,12Q7,9.92 8.46,8.46T12,7t3.54,1.46T17,12t-1.46,3.54T12,17q-2.07,0-3.54-1.46ZM5,13H1V11H5v2Zm18,0H19V11h4v2ZM11,5V1h2V5H11Zm0,18V19h2v4H11ZM6.4,7.75L3.88,5.32L5.3,3.85l2.4,2.5L6.4,7.75Zm12.3,12.4l-2.42-2.52l1.32-1.38l2.52,2.43L18.7,20.15ZM16.25,6.4l2.43-2.52L20.15,5.3l-2.5,2.4l-1.4-1.3ZM3.85,18.7l2.53-2.43L7.75,17.6L5.33,20.13L3.85,18.7ZM12,12Z"/>
                        </svg>
                        <svg className={`icon ${theme === "light" ? "inactive" : "active"}`} viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3">
                            <path d="M12,21q-3.75,0-6.38-2.63T3,12T5.63,5.63T12,3q0.35,0 0.69,0.02q0.34,0.02 0.66,0.07q-1.03,0.73-1.64,1.89T11.1,7.5q0,2.25 1.57,3.82T16.5,12.9q1.38,0 2.53-0.61t1.88-1.64q0.05,0.33 0.07,0.66T21,12q0,3.75-2.63,6.38T12,21Zm0-2q2.2,0 3.95-1.21t2.55-3.16q-0.5,0.13-1,0.2t-1,0.08q-3.07,0-5.24-2.16Q9.1,10.58 9.1,7.5q0-0.5 0.08-1t0.2-1Q7.43,6.3 6.21,8.05T5,12q0,2.9 2.05,4.95T12,19Zm-0.25-6.75Z"/>
                        </svg>
                    </button>
                </li>
                <li className={page === "home" ? "active" : ""}>
                    <Link to="/" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M6,19H9V13h6v6h3V10L12,5.5L6,10v9ZM4,21V9l8-6l8,6V21H13V15H11v6H4Zm8-8.75Z"/>
                        </svg>
                        <span>Home</span>
                    </Link>
                </li>
                <li className={page === "math" ? "active" : ""}>
                    <Link to="/math" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M8,18H9.5V16h2V14.5h-2v-2H8v2H6V16H8v2Zm5-0.75h5v-1.5H13v1.5Zm0-2.5h5v-1.5H13v1.5Zm1.1-3.8l1.4-1.4l1.4,1.4L17.95,9.9l-1.4-1.45l1.4-1.4L16.9,6L15.5,7.4L14.1,6L13.05,7.05l1.4,1.4L13.05,9.9l1.05,1.05ZM6.25,9.2h5V7.7h-5V9.2ZM5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm0-2H19V5H5V19ZM5,5V19V5Z"/>
                        </svg>
                        <span>Math</span>
                    </Link>
                </li>
                <li className={page === "esp" ? "active" : ""}>
                    <Link to="/esp" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M1,21V17q0-0.85 0.59-1.43T3,15H6.28q0.5,0 0.95,0.25t0.72,0.67q0.73,0.97 1.79,1.53T12,18q1.23,0 2.29-0.55t1.76-1.53q0.32-0.42 0.76-0.67T17.73,15H21q0.85,0 1.43,0.57T23,17v4H16V18.73q-0.88,0.63-1.89,0.95T12,20q-1.07,0-2.1-0.34T8,18.7V21H1Zm3-7q-1.25,0-2.13-0.88T1,11Q1,9.73 1.88,8.86T4,8Q5.28,8 6.14,8.86Q7,9.73 7,11q0,1.25-0.86,2.13T4,14Zm16,0q-1.25,0-2.13-0.88T17,11q0-1.28 0.88-2.14T20,8q1.28,0 2.14,0.86Q23,9.73 23,11q0,1.25-0.86,2.13T20,14Zm-8-2q-1.7-1.55-2.78-2.61T7.55,7.55Q6.95,6.77 6.73,6.19T6.5,5q0-1.25 0.88-2.13T9.53,2q0.7,0 1.35,0.31Q11.53,2.63 12,3.15q0.48-0.52 1.13-0.84Q13.78,2 14.48,2q1.27,0 2.15,0.88T17.5,5q0,0.6-0.22,1.19q-0.23,0.59-0.83,1.36q-0.6,0.77-1.67,1.84T12,12Zm0-2.7q1.8-1.65 2.65-2.69Q15.5,5.57 15.5,5q0-0.43-0.3-0.71T14.48,4q-0.3,0-0.59,0.17T13.3,4.7L12.03,6.18L10.75,4.75q-0.35-0.4-0.64-0.58T9.53,4Q9.1,4 8.8,4.29T8.5,5q0,0.57 0.85,1.61T12,9.3Zm0,0Z"/>
                        </svg>
                        <span>ESP</span>
                    </Link>
                </li>
                <li className={page === "filipino" ? "active" : ""}>
                    <Link to="/filipino" className="link">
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
                        <span>Filipino</span>
                    </Link>
                </li>
                <li className={page === "tle" ? "active" : ""}>
                    <Link to="/tle" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M12,10.5ZM2,20V18H12v2H2Zm3-3q-0.83,0-1.41-0.59T3,15V6Q3,5.18 3.59,4.59T5,4H19q0.83,0 1.41,0.59Q21,5.18 21,6H5v9h7v2H5Zm15,1V10H16v8h4Zm-4.5,2q-0.63,0-1.06-0.44T14,18.5v-9q0-0.63 0.44-1.06T15.5,8h5q0.63,0 1.06,0.44T22,9.5v9q0,0.63-0.44,1.06T20.5,20h-5ZM18,12.5q0.32,0 0.54-0.23t0.21-0.52q0-0.33-0.21-0.54T18,11q-0.3,0-0.52,0.21q-0.23,0.21-0.23,0.54q0,0.3 0.23,0.52T18,12.5ZM18,14Z"/>
                        </svg>
                        <span>TLE</span>
                    </Link>
                </li>
                <li className={page === "ap" ? "active" : ""}>
                    <Link to="/ap" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M12,22q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12q0-0.18-0.01-0.36t-0.01-0.31q-0.13,0.72-0.68,1.2T18,13H16q-0.82,0-1.41-0.59T14,11V10H10V8q0-0.82 0.59-1.41T12,6h1q0-0.57 0.31-1.01t0.76-0.71q-0.5-0.13-1.01-0.2T12,4Q8.65,4 6.33,6.32T4,12H9q1.65,0 2.83,1.17T13,16v1H10v2.75q0.5,0.13 0.99,0.19T12,20Z"/>
                        </svg>
                        <span>AP</span>
                    </Link>
                </li>
                <li className={page === "mapeh" ? "active" : ""}>
                    <Link to="/mapeh" className="link">
                        <svg xmlns="http://w3.org" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label="MAPEH Heart Emblem with Music Note, Dumbbell, and Paint Palette">
                            <defs>
                            <clipPath id="mapeh-heart-clip">
                                <path d="M32 56C32 56 8 41 8 23.5C8 15.5 14.3 9 22 9C26.5 9 30.4 11.1 32 14.3C33.6 11.1 37.5 9 42 9C49.7 9 56 15.5 56 23.5C56 41 32 56 32 56Z" />
                            </clipPath>
                            </defs>

                            <g clipPath="url(#mapeh-heart-clip)" strokeOpacity="0.45" strokeWidth="2">
                            <line x1="32" y1="33" x2="32" y2="12" />
                            <line x1="32" y1="33" x2="12" y2="45" />
                            <line x1="32" y1="33" x2="52" y2="45" />
                            </g>

                            <path d="M32 56C32 56 8 41 8 23.5C8 15.5 14.3 9 22 9C26.5 9 30.4 11.1 32 14.3C33.6 11.1 37.5 9 42 9C49.7 9 56 15.5 56 23.5C56 41 32 56 32 56Z" />

                            <g>
                            <path d="M21 28V18.5L26.5 17V21.5" />
                            <circle cx="18.5" cy="28" r="2.5" fill="currentColor" />
                            </g>

                            <g transform="rotate(-35 43.5 23.5)">
                            <line x1="39.5" y1="23.5" x2="47.5" y2="23.5" />
                            <rect x="37" y="20.5" width="2.5" height="6" rx="1" fill="currentColor" />
                            <rect x="47.5" y="20.5" width="2.5" height="6" rx="1" fill="currentColor" />
                            </g>

                            <g>
                            <path d="M32 37.5C28.4 37.5 25.5 40.2 25.5 43.5C25.5 46.8 28.4 49.5 32 49.5C32.8 49.5 33.4 48.9 33.4 48.1C33.4 47.7 33.2 47.4 33 47.1C32.8 46.8 32.7 46.5 32.7 46.1C32.7 45.3 33.4 44.6 34.2 44.6H35.5C37.2 44.6 38.5 43.3 38.5 41.6C38.5 39.2 35.6 37.5 32 37.5Z" strokeWidth="2" />
                            <circle cx="29.5" cy="41.5" r="0.7" fill="currentColor" />
                            <circle cx="32.5" cy="40.5" r="0.7" fill="currentColor" />
                            <circle cx="28.8" cy="44.8" r="0.7" fill="currentColor" />
                            </g>
                        </svg>
                        <span>MAPEH</span>
                    </Link>
                </li>
                <li className={page === "robotics" ? "active" : ""}>
                    <Link to="/robotics" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M4,15q-1.25,0-2.13-0.88T1,12T1.88,9.88T4,9V7Q4,6.18 4.59,5.59T6,5H9Q9,3.75 9.88,2.88T12,2t2.13,0.88T15,5h3q0.82,0 1.41,0.59Q20,6.18 20,7V9q1.25,0 2.13,0.88T23,12t-0.88,2.13T20,15v4q0,0.82-0.59,1.41T18,21H6q-0.82,0-1.41-0.59T4,19V15Zm6.06-2.44q0.44-0.44 0.44-1.06t-0.44-1.06T9,10T7.94,10.44T7.5,11.5t0.44,1.06T9,13t1.06-0.44Zm6,0q0.44-0.44 0.44-1.06t-0.44-1.06T15,10t-1.06,0.44T13.5,11.5t0.44,1.06T15,13t1.06-0.44ZM8,17h8V15H8v2ZM6,19H18V7H6V19Zm6-6Z"/>
                        </svg>
                        <span>Robotics</span>
                    </Link>
                </li>
                <li className={page === "science" ? "active" : ""}>
                    <Link to="/science" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M5,21q-1.27,0-1.81-1.14t0.26-2.11L9,11V5H8Q7.58,5 7.29,4.71T7,4Q7,3.57 7.29,3.29T8,3h8q0.43,0 0.71,0.29T17,4q0,0.42-0.29,0.71T16,5H15v6l5.55,6.75q0.8,0.98 0.26,2.11Q20.28,21 19,21H5Zm0-2H19l-6-7.3V5H11v6.7L5,19Zm7-7Z"/>
                        </svg>
                        <span>Science</span>
                    </Link>
                </li>
                <li className={page === "english" ? "active" : ""}>
                    <Link to="/english" className="link">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="currentColor">
                            <path d="M8.13,21.21Q6.3,20.43 4.94,19.06Q3.58,17.7 2.79,15.88T2,11.99T2.79,8.11T4.94,4.94T8.13,2.79T12.01,2t3.88,0.79t3.17,2.15t2.15,3.17T22,11.99t-0.79,3.89t-2.15,3.19t-3.17,2.15T12.01,22T8.13,21.21ZM12,19.95q0.65-0.9 1.13-1.88T13.9,16H10.1q0.3,1.1 0.77,2.07T12,19.95Zm-2.6-0.4q-0.45-0.82-0.79-1.71T8.05,16H5.1q0.72,1.25 1.81,2.18T9.4,19.55Zm5.2,0q1.4-0.45 2.49-1.38T18.9,16H15.95q-0.22,0.95-0.56,1.84q-0.34,0.89-0.79,1.71ZM4.25,14h3.4q-0.08-0.5-0.11-0.99T7.5,12t0.04-1.01T7.65,10H4.25q-0.13,0.5-0.19,0.99Q4,11.48 4,12q0,0.52 0.06,1.01T4.25,14Zm5.4,0h4.7q0.07-0.5 0.11-0.99T14.5,12t-0.04-1.01T14.35,10H9.65q-0.07,0.5-0.11,0.99Q9.5,11.48 9.5,12q0,0.52 0.04,1.01Q9.58,13.5 9.65,14Zm6.7,0h3.4q0.13-0.5 0.19-0.99T20,12t-0.06-1.01T19.75,10h-3.4q0.07,0.5 0.11,0.99Q16.5,11.48 16.5,12q0,0.52-0.04,1.01T16.35,14Zm-0.4-6H18.9q-0.73-1.25-1.81-2.18T14.6,4.45q0.45,0.82 0.79,1.71T15.95,8ZM10.1,8h3.8q-0.3-1.1-0.78-2.07T12,4.05q-0.65,0.9-1.13,1.88T10.1,8Zm-5,0H8.05Q8.28,7.05 8.61,6.16T9.4,4.45Q8,4.9 6.91,5.82T5.1,8Z"/>
                        </svg>
                        <span>English</span>
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Nav;