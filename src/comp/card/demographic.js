import React from "react";

export function Demographics(user) {
    let userData = user
    return (
        <>
            <img
                src={userData.user.profileIcon}
                width={userData.user.imgSize}
                height={userData.imgSize}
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
        </>
    )
}