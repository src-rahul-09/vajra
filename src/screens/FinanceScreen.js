import React, { useMemo, useState } from "react";
import { Alert, Text, TextInput, View, StyleSheet } from "react-native";
import { useApp } from "../store";
import { isValidDateKey } from "../utils";
import { C } from "../theme";
import { Screen, Panel, Button, Meter, Row, Stat, T } from "../components/ui";

const EXPENSE_CATEGORIES = ["Food", "Transport", "Education", "Health", "Shopping", "Bills", "Entertainment", "Other"];
const INCOME_CATEGORIES = ["Freelance", "Salary", "Business", "Gift", "Other"];
const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const monthKey = (date) => date.slice(0, 7);

export default function FinanceScreen() {
  const { data, today, addFinanceTransaction, deleteFinanceTransaction, setFinanceBudget, deleteFinanceBudget } = useApp();
  const [type, setType] = useState("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");
  const [budgetCategory, setBudgetCategory] = useState("Food");
  const [budgetAmount, setBudgetAmount] = useState("");

  const month = monthKey(today);
  const transactions = data.financeTransactions || [];
  const monthTransactions = useMemo(
    () => transactions.filter((item) => monthKey(item.date) === month).sort((a, b) => b.date.localeCompare(a.date)),
    [transactions, month],
  );
  const income = monthTransactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = monthTransactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  const budgets = data.financeBudgets?.[month] || {};
  const spentByCategory = useMemo(() => monthTransactions.filter((item) => item.type === "expense").reduce((result, item) => {
    result[item.category] = (result[item.category] || 0) + item.amount;
    return result;
  }, {}), [monthTransactions]);

  const categories = type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const saveTransaction = () => {
    if (!amount.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      Alert.alert("Check the amount", "Enter an amount greater than zero.");
      return;
    }
    if (!isValidDateKey(date.trim())) {
      Alert.alert("Check the date", "Use YYYY-MM-DD format.");
      return;
    }
    if (!addFinanceTransaction(type, amount, category, date, note)) {
      Alert.alert("Could not save", "Check the transaction details and try again.");
      return;
    }
    setAmount("");
    setNote("");
    setDate(today);
  };

  const saveBudget = () => {
    if (!budgetAmount.trim() || !Number.isFinite(Number(budgetAmount)) || Number(budgetAmount) <= 0) {
      Alert.alert("Check the budget", "Enter a monthly budget greater than zero.");
      return;
    }
    if (setFinanceBudget(month, budgetCategory, budgetAmount)) setBudgetAmount("");
  };

  const confirmDelete = (item) => Alert.alert("Delete transaction?", "This record will be permanently removed.", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: () => deleteFinanceTransaction(item.id) },
  ]);

  const confirmBudgetDelete = (name) => Alert.alert("Remove budget?", `Remove the ${name} monthly budget?`, [
    { text: "Cancel", style: "cancel" },
    { text: "Remove", style: "destructive", onPress: () => deleteFinanceBudget(month, name) },
  ]);

  return (
    <Screen title="FINANCE" tag="PERSONAL TREASURY">
      <Panel title={`MONTHLY OVERVIEW · ${month}`}>
        <Row>
          <Stat value={money(income)} label="INCOME" color={C.green} />
          <Stat value={money(expenses)} label="EXPENSES" color={C.red} />
          <Stat value={money(income - expenses)} label="NET BALANCE" color={income - expenses >= 0 ? C.gold : C.red} />
        </Row>
        <Text style={[T.mutedTiny, { marginTop: 14 }]}>RECORDED THIS MONTH · {monthTransactions.length} TRANSACTIONS</Text>
      </Panel>

      <Panel title="RECORD TRANSACTION">
        <Text style={T.muted}>Track money entering or leaving your hands. Amounts are recorded in Indian Rupees (INR).</Text>
        <Row style={{ gap: 8, marginTop: 12 }}>
          <View style={{ flex: 1 }}><Button label="EXPENSE" active={type === "expense"} onPress={() => { setType("expense"); setCategory("Food"); }} /></View>
          <View style={{ flex: 1 }}><Button label="INCOME" active={type === "income"} onPress={() => { setType("income"); setCategory("Freelance"); }} /></View>
        </Row>
        <TextInput value={amount} onChangeText={setAmount} placeholder="Amount (₹)" accessibilityLabel="Transaction amount in Indian rupees" placeholderTextColor={C.muted} keyboardType="decimal-pad" style={s.input} />
        <Text style={[T.tag, { marginTop: 8 }]}>CATEGORY</Text>
        <Row style={{ flexWrap: "wrap", justifyContent: "flex-start", gap: 6, marginTop: 8 }}>
          {categories.map((item) => <Button key={item} small label={item.toUpperCase()} active={category === item} onPress={() => setCategory(item)} />)}
        </Row>
        <TextInput value={date} onChangeText={setDate} placeholder="Date: YYYY-MM-DD" accessibilityLabel="Transaction date in year month day format" placeholderTextColor={C.muted} maxLength={10} style={s.input} />
        <TextInput value={note} onChangeText={setNote} placeholder="Description (optional)" accessibilityLabel="Transaction description" placeholderTextColor={C.muted} maxLength={120} style={s.input} />
        <Button label="SAVE TRANSACTION" active onPress={saveTransaction} style={{ marginTop: 5 }} />
      </Panel>

      <Panel title="MONTHLY BUDGETS">
        <Text style={T.muted}>Set a spending limit for each category. Progress is calculated from expenses recorded this month.</Text>
        <TextInput value={budgetAmount} onChangeText={setBudgetAmount} placeholder="Monthly limit (₹)" accessibilityLabel="Monthly budget limit in Indian rupees" placeholderTextColor={C.muted} keyboardType="decimal-pad" style={s.input} />
        <Row style={{ flexWrap: "wrap", justifyContent: "flex-start", gap: 6, marginVertical: 8 }}>
          {EXPENSE_CATEGORIES.map((item) => <Button key={item} small label={item.toUpperCase()} active={budgetCategory === item} onPress={() => setBudgetCategory(item)} />)}
        </Row>
        <Button label="SET MONTHLY BUDGET" active onPress={saveBudget} />
        {Object.entries(budgets).length === 0 ? (
          <Text style={[T.muted, { marginTop: 12 }]}>No budgets set for this month.</Text>
        ) : Object.entries(budgets).map(([name, limit]) => {
          const spent = spentByCategory[name] || 0;
          const over = spent > limit;
          return (
            <View key={name} style={s.budgetRow}>
              <Row>
                <Text style={T.body}>{name}</Text>
                <Text style={[T.mutedTiny, over && { color: C.red }]}>{money(spent)} / {money(limit)}</Text>
              </Row>
              <Meter value={spent} max={limit} color={over ? C.red : C.green} />
              <Row style={{ marginTop: 3 }}>
                <Text style={T.mutedTiny}>{over ? `OVER BY ${money(spent - limit)}` : `${money(limit - spent)} REMAINING`}</Text>
                <Button small danger label="REMOVE" onPress={() => confirmBudgetDelete(name)} />
              </Row>
            </View>
          );
        })}
      </Panel>

      <Panel title={`TRANSACTION HISTORY · ${monthTransactions.length}`}>
        {monthTransactions.length === 0 ? (
          <Text style={T.muted}>No transactions recorded this month. Add your first entry above.</Text>
        ) : monthTransactions.map((item) => (
          <View key={item.id} style={s.transaction}>
            <Row>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={T.body} numberOfLines={1}>{item.category}</Text>
                <Text style={T.mutedTiny}>{item.date}{item.note ? ` · ${item.note}` : ""}</Text>
              </View>
              <Text numberOfLines={1} style={[s.amount, { color: item.type === "income" ? C.green : C.red }]}>
                {item.type === "income" ? "+" : "−"}{money(item.amount)}
              </Text>
              <Button small danger label="DELETE" onPress={() => confirmDelete(item)} style={{ marginLeft: 8 }} />
            </Row>
          </View>
        ))}
      </Panel>
      <Text style={[T.mutedTiny, { textAlign: "center", marginBottom: 12 }]}>LOCAL TRACKING ONLY · NO BANK CONNECTION</Text>
    </Screen>
  );
}

const s = StyleSheet.create({
  input: { color: C.text, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.lineSoft, borderRadius: 4, paddingHorizontal: 12, paddingVertical: 11, fontSize: 13, marginTop: 10 },
  budgetRow: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.lineSoft },
  transaction: { paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: C.lineSoft },
  amount: { fontSize: 13, fontWeight: "900" },
});
