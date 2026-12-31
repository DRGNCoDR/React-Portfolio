import React from "react";

export function Socials (user) {
    let userData = user
    return (
        <>
            <div style={
                    {
                        display: "flex",
                        padding: "5px",
                        // justifyContent: "space-evenly"
                    }
                }
            >
                <a
                    href="https://github.com/DRGNCoDR"
                    target="blank"
                >
                    <img
                        src={userData.user.user.githubIcon}
                        width={userData.user.user.imgSize / 2}
                    />
                </a>

                <a
                    href="https://www.linkedin.com/in/rfradella/"
                    target="blank"
                >
                    <img
                        src={userData.user.user.linkedinIcon}
                        width={userData.user.user.imgSize / 2}
                    />
                </a>

                <a
                    href="mailto:fradellaray@gmail.com?subject=Clicked%20Profile%20Contact"
                >
                    <img
                        src={userData.user.user.emailIcon}
                        width={userData.user.user.imgSize / 2}
                    />
                </a>
            </div>
        </>
    )
}