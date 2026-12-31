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
                <pre>
                    {userData.user.fname} {userData.user.lname}
                </pre>
            </h2>
            <h4>
                {userData.user.profession}
            </h4>
        </>
    )
}