import React from "react";
import { Text, View } from "react-native";

const FinancialAnalysis = ({ transactions }: any) => {
    const income = transactions
        .filter((t: any) => t.type === "income")
        .reduce((sum: number, t: any) => sum + Number(t.amount), 0);
    const expense = transactions
        .filter((t: any) => t.type === "expense")
        .reduce((sum: number, t: any) => sum + Number(t.amount), 0);
    const balance = income - expense;

    let message = "";
    if (balance > 0) {
        message = "Parabéns! Você está com saldo positivo este mês.";
    } else if (balance < 0) {
        message = "Atenção! Suas despesas estão superando suas receitas.";
    } else {
        message = "Você está equilibrado, mas pode melhorar!";
    }

    return (
        <View style={{
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 3,
        }}>
            <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 8 }}>Análise Financeira</Text>
            <Text style={{ color: "#333", fontSize: 15, lineHeight: 22 }}>{message}</Text>
        </View>
    );
};

export default FinancialAnalysis;
