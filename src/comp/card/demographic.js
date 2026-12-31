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
                        border: "3px solid green",
                        borderRadius: "60%"
                    }
                }
            />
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