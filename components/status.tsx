import React from "react";
import { StatusBar } from "react-native";

export default function status({ backgroundColor = "#6200EE", barStyle = "light-content" }) {
    return (
        <StatusBar
            backgroundColor={backgroundColor}
            translucent={false}
        />
    );
}