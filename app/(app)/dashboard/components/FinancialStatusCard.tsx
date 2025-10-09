import { formatCurrency } from '@/src/utils/formatCurrency';
import React from "react";
import { Text, View } from "react-native";

const FinancialStatusCard = ({ transactions }: any) => {
  const income = transactions
    .filter((t: any) => t.type === "income")
    .reduce((sum: number, t: any) => sum + Number(t.amount), 0);
  const expense = transactions
    .filter((t: any) => t.type === "expense")
    .reduce((sum: number, t: any) => sum + Number(t.amount), 0);
  const balance = income - expense;

  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>Resumo Financeiro</Text>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ color: "#2ECC71", fontWeight: "600" }}>Receitas: {formatCurrency(income)}</Text>
        <Text style={{ color: "#E74C3C", fontWeight: "600" }}>Despesas: {formatCurrency(expense)}</Text>
      </View>

      <Text
        style={{
          marginTop: 10,
          fontSize: 18,
          fontWeight: "700",
          color: balance >= 0 ? "#2ECC71" : "#E74C3C",
        }}
      >
        Saldo: {formatCurrency(balance)}
      </Text>
    </View>
  );
};

export default FinancialStatusCard;
