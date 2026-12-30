import { Link } from "react-router";
import FilipinoSVG from "./../assets/icons/FilipinoSVG";
import MapehSVG from "./../assets/icons/MapehSVG";
import mathSVG from "./../assets/icons/calculate_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import espSVG from "./../assets/icons/partner_heart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import tleSVG from "./../assets/icons/devices_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import apSVG from "./../assets/icons/globe_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import roboticsSVG from "./../assets/icons/smart_toy_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import scienceSVG from "./../assets/icons/science_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import englishSVG from "./../assets/icons/language_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import homeSVG from "./../assets/icons/home_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import doubleArrow from "./../assets/icons/keyboard_double_arrow_left_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";
import logo from "./../assets/check-point.png";

function Nav() {
    return (
        <nav>
            <ul>
                <li>
                    <img src={logo} />
                    <img src={doubleArrow} />
                </li>
                <li>
                    <Link to="/">
                        <img src={homeSVG} />
                        <span>Home</span>
                    </Link>
                </li>
                <li>
                    <Link to="/math">
                        <img src={mathSVG} />
                        <span>Math</span>
                    </Link>
                </li>
                <li>
                    <Link to="/esp">
                        <img src={espSVG} />
                        <span>ESP</span>
                    </Link>
                </li>
                <li>
                    <Link to="/filipino">
                        <FilipinoSVG />
                        <span>Filipino</span>
                    </Link>
                </li>
                <li>
                    <Link to="/tle">
                        <img src={tleSVG} />
                        <span>TLE</span>
                    </Link>
                </li>
                <li>
                    <Link to="/ap">
                        <img src={apSVG} />
                        <span>AP</span>
                    </Link>
                </li>
                <li>
                    <Link to="/mapeh">
                        <MapehSVG />
                        <span>MAPEH</span>
                    </Link>
                </li>
                <li>
                    <Link to="/science">
                        <img src={scienceSVG} />
                        <span>Science</span>
                    </Link>
                </li>
                <li>
                    <Link to="/robotics">
                        <img src={roboticsSVG} />
                        <span>Robotics</span>
                    </Link>
                </li>
                <li>
                    <Link to="/english">
                        <img src={englishSVG} />
                        <span>English</span>
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Nav;