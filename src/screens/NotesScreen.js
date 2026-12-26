import React, { useMemo, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { Screen, Panel, Button, Row, T } from "../components/ui";

const CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "general", label: "GENERAL" },
  { id: "learning", label: "LEARNING" },
  { id: "ideas", label: "IDEAS" },
];

export default function NotesScreen() {
  const { data, today, addNoteEntry, updateNoteEntry, deleteNoteEntry } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [draftCategory, setDraftCategory] = useState("general");
  const [editingId, setEditingId] = useState(null);

  const entries = useMemo(() => {
    const term = query.trim().toLowerCase();
    return (data.noteEntries || [])
      .filter((entry) => category === "all" || entry.category === category)
      .filter((entry) => !term || `${entry.title} ${entry.content}`.toLowerCase().includes(term))
      .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  }, [data.noteEntries, category, query]);

  const journalEntries = useMemo(() => Object.entries(data.notes || {})
    .filter(([, value]) => typeof value === "string" && value.trim())
    .sort(([a], [b]) => b.localeCompare(a)), [data.notes]);

  const clearDraft = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setDraftCategory("general");
  };

  const save = () => {
    const success = editingId
      ? updateNoteEntry(editingId, title, content, draftCategory)
      : addNoteEntry(title, content, draftCategory);
    if (!success) {
      Alert.alert("Note is empty", "Write some content before saving.");
      return;
    }
    clearDraft();
  };

  const edit = (entry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setContent(entry.content);
    setDraftCategory(entry.category);
  };

  const confirmDelete = (entry) => Alert.alert(
    "Delete this note?",
    "This action cannot be undone.",
    [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => {
        deleteNoteEntry(entry.id);
        if (editingId === entry.id) clearDraft();
      } },
    ],
  );

  return (
    <Screen title="NOTES & JOURNAL" tag="PERSONAL KNOWLEDGE">
      <Panel title="CAPTURE YOUR THOUGHTS">
        <Text style={T.muted}>Keep useful knowledge, lessons, ideas and reflections in one private place on this device.</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Note title"
          accessibilityLabel="Note title"
          placeholderTextColor={C.muted}
          maxLength={90}
          style={s.input}
        />
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Write something worth remembering..."
          accessibilityLabel="Note content"
          placeholderTextColor={C.muted}
          multiline
          textAlignVertical="top"
          style={[s.input, s.content]}
        />
        <Text style={[T.tag, { marginBottom: 8 }]}>CATEGORY</Text>
        <Row style={{ gap: 6, marginBottom: 12 }}>
          {CATEGORIES.filter((item) => item.id !== "all").map((item) => (
            <Button key={item.id} small active={draftCategory === item.id} label={item.label} onPress={() => setDraftCategory(item.id)} style={{ flex: 1 }} />
          ))}
        </Row>
        <Row style={{ gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Button label={editingId ? "UPDATE NOTE" : "SAVE NOTE"} active onPress={save} />
          </View>
          {editingId ? <Button label="CANCEL" onPress={clearDraft} /> : null}
        </Row>
      </Panel>

      <Panel title={`YOUR LIBRARY · ${entries.length}`}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search titles and note contents..."
          accessibilityLabel="Search notes"
          placeholderTextColor={C.muted}
          style={s.input}
        />
        <Row style={{ gap: 5, flexWrap: "wrap", justifyContent: "flex-start" }}>
          {CATEGORIES.map((item) => (
            <Button key={item.id} small active={category === item.id} label={item.label} onPress={() => setCategory(item.id)} />
          ))}
        </Row>
        {entries.length === 0 ? (
          <Text style={[T.muted, { marginTop: 14 }]}>No notes found. Save your first thought above.</Text>
        ) : entries.map((entry) => (
          <View key={entry.id} style={s.entry}>
            <Row>
              <Text style={T.tag}>{entry.category.toUpperCase()}</Text>
              <Text style={T.mutedTiny}>{entry.updatedAt || entry.createdAt}</Text>
            </Row>
            <Text style={s.entryTitle}>{entry.title}</Text>
            <Text style={[T.body, { marginTop: 6 }]}>{entry.content}</Text>
            <Row style={{ justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
              <Button small label="EDIT" onPress={() => edit(entry)} />
              <Button small danger label="DELETE" onPress={() => confirmDelete(entry)} />
            </Row>
          </View>
        ))}
      </Panel>

      <Panel title={`DAILY JOURNAL · ${journalEntries.length}`}>
        <Text style={T.muted}>Your existing Warrior's Chronicle reflections are preserved and shown here as a read-only journal archive. Add today's reflection from the Daily Quests screen.</Text>
        {journalEntries.length === 0 ? (
          <Text style={[T.muted, { marginTop: 12 }]}>Your journal is waiting for its first entry.</Text>
        ) : journalEntries.map(([date, reflection]) => (
          <View key={date} style={s.entry}>
            <Text style={T.tag}>{date === today ? "TODAY" : date}</Text>
            <Text style={[T.body, { marginTop: 7 }]}>{reflection}</Text>
          </View>
        ))}
      </Panel>
    </Screen>
  );
}

const s = StyleSheet.create({
  input: {
    backgroundColor: C.bg,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 4,
    color: C.text,
    padding: 11,
    marginTop: 10,
    marginBottom: 8,
    fontSize: 13,
  },
  content: { minHeight: 130, textAlignVertical: "top", lineHeight: 20 },
  entry: { paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: C.lineSoft },
  entryTitle: { color: C.text, fontSize: 16, fontWeight: "800", marginTop: 7 },
});
