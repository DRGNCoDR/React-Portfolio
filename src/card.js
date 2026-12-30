import React from "react";

export default function Card() {
    const user = {
        name: "Ray",
        profileIcon: "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
        githubIcon: "https://img.icons8.com/?size=100&id=AZOZNnY73haj&format=png&color=000000",
        linkedinIcon: "https://img.icons8.com/?size=100&id=xuvGCOXi8Wyg&format=png&color=000000",
        emailIcon: "https://img.icons8.com/?size=100&id=19673&format=png&color=000000",
        imgSize: 100
    }
    return (
        <>
            <h1>
                Simple Portfolio
            </h1>
            {/*Card Container Component*/}
            <div style={
                    {
                        border: "2px solid green",
                        borderRadius: "10px",
                        padding: "5px",
                        textAlign: "center",
                        width: "30%",
                        background: "darkslategray",
                        color: "white"
                    }
                }
            >
                {/*Demographics Component*/}
                <img
                    src={user.profileIcon}
                    width={user.imgSize}
                    height={user.imgSize}
                    style={
                        {
                            border: "2px solid green",
                            borderRadius: "50%"
                        }
                    }
                />
                <h2>
                    Ray Fradella
                </h2>
                <h4>
                    Web Developer
                </h4>
                {/*Bio Component*/}
                <p>
                    ASP.NET MVC and PHP developer with over 7 years of industry experience. Continuously learning new tecniques and keeping up to date on current trends.
                </p>
                {/*Socials Component*/}
                <div style={
                        {
                            display: "flex",
                            padding: "5px",
                            justifyContent: "space-evenly"
                        }
                    }
                >
                    <img
                        src={user.githubIcon}
                        width={user.imgSize/2}
                    />
                    <img
                        src={user.linkedinIcon}
                        width={user.imgSize/2}
                    />
                    <img
                        src={user.emailIcon}
                        width={user.imgSize/2}
                    />
                </div>

            </div>
        </>
    )
}