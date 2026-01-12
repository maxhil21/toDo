import { s } from "./header.style";
import logoImg from "../../assets/logo.png";
import {Image, Text} from "react-native";

export function Header() {
    return <>
        <Image style={s.img} source={logoImg} resizeMode="contain"/>
        <Text style={s.txt}>You probably have something to do</Text>
    </>
}