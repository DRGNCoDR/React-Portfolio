import React from "react";

export function Skills () {
     let skills =
    [
        "HTML", "CSS","Javascript",
        "PHP", "SQL","React",
        "Linux", "C#","Visual Basic",
        "Claude Code", "Microsoft CoPilot","ChatGPT"
    ]

    return (
        <>
            <p>Skills</p>
            <ul style={{display:"flex", listStyle: "none", flexWrap: "wrap"}}>
                {skills.map((skill, index) => (
                    <li
                        key={index}
                        style={
                            {
                                padding: "5px",
                                margin: "2px",
                                justifyContent: "space-evenly",
                                border: "2px solid green",
                                borderRadius: "50%"
                            }
                        }
                    >
                        {skill}
                    </li>
                ))}
            </ul>
        </>
    )
}