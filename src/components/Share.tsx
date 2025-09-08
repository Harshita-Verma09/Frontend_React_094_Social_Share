import React, { useState } from "react";
import { FaLinkedin, FaFacebook, FaGithub, FaMailBulk } from "react-icons/fa";
import "./Share.css"

type Social = {
    name: string;
    url: string;
    icon: React.ReactNode;
};


const socials: Social[] = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/harshita-verma-33a14222a/", icon: <FaLinkedin /> },
    { name: "GitHub", url: "https://github.com/Harshita-Verma09", icon: <FaGithub /> },
    { name: "Mail", url: "soniharshita0908@gmail.com", icon: <FaMailBulk /> },
];

const Share = () => {
    const [active, setActive] = React.useState<Social | null>(null);
    const [copied, setCopied] = useState(false);

    const copy = async (url: string) => {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1000);
    };

    return (
        <div className="share-wrap">
            <h2>Share Your Socials</h2>

            <div className="icons">
                {socials.map((s) => (
                    <button key={s.name} className="icon-btn" onClick={() => setActive(s)}>
                        {s.icon}
                    </button>
                ))}
            </div>

            {active && (
                <div className="link-box">
                    <p>
                        <b>{active.name}</b>: {active.url}
                    </p>
                    <button className="copy-btn" onClick={() => copy(active.url)}>
                        {copied ? "Copied!" : "Copy"}
                    </button>
                </div>
            )}
        </div>
    );
};

export default Share;
