import React from "react";
import { Demographics } from "./comp/card/demographic";
import { Bio } from "./comp/card/bio";
// import { Socials } from "./comp/card/socials";
import { Skills } from "./comp/card/skills";

export default function Profile() {
    const user = {
        fname: "Ray",
        lname: "Fradella",
        profession: "Web Developer",
        profileIcon: "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
        githubIcon: "https://img.icons8.com/?size=100&id=AZOZNnY73haj&format=png&color=000000",
        linkedinIcon: "https://img.icons8.com/?size=100&id=xuvGCOXi8Wyg&format=png&color=000000",
        emailIcon: "https://img.icons8.com/?size=100&id=19673&format=png&color=000000",
        imgSize: 75
    }

    let isCardMode = true

    return (
        <>
            <h1>
                Simple Profile
            </h1>
            {
                isCardMode ? (
                    <div style={
                            {
                                border: "3px solid green",
                                borderRadius: "10px",
                                padding: "5px",
                                margin: "auto",
                                width: "30%",
                                minWidth: "450px",
                                background: "#1b3fa72e",
                                color: "white"
                            }
                        }
                    >
                        <Demographics user = {user}/>
                        <Bio />
                        {/* <Socials user = {user}/> */}
                        <Skills />
                    </div>
                ) :
                (
                    <h1>Profile Mode</h1>
                )
            }
        </>
    )
}