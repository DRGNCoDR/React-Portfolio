import React from "react";

export function Socials (user) {
    let userData = user
    return (
        <>
            <div style={
                    {
                        display: "flex",
                        padding: "5px",
                        justifyContent: "space-evenly"
                    }
                }
            >
                <img
                    src={userData.user.githubIcon}
                    width={userData.user.imgSize/2}
                />
                <img
                    src={userData.user.linkedinIcon}
                    width={userData.user.imgSize/2}
                />
                <img
                    src={userData.user.emailIcon}
                    width={userData.user.imgSize/2}
                />
            </div>
        </>
    )
}