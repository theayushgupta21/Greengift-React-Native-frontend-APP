import React, { useEffect, useState } from 'react'
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
    FlatList,
    Alert,
    Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type Note = {
    id: string
    title: string
    description: string
    date: string
}

const Home = () => {
    // Current date & time
    const [currentDate, setCurrentDate] = useState(new Date())

    // Notes
    const [notes, setNotes] = useState<Note[]>([
        {
            id: '1',
            title: 'React Native',
            description: 'Learn components, props, state and hooks.',
            date: 'Today',
        },
        {
            id: '2',
            title: 'JavaScript',
            description: 'Practice arrays, objects and async JavaScript.',
            date: 'Yesterday',
        },
    ])

    // Search
    const [search, setSearch] = useState('')

    // Add/Edit Modal
    const [modalVisible, setModalVisible] = useState(false)
    const [editingNote, setEditingNote] = useState<Note | null>(null)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')

    // Live clock
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDate(new Date())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    // Date formatting
    const day = currentDate.toLocaleDateString('en-IN', {
        weekday: 'long',
    })

    const date = currentDate.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })

    const time = currentDate.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })

    // Open Add Modal
    const openAddModal = () => {
        setEditingNote(null)
        setTitle('')
        setDescription('')
        setModalVisible(true)
    }

    // Open Edit Modal
    const openEditModal = (note: Note) => {
        setEditingNote(note)
        setTitle(note.title)
        setDescription(note.description)
        setModalVisible(true)
    }

    // Save Note
    const saveNote = () => {
        if (!title.trim() || !description.trim()) {
            Alert.alert('Missing information', 'Please enter title and description.')
            return
        }

        if (editingNote) {
            // Update existing note
            setNotes(
                notes.map((note) =>
                    note.id === editingNote.id
                        ? {
                            ...note,
                            title: title.trim(),
                            description: description.trim(),
                        }
                        : note
                )
            )
        } else {
            // Create new note
            const newNote: Note = {
                id: Date.now().toString(),
                title: title.trim(),
                description: description.trim(),
                date: 'Just now',
            }

            setNotes([newNote, ...notes])
        }

        setModalVisible(false)
        setTitle('')
        setDescription('')
        setEditingNote(null)
    }

    // Delete Note
    const deleteNote = (id: string) => {
        Alert.alert(
            'Delete Note',
            'Are you sure you want to delete this note?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setNotes(notes.filter((note) => note.id !== id))
                    },
                },
            ]
        )
    }

    // Search filter
    const filteredNotes = notes.filter(
        (note) =>
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            note.description.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <SafeAreaView style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Good Morning 👋</Text>
                    <Text style={styles.heading}>My Notes</Text>
                </View>

                <View style={styles.profile}>
                    <Text style={styles.profileText}>A</Text>
                </View>
            </View>

            {/* DATE & TIME */}
            <View style={styles.dateBox}>
                <View>
                    <Text style={styles.day}>{day}</Text>
                    <Text style={styles.date}>{date}</Text>
                </View>

                <Text style={styles.time}>{time}</Text>
            </View>

            {/* SEARCH */}
            <TextInput
                style={styles.search}
                placeholder="🔍  Search your notes..."
                placeholderTextColor="#999"
                value={search}
                onChangeText={setSearch}
            />

            {/* NOTES HEADER */}
            <View style={styles.notesHeader}>
                <Text style={styles.notesTitle}>Your Notes</Text>

                <Text style={styles.notesCount}>
                    {filteredNotes.length} notes
                </Text>
            </View>

            {/* NOTES LIST */}
            <FlatList
                data={filteredNotes}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyIcon}>📝</Text>
                        <Text style={styles.emptyTitle}>No notes found</Text>
                        <Text style={styles.emptyText}>
                            Create your first note using the + button.
                        </Text>
                    </View>
                }
                renderItem={({ item }) => (
                    <View style={styles.noteCard}>
                        <View style={styles.noteContent}>
                            <Text style={styles.noteTitle}>{item.title}</Text>

                            <Text style={styles.noteDescription} numberOfLines={3}>
                                {item.description}
                            </Text>

                            <Text style={styles.noteDate}>{item.date}</Text>
                        </View>

                        {/* ACTIONS */}
                        <View style={styles.actions}>
                            <Pressable
                                style={styles.editButton}
                                onPress={() => openEditModal(item)}
                            >
                                <Text style={styles.editText}>✏️</Text>
                            </Pressable>

                            <Pressable
                                style={styles.deleteButton}
                                onPress={() => deleteNote(item.id)}
                            >
                                <Text style={styles.deleteText}>🗑️</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />

            {/* ADD BUTTON */}
            <Pressable style={styles.addButton} onPress={openAddModal}>
                <Text style={styles.addText}>+</Text>
            </Pressable>

            {/* ADD / EDIT MODAL */}
            <Modal
                animationType="slide"
                transparent
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modal}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                {editingNote ? 'Edit Note' : 'Create Note'}
                            </Text>

                            <Pressable onPress={() => setModalVisible(false)}>
                                <Text style={styles.close}>✕</Text>
                            </Pressable>
                        </View>

                        {/* TITLE */}
                        <Text style={styles.inputLabel}>Title</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Enter note title"
                            placeholderTextColor="#999"
                            value={title}
                            onChangeText={setTitle}
                        />

                        {/* DESCRIPTION */}
                        <Text style={styles.inputLabel}>Description</Text>

                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Write your note..."
                            placeholderTextColor="#999"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            textAlignVertical="top"
                        />

                        {/* SAVE */}
                        <Pressable style={styles.saveButton} onPress={saveNote}>
                            <Text style={styles.saveText}>
                                {editingNote ? 'Update Note' : 'Save Note'}
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8FA',
        paddingHorizontal: 16,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 18,
    },

    greeting: {
        fontSize: 14,
        color: '#777',
        marginBottom: 4,
    },

    heading: {
        fontSize: 28,
        fontWeight: '700',
        color: '#111',
    },

    profile: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
    },

    profileText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '700',
    },

    /* DATE */

    dateBox: {
        backgroundColor: '#2563EB',
        borderRadius: 16,
        padding: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },

    day: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: '700',
    },

    date: {
        color: '#E5E7EB',
        fontSize: 13,
        marginTop: 4,
    },

    time: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: '600',
    },

    /* SEARCH */

    search: {
        height: 50,
        backgroundColor: '#FFF',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 15,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        marginBottom: 18,
    },

    /* NOTES */

    notesHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    notesTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111',
    },

    notesCount: {
        fontSize: 13,
        color: '#777',
    },

    list: {
        paddingBottom: 100,
    },

    noteCard: {
        backgroundColor: '#FFF',
        borderRadius: 14,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        flexDirection: 'row',
    },

    noteContent: {
        flex: 1,
        paddingRight: 10,
    },

    noteTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111',
        marginBottom: 7,
    },

    noteDescription: {
        fontSize: 14,
        lineHeight: 21,
        color: '#666',
    },

    noteDate: {
        fontSize: 12,
        color: '#999',
        marginTop: 10,
    },

    /* ACTIONS */

    actions: {
        justifyContent: 'center',
        gap: 8,
    },

    editButton: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    editText: {
        fontSize: 17,
    },

    deleteButton: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
    },

    deleteText: {
        fontSize: 17,
    },

    /* ADD */

    addButton: {
        position: 'absolute',
        right: 22,
        bottom: 25,
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
    },

    addText: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: '300',
    },

    /* EMPTY */

    empty: {
        alignItems: 'center',
        marginTop: 70,
    },

    emptyIcon: {
        fontSize: 45,
        marginBottom: 12,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },

    emptyText: {
        fontSize: 13,
        color: '#888',
        marginTop: 6,
        textAlign: 'center',
    },

    /* MODAL */

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'flex-end',
    },

    modal: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 20,
        paddingBottom: 30,
    },

    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },

    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#111',
    },

    close: {
        fontSize: 22,
        color: '#666',
    },

    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 7,
    },

    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 12,
        paddingHorizontal: 14,
        fontSize: 15,
        marginBottom: 16,
        color: '#111',
        backgroundColor: '#FAFAFA',
    },

    textArea: {
        height: 120,
        paddingTop: 14,
    },

    saveButton: {
        height: 52,
        borderRadius: 12,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
    },

    saveText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
})