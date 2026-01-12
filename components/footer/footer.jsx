import {s} from "./footer.style";
import {Text, TouchableOpacity, View} from "react-native";

export function Footer({active, onPress, todoList}) {

    const countPer = todoList.reduce((acc, todo) => {
            todo.completed ? acc.Done++ : acc.Active++;
            return acc;
        }, {
            All: todoList.length,
            Active: 0,
            Done: 0,
        });

    function getStyle(tabName) {
        return {
            fontWeight: 'bold',
            color: active === tabName ? '#2F76E5' : "black"
        }
    }

    return <>
        <View style={s.footer}>
            <TouchableOpacity onPress={() => onPress('All')}>
                <Text style={getStyle('All')}>
                    All ({countPer.All})
                </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onPress('Active')}>
                <Text style={getStyle('Active')}>
                    In Progress ({countPer.Active})
                </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onPress('Done')}>
                <Text style={getStyle('Done')}>
                    Done ({countPer.Done})
                </Text>
            </TouchableOpacity>
        </View>
    </>
}