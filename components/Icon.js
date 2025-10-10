import Ionicons from '@expo/vector-icons/Ionicons';

export function Icon(props) {
    return (
        <Ionicons name={props.name} size={24} color={props.color} />
        // <Feather name={props.name} size={24} color={props.color} />
    )
}