import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
    Alert,
    Animated,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    useColorScheme,
    useWindowDimensions,
    View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import AsyncStorage from '@react-native-async-storage/async-storage'

// =====================================================
// INTERACTIVE PRIMITIVE — a Pressable that springs on touch
// =====================================================

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

const Bouncy = ({
    children,
    style,
    onPress,
    scaleTo = 0.95,
    ...rest
}: {
    children: React.ReactNode
    style?: any
    onPress?: () => void
    scaleTo?: number
    [key: string]: any
}) => {
    const scale = useRef(new Animated.Value(1)).current

    const pressIn = () =>
        Animated.spring(scale, {
            toValue: scaleTo,
            useNativeDriver: true,
            speed: 40,
            bounciness: 4,
        }).start()

    const pressOut = () =>
        Animated.spring(scale, {
            toValue: 1,
            useNativeDriver: true,
            speed: 20,
            bounciness: 9,
        }).start()

    return (
        <AnimatedPressable
            onPress={onPress}
            onPressIn={pressIn}
            onPressOut={pressOut}
            style={[style, { transform: [{ scale }] }]}
            {...rest}
        >
            {children}
        </AnimatedPressable>
    )
}

// =====================================================
// TYPES
// =====================================================

type Note = {
    id: string
    title: string
    content: string
    category: string
    createdAt: string
    color: string
    isFavorite: boolean
    isArchived: boolean
}

type ThemeMode = 'light' | 'dark'

// =====================================================
// STORAGE KEYS
// =====================================================

const STORAGE_KEY = '@mynotes'
const THEME_KEY = '@mynotes_theme'

// =====================================================
// THEME — brown & gold, with dedicated light/dark palettes
// =====================================================

const lightTheme = {
    mode: 'light' as ThemeMode,
    background: '#FBF3E7',
    surface: '#FFFFFF',
    surfaceAlt: '#FFF7EA',
    border: '#EADBC0',
    text: '#3B2A1E',
    subtext: '#8C7457',
    primary: '#B8860B',
    primarySoft: '#F3DFA8',
    onPrimary: '#2A1E12',
    accent: '#D9A441',
    danger: '#C0392B',
    dangerSoft: '#F6DCD6',
    success: '#4C7A4C',
    chip: '#FFFFFF',
    shadow: '#3B2A1E',
    fabShadowOpacity: 0.28,
    noteColors: ['#FFF3C4', '#F7E4C8', '#FFE7B8', '#F3D9A8', '#FDECC8', '#F0DEC1'],
    categoryColors: {
        Study: '#8E5B2D',
        Work: '#B5651D',
        Personal: '#7C6A3F',
        Ideas: '#A8722F',
    } as Record<string, string>,
}

const darkTheme = {
    mode: 'dark' as ThemeMode,
    background: '#15100B',
    surface: '#231A12',
    surfaceAlt: '#2A2015',
    border: '#4A3A26',
    text: '#F3E6CF',
    subtext: '#C2A97E',
    primary: '#F2C14E',
    primarySoft: '#4A3B22',
    onPrimary: '#241A0B',
    accent: '#F2C14E',
    danger: '#E5867A',
    dangerSoft: '#3A241F',
    success: '#8FBF8F',
    chip: '#2A2015',
    shadow: '#000000',
    fabShadowOpacity: 0.55,
    noteColors: ['#3A2E1B', '#33291C', '#3D2E19', '#362A1B', '#3B2C19', '#302518'],
    categoryColors: {
        Study: '#E3B873',
        Work: '#E8A968',
        Personal: '#D8C48A',
        Ideas: '#E0B463',
    } as Record<string, string>,
}

type Theme = typeof lightTheme

const CATEGORIES = ['All', 'Favorites', 'Study', 'Work', 'Personal', 'Ideas']
const EDIT_CATEGORIES = ['Study', 'Work', 'Personal', 'Ideas']

// =====================================================
// COMPONENT
// =====================================================

const Home = () => {
    const { width } = useWindowDimensions()
    const systemScheme = useColorScheme()

    const [themeMode, setThemeMode] = useState<ThemeMode>('light')
    const theme: Theme = themeMode === 'dark' ? darkTheme : lightTheme
    const styles = useMemo(() => createStyles(theme), [theme])

    const [notes, setNotes] = useState<Note[]>([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')

    const [modalVisible, setModalVisible] = useState(false)
    const [archiveVisible, setArchiveVisible] = useState(false)
    const [editingNote, setEditingNote] = useState<Note | null>(null)

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('Personal')

    const cardWidth = Math.min((width - 42) / 2, 280)

    // -----------------------------
    // LOAD PREFERENCES + NOTES
    // -----------------------------

    useEffect(() => {
        loadTheme()
        loadNotes()
    }, [])

    const loadTheme = async () => {
        try {
            const saved = await AsyncStorage.getItem(THEME_KEY)
            if (saved === 'light' || saved === 'dark') {
                setThemeMode(saved)
            } else {
                setThemeMode(systemScheme === 'dark' ? 'dark' : 'light')
            }
        } catch (error) {
            console.log('Error loading theme:', error)
        }
    }

    const toggleTheme = async (isDark: boolean) => {
        const next: ThemeMode = isDark ? 'dark' : 'light'
        setThemeMode(next)
        try {
            await AsyncStorage.setItem(THEME_KEY, next)
        } catch (error) {
            console.log('Error saving theme:', error)
        }
    }

    const loadNotes = async () => {
        try {
            const savedNotes = await AsyncStorage.getItem(STORAGE_KEY)

            if (savedNotes) {
                const parsed: Note[] = JSON.parse(savedNotes)
                // migrate older notes that may be missing the new fields
                const migrated = parsed.map((n) => ({
                    ...n,
                    isFavorite: n.isFavorite ?? false,
                    isArchived: n.isArchived ?? false,
                }))
                setNotes(migrated)
            } else {
                const defaultNotes: Note[] = [
                    {
                        id: '1',
                        title: 'React Native',
                        content:
                            'Learn components, props, state, hooks and navigation.',
                        category: 'Study',
                        createdAt: new Date().toISOString(),
                        color: lightTheme.noteColors[0],
                        isFavorite: true,
                        isArchived: false,
                    },
                    {
                        id: '2',
                        title: 'Project Ideas',
                        content:
                            'Build a productivity app for students and professionals.',
                        category: 'Ideas',
                        createdAt: new Date().toISOString(),
                        color: lightTheme.noteColors[1],
                        isFavorite: false,
                        isArchived: false,
                    },
                    {
                        id: '3',
                        title: 'Today',
                        content:
                            'Complete React Native UI and revise JavaScript concepts.',
                        category: 'Personal',
                        createdAt: new Date().toISOString(),
                        color: lightTheme.noteColors[2],
                        isFavorite: false,
                        isArchived: false,
                    },
                ]

                setNotes(defaultNotes)
                await AsyncStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(defaultNotes)
                )
            }
        } catch (error) {
            console.log('Error loading notes:', error)
        }
    }

    // -----------------------------
    // SAVE NOTES
    // -----------------------------

    const saveNotes = async (updatedNotes: Note[]) => {
        try {
            setNotes(updatedNotes)
            await AsyncStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updatedNotes)
            )
        } catch (error) {
            console.log('Error saving notes:', error)
        }
    }

    // -----------------------------
    // CURRENT DATE
    // -----------------------------

    const today = new Date()
    const day = today.toLocaleDateString('en-IN', { weekday: 'long' })
    const date = today.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })

    // -----------------------------
    // FILTER NOTES
    // -----------------------------

    const filteredNotes = useMemo(() => {
        return notes
            .filter((note) => !note.isArchived)
            .filter((note) => {
                const matchesSearch =
                    note.title.toLowerCase().includes(search.toLowerCase()) ||
                    note.content.toLowerCase().includes(search.toLowerCase())

                const matchesCategory =
                    category === 'All'
                        ? true
                        : category === 'Favorites'
                            ? note.isFavorite
                            : note.category === category

                return matchesSearch && matchesCategory
            })
            .sort((a, b) => {
                // favorites float to the top, then newest first
                if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1
                return (
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
                )
            })
    }, [notes, search, category])

    const archivedNotes = useMemo(
        () =>
            notes
                .filter((n) => n.isArchived)
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                ),
        [notes]
    )

    // -----------------------------
    // ADD / EDIT
    // -----------------------------

    const openAddNote = () => {
        setEditingNote(null)
        setTitle('')
        setContent('')
        setSelectedCategory('Personal')
        setModalVisible(true)
    }

    const openEditNote = (note: Note) => {
        setEditingNote(note)
        setTitle(note.title)
        setContent(note.content)
        setSelectedCategory(note.category)
        setModalVisible(true)
    }

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('Title required', 'Please enter a title.')
            return
        }

        if (!content.trim()) {
            Alert.alert('Note required', 'Please write something.')
            return
        }

        if (editingNote) {
            const updatedNotes = notes.map((note) =>
                note.id === editingNote.id
                    ? {
                        ...note,
                        title: title.trim(),
                        content: content.trim(),
                        category: selectedCategory,
                    }
                    : note
            )
            await saveNotes(updatedNotes)
        } else {
            const newNote: Note = {
                id: Date.now().toString(),
                title: title.trim(),
                content: content.trim(),
                category: selectedCategory,
                createdAt: new Date().toISOString(),
                color: theme.noteColors[
                    Math.floor(Math.random() * theme.noteColors.length)
                ],
                isFavorite: false,
                isArchived: false,
            }
            await saveNotes([newNote, ...notes])
        }

        closeModal()
    }

    // -----------------------------
    // FEATURE 1 — FAVORITES
    // -----------------------------

    const toggleFavorite = (id: string) => {
        const updatedNotes = notes.map((note) =>
            note.id === id
                ? { ...note, isFavorite: !note.isFavorite }
                : note
        )
        saveNotes(updatedNotes)
    }

    // -----------------------------
    // FEATURE 2 — ARCHIVE / RESTORE (soft delete)
    // -----------------------------

    const archiveNote = (id: string) => {
        Alert.alert(
            'Move to archive?',
            'You can restore this note anytime from the archive.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Archive',
                    style: 'destructive',
                    onPress: async () => {
                        const updatedNotes = notes.map((note) =>
                            note.id === id
                                ? { ...note, isArchived: true }
                                : note
                        )
                        await saveNotes(updatedNotes)
                    },
                },
            ]
        )
    }

    const restoreNote = async (id: string) => {
        const updatedNotes = notes.map((note) =>
            note.id === id ? { ...note, isArchived: false } : note
        )
        await saveNotes(updatedNotes)
    }

    const deleteForever = (id: string) => {
        Alert.alert(
            'Delete permanently?',
            'This note will be removed for good. This cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete Forever',
                    style: 'destructive',
                    onPress: async () => {
                        const updatedNotes = notes.filter(
                            (note) => note.id !== id
                        )
                        await saveNotes(updatedNotes)
                    },
                },
            ]
        )
    }

    // -----------------------------
    // MODAL / MISC
    // -----------------------------

    const closeModal = () => {
        setModalVisible(false)
        setEditingNote(null)
        setTitle('')
        setContent('')
    }

    const formatDate = (value: string) => {
        return new Date(value).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
        })
    }

    // -----------------------------
    // RENDER NOTE CARD
    // -----------------------------

    const renderNote = ({ item }: { item: Note }) => (
        <NoteCard
            note={item}
            theme={theme}
            styles={styles}
            cardWidth={cardWidth}
            formatDate={formatDate}
            onOpen={() => openEditNote(item)}
            onToggleFavorite={() => toggleFavorite(item.id)}
            onArchive={() => archiveNote(item.id)}
        />
    )

    // -----------------------------
    // RENDER
    // -----------------------------

    return (
        <SafeAreaView style={styles.container}>
            {/* HEADER */}
            <View style={styles.header}>
                <View style={styles.headerText}>
                    <Text style={styles.smallText}>
                        {day}, {date}
                    </Text>
                    <Text style={styles.heading}>Your space ✨</Text>
                    <Text style={styles.subtitle}>
                        Capture ideas. Remember everything.
                    </Text>
                </View>

                <View style={styles.headerActions}>
                    <Bouncy
                        scaleTo={0.88}
                        style={styles.archiveButton}
                        onPress={() => setArchiveVisible(true)}
                    >
                        <Text style={styles.archiveIcon}>🗄️</Text>
                        {archivedNotes.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {archivedNotes.length}
                                </Text>
                            </View>
                        )}
                    </Bouncy>

                    <View style={styles.themeSwitchWrap}>
                        <Text style={styles.themeIcon}>
                            {themeMode === 'dark' ? '🌙' : '☀️'}
                        </Text>
                        <Switch
                            value={themeMode === 'dark'}
                            onValueChange={toggleTheme}
                            trackColor={{
                                false: theme.border,
                                true: theme.primary,
                            }}
                            thumbColor={
                                themeMode === 'dark'
                                    ? theme.onPrimary
                                    : '#FFFFFF'
                            }
                        />
                    </View>

                    <View style={styles.profile}>
                        <Text style={styles.profileText}>A</Text>
                    </View>
                </View>
            </View>

            {/* SEARCH */}
            <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>⌕</Text>
                <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Search your notes..."
                    placeholderTextColor={theme.subtext}
                    style={styles.search}
                />
                {search.length > 0 && (
                    <Pressable onPress={() => setSearch('')}>
                        <Text style={styles.clear}>×</Text>
                    </Pressable>
                )}
            </View>

            {/* CATEGORY FILTER */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categories}
                contentContainerStyle={styles.categoryContent}
            >
                {CATEGORIES.map((item) => (
                    <Bouncy
                        key={item}
                        scaleTo={0.92}
                        onPress={() => setCategory(item)}
                        style={[
                            styles.categoryButton,
                            category === item && styles.activeCategory,
                        ]}
                    >
                        <Text
                            style={[
                                styles.categoryButtonText,
                                category === item &&
                                styles.activeCategoryText,
                            ]}
                        >
                            {item === 'Favorites' ? '★ Favorites' : item}
                        </Text>
                    </Bouncy>
                ))}
            </ScrollView>

            {/* SECTION */}
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>My Notes</Text>
                    <Text style={styles.sectionSubtitle}>
                        {filteredNotes.length} saved notes
                    </Text>
                </View>

                <Bouncy style={styles.addSmallButton} onPress={openAddNote}>
                    <Text style={styles.addSmallText}>New +</Text>
                </Bouncy>
            </View>

            {/* NOTES */}
            <FlatList
                data={filteredNotes}
                keyExtractor={(item) => item.id}
                renderItem={renderNote}
                numColumns={2}
                columnWrapperStyle={styles.row}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.notesList}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyEmoji}>📝</Text>
                        <Text style={styles.emptyTitle}>
                            Nothing here yet
                        </Text>
                        <Text style={styles.emptyText}>
                            Create a note and start building your
                            personal knowledge space.
                        </Text>
                        <Bouncy style={styles.emptyButton} onPress={openAddNote}>
                            <Text style={styles.emptyButtonText}>
                                Create your first note
                            </Text>
                        </Bouncy>
                    </View>
                }
            />

            {/* ADD / EDIT MODAL */}
            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={closeModal}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                    style={styles.modalOverlay}
                >
                    <View style={styles.modal}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>
                                    {editingNote ? 'Edit note' : 'Create a note'}
                                </Text>
                                <Text style={styles.modalSubtitle}>
                                    Write down what's on your mind.
                                </Text>
                            </View>
                            <Pressable onPress={closeModal}>
                                <Text style={styles.close}>×</Text>
                            </Pressable>
                        </View>

                        <Text style={styles.label}>Title</Text>
                        <TextInput
                            value={title}
                            onChangeText={setTitle}
                            placeholder="e.g. React Native Hooks"
                            placeholderTextColor={theme.subtext}
                            style={styles.input}
                        />

                        <Text style={styles.label}>Note</Text>
                        <TextInput
                            value={content}
                            onChangeText={setContent}
                            placeholder="Start writing..."
                            placeholderTextColor={theme.subtext}
                            multiline
                            textAlignVertical="top"
                            style={[styles.input, styles.textArea]}
                        />

                        <Text style={styles.label}>Category</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                        >
                            {EDIT_CATEGORIES.map((item) => (
                                <Bouncy
                                    key={item}
                                    scaleTo={0.92}
                                    onPress={() => setSelectedCategory(item)}
                                    style={[
                                        styles.modalCategory,
                                        selectedCategory === item &&
                                        styles.modalCategoryActive,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.modalCategoryText,
                                            selectedCategory === item &&
                                            styles.modalCategoryActiveText,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </Bouncy>
                            ))}
                        </ScrollView>

                        <Bouncy
                            scaleTo={0.97}
                            style={styles.saveButton}
                            onPress={handleSave}
                        >
                            <Text style={styles.saveButtonText}>
                                {editingNote ? 'Save changes' : 'Save note'}
                            </Text>
                        </Bouncy>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* ARCHIVE MODAL — feature 2 */}
            <Modal
                visible={archiveVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setArchiveVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modal, styles.archiveModal]}>
                        <View style={styles.modalHeader}>
                            <View>
                                <Text style={styles.modalTitle}>Archive</Text>
                                <Text style={styles.modalSubtitle}>
                                    Restore a note or remove it for good.
                                </Text>
                            </View>
                            <Pressable onPress={() => setArchiveVisible(false)}>
                                <Text style={styles.close}>×</Text>
                            </Pressable>
                        </View>

                        {archivedNotes.length === 0 ? (
                            <View style={styles.archiveEmpty}>
                                <Text style={styles.emptyEmoji}>🗄️</Text>
                                <Text style={styles.emptyText}>
                                    Your archive is empty.
                                </Text>
                            </View>
                        ) : (
                            <FlatList
                                data={archivedNotes}
                                keyExtractor={(item) => item.id}
                                contentContainerStyle={{ paddingBottom: 20 }}
                                renderItem={({ item }) => (
                                    <View style={styles.archiveRow}>
                                        <View style={{ flex: 1 }}>
                                            <Text
                                                style={styles.archiveRowTitle}
                                                numberOfLines={1}
                                            >
                                                {item.title}
                                            </Text>
                                            <Text
                                                style={styles.archiveRowContent}
                                                numberOfLines={1}
                                            >
                                                {item.content}
                                            </Text>
                                        </View>

                                        <Bouncy
                                            scaleTo={0.92}
                                            style={styles.restoreButton}
                                            onPress={() => restoreNote(item.id)}
                                        >
                                            <Text style={styles.restoreButtonText}>
                                                Restore
                                            </Text>
                                        </Bouncy>

                                        <Bouncy
                                            scaleTo={0.85}
                                            hitSlop={8}
                                            onPress={() =>
                                                deleteForever(item.id)
                                            }
                                            style={{ marginLeft: 10 }}
                                        >
                                            <Text style={styles.actionIcon}>
                                                🗑️
                                            </Text>
                                        </Bouncy>
                                    </View>
                                )}
                            />
                        )}
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    )
}

// =====================================================
// NOTE CARD — its own component so each card gets its own
// press-scale animation and a little "pop" when favorited
// =====================================================

type NoteCardProps = {
    note: Note
    theme: Theme
    styles: ReturnType<typeof createStyles>
    cardWidth: number
    formatDate: (value: string) => string
    onOpen: () => void
    onToggleFavorite: () => void
    onArchive: () => void
}

const NoteCard = ({
    note,
    theme,
    styles,
    cardWidth,
    formatDate,
    onOpen,
    onToggleFavorite,
    onArchive,
}: NoteCardProps) => {
    const cardScale = useRef(new Animated.Value(1)).current
    const starScale = useRef(new Animated.Value(1)).current

    const pressIn = () =>
        Animated.spring(cardScale, {
            toValue: 0.97,
            useNativeDriver: true,
            speed: 40,
            bounciness: 4,
        }).start()

    const pressOut = () =>
        Animated.spring(cardScale, {
            toValue: 1,
            useNativeDriver: true,
            speed: 20,
            bounciness: 9,
        }).start()

    const handleFavorite = () => {
        Animated.sequence([
            Animated.spring(starScale, {
                toValue: 1.5,
                useNativeDriver: true,
                speed: 60,
                bounciness: 14,
            }),
            Animated.spring(starScale, {
                toValue: 1,
                useNativeDriver: true,
                speed: 30,
                bounciness: 9,
            }),
        ]).start()
        onToggleFavorite()
    }

    return (
        <AnimatedPressable
            onPress={onOpen}
            onPressIn={pressIn}
            onPressOut={pressOut}
            style={[
                styles.noteCard,
                {
                    width: cardWidth,
                    backgroundColor: note.color,
                    transform: [{ scale: cardScale }],
                },
            ]}
        >
            <View style={styles.pinRow}>
                <View style={styles.categoryBadge}>
                    <Text
                        style={[
                            styles.categoryText,
                            {
                                color:
                                    theme.categoryColors[note.category] ??
                                    theme.primary,
                            },
                        ]}
                    >
                        {note.category}
                    </Text>
                </View>

                <Pressable onPress={handleFavorite} hitSlop={10}>
                    <Animated.Text
                        style={[
                            styles.pin,
                            { transform: [{ scale: starScale }] },
                        ]}
                    >
                        {note.isFavorite ? '★' : '☆'}
                    </Animated.Text>
                </Pressable>
            </View>

            <Text style={styles.noteTitle}>{note.title}</Text>

            <Text style={styles.noteContent} numberOfLines={8}>
                {note.content}
            </Text>

            <View style={styles.cardFooter}>
                <Text style={styles.noteDate}>
                    {formatDate(note.createdAt)}
                </Text>

                <View style={styles.cardActions}>
                    <Bouncy scaleTo={0.8} onPress={onOpen} hitSlop={8}>
                        <Text style={styles.actionIcon}>✏️</Text>
                    </Bouncy>

                    <Bouncy scaleTo={0.8} onPress={onArchive} hitSlop={8}>
                        <Text style={styles.actionIcon}>🗄️</Text>
                    </Bouncy>
                </View>
            </View>
        </AnimatedPressable>
    )
}

export default Home

// =====================================================
// STYLES (theme-driven)
// =====================================================

const createStyles = (theme: Theme) =>
    StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
            paddingHorizontal: 16,
        },

        // HEADER
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingTop: 8,
            marginBottom: 18,
        },
        headerText: { flex: 1 },
        smallText: {
            fontSize: 13,
            color: theme.subtext,
            marginBottom: 7,
            fontWeight: '600',
        },
        heading: {
            fontSize: 29,
            fontWeight: '800',
            color: theme.text,
            letterSpacing: 0.2,
        },
        subtitle: { fontSize: 13, color: theme.subtext, marginTop: 5 },

        headerActions: {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
        },
        archiveButton: {
            width: 40,
            height: 40,
            borderRadius: 14,
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            alignItems: 'center',
            justifyContent: 'center',
        },
        archiveIcon: { fontSize: 16 },
        badge: {
            position: 'absolute',
            top: -5,
            right: -5,
            minWidth: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: theme.danger,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 3,
        },
        badgeText: { color: '#FFF', fontSize: 10, fontWeight: '400' },

        themeSwitchWrap: {
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surface,
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 20,
            paddingHorizontal: 8,
            paddingVertical: 1,
            gap: 4,
        },
        themeIcon: { fontSize: 13 },

        profile: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
        },
        profileText: { color: theme.onPrimary, fontSize: 16, fontWeight: '800' },

        // SEARCH
        searchContainer: {
            height: 52,
            backgroundColor: theme.surface,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.border,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 15,
            marginBottom: 14,
        },
        searchIcon: { fontSize: 22, color: theme.subtext, marginRight: 8 },
        search: { flex: 1, fontSize: 15, color: theme.text },
        clear: { fontSize: 22, color: theme.subtext },

        // CATEGORIES
        categories: { maxHeight: 44, marginBottom: 22 },
        categoryContent: { gap: 8, paddingVertical: 2 },
        categoryButton: {
            paddingHorizontal: 16,
            height: 36,
            borderRadius: 18,
            backgroundColor: theme.chip,
            borderWidth: 1,
            borderColor: theme.border,
            justifyContent: 'center',
        },
        activeCategory: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        categoryButtonText: {
            fontSize: 13,
            color: theme.subtext,
            fontWeight: '700',
        },
        activeCategoryText: { color: theme.onPrimary },

        // SECTION
        sectionHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 13,
        },
        sectionTitle: { fontSize: 21, fontWeight: '800', color: theme.text },
        sectionSubtitle: { fontSize: 12, color: theme.subtext, marginTop: 3 },
        addSmallButton: {
            paddingHorizontal: 18,
            paddingVertical: 11,
            borderRadius: 20,
            backgroundColor: theme.primary,
            shadowColor: theme.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: theme.mode === 'dark' ? 0.4 : 0.18,
            shadowRadius: 8,
            elevation: 4,
        },
        addSmallText: { color: theme.onPrimary, fontWeight: '800', fontSize: 13 },

        // NOTES
        notesList: { paddingBottom: 110 },
        row: {
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 12,
        },
        noteCard: {
            borderRadius: 22,
            padding: 16,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: theme.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
            shadowColor: theme.shadow,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: theme.mode === 'dark' ? 0.35 : 0.08,
            shadowRadius: 10,
            elevation: 3,
        },
        pinRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
        },
        categoryBadge: {
            backgroundColor:
                theme.mode === 'dark'
                    ? 'rgba(0,0,0,0.25)'
                    : 'rgba(255,255,255,0.65)',
            paddingHorizontal: 9,
            paddingVertical: 5,
            borderRadius: 10,
        },
        categoryText: { fontSize: 10, fontWeight: '800' },
        pin: { fontSize: 18, color: theme.primary },
        noteTitle: {
            fontSize: 18,
            lineHeight: 23,
            fontWeight: '800',
            color: '#2A1E12',
            marginBottom: 8,
        },
        noteContent: { fontSize: 13, lineHeight: 20, color: '#4A3A28' },
        cardFooter: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 18,
        },
        noteDate: { fontSize: 11, color: '#6E5A42' },
        cardActions: { flexDirection: 'row', gap: 10 },
        actionIcon: { fontSize: 14 },

        // EMPTY
        empty: {
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 30,
            paddingTop: 70,
        },
        emptyEmoji: { fontSize: 50, marginBottom: 15 },
        emptyTitle: { fontSize: 20, fontWeight: '800', color: theme.text },
        emptyText: {
            fontSize: 13,
            color: theme.subtext,
            textAlign: 'center',
            lineHeight: 20,
            marginTop: 8,
        },
        emptyButton: {
            backgroundColor: theme.primary,
            paddingHorizontal: 18,
            paddingVertical: 12,
            borderRadius: 20,
            marginTop: 18,
        },
        emptyButtonText: { color: theme.onPrimary, fontSize: 13, fontWeight: '800' },

        // MODAL (shared)
        modalOverlay: {
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end',
        },
        modal: {
            backgroundColor: theme.surface,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            padding: 21,
            paddingBottom: 30,
            maxHeight: '92%',
        },
        modalHeader: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 20,
        },
        modalTitle: { fontSize: 23, fontWeight: '800', color: theme.text },
        modalSubtitle: { fontSize: 12, color: theme.subtext, marginTop: 4 },
        close: { fontSize: 30, color: theme.subtext },

        label: {
            fontSize: 13,
            fontWeight: '700',
            color: theme.text,
            marginBottom: 7,
        },
        input: {
            height: 52,
            borderWidth: 1,
            borderColor: theme.border,
            borderRadius: 14,
            backgroundColor: theme.surfaceAlt,
            paddingHorizontal: 15,
            fontSize: 15,
            color: theme.text,
            marginBottom: 16,
        },
        textArea: { height: 125, paddingTop: 14 },

        modalCategory: {
            paddingHorizontal: 15,
            paddingVertical: 9,
            borderRadius: 18,
            backgroundColor: theme.surfaceAlt,
            borderWidth: 1,
            borderColor: theme.border,
            marginRight: 8,
        },
        modalCategoryActive: {
            backgroundColor: theme.primary,
            borderColor: theme.primary,
        },
        modalCategoryText: {
            fontSize: 12,
            fontWeight: '600',
            color: theme.subtext,
        },
        modalCategoryActiveText: { color: theme.onPrimary },

        saveButton: {
            height: 53,
            borderRadius: 15,
            backgroundColor: theme.primary,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 22,
        },
        saveButtonText: { color: theme.onPrimary, fontSize: 15, fontWeight: '800' },

        // ARCHIVE MODAL specifics
        archiveModal: { minHeight: '55%' },
        archiveEmpty: { alignItems: 'center', paddingTop: 50 },
        archiveRow: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            paddingHorizontal: 4,
            borderBottomWidth: 1,
            borderBottomColor: theme.border,
        },
        archiveRowTitle: { fontSize: 15, fontWeight: '700', color: theme.text },
        archiveRowContent: { fontSize: 12, color: theme.subtext, marginTop: 2 },
        restoreButton: {
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 14,
            backgroundColor: theme.primarySoft,
        },
        restoreButtonText: {
            fontSize: 12,
            fontWeight: '800',
            color: theme.mode === 'dark' ? theme.primary : '#8B6508',
        },
    })