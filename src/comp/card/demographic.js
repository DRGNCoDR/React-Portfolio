import React from "react";
import { Socials } from "./socials";
export function Demographics(user) {
    let userData = user
    return (
        <>
            <div style={
                    {
                        display: "flex",
                        justifyContent: "space-between"
                    }
                }
            >
                <img
                    src={userData.user.profileIcon}
                    width={userData.user.imgSize}
                    height={userData.imgSize}
                    style={
                        {
                            border: "3px solid green",
                            borderRadius: "60%"
                        }
                    }
                />
                <Socials user = {userData}/>
            </div>
            <pre>
                <h1>
                    {userData.user.fname} {userData.user.lname}
                </h1>
                <h2>
                    {userData.user.profession}
                </h2>
            </pre>
        </>
    )
}