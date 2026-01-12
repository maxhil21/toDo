import {s} from "./card.style";
import check from "../../assets/check.png";
import {Image, Text, TouchableOpacity} from "react-native";

export function Card({todo, onPress, onLongPress}) {
    return (
        <TouchableOpacity onLongPress={() => onLongPress(todo)} style={s.card} onPress={() => onPress(todo)}>
            <Text style={[s.title, todo.completed && {
                textDecorationLine: "line-through",
                color: '#A9A9A9'
            }]}>{todo.title}</Text>
            {todo.completed && <Image source={check} resizeMode={"contain"} style={s.check}/>}
        </TouchableOpacity>
    );
}