import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {Alert, ScrollView, Text, View} from 'react-native';
import {s} from './app.style';
import {Header} from "./components/header/header";
import {Card} from "./components/card/card";
import {useState} from "react";
import {Footer} from "./components/footer/footer";
import {AddButton} from "./components/addButton/addButton";
import Dialog from "react-native-dialog";

export default function App() {

    const [todoList, setTodoList] = useState([]);
    const [active, setActive] = useState("All");
    const [showDialog, setShowDialog] = useState(false);
    const [inputValue, setInputValue] = useState("");

    function filterList() {
        switch (active) {
            case 'All':
                return todoList;
            case 'Active':
                return todoList.filter((todo) => todo.completed === false);
            case 'Done':
                return todoList.filter((todo) => todo.completed === true);
        }
    }

    function removeTodo(todoToRemove) {
        Alert.alert("Remove ToDo?", "Are you sure you want to delete this ToDo",
            [
                {
                    text: "Delete", style: "destructive", onPress: () => {
                        setTodoList(todoList.filter(t => t.id !== todoToRemove.id));
                    }
                },
                {text: "Cancel", style: "cancel"}
            ])
    }

    function addTodo() {
        const newTodo = {
            id: Math.random().toString(),
            title: inputValue,
            completed: false
        }
        setTodoList([...todoList, newTodo]);
        setShowDialog(false);
    }

    function renderTodoList() {
        return filterList().map((todo) => (
            <View key={todo.id} style={s.card}>
                <Card onLongPress={removeTodo} onPress={updateTodo} todo={todo}/>
            </View>
        ));
    }

    const done = todoList.filter(todo => todo.completed).length;

    function completed() {
        if (active === 'All' && todoList.length === 0) {
            return (<>
                    <View>
                        <Text style={s.completed}>Time to get started!</Text>
                    </View>
                    <Text style={s.guide}>↓ Click Me ↓</Text>
                </>
            )
        }

        if (active === 'Active' && done === todoList.length && todoList.length !== 0) {
            return <Text style={s.completed}>You've done everything!</Text>;
        }

        if (active === 'Done' && done === 0) {
            return <Text style={s.completed}>Now is the best time to start!</Text>;
        }

        return null; // nothing to render
    }

    function updateTodo(todo) {
        const updatedTodo = {
            ...todo,
            completed: !todo.completed
        }
        const updatedList = [...todoList]

        const indexToUpdate = updatedList.findIndex(t => t.id === updatedTodo.id)

        updatedList[indexToUpdate] = updatedTodo;

        setTodoList(updatedList);
    }

    function renderDialog() {
        return (
            <View>
                <Dialog.Container visible={showDialog} onBackdropPress={() => setShowDialog(false)}>
                    <Dialog.Title>Add Todo</Dialog.Title>
                    <Dialog.Description>
                        Choose a name for your Todo
                    </Dialog.Description>
                    <Dialog.Input label="Title" placeholder="Enter a title" onChangeText={setInputValue}/>
                    <Dialog.Button label="Cancel" color="red" onPress={() => setShowDialog(false)}/>
                    <Dialog.Button label="Add" onPress={() => addTodo()}/>
                </Dialog.Container>
            </View>
        )
    }

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView style={s.container}>
                    <View style={s.header}>
                        <Header/>
                    </View>
                    <View style={s.body}>
                        <ScrollView>
                            {renderTodoList()}
                            {completed()}
                        </ScrollView>
                    </View>
                    <AddButton onPress={() => setShowDialog(true)}/>
                </SafeAreaView>
            </SafeAreaProvider>
            <View style={s.footer}>
                <Footer onPress={setActive}
                        active={active}
                        todoList={todoList}
                />
            </View>
            {renderDialog()}
        </>
    );
}